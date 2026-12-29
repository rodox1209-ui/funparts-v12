/* SO TESTE (branch opcoes-uv): ?uv=1&carro=Red Bull F1&marca=Formula 1. Teclas 1 2 3 trocam a opcao; f r m trocam o carro. */
(function(){
 var q=new URLSearchParams(location.search), op=q.get('uv'), carro=q.get('carro')||'Red Bull F1'; if(!op) return;
 try{ if(localStorage.getItem('fp_lang')!=='pt'||localStorage.getItem('fp_region')!=='BR'){ localStorage.setItem('fp_lang','pt');localStorage.setItem('fp_region','BR');localStorage.setItem('fp_region_auto','0');location.reload();return; } }catch(e){}
 function art(n,t,i){var f=LEGO_FUNDOS_DB&&LEGO_FUNDOS_DB[n];f=f&&f[t];return f&&f[i||0]?_fotoUrl(f[i||0].img):'';}
 function pinta(){
  document.documentElement.setAttribute('data-uv',op);
  var u=document.querySelector('.sw-uv'); u.innerHTML='';
  if(op==='1') u.style.setProperty('--arte','url("'+(S.fundo==='f-uv'&&S.fundoLayoutPreview||art(carro,'brilho'))+'")');
  if(op==='3') u.innerHTML=[['Red Bull F1',0],['McLaren F1 MCL35',1],['Lamborghini Sian',0],['Mercedes W14',0],['Ferrari SF24 F1',0],['Porsche GT3rs',0]].map(function(m){return '<i style="background-image:url(&quot;'+art(m[0],'brilho',m[1])+'&quot;)"></i>';}).join('');
 }
 function abre(){
  goStep(1);
  setTimeout(function(){
   document.querySelector('.bcard').click();
   setTimeout(function(){
    var r=[].find.call(document.querySelectorAll('#legoModels .mrow'),function(x){return x.firstElementChild.textContent.trim()===carro;}); if(r) r.click();
    goStep(3); goStep(4);
    document.querySelector('#step-4 .ocard[onclick*="f-uv"]').click();
    pinta();
    if(innerWidth<=720) setTimeout(function(){ document.querySelector('#step-4').scrollIntoView(); scrollBy(0,-150); },900);
   },500);
  },500);
 }
 document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('.layout-row')) setTimeout(pinta,0); });
 document.addEventListener('keydown',function(e){
  if('123'.indexOf(e.key)>=0){ op=e.key; pinta(); }
  var c={f:'Ferrari SF24 F1',r:'Red Bull F1',m:'McLaren F1 MCL39'}[e.key]; if(c){ carro=c; abre(); }
 });
 var n=0,iv=setInterval(function(){
  if(++n>80) return clearInterval(iv);
  if(typeof LEGO_FUNDOS_DB==='undefined'||!LEGO_FUNDOS_DB) return; clearInterval(iv);
  document.getElementById('tLego').click(); abre();
 },250);
})();
