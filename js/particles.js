export function burstConfetti(x, y, colors=['#ff2d6f','#ffc857','#7ab8ff','#ffd1e8','#fff']){
  for(let i=0;i<40;i++){
    const el=document.createElement('div');
    el.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:9999;width:8px;height:8px;pointer-events:none;background:${colors[i%colors.length]};border-radius:2px`;
    document.body.appendChild(el);
    const a=(Math.PI*2*i)/40+Math.random()*0.3, v=4+Math.random()*6, dx=Math.cos(a)*v*20, dy=Math.sin(a)*v*20+100;
    el.animate([{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${Math.random()*720-360}deg)`,opacity:0}],{duration:1200+Math.random()*400,easing:'cubic-bezier(.2,.9,.3,1.2)'});
    setTimeout(()=>el.remove(),1800);
  }
}
export function burstHearts(x, y){
  for(let i=0;i<30;i++){
    const el=document.createElement('div');
    el.textContent='❤';
    el.style.cssText=`position:fixed;left:${x}px;top:${y}px;z-index:9999;font-size:${12+Math.random()*18}px;pointer-events:none;color:#ff2d6f`;
    document.body.appendChild(el);
    const a=-Math.PI/2+(Math.random()-0.5)*1.6, v=3+Math.random()*5, dx=Math.cos(a)*v*30, dy=Math.sin(a)*v*30;
    el.animate([{transform:'translate(0,0) scale(0.5)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(1.2)`,opacity:0}],{duration:1400+Math.random()*400,easing:'cubic-bezier(.2,.9,.3,1.2)'});
    setTimeout(()=>el.remove(),2000);
  }
}
