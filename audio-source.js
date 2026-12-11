(() => {
  "use strict";
  const instrument=document.getElementById("lmo-instrument");
  const open=document.getElementById("lmo-audio-source");
  const stop=document.getElementById("lmo-audio-stop");
  const dialog=document.getElementById("lmo-audio-dialog");
  const label=document.getElementById("lmo-source-label");
  const status=document.getElementById("lmo-audio-status");
  const input=document.getElementById("lmo-audio-file");
  const system=document.getElementById("lmo-source-system");
  const microphone=document.getElementById("lmo-source-input");
  const bank=instrument?.querySelector(".lmo-vu-bank");
  const needles=instrument?[...instrument.querySelectorAll(".lmo-vu-needle")]:[];
  if(!instrument||!open||!stop||!dialog||!label||!status||!input||!system||!microphone||needles.length!==2)return;
  const AC=window.AudioContext||window.webkitAudioContext;
  const compact=matchMedia("(max-width:620px), (max-width:950px) and (pointer:coarse)");
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  let generation=0,session=null,frame=0;
  function setStatus(message){status.textContent=message;}
  function updateControls(mode){
    const live=mode!=="demo"&&mode!=="pending";
    instrument.classList.toggle("lmo-vu-live",live||mode==="pending");
    instrument.classList.toggle("lmo-vu-playing",mode==="demo"&&!compact.matches&&!document.hidden&&!reduced.matches);
    stop.hidden=mode==="demo";
    label.textContent="SOURCE · "+({demo:"DEMO",pending:"WAIT",system:"LIVE",input:"INPUT",file:"FILE"}[mode]||"DEMO");
    bank?.setAttribute("aria-label",mode==="demo"?"Two simulated analogue VU meters. No audio access.":"Relative left and right audio signal meters. Not calibrated.");
  }
  function dispose(s){
    if(!s)return;
    if(s.stream)s.stream.getTracks().forEach(t=>t.stop());
    if(s.player){s.player.pause();s.player.removeAttribute("src");s.player.load();s.player.remove();}
    if(s.url)URL.revokeObjectURL(s.url);
    try{s.context?.close().catch(()=>{});}catch(_){}
  }
  function disconnect(message="Demo mode. No audio access."){
    generation++;
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    const old=session;session=null;dispose(old);
    needles.forEach(n=>n.style.removeProperty("--live-angle"));
    updateControls("demo");setStatus(message);
  }
  function begin(mode){
    disconnect();
    if(!AC)throw Error("Audio analysis is not available in this browser.");
    const context=new AC();
    const s={id:generation,mode,context,stream:null,player:null,url:null,angles:[-54,-54]};
    session=s;
    // Resume from the user's click, before any asynchronous permission dialog.
    context.resume().catch(()=>{});
    updateControls("pending");setStatus("Waiting for the selected source…");
    return s;
  }
  function current(s){return session===s&&s.id===generation;}
  function fail(s,error){
    if(!current(s)){dispose(s);return;}
    const msg=error?.name==="NotAllowedError"?"Access denied or cancelled. No source is connected.":error?.message||"Could not connect the source.";
    disconnect(msg);
  }
  function graph(s,node,monitor){
    const ctx=s.context,split=ctx.createChannelSplitter(2);
    const stereo=ctx.createGain();
    stereo.channelCount=2;stereo.channelCountMode="explicit";stereo.channelInterpretation="speakers";
    node.connect(stereo);stereo.connect(split);
    const sink=ctx.createGain();sink.gain.value=0;sink.connect(ctx.destination);
    s.analyzers=[0,1].map(i=>{
      const a=ctx.createAnalyser();a.fftSize=2048;
      split.connect(a,i);a.connect(sink);return a;
    });
    // Only a local file is audible through this page. Captured input is silent.
    if(monitor)node.connect(ctx.destination);
    s.samples=s.analyzers.map(a=>new Float32Array(a.fftSize));
  }
  function draw(){
    frame=0;
    const s=session;if(!s?.analyzers||document.hidden||compact.matches||reduced.matches)return;
    for(let i=0;i<2;i++){
      const a=s.analyzers[i],data=s.samples[i];a.getFloatTimeDomainData(data);
      let sum=0;for(let k=0;k<data.length;k++)sum+=data[k]*data[k];
      const db=20*Math.log10(Math.max(1e-6,Math.sqrt(sum/data.length)));
      // Relative RMS scale, with the nominal 0 VU point at -18 dBFS.
      const points=[[-20,-54],[-10,-34.36],[-5,-14.73],[-3,4.91],[0,24.55],[3,54]];
      const vu=Math.max(-20,Math.min(3,db+18));
      let target=54;
      for(let k=1;k<points.length;k++){
        if(vu<=points[k][0]){
          const [x0,y0]=points[k-1],[x1,y1]=points[k];
          target=y0+(y1-y0)*(vu-x0)/(x1-x0);break;
        }
      }
      s.angles[i]+=(target-s.angles[i])*(target>s.angles[i] ? .35 : .10);
      needles[i].style.setProperty("--live-angle",s.angles[i].toFixed(2)+"deg");
    }
    frame=requestAnimationFrame(draw);
  }
  function refresh(){
    if(frame)cancelAnimationFrame(frame);frame=0;
    if(session?.analyzers)draw();
    else if(!session)updateControls("demo");
  }
  async function capture(mode){
    let s;
    try{
      s=begin(mode);
      const devices=navigator.mediaDevices;
      const stream=mode==="system"
        ?await devices.getDisplayMedia({video:true,audio:{suppressLocalAudioPlayback:false},systemAudio:"include",windowAudio:"system",selfBrowserSurface:"exclude"})
        :await devices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:{ideal:2}},video:false});
      if(!current(s)){stream.getTracks().forEach(t=>t.stop());dispose(s);return;}
      s.stream=stream;
      const tracks=stream.getAudioTracks();
      if(!tracks.length)throw Error("The browser returned no audio. Enable Share audio, or use another source.");
      // Never create a video element, canvas or recorder from the screen stream.
      // Keep its video track only for the browser's sharing-session lifetime.
      const node=s.context.createMediaStreamSource(new MediaStream(tracks));
      graph(s,node,false);
      // A mono capture has one genuine channel; mirror it on both meters.
      if(tracks[0].getSettings().channelCount===1){
        s.analyzers[1]=s.analyzers[0];s.samples[1]=s.samples[0];
      }
      stream.getTracks().forEach(t=>t.addEventListener("ended",()=>{if(current(s))disconnect("Sharing ended. No source is connected.");},{once:true}));
      await s.context.resume();
      if(!current(s))return;
      updateControls(mode);
      setStatus(mode==="system"?"Live shared audio. Stop with the square button or the browser's sharing control.":"Live audio input. No playback or recording. Stop with the square button.");
      refresh();dialog.close();
    }catch(e){if(s)fail(s,e);else setStatus(e.message);}
  }
  async function loadFile(file){
    let s;
    try{
      s=begin("file");
      const placeholder=document.getElementById("lmo-audio-player");
      if(placeholder)placeholder.remove();
      const player=document.createElement("audio");
      player.id="lmo-audio-player";player.controls=true;player.preload="metadata";
      status.before(player);s.player=player;s.url=URL.createObjectURL(file);player.src=s.url;
      graph(s,s.context.createMediaElementSource(player),true);
      player.addEventListener("error",()=>{if(current(s))fail(s,Error("This audio format cannot be played by this browser."));},{once:true});
      player.addEventListener("ended",()=>{if(current(s))disconnect("File finished. Demo mode.");},{once:true});
      player.addEventListener("play",()=>{if(current(s)){s.context.resume().catch(()=>{});refresh();}});
      updateControls("file");setStatus("Local file. Use the player controls; no audio is uploaded.");
      try{await player.play();}catch(e){if(current(s))setStatus("Press Play to start the local file.");}
      if(current(s))refresh();
    }catch(e){if(s)fail(s,e);else setStatus(e.message);}
  }
  system.disabled=!AC||!navigator.mediaDevices?.getDisplayMedia;
  microphone.disabled=!AC||!navigator.mediaDevices?.getUserMedia;
  document.getElementById("lmo-source-file").disabled=!AC;
  open.addEventListener("click",()=>{if(typeof dialog.showModal==="function")dialog.showModal();});
  document.getElementById("lmo-audio-close").addEventListener("click",()=>dialog.close());
  system.addEventListener("click",()=>capture("system"));
  microphone.addEventListener("click",()=>capture("input"));
  document.getElementById("lmo-source-demo").addEventListener("click",()=>{disconnect();dialog.close();});
  stop.addEventListener("click",()=>disconnect());
  document.getElementById("lmo-source-file").addEventListener("click",()=>input.click());
  input.addEventListener("change",()=>{const file=input.files?.[0];input.value="";if(file)loadFile(file);});
  document.addEventListener("visibilitychange",refresh);
  reduced.addEventListener?.("change",refresh);
  compact.addEventListener?.("change",()=>{if(compact.matches){disconnect("Audio disconnected in compact layout.");if(dialog.open)dialog.close();}else refresh();});
  window.addEventListener("pagehide",()=>disconnect());
  updateControls("demo");
})();
