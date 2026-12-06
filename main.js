// Inicia o site (precisa ser o ULTIMO script)
applyST();drawST();drawBots();
boot();

/* menus animados: indicador deslizante, ondas ao tocar e vibração no erro do login */
(function(){const nv=$("nav"),ind=()=>{const a=nv.querySelector("a.on"),i=nv.querySelector(".nvi");if(!a||!i||innerWidth<=700)return;i.style.opacity=1;i.style.height=a.offsetHeight+"px";i.style.transform=`translateY(${a.offsetTop}px)`};
 addEventListener("hashchange",()=>setTimeout(ind,0));addEventListener("resize",ind);new MutationObserver(ind).observe(nv,{subtree:true,attributes:true,attributeFilter:["class"]});setTimeout(ind,300);
 document.addEventListener("pointerdown",e=>{const t=e.target.closest(".btn,.tile,.bot,#nav a,.ps,.swb,.tabs button");if(!t)return;const r=t.getBoundingClientRect(),s=E("span","rpl"),d=Math.max(r.width,r.height)*2;s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;t.append(s);setTimeout(()=>s.remove(),650)});
 const m=$("amsg"),fc=document.querySelector(".af .fc");new MutationObserver(()=>{if(m.textContent&&m.textContent!="Aguarde…"){fc.classList.remove("shk");void fc.offsetWidth;fc.classList.add("shk")}}).observe(m,{childList:true,characterData:true,subtree:true})})();
