/* SO TESTE (branch opcoes-uv): ?carro=Red Bull F1&marca=Formula 1&uv=1|2|3 abre a etapa Fundo com a opcao de amostra. */
(function(){
 var q=new URLSearchParams(location.search), op=q.get('uv'), carro=q.get('carro'), marca=q.get('marca'); if(!op) return;
 try{ if(localStorage.getItem('fp_lang')!=='pt'||localStorage.getItem('fp_region')!=='BR'){ localStorage.setItem('fp_lang','pt');localStorage.setItem('fp_region','BR');localStorage.setItem('fp_region_auto','0');location.reload();return; } }catch(e){}
 document.documentElement.setAttribute('data-uv',op);
 function art(n,t,i){var f=LEGO_FUNDOS_DB&&LEGO_FUNDOS_DB[n];f=f&&f[t];return f&&f[i||0]?_fotoUrl(f[i||0].img):'';}
 var n=0,iv=setInterval(function(){
  if(++n>80) return clearInterval(iv);
  if(typeof LEGO_FUNDOS_DB==='undefined'||!LEGO_FUNDOS_DB) return; clearInterval(iv);
  document.getElementById('tLego').click(); goStep(1);
  setTimeout(function(){
   var c=[].find.call(document.querySelectorAll('#legoBrands .bcard, #step-1 .bcard'),function(x){return x.textContent.trim()===marca;}); if(c) c.click();
   setTimeout(function(){
    var r=[].find.call(document.querySelectorAll('#legoModels .mrow'),function(x){return x.textContent.indexOf(carro)===0||x.firstElementChild.textContent.trim()===carro;}); if(r) r.click();
    goStep(3); goStep(4);
    if(q.get('sel')) document.querySelector('#step-4 .ocard[onclick*="'+q.get('sel')+'"]').click();
    var u=document.querySelector('.sw-uv');
    if(op==='1') u.style.setProperty('--arte','url("'+art(carro,'brilho',+q.get('i')||0)+'")');
    if(op==='3'){ u.innerHTML=[['Ferrari SF24 F1',0],['Mercedes W14',0],['McLaren F1 MCL35',1],['Red Bull F1',0],['Lamborghini Sian',0],['Porsche GT3rs',0]].map(function(m){return '<i style="background-image:url(&quot;'+art(m[0],'brilho',m[1])+'&quot;)"></i>';}).join(''); }
    if(innerWidth<=720) setTimeout(function(){ document.querySelector('#step-4').scrollIntoView(); scrollBy(0,-150); },1500);
   },700);
  },700);
 },250);
})();
