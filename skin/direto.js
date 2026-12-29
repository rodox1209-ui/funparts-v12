/* MENU DIRETO (29/12/2026, pedido do Rodolfo): nos menus em que o clique ja e' a
   escolha, o clique leva direto para a proxima tela, sem precisar do botao de
   baixo. Vale para celular e computador.
     Tipo:    Quadros para LEGO, Quadros para Miniaturas, Displays / Redomas
     Modelo:  o modelo do LEGO, depois de escolhida a marca
     Produto: "Eu ja tenho a miniatura" (com o aviso logo abaixo)
   As telas em que o cliente combina opcoes (medida, fundo, moldura, LED,
   alto-relevo) continuam com o botao. A escolha em si segue sendo feita pelo
   onclick de sempre: aqui so se avanca a etapa, depois dele.
   Clique feito pelo proprio site (marca que ja abre com o 1o modelo marcado,
   links diretos, editar item do carrinho) nao passa por aqui. */
(function(){
  var DEST=[['#step-0 .tcard',1],['#legoModels .mrow',2],['#step-2 #mOwnCard',3]];
  var solta=0;
  /* quem passou pelas redomas e voltou para o LEGO via o subtitulo das redomas:
     guardo o texto original da etapa e devolvo ao escolher LEGO */
  var sub=document.getElementById('step1Sub'), subLego=sub?sub.textContent:'';
  /* o segundo clique de quem clica duas vezes nao pode cair na tela nova */
  document.addEventListener('click',function(e){
    if(e.isTrusted&&Date.now()<solta){ e.stopPropagation(); e.preventDefault(); }
  },true);
  document.addEventListener('click',function(e){
    try{
      if(!e.isTrusted||!e.target||!e.target.closest) return;
      for(var i=0;i<DEST.length;i++){
        var c=e.target.closest(DEST[i][0]);
        if(!c) continue;
        if(typeof window.goStep==='function'){ 
          solta=Date.now()+400;
          if(c.id==='tLego'&&sub&&subLego) sub.textContent=subLego;
          window.goStep(DEST[i][1]);
        }
        return;
      }
    }catch(err){}
  });
})();
/* VALOR COMECA EM ZERO (29/12/2026): a regra esta no app_1.js (_valorTela, junto
   do calcPrice). Aqui so se pede para refazer o total quando a tela muda. */
(function(){
  if(typeof window.calcPrice!=='function'||typeof window._mostraTotal!=='function') return;
  ['goStep','selMiniChoice','selApenasCaminho','backToMiniChoice'].forEach(function(nome){
    var o=window[nome]; if(typeof o!=='function') return;
    window[nome]=function(){ var r=o.apply(this,arguments); try{ window.calcPrice(); }catch(e){} return r; };
  });
  /* formularios das redomas (miniatura abstrata, Funko, sob medida) */
  var et=document.getElementById('step-1'), vez=0;
  if(et&&window.MutationObserver) new MutationObserver(function(){
    if(vez) return; vez=setTimeout(function(){ vez=0; try{ window._mostraTotal(); }catch(e){} },30);
  }).observe(et,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['style','class']});
})();
/* AMOSTRA DO ACRILICO BRILHO UV (29/12/2026, escolha do Rodolfo): no LEGO a faixa
   mostra a arte do carro escolhido, e segue o layout que o cliente marcar.
   Modelo sem arte propria e quadros para miniaturas ficam com a amostra neutra,
   que e' o padrao do estudio.css. So troca a figura: nada da escolha muda. */
(function(){
  var ped='';
  function arte(){
    if(typeof S==='undefined'||!S||S.tipo!=='lego'||!S.legoModel) return '';
    var db=(typeof LEGO_FUNDOS_DB!=='undefined'&&LEGO_FUNDOS_DB&&LEGO_FUNDOS_DB[S.legoModel])||{};
    var fx=(typeof MODEL_FUNDO_LAYOUTS!=='undefined'&&MODEL_FUNDO_LAYOUTS[S.legoModel])||{};
    var l=(db.brilho&&db.brilho.length)?db.brilho.map(function(e){return _fotoUrl(e.img);})
        :(fx['f-uv']||[]).map(function(e){return e.preview;});
    if(S.fundo==='f-uv'&&l.indexOf(S.fundoLayoutPreview)>=0) return S.fundoLayoutPreview;
    return l[0]||'';
  }
  function pinta(){
    try{
      var u=document.querySelector('#step-4 .sw-uv'); if(!u) return;
      var a=arte(); if(a===ped) return; ped=a;
      if(!a){ u.classList.remove('com-arte'); return; }
      /* so troca depois de a foto chegar; se ela falhar, fica a neutra */
      var i=new Image();
      i.onload=function(){ if(ped!==a) return; u.style.setProperty('--arte','url("'+i.src+'")'); u.classList.add('com-arte'); };
      i.onerror=function(){ if(ped===a){ ped=''; u.classList.remove('com-arte'); } };
      i.src=a;
    }catch(e){}
  }
  ['goStep','selFundo','selLegoModel','renderFundoLayouts'].forEach(function(nome){
    var o=window[nome]; if(typeof o!=='function') return;
    window[nome]=function(){ var r=o.apply(this,arguments); pinta(); return r; };
  });
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('#fundoLayoutOpts .layout-row')) pinta();
  });
})();
