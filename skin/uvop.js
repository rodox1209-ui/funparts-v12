/* SO TESTE (branch opcoes-uv): ?ir=1&carro=Red Bull F1&fundo=f-uv&lay=1 abre direto na etapa Fundo. */
(function(){
 var q=new URLSearchParams(location.search); if(!q.get('ir')) return;
 var carro=q.get('carro'), fundo=q.get('fundo')||'f-uv', lay=q.get('lay');
 try{ if(localStorage.getItem('fp_lang')!=='pt'||localStorage.getItem('fp_region')!=='BR'){ localStorage.setItem('fp_lang','pt');localStorage.setItem('fp_region','BR');localStorage.setItem('fp_region_auto','0');location.reload();return; } }catch(e){}
 function espera(f,g,n){n=n||0;if(f())return g();if(n<100)setTimeout(function(){espera(f,g,n+1);},100);}
 espera(function(){return typeof LEGO_FUNDOS_DB!=='undefined'&&LEGO_FUNDOS_DB;},function(){
  if(q.get('ir')==='mini'){ document.getElementById('tMini').click(); goStep(3); goStep(4); }
  else{ document.getElementById('tLego').click(); goStep(1); }
  setTimeout(function(){
   var bs=[].slice.call(document.querySelectorAll('.bcard')),i=0;
   (function prox(){
    if(q.get('ir')==='mini') return fim();
    if(i>=bs.length) return; bs=[].slice.call(document.querySelectorAll('.bcard')); bs[i++].click();
    setTimeout(function(){
     var r=[].find.call(document.querySelectorAll('#legoModels .mrow'),function(x){return x.firstElementChild.textContent.trim()===carro;});
     if(!r) return prox(); r.click(); goStep(3); goStep(4); fim();
    },60);
   })();
   function fim(){
    var c=document.querySelector('#step-4 .ocard[onclick*="'+fundo+'"]'); if(c) c.click();
    if(lay){ var l=document.querySelectorAll('#fundoLayoutOpts .layout-row')[+lay]; if(l) l.click(); }
    if(innerWidth<=720) setTimeout(function(){ document.querySelector('#step-4').scrollIntoView(); scrollBy(0,-150); },900);
   }
  },500);
 });
})();
