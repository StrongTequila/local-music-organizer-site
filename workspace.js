(() => {
  "use strict";
  const main = document.getElementById("workspace-main");
  const sidebar = document.getElementById("workspace-sidebar");
  const menu = document.getElementById("workspace-menu");
  const backdrop = document.getElementById("workspace-backdrop");
  if (!main || !sidebar || !menu || !backdrop) return;
  const body = document.body;
  const views = Array.from(main.querySelectorAll(":scope > section[data-workspace-view]"));
  const links = Array.from(sidebar.querySelectorAll("[data-workspace-link]"));
  const narrow = window.matchMedia("(max-width: 1200px)");
  const videoFrames = Array.from(main.querySelectorAll(".lmo-demo-trigger[data-youtube-id]")).map(button => ({button, frame:button.closest(".lmo-demo-frame")}));
  const title = document.getElementById("workspace-title");
  const category = document.getElementById("workspace-category");
  let active = null;
  let syncRetro=()=>{};
  let menuOpen = false;
  let collapsed = false;
  const home = document.getElementById("overview");
  body.classList.add("lmo-workspace-enhanced");
  menu.hidden=false;
  function updateMenu() {
    body.classList.toggle("lmo-workspace-menu-open",narrow.matches && menuOpen);
    body.classList.toggle("lmo-workspace-collapsed",!narrow.matches && collapsed);
    const visible = narrow.matches ? menuOpen : !collapsed;
    menu.setAttribute("aria-expanded",String(visible));
    sidebar.inert = !visible;
    backdrop.hidden = !(narrow.matches && menuOpen);
  }
  function closeMenu(restore=false) {
    if (!narrow.matches || !menuOpen) return;
    menuOpen=false;updateMenu();
    if(restore)menu.focus({preventScroll:true});
  }
  menu.addEventListener("click",()=>{
    if(narrow.matches){menuOpen=!menuOpen;updateMenu();if(menuOpen)sidebar.querySelector('[aria-current="page"]')?.focus({preventScroll:true});}
    else{collapsed=!collapsed;updateMenu();}
  });
  backdrop.addEventListener("click",()=>closeMenu(true));
  narrow.addEventListener?.("change",()=>{menuOpen=false;updateMenu();});
  function resolve(hash) {
    if(!hash || hash==="#") return {view:home,target:home};
    let id;try{id=decodeURIComponent(hash.slice(1));}catch(_){return null;}
    const target=document.getElementById(id);
    const view=target?.closest("section[data-workspace-view]");
    return view && views.includes(view) ? {view,target}:null;
  }
  function show(hash,{focus=false,scroll=true}={}) {
    const result=resolve(hash);
    if(!result)return false;
    const {view,target}=result,changed=active!==view;
    // Stop only videos in the view being left; preserve the original play control.
    if(changed && active) for(const {button,frame} of videoFrames){
      if(frame && active.contains(frame) && frame.querySelector("iframe"))frame.replaceChildren(button);
    }
    // Listing badges must be visible on the landing page, not only on a
    // secondary route. Keep the same original DOM and #resources deep link.
    views.forEach(section=>section.hidden=section!==view && !(view===home && section.id==="resources"));
    active=view;
    syncRetro(view);
    if(title)title.textContent=view.dataset.workspaceView;
    if(category)category.textContent=view.dataset.workspaceGroup;
    links.forEach(link=>{
      if(link.dataset.workspaceLink===view.id){
        link.setAttribute("aria-current","page");
        const group=link.closest("details");if(group)group.open=true;
      }else link.removeAttribute("aria-current");
    });
    closeMenu();
    if(focus){
      const heading=target===view ? view.querySelector("h1,h2") : target;
      if(heading){if(!heading.hasAttribute("tabindex"))heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
    }
    if(scroll){
      if(target===view)window.scrollTo({top:0,behavior:"instant"});
      else requestAnimationFrame(()=>target.scrollIntoView({block:"start",behavior:"instant"}));
    }
    return true;
  }
  document.addEventListener("click",event=>{
    const link=event.target.closest?.('a[href^="#"]');
    if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
    if(!resolve(link.hash))return;
    event.preventDefault();
    if(location.hash!==link.hash)history.pushState(null,"",link.hash);
    show(link.hash,{focus:true});
  });
  window.addEventListener("popstate",()=>show(location.hash));
  window.addEventListener("hashchange",()=>show(location.hash));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&menuOpen){event.preventDefault();closeMenu(true);}
  });
  // Preserve direct links from guides, external bookmarks and the browser's Back button.
  if(!show(location.hash,{scroll:!!location.hash}))show("#overview");
  updateMenu();

  // Retro navigation: section numbers, not radio frequencies.
  const retro=document.getElementById("lmo-retro-panel");
  if(retro){
    const stations=links.map(link=>views.find(view=>view.id===link.dataset.workspaceLink)).filter(Boolean);
    const range=document.getElementById("lmo-tuner-range"),knob=document.getElementById("lmo-tuner-knob");
    const readout=document.getElementById("lmo-tuner-station"),band=document.getElementById("lmo-tuner-band"),counter=document.getElementById("lmo-tuner-counter"),bands=document.getElementById("lmo-tuner-bands");
    const eyeLeft=document.getElementById("lmo-eye-left"),eyeRight=document.getElementById("lmo-eye-right"),percent=document.getElementById("lmo-eye-percent");
    const clock=document.getElementById("lmo-nixie-display"),digits=Array.from(clock.querySelectorAll(".lmo-nx-active"));
    const toolbar=document.querySelector(".lmo-workspace-toolbar");
    if(stations.length>1&&range&&knob&&readout&&band&&counter&&bands&&eyeLeft&&eyeRight&&percent&&digits.length===6){
      const last=stations.length-1;
      range.max=String(last);knob.setAttribute("aria-valuemax",String(stations.length));
      const groupNames={"Explore":"EXPLORE","Library management":"LIBRARY","Audio Inspector":"AUDIO","Playback & conversion":"PLAYBACK","Guides & support":"GUIDES","Access":"ACCESS"};
      const groups=[];
      stations.forEach((view,i)=>{
        const name=view.dataset.workspaceGroup;
        if(!groups.length||groups[groups.length-1].name!==name)groups.push({name,start:i,count:1});
        else groups[groups.length-1].count++;
      });
      groups.forEach(g=>{
        const el=document.createElement("span");el.textContent=groupNames[g.name]||g.name;
        el.style.flex=String(g.count);bands.appendChild(el);
      });
      retro.style.setProperty("--station-count",String(last));
      let selected=0,drag=null,clockTimer=0,progressFrame=0;
      const bound=v=>Math.max(0,Math.min(last,Math.round(v)));
      function renderStation(index){
        selected=bound(index);
        const view=stations[selected],name=view.dataset.workspaceView;
        range.value=String(selected);range.setAttribute("aria-valuetext",name);
        knob.setAttribute("aria-valuenow",String(selected+1));knob.setAttribute("aria-valuetext",name);
        knob.style.setProperty("--tuning-angle",(-135+270*selected/last)+"deg");
        counter.textContent=String(selected+1).padStart(2,"0")+" / "+stations.length;
        readout.textContent=name;band.textContent=groupNames[view.dataset.workspaceGroup]||view.dataset.workspaceGroup;
      }
      function commit(index){
        renderStation(index);
        const view=stations[selected],hash="#"+view.id;
        if(active!==view){
          if(location.hash!==hash)history.pushState(null,"",hash);
          show(hash,{focus:false});
        }
        scheduleProgress();
      }
      function sync(view){
        const i=stations.indexOf(view);if(i>=0)renderStation(i);
        scheduleProgress();
      }
      range.addEventListener("input",()=>renderStation(Number(range.value)));
      range.addEventListener("change",()=>commit(Number(range.value)));
      range.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();commit(Number(range.value));}});
      const angle=e=>{const r=knob.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI;};
      knob.addEventListener("pointerdown",e=>{
        if(e.button!==0||drag)return;
        e.preventDefault();knob.focus({preventScroll:true});knob.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,angle:angle(e),continuous:-135+270*selected/last,start:selected};
      });
      knob.addEventListener("pointermove",e=>{
        if(!drag||drag.id!==e.pointerId)return;
        const a=angle(e);let d=a-drag.angle;if(d>180)d-=360;if(d<-180)d+=360;
        drag.angle=a;drag.continuous=Math.max(-135,Math.min(135,drag.continuous+d));
        renderStation((drag.continuous+135)*last/270);
      });
      knob.addEventListener("pointerup",e=>{
        if(!drag||drag.id!==e.pointerId)return;
        drag=null;commit(selected);
      });
      const cancelDrag=e=>{if(drag&&e.pointerId===drag.id){const start=drag.start;drag=null;renderStation(start);}};
      knob.addEventListener("pointercancel",cancelDrag);knob.addEventListener("lostpointercapture",cancelDrag);
      knob.addEventListener("keydown",e=>{
        let next=selected;
        if(e.key==="ArrowRight"||e.key==="ArrowUp")next++;
        else if(e.key==="ArrowLeft"||e.key==="ArrowDown")next--;
        else if(e.key==="PageUp")next+=5;
        else if(e.key==="PageDown")next-=5;
        else if(e.key==="Home")next=0;
        else if(e.key==="End")next=last;
        else return;
        e.preventDefault();commit(next);
      });
      knob.addEventListener("wheel",e=>{if(document.activeElement!==knob)return;e.preventDefault();commit(selected+(e.deltaY<0?1:-1));},{passive:false});
      // EM84 closes its two phosphor bars as the reader reaches the end.
      // No microphone, audio stream or fabricated signal level.
      function updateProgress(){
        progressFrame=0;
        const sc=document.scrollingElement;
        const total=Math.max(0,sc.scrollHeight-sc.clientHeight);
        const fraction=total>0?Math.max(0,Math.min(1,sc.scrollTop/total)):1;
        const width=12+65*fraction;
        eyeLeft.setAttribute("width",width.toFixed(2));eyeRight.setAttribute("width",width.toFixed(2));eyeRight.setAttribute("x",(187-width).toFixed(2));
        percent.textContent=Math.round(fraction*100)+"%";
      }
      function scheduleProgress(){if(!progressFrame&&!document.hidden)progressFrame=requestAnimationFrame(updateProgress);}
      window.addEventListener("scroll",scheduleProgress,{passive:true});window.addEventListener("resize",scheduleProgress,{passive:true});
      if(typeof ResizeObserver!=="undefined")new ResizeObserver(scheduleProgress).observe(main);
      function updateClock(){
        const now=new Date(),value=[now.getHours(),now.getMinutes(),now.getSeconds()].map(n=>String(n).padStart(2,"0")).join("");
        clock.classList.toggle("lmo-nx-colon-dim",now.getSeconds()%2===1);
        digits.forEach((digit,i)=>{
          if(digit.dataset.value===value[i])return;
          digit.dataset.value=value[i];
          digit.querySelectorAll(".lmo-nx-wire").forEach(wire=>wire.setAttribute("href","#lmo-nx-coil-"+value[i]));
        });
        clock.setAttribute("aria-label","Local time "+value.slice(0,2)+":"+value.slice(2,4)+":"+value.slice(4));
      }
      const clockCompact=matchMedia("(max-width: 900px), (max-width: 950px) and (pointer: coarse)");
      const clockWrap=document.getElementById("lmo-retro-clock");
      const topSlot=document.getElementById("lmo-clock-top-slot"),compactSlot=document.getElementById("lmo-clock-compact-slot");
      const leading=toolbar.querySelector(".lmo-toolbar-leading"),actions=toolbar.querySelector(".lmo-toolbar-actions");
      function placeClock(){
        const style=getComputedStyle(toolbar);
        const available=toolbar.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
        const gap=parseFloat(style.columnGap)||0;
        const minimumLeading=parseFloat(getComputedStyle(leading).minWidth)||160;
        const top=!clockCompact.matches && available>=minimumLeading+actions.getBoundingClientRect().width+220+2*gap;
        const slot=top?topSlot:compactSlot;
        if(clockWrap.parentNode!==slot)slot.appendChild(clockWrap);
        toolbar.classList.toggle("lmo-clock-in-toolbar",top);
        retro.classList.toggle("lmo-clock-in-toolbar",top);
        topSlot.hidden=!top;compactSlot.hidden=top||clockCompact.matches;
        clockWrap.hidden=clockCompact.matches;
      }
      function clockVisibility(){
        placeClock();
        if(clockTimer){clearInterval(clockTimer);clockTimer=0;}
        if(!document.hidden&&!clockCompact.matches){updateClock();clockTimer=setInterval(updateClock,1000);}
      }
      document.addEventListener("visibilitychange",()=>{clockVisibility();scheduleProgress();});
      clockCompact.addEventListener?.("change",clockVisibility);
      window.addEventListener("resize",placeClock,{passive:true});
      if(typeof ResizeObserver!=="undefined"){
        const clockLayoutObserver=new ResizeObserver(placeClock);
        clockLayoutObserver.observe(toolbar);
        clockLayoutObserver.observe(actions);
      }
      window.addEventListener("pagehide",()=>{if(clockTimer)clearInterval(clockTimer);clockTimer=0;});
      window.addEventListener("pageshow",clockVisibility);
      retro.hidden=false;
      const measurePanel=()=>{
        body.style.setProperty("--lmo-toolbar-height",(toolbar?.offsetHeight||100)+"px");
        body.style.setProperty("--lmo-retro-height",retro.offsetHeight+"px");
      };
      measurePanel();
      if(typeof ResizeObserver!=="undefined"){
        const panelObserver=new ResizeObserver(measurePanel);
        panelObserver.observe(retro);if(toolbar)panelObserver.observe(toolbar);
      }
      window.addEventListener("resize",measurePanel,{passive:true});
      syncRetro=sync;sync(active||home);clockVisibility();
      // A physical-style panel switch. Persist only the desktop preference;
      // compact touch layouts keep their normal scrolling radio.
      const operation=document.getElementById("lmo-radio-operation");
      if(operation){
        const capable=matchMedia("(min-width:951px), (min-width:621px) and (pointer:fine)");
        const storageKey="LMO.site.radioOperation.v1";
        let enabled=true;
        try{enabled=localStorage.getItem(storageKey)!=="off"}catch(_){}
        const updateOperation=()=>{
          body.classList.toggle("lmo-radio-off",capable.matches&&!enabled);
          operation.setAttribute("aria-pressed",String(enabled));
          operation.title=enabled?"Switch radio navigation off":"Switch radio navigation on";
          measurePanel();
        };
        operation.hidden=false;
        operation.addEventListener("click",()=>{
          enabled=!enabled;
          try{localStorage.setItem(storageKey,enabled?"on":"off")}catch(_){}
          updateOperation();
        });
        capable.addEventListener?.("change",updateOperation);
        updateOperation();
      }

    }
  }

  // Lamps occupy actual measured unused space, including the hero, demo,
  // and the uneven bottom of the screenshot columns. They never add height.
  const tubeSlots=[];
  const tubeCompact=window.matchMedia("(max-width: 620px), (max-width: 950px) and (pointer: coarse)");
  function addTube(view,host,area,columns,name,gallery=false,header=false){
    const template=document.getElementById("lmo-tube-pattern-"+name);
    if(!template)return;
    const lamp=template.content.firstElementChild.cloneNode(true);
    const prefix="tube-pattern-"+name+"-";
    const unique="tube-gap-"+tubeSlots.length+"-";
    lamp.querySelectorAll("*").forEach(e=>{
      for(const attr of Array.from(e.attributes)){
        if(attr.value.includes(prefix))e.setAttribute(attr.name,attr.value.split(prefix).join(unique));
      }
    });
    lamp.classList.add("lmo-gap-tube");lamp.hidden=true;
    host.classList.add("lmo-tube-gap-host");
    host.appendChild(lamp);
    tubeSlots.push({view,host,area,columns,lamp,gallery,header});
  }
  views.forEach((view,viewIndex)=>{
    Array.from(view.querySelectorAll(".split,.hero-grid,.lmo-demo-layout")).forEach((grid,gridIndex)=>{
      const columns=Array.from(grid.children);
      if(columns.length!==2)return;
      addTube(view,grid,grid,columns,(viewIndex+gridIndex)%2===0?"power":"triode");
    });
    // Full-width introductions often have short text on the left and
    // substantial unused space to its right. Inspect actual text bounds.
    const wrap=view.querySelector(":scope > .wrap");
    if(wrap&&!wrap.matches(".split,.hero-grid,.lmo-demo-layout")){
      const intro=[];
      for(const child of Array.from(wrap.children)){
        if(child.matches("h1,h2,.badge,p.section-lead"))intro.push(child);
        else break;
      }
      if(intro.some(e=>e.matches("h1,h2"))&&intro.some(e=>e.matches("p.section-lead"))){
        addTube(view,wrap,wrap,intro,viewIndex%2===0?"power":"triode",false,true);
      }
    }
  });
  // Keep the lamp outside the multicolumn container so it cannot alter the
  // browser's column balancing, gallery pagination or modal image indices.
  const gallery=document.getElementById("gallery");
  if(gallery&&gallery.parentElement){
    const view=gallery.closest("section[data-workspace-view]");
    if(view)addTube(view,gallery.parentElement,gallery,[],"power",true);
  }
  const tubeButtons=tubeSlots.map(slot=>slot.lamp);
  function headerTextRects(slot){
    // Text ranges include inline links, bold text and wrapped lines.
    // Whole paragraph boxes are conservative; headings use their text
    // rectangles so their unused right-hand space can also be occupied.
    return slot.columns.flatMap(e=>{
      if(e.matches("p,.badge"))return [e.getBoundingClientRect()];
      const range=document.createRange();range.selectNodeContents(e);
      return Array.from(range.getClientRects());
    }).filter(r=>r.width>0&&r.height>0);
  }
  function availableGaps(slot){
    const rect=slot.area.getBoundingClientRect();
    if(rect.width<1||rect.height<1)return [];
    if(slot.header){
      const text=headerTextRects(slot);
      const next=slot.columns[slot.columns.length-1].nextElementSibling;
      if(!next||next===slot.lamp||!text.length)return [];
      const bottom=Math.min(rect.bottom,next.getBoundingClientRect().top-5);
      const tops=[rect.top,...slot.columns.map(e=>e.getBoundingClientRect().top),
        ...text.map(r=>r.bottom+8)];
      const gaps=[];
      for(const top of tops){
        if(bottom-top<112)continue;
        const occupied=text.filter(r=>r.bottom>top&&r.top<bottom);
        const left=Math.max(rect.left,...occupied.map(r=>r.right))+18;
        if(rect.right-left>=94)gaps.push({left,right:rect.right,top,bottom});
      }
      return gaps;
    }
    if(slot.gallery){
      const visibleCards=Array.from(slot.area.querySelectorAll(".shot:not([hidden])"));
      // Only six visible thumbnails (three on phones) are loaded eagerly.
      // A not-yet-loaded image must never be mistaken for an empty area.
      const images=visibleCards.flatMap(card=>Array.from(card.querySelectorAll("img")));
      images.forEach(img=>{if(img.loading!=="eager")img.loading="eager";});
      if(images.some(img=>!img.complete||!img.naturalWidth))return [];
      const cards=visibleCards.map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
      const columns=[];
      for(const card of cards){
        let col=columns.find(c=>Math.abs(c.left-card.left)<2);
        if(!col){col={left:card.left,right:card.right,bottom:card.bottom};columns.push(col);}
        else {col.right=Math.max(col.right,card.right);col.bottom=Math.max(col.bottom,card.bottom);}
      }
      if(columns.length<2)return [];
      return columns.map(c=>({left:c.left,right:c.right,top:c.bottom,bottom:rect.bottom}));
    }
    const a=slot.columns[0].getBoundingClientRect(),b=slot.columns[1].getBoundingClientRect();
    if(a.width<1||b.width<1||a.right>b.left+1||Math.abs(a.top-b.top)>12)return [];
    const shorter=a.bottom<b.bottom?a:b;
    return [{left:shorter.left,right:shorter.right,top:shorter.bottom,bottom:rect.bottom}];
  }
  function layoutTubes(){
    const best=new Map();
    for(const slot of tubeSlots){
      if(slot.view.hidden||tubeCompact.matches)continue;
      for(const gap of availableGaps(slot)){
        const h=gap.bottom-gap.top,w=gap.right-gap.left;
        const width=Math.floor(Math.min(620,w-20,(h-(slot.header?23:30))*.72));
        if(width<(slot.header?72:150))continue;
        const existing=best.get(slot.view);
        if(!existing||width>existing.width)best.set(slot.view,{slot,width,gap});
      }
    }
    for(const slot of tubeSlots){
      const chosen=best.get(slot.view),lamp=slot.lamp;
      if(!chosen||chosen.slot!==slot){lamp.hidden=true;continue;}
      const {width,gap}=chosen;
      const host=slot.host.getBoundingClientRect();
      const height=width*4/3+15;
      lamp.style.width=width+"px";
      lamp.style.left=(gap.left-host.left+(gap.right-gap.left-width)/2)+"px";
      lamp.style.top=(gap.top-host.top+Math.max(8,Math.min(24,(gap.bottom-gap.top-height)/2)))+"px";
      lamp.hidden=false;
      // Final guard against actual browser layout (font changes, fragments,
      // video aspect ratio, mobile rotation, or CSS overrides).
      const box=lamp.getBoundingClientRect();
      const occupied=slot.header?headerTextRects(slot):
        (slot.gallery?Array.from(slot.area.querySelectorAll(".shot:not([hidden])")):slot.columns).map(e=>e.getBoundingClientRect());
      const overlaps=occupied.some(r=>{
        return Math.min(box.right,r.right)-Math.max(box.left,r.left)>1 &&
               Math.min(box.bottom,r.bottom)-Math.max(box.top,r.top)>1;
      });
      if(overlaps||box.left<gap.left-1||box.right>gap.right+1||box.top<gap.top+7||box.bottom>gap.bottom-1)lamp.hidden=true;
    }
  }
  function scheduleTubes(){layoutTubes();}
  if(typeof ResizeObserver!=="undefined"){
    const observer=new ResizeObserver(scheduleTubes);
    tubeSlots.forEach(({area,columns,gallery})=>{
      observer.observe(area);
      columns.forEach(e=>observer.observe(e));
      if(gallery)area.querySelectorAll(".shot").forEach(e=>observer.observe(e));
    });
  }
  const routeObserver=new MutationObserver(scheduleTubes);
  views.forEach(view=>routeObserver.observe(view,{attributes:true,attributeFilter:["hidden"]}));
  if(gallery)gallery.querySelectorAll(".shot").forEach(card=>routeObserver.observe(card,{attributes:true,attributeFilter:["hidden"]}));
  // Gallery pagination can rebalance columns without resizing individual
  // cards. Hide the decoration until the new column geometry is committed.
  const galleryView=gallery?.closest("section");
  if(galleryView)galleryView.addEventListener("click",event=>{
    if(!event.target.closest("#gallery-controls button,#gallery-bottom button"))return;
    tubeSlots.filter(slot=>slot.gallery).forEach(slot=>slot.lamp.hidden=true);
    requestAnimationFrame(()=>requestAnimationFrame(scheduleTubes));
  });

  window.addEventListener("resize",scheduleTubes,{passive:true});
  tubeCompact.addEventListener?.("change",scheduleTubes);
  document.fonts?.ready.then(scheduleTubes);
  main.addEventListener("load",scheduleTubes,true);
  scheduleTubes();
  const tubeStorage="lmo-site-tube-light-v1";
  let tubesOn=true;
  try{tubesOn=localStorage.getItem(tubeStorage)!=="off";}catch(_){}
  const setTubes=(on,save=true)=>{
    tubesOn=on;
    body.classList.toggle("lmo-tubes-off",!on);
    tubeButtons.forEach(button=>{
      button.setAttribute("aria-pressed",String(on));
      button.querySelector(".lmo-tube-status").textContent=on?"ON":"OFF";
    });
    if(save)try{localStorage.setItem(tubeStorage,on?"on":"off");}catch(_){}
  };
  tubeButtons.forEach(button=>button.addEventListener("click",()=>setTubes(!tubesOn)));
  setTubes(tubesOn,false);
  const tubeVisibility=()=>body.classList.toggle("lmo-tubes-inactive",document.hidden);
  document.addEventListener("visibilitychange",tubeVisibility);
  tubeVisibility();

  const knob=document.getElementById("lmo-brightness-knob");
  const knobControl=document.getElementById("lmo-brightness-control");
  const knobValue=document.getElementById("lmo-brightness-value");
  const instrument=document.getElementById("lmo-instrument");
  if (knob && knobControl && knobValue) {
    const storageKey="lmo-site-brightness-v1";
    let level=50;
    try { const saved=localStorage.getItem(storageKey); if(saved!==null && /^\d{1,3}$/.test(saved)) level=Math.max(0,Math.min(100,Number(saved))); } catch (_) {}
    const palette=[
      [[8,9,11],[18,19,22],[51,54,62]],
      [[12,13,17],[27,28,33],[59,62,70]],
      [[12,13,17],[26,27,32],[56,59,67]],
      [[45,47,52],[56,58,64],[96,99,109]]
    ];
    const toneKey="lmo-site-tone-v1";
    const presets={
      original:{h:205,s:17,l:78,temp:0,ink:[235,238,241],paper:[201,211,219]},
      classic:{h:42,s:60,l:71,temp:0,ink:[241,240,233],paper:[255,220,154]},
      glass:{h:211,s:70,l:78,temp:-1,ink:[228,239,250],paper:[178,224,247]}
    };
    const tone={preset:"classic",low:0,mid:0,high:0};
    const bound=v=>Math.max(-100,Math.min(100,Math.round(v/5)*5));
    try{
      const saved=JSON.parse(localStorage.getItem(toneKey)||"null");
      if(saved&&Object.prototype.hasOwnProperty.call(presets,saved.preset)){
        tone.preset=saved.preset;
        for(const k of ["low","mid","high"])if(typeof saved[k]==="number"&&Number.isFinite(saved[k]))tone[k]=bound(saved[k]);
      }
    }catch(_){}
    const eq=document.getElementById("lmo-tone-eq");
    const faders=["low","mid","high"].map(k=>({k,input:document.getElementById("lmo-tone-"+k),output:document.getElementById("lmo-tone-"+k+"-value")}));
    const color=(h,s,l)=>"hsl("+h+" "+s+"% "+l+"%)";
    const rgb=a=>"rgb("+a.map(v=>Math.round(Math.max(0,Math.min(255,v)))).join(",")+")";
    const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
    function applyTone(){
      body.style.setProperty("--tube-light-level",String(.38+.62*level/100));
      const p=presets[tone.preset],t=level/50;
      const low=tone.low/100,mid=tone.mid/100,high=tone.high/100;
      const warm=low*12+p.temp*5;
      const names=["--studio-bg","--studio-surface","--studio-sidebar","--studio-border"];
      palette.forEach((stops,i)=>{
        const base=t<=1?lerp(stops[0],stops[1],t):lerp(stops[1],stops[2],t-1);
        body.style.setProperty(names[i],rgb([base[0]+warm,base[1]+warm*.15,base[2]-warm]));
      });
      const hue=(p.h+mid*100+360)%360;
      body.style.setProperty("--tone-accent",color(hue,p.s,tone.mid===0?p.l:Math.max(76,p.l)));
      body.style.setProperty("--tone-accent-soft",color(hue,Math.max(12,p.s*.75),Math.max(80,p.l+8)));
      body.style.setProperty("--tone-ink",rgb(lerp(p.ink,high<0?[205,229,255]:[255,225,190],Math.abs(high))));
      body.style.setProperty("--tone-link",color((hue+high*24+360)%360,Math.max(22,p.s*.8),Math.max(80,p.l+9)));
      body.style.setProperty("--tone-active",color(hue,Math.min(34,p.s*.48),26));
      body.style.setProperty("--tone-muted",rgb(lerp([184,185,191],high<0?[181,202,226]:[220,194,167],Math.abs(high)*.65)));
      if(instrument){
        const n=level/100;
        const paper=lerp(p.paper,mid<0?[246,167,141]:[162,231,196],Math.abs(mid)*.65);
        instrument.style.setProperty("--meter-paper",rgb(lerp(paper.map(v=>v*.60),paper,n)));
        instrument.style.setProperty("--meter-glow","hsl("+hue+" 80% 62% / "+(0.03+n*.42).toFixed(3)+")");
      }
    }
    function updateTone(save=true){
      if(eq){
        eq.querySelectorAll("[data-tone-preset]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.tonePreset===tone.preset)));
        faders.forEach(({k,input,output})=>{
          if(input)input.value=String(tone[k]);
          if(output)output.value=(tone[k]>0?"+":"")+tone[k];
        });
      }
      applyTone();
      if(save)try{localStorage.setItem(toneKey,JSON.stringify(tone));}catch(_){}
    }
    const setLevel=(v,save=true)=>{
      level=Math.round(Math.max(0,Math.min(100,v)));
      applyTone();
      knob.style.setProperty("--knob-angle",(level*2.7-135)+"deg");
      knob.setAttribute("aria-valuenow",String(level));
      knob.setAttribute("aria-valuetext",level+" percent");
      knobValue.value=level+"%";
      if(save)try{localStorage.setItem(storageKey,String(level));}catch(_){}
    };
    let pointer=null,lastAngle=0,continuous=0;
    const angle=e=>{const r=knob.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI;};
    knob.addEventListener("pointerdown",e=>{
      if(pointer!==null||e.button!==0)return;
      e.preventDefault();knob.focus({preventScroll:true});
      pointer=e.pointerId;knob.setPointerCapture(pointer);lastAngle=angle(e);
      const r=knob.getBoundingClientRect();
      const distance=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
      if(distance>r.width*.20){continuous=Math.max(-135,Math.min(135,lastAngle));setLevel((continuous+135)/2.7,false);}
      else continuous=level*2.7-135;
    });
    knob.addEventListener("pointermove",e=>{
      if(e.pointerId!==pointer)return;
      const a=angle(e);let d=a-lastAngle;if(d>180)d-=360;if(d< -180)d+=360;
      continuous=Math.max(-135,Math.min(135,continuous+d));lastAngle=a;setLevel((continuous+135)/2.7,false);
    });
    const finish=e=>{if(e.pointerId!==pointer)return;pointer=null;setLevel(level);};
    knob.addEventListener("pointerup",finish);knob.addEventListener("pointercancel",finish);knob.addEventListener("lostpointercapture",finish);
    knob.addEventListener("dblclick",()=>setLevel(50));
    knob.addEventListener("keydown",e=>{
      let v=level;
      if(e.key==="ArrowUp"||e.key==="ArrowRight")v+=5;
      else if(e.key==="ArrowDown"||e.key==="ArrowLeft")v-=5;
      else if(e.key==="PageUp")v+=20;else if(e.key==="PageDown")v-=20;
      else if(e.key==="Home")v=0;else if(e.key==="End")v=100;else return;
      e.preventDefault();setLevel(v);
    });
    knob.addEventListener("wheel",e=>{if(document.activeElement!==knob)return;e.preventDefault();setLevel(level+(e.deltaY<0?5:-5));},{passive:false});
    if(eq){
      eq.querySelectorAll("[data-tone-preset]").forEach(button=>button.addEventListener("click",()=>{
        tone.preset=button.dataset.tonePreset;tone.low=tone.mid=tone.high=0;updateTone();
      }));
      faders.forEach(({k,input})=>input?.addEventListener("input",()=>{tone[k]=bound(Number(input.value));updateTone();}));
      document.getElementById("lmo-tone-reset")?.addEventListener("click",()=>{
        tone.preset="classic";tone.low=tone.mid=tone.high=0;setLevel(50);updateTone();
      });
      updateTone(false);eq.hidden=false;
    }
    setLevel(level,false);knobControl.hidden=false;
    if(instrument){
      instrument.hidden=false;
      const compact = window.matchMedia("(max-width: 620px), (max-width: 950px) and (pointer: coarse)");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const mobileSlot = document.getElementById("lmo-mobile-brightness-slot");
      const eqCompact=window.matchMedia("(max-width: 1200px)");
      const meterButtons=Array.from(instrument.querySelectorAll("[data-meter-mode]"));
      const meterKey="lmo-site-meter-mode-v1";
      let meterMode="vu";
      try{const saved=localStorage.getItem(meterKey);if(["vu","peak","off"].includes(saved))meterMode=saved;}catch(_){}
      const motion=()=>instrument.classList.toggle("lmo-vu-playing",meterMode!=="off" && !compact.matches && !document.hidden && !reduced.matches);
      const needles=Array.from(instrument.querySelectorAll(".lmo-vu-needle"));
      let meterRelease=[];
      function setMeterMode(value,save=true){
        if(!["vu","peak","off"].includes(value))return;
        if(value===meterMode && save)return;
        // Sample each needle before removing its running CSS animation.
        const release=value==="off" && meterMode!=="off" &&
          instrument.classList.contains("lmo-vu-playing") &&
          !reduced.matches && !compact.matches && !document.hidden;
        const positions=release?needles.map(needle=>getComputedStyle(needle).transform):[];
        meterRelease.forEach(animation=>animation.cancel());
        meterRelease=[];
        meterMode=value;instrument.dataset.meterMode=value;
        meterButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.meterMode===value)));
        instrument.querySelector(".lmo-vu-bank")?.setAttribute("aria-label",value==="off"?"Analogue meters stopped. No audio is measured.":"Simulated "+(value==="vu"?"VU":"peak")+" meter movement. No audio is measured.");
        motion();
        if(release){
          meterRelease=needles.map((needle,index)=>{
            const animation=needle.animate(
              [{transform:positions[index]},{transform:"rotate(-54deg)"}],
              {duration:850,easing:"cubic-bezier(0.16,0.65,0.32,1)"}
            );
            return animation;
          });
        }
        if(save)try{localStorage.setItem(meterKey,value);}catch(_){}
      }
      meterButtons.forEach(button=>button.addEventListener("click",()=>setMeterMode(button.dataset.meterMode)));
      setMeterMode(meterMode,false);
      const adaptInstrument=()=>{
        if (compact.matches && mobileSlot) {
          mobileSlot.appendChild(knobControl);
          mobileSlot.hidden=false;
          instrument.hidden=true;
        } else {
          instrument.appendChild(knobControl);
          if (mobileSlot) mobileSlot.hidden=true;
          instrument.hidden=false;
        }
        if(eq && mobileSlot){
          if(compact.matches || eqCompact.matches){mobileSlot.appendChild(eq);mobileSlot.hidden=false;}
          else instrument.appendChild(eq);
        }
        motion();
      };
      document.addEventListener("visibilitychange",motion);
      reduced.addEventListener?.("change",()=>{if(reduced.matches){meterRelease.forEach(animation=>animation.cancel());meterRelease=[];}motion();});
      compact.addEventListener?.("change",adaptInstrument);
      eqCompact.addEventListener?.("change",adaptInstrument);
      adaptInstrument();
    }
  }
})();
