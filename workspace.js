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
    const mix=(a,b,t)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(",")+")";
    const setLevel=(v,save=true)=>{
      level=Math.round(Math.max(0,Math.min(100,v)));
      const t=level/50, names=["--studio-bg","--studio-surface","--studio-sidebar","--studio-border"];
      palette.forEach((p,i)=>body.style.setProperty(names[i],t<=1?mix(p[0],p[1],t):mix(p[1],p[2],t-1)));
      if(instrument){
        const n=level/100;
        instrument.style.setProperty("--meter-paper",mix([153,125,79],[255,220,154],n));
        instrument.style.setProperty("--meter-glow","rgba(255,176,64,"+(0.03+n*.42).toFixed(3)+")");
      }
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
    setLevel(level,false);knobControl.hidden=false;
    if(instrument){
      instrument.hidden=false;
      const compact = window.matchMedia("(max-width: 620px), (max-width: 950px) and (pointer: coarse)");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      const mobileSlot = document.getElementById("lmo-mobile-brightness-slot");
      const motion=()=>instrument.classList.toggle("lmo-vu-playing",!compact.matches && !document.hidden && !reduced.matches);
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
        motion();
      };
      document.addEventListener("visibilitychange",motion);
      reduced.addEventListener?.("change",motion);
      compact.addEventListener?.("change",adaptInstrument);
      adaptInstrument();
    }
  }
})();
