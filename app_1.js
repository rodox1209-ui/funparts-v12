
// NULL-SAFE
function setEl(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
function setStyle(id,p,v){var e=document.getElementById(id);if(e)e.style[p]=v;}

// V2 JS

// Ã¢ÂÂÃ¢ÂÂ CATÃÂLOGO LEGO Ã¢ÂÂÃ¢ÂÂ
const LEGO_CATALOG = {
  'Formula 1': [
    {name:'Ferrari SF24 F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Red Bull F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'McLaren F1 MCL35',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'McLaren F1 MCL39',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Aston Martin F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Alfa Romeo F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Stake Sauber F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Renault F1',dim:'49ÃÂ49cm',scale:'1:13',f1:true},
    {name:'Toleman F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'McLaren MP4/4 Senna',dim:'49ÃÂ49cm',scale:'1:13',f1:true},
    {name:'Mini F1 Speed Champions',dim:'49ÃÂ49cm',scale:'1:13',f1:true},
  ],
  'Ferrari': [
    {name:'Ferrari Daytona SP3',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Ferrari 488 GTE',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Ferrari SF24 F1',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
  ],
  'McLaren': [
    {name:'McLaren P1',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'McLaren GTR',dim:'49ÃÂ49cm',scale:'1:13',f1:false},
    {name:'McLaren MP4/4 Senna',dim:'49ÃÂ49cm',scale:'1:13',f1:true},
    {name:'McLaren F1 MCL35',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'McLaren F1 MCL39',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
  ],
  'Porsche': [
    {name:'Porsche 911 RSR',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Porsche GT3rs',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Porsche 911 Targa 1970',dim:'49ÃÂ49cm',scale:'1:13',f1:false},
  ],
  'Lamborghini': [
    {name:'Lamborghini Sian',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Mercedes': [
    {name:'Mercedes W14',dim:'53ÃÂ83cm',scale:'1:8',f1:true},
    {name:'Mercedes AMG One',dim:'49ÃÂ49cm',scale:'1:13',f1:false},
  ],
  'Bugatti': [
    {name:'Bugatti Chiron',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'BMW': [
    {name:'BMW 1000RR',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'BMW GS 1250',dim:'83ÃÂ53cm',scale:'1:8',f1:false},
  ],
  'Ford': [
    {name:'Ford GT',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Ford Raptor',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Ford Mustang GT 1960',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Dodge': [
    {name:'Dodge Charger R/T',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Nissan': [
    {name:'Nissan GTR Skyline',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Land Rover': [
    {name:'Land Rover Defender',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Motos': [
    {name:'Ducati',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'Yamaha MT-10',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'BMW 1000RR',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'BMW GS 1250',dim:'49ÃÂ49cm',scale:'1:13',f1:false},
  ],
  'Filmes': [
    {name:'DeLorean Ã¢ÂÂ De Volta para o Futuro',dim:'49ÃÂ49cm',scale:'1:13',f1:false},
    {name:'Ecto-01 Ghostbusters',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
    {name:'X-Wing Star Wars',dim:'53ÃÂ83cm',scale:'1:8',f1:false},
  ],
  'Outros': [
    {name:'TraÃÂ§ado de Interlagos',dim:'53ÃÂ83cm',scale:'Ã¢ÂÂ',f1:false},
    {name:'Concorde Airbus',dim:'63ÃÂ128cm',scale:'Ã¢ÂÂ',f1:false},
  ],
};

const MINI_SIZES = [
  {id:'1043',label:'25 ÃÂ 35 cm',scale:'1:43',base:459},
  {id:'2449',label:'49 ÃÂ 49 cm',scale:'1:24',base:1290},
  {id:'1849',label:'49 ÃÂ 49 cm',scale:'1:18',base:1490},
  {id:'1866',label:'40 ÃÂ 66,5 cm',scale:'1:18',base:1990},
  {id:'1266',label:'40 ÃÂ 66,5 cm',scale:'1:12',base:2490},
];

// Ã¢ÂÂÃ¢ÂÂ STATE Ã¢ÂÂÃ¢ÂÂ
const S = {
  tipo:'lego', legoBrand:'Formula 1', legoModel:null, legoF1:true, legoDim:'53ÃÂ83cm',
  miniBrand:'Ferrari', miniModel:'', miniSize:'4066', miniDim:'40 ÃÂ 66,5 cm',
  miniOpt:'own', disp:'exist', customs:[], customExtra:0,
  moldura:'m-laca', molduraLbl:'Laca Preto',
  fundo:'f-carbono', fundoLbl:'Fibra de Carbono (Vinil)', fundoLayout:'Revestimento do fundo com vinil texturizado de fibra de carbono', uvColor:'#FF2200',
  led:false, ledFio:'sem', ledTipo:'rgb', ledPrice:199, relTL:'#fff', relBR:'#d5040f',
  relOpts:[], relOptsExtra:0,
  _total:0,
};

// Ã¢ÂÂÃ¢ÂÂ INICIAR NOVA PERSONALIZAÃÂÃÂO Ã¢ÂÂÃ¢ÂÂ
// Zera 100% da personalizaÃÂ§ÃÂ£o atual (o estado S ÃÂ© reconstruÃÂ­do do zero no load)
// e volta para a etapa TIPO. O carrinho fica salvo no localStorage
// (funparts_cart_v1) e ÃÂ© recarregado no init, entÃÂ£o os itens sÃÂ£o preservados.
function iniciarNovaPersonalizacao(){
  /* 26/10/2026: com o link do produto na barra, recarregar abriria o MESMO produto */
  try{ _fpUrlVolta(); }catch(e){}
  try{ location.reload(); }
  catch(e){ location.href = location.pathname + location.search; }
}

// Ã¢ÂÂÃ¢ÂÂ NAVEGAÃÂÃÂO Ã¢ÂÂÃ¢ÂÂ
function showAiPopup(title,body){var defT='FanÃÂ¡tico, vocÃÂª estÃÂ¡ prestes a criar<br>um quadro exclusivo!';var defB='Aguarde, estamos gerando a imagem da sua miniatura em alta resoluÃÂ§ÃÂ£o.';var p=document.getElementById('aiLoadingPopup');if(!p)return;var t=document.getElementById('aiPopupTitle');var b=document.getElementById('aiPopupBody');if(t)t.innerHTML=title||defT;if(b)b.innerHTML=body||defB;p.style.display='flex';_aiProgStart(22);}
function hideAiPopup(){var p=document.getElementById('aiLoadingPopup');_aiProgFinish();if(p)setTimeout(function(){p.style.display='none';},320);}

// Ã¢ÂÂÃ¢ÂÂ Barra de progresso da geraÃÂ§ÃÂ£o por IA Ã¢ÂÂÃ¢ÂÂ
// Estimativa: a API nao envia progresso real, entao usamos uma curva calibrada pelo tempo medio
// medido (~19s em quality medium). A barra desacelera e trava em 95% ate a imagem chegar de fato.
var _aiProgTimer=null;
var _AI_STAGES=[[0,'Preparando o pedidoÃ¢ÂÂ¦'],[14,'Analisando marca e modeloÃ¢ÂÂ¦'],[34,'Modelando a carroceriaÃ¢ÂÂ¦'],[56,'Aplicando pintura e reflexosÃ¢ÂÂ¦'],[76,'Ajustando iluminaÃÂ§ÃÂ£oÃ¢ÂÂ¦'],[90,'Finalizando os detalhesÃ¢ÂÂ¦']];
function _aiStageTxt(p){var t=_AI_STAGES[0][1];for(var i=0;i<_AI_STAGES.length;i++){if(p>=_AI_STAGES[i][0])t=_AI_STAGES[i][1];}return t;}
function _aiProgStart(estSec){
  var bar=document.getElementById('aiProgBar');
  if(!bar)return;
  var pct=document.getElementById('aiProgPct'), st=document.getElementById('aiProgStage');
  clearInterval(_aiProgTimer);
  bar.style.transition='width .35s ease'; bar.style.width='0%';
  if(pct)pct.textContent='0%';
  if(st)st.textContent=_AI_STAGES[0][1];
  var t0=Date.now(), est=(estSec||19)*1000;
  _aiProgTimer=setInterval(function(){
    var p=95*(1-Math.exp(-2.2*(Date.now()-t0)/est));
    if(p>95)p=95;
    bar.style.width=p.toFixed(1)+'%';
    if(pct)pct.textContent=Math.round(p)+'%';
    if(st)st.textContent=_aiStageTxt(p);
  },200);
}
function _aiProgFinish(){
  clearInterval(_aiProgTimer);
  var bar=document.getElementById('aiProgBar'), pct=document.getElementById('aiProgPct'), st=document.getElementById('aiProgStage');
  if(bar)bar.style.width='100%';
  if(pct)pct.textContent='100%';
  if(st)st.textContent='Pronto!';
}
/* REPINTAR A ETAPA AO CHEGAR NELA -- ESTA E' A CORRECAO PRINCIPAL

   O site pintava cada tela no caminho de IDA: quem desenha a lista de linhas
   da redoma e' o clique no card da categoria; quem desenha a ficha do produto
   e' o clique no produto. O goStep, que e' o que troca de etapa, so trocava a
   aba ativa -- nao repintava nada.
   Enquanto o Voltar do desktop era um botao proprio para cada tela (cada um
   refazendo a pintura na mao), isso se sustentava. A seta do celular, nao: ela
   chama goStep direto. Resultado medido: voltar da ficha do produto no celular
   caia numa etapa com ZERO pixel de conteudo -- a tela em branco que o cliente
   ve como "sumiu tudo", sem outra saida a nao ser recomecar.

   Em vez de remendar cada botao de voltar (e ter o mesmo bug de novo no
   proximo caminho que alguem criar), a etapa passa a se repintar sozinha ao
   receber o cliente. Quem chega por onde for -- botao, seta do celular,
   carrinho -- encontra a tela montada.

   Repintar e' de graca quando ja esta certo: sao os mesmos valores de display
   que a ida ja tinha posto. */
function _pintaEtapa(n){
  try{
    if(typeof S==='undefined' || !S) return;
    if(n===0){
      if(typeof _mostraCardRedoma==='function') _mostraCardRedoma();
      return;
    }
    if(n===1){
      /* qual das quatro telas da etapa 2 e' a do cliente agora */
      var t=S.tela1||((S.tipo==='lego')?'lego':'escolha');
      var ehR=(typeof _ehRedoma==='function') && _ehRedoma();
      setStyle('legoSection','display',        t==='lego'    ?'block':'none');
      setStyle('miniChoiceSection','display',  t==='escolha' ?'block':'none');
      setStyle('miniInclusoAISection','display',t==='catalogo'?'block':'none');
      setStyle('miniApenasSection','display',  t==='apenas'  ?'block':'none');
      setStyle('miniEscolhaApenasSection','display', t==='escolhaApenas'?'block':'none');
      setStyle('miniSection','display','none');
      setStyle('step1NavBtns','display',       t==='lego'    ?'':'none');
      /* na tela de escolha o titulo fica escondido de proposito (o texto esta
         dentro dos proprios cards); nas outras tres ele aparece */
      setStyle('step1Title','display', (t==='escolha'||t==='escolhaApenas')?'none':'');
      setStyle('step1Sub','display',   (t==='escolha'||t==='escolhaApenas')?'none':'');
      setStyle('sidebarMiniInfo','display', (t==='catalogo'||t==='lego')?'none':'block');
      _infoApenas(t==='escolhaApenas');
      if(t==='catalogo'){
        if(_ehPronto()){ setEl('step1Title','Quadros prontos para sua miniatura');
                         setEl('step1Sub','Selecione o quadro da sua prefer\u00eancia'); }
        /* a lista pode ter sido esvaziada por outro fluxo -- se estiver vazia,
           desenho de novo em vez de entregar uma prateleira sem nada */
        if(!document.querySelectorAll('#inclusoBrands .bcard').length
           && typeof renderInclusoBrands==='function') renderInclusoBrands();
        if(typeof _rotuloRedoma==='function') _rotuloRedoma(!!ehR);
      }
      return;
    }
    if(n===2 && S.incProduto){
      /* veio do catalogo (produto pronto ou redoma): a etapa Produto e' a
         ficha dele, e nao a tela generica de miniatura */
      setStyle('step2RegularContent','display','none');
      setStyle('inclusoProdutoSection','display','block');
    }
  }catch(e){}
}
function goStep(n){
  // Restaurar resumo padrÃÂ£o se saindo do contexto incluso
  if(n!==6){
    var iSb=document.getElementById('inclusoSummaryBlock');
    if(iSb)iSb.style.display='none';
    var sb=document.querySelector('#step-7 .sum-block');
    if(sb)sb.style.display='';
    var tgs=document.querySelector('#step-7 .tags');
    if(tgs)tgs.style.display='';
    var bf=document.querySelector('#step-7 .btn-fin');
    if(bf)bf.style.display='';
    var bw=document.querySelector('#step-7 .btn-wpp');
    if(bw)bw.style.display='';
  }
  // Restaurar step-2 ao sair do contexto incluso
  if(n!==2 && S.miniChoice==='incluso'){
    setStyle('step2RegularContent','display','');
    setStyle('inclusoProdutoSection','display','none');
    setEl('tabStep2Lbl','Miniatura');
    setEl('step2Title','Miniatura');
    setEl('step2Sub','Confirme que jÃÂ¡ possui a miniatura para montagem no quadro.');
  }
  // catalogo (produto pronto): o aviso dos "dois caminhos" nao aparece daqui pra frente
  var _smiG=document.getElementById('sidebarMiniInfo');
  if(_smiG && typeof S!=='undefined' && S.tipo==='mini' && S.miniChoice==='incluso') _smiG.style.display='none';
  // Mini flow: mostrar/ocultar miniPreviewWrap + centralizar par via row flex
  var _mpw=document.getElementById('miniPreviewWrap');
  var _pvPanel=document.querySelector('.pv-panel');
  if(_mpw){_mpw.style.display='none';_mpw.style.position='';}
  if(_pvPanel){_pvPanel.style.flexDirection='';_pvPanel.style.justifyContent='';}
  var _wallBtns=document.querySelectorAll('.btn-wall-example');
  var _parede=Array.from(_wallBtns).find(function(b){return b.textContent.includes('APLICADO NA PAREDE');});
  if(_parede)_parede.style.display='';
  if(n===3 && typeof S!=='undefined' && S.tipo==='mini'){
    if(_parede)_parede.style.display='none';
    setTimeout(function(){
      var _lp=document.getElementById('livePv');
      var _pv2=document.querySelector('.pv-panel');
      if(_mpw&&_lp&&_pv2){
        _pv2.style.flexDirection='row';
        _pv2.style.justifyContent='center';
        _pv2.style.alignItems='center';
        _mpw.style.position='relative';
        _mpw.style.display='flex';
        _mpw.style.flexDirection='column';
        _mpw.style.width=_lp.offsetWidth+'px';
        _mpw.style.height=_lp.offsetHeight+'px';
        _mpw.style.marginLeft='16px';
        _mpw.style.overflow='hidden';
        _mpw.style.flexShrink='0';
      }
      var _msi=document.getElementById('miniScaleImg');
      if(_msi&&!_msi.getAttribute('data-loaded')){
        var _wImg=document.querySelector('#wallModal img');
        if(_wImg&&_wImg.src){_msi.src=_wImg.src;_msi.setAttribute('data-loaded','1');}
      }
    },150);
  }
  // Mini flow step 3: rename tab + carregar imagem IA no preview (flow apenas)
  if(n===2 && typeof S!=='undefined' && S.tipo==='mini'){
    setEl('tabStep2Lbl','Miniatura');
    if(S.miniChoice==='apenas'){
      var _aImg=document.getElementById('apenaGeneratedImg');
      var _mH=document.getElementById('miniHeroImg');
      // usar o ATRIBUTO src: a propriedade .src resolve para a URL da pagina quando vazio
      var _aSrc=_aImg?(_aImg.getAttribute('src')||''):'';
      if(_aSrc.length>10&&_mH){
        _mH.style.padding='0';_mH.style.background='#0d0d0d';
        _mH.innerHTML='<img src="'+_aImg.src+'" style="width:100%;height:100%;object-fit:cover;display:block;">';
      }
    }
  }
  if(n!==7 && typeof _botoesResumo==='function')_botoesResumo(false);
  var _sn=1;document.querySelectorAll('.stab').forEach((t,i)=>{
    t.classList.remove('active','done');
    if(i===n)t.classList.add('active');
    if(i<n)t.classList.add('done');
    const sn=t.querySelector('.snum');
    if(!sn)return;if(t.style.display==='none'){sn.textContent='';return;}
    sn.textContent=i<n?'Ã¢ÂÂ':_sn;_sn++;
  });
  document.querySelectorAll('.cfg-sec').forEach((s,i)=>s.classList.toggle('active',i===n));
  // Toggle hero image vs live preview
  var hero=document.getElementById('heroImg');
  var legoHero=document.getElementById('legoHeroImg');
  var miniHero=document.getElementById('miniHeroImg');
  var live=document.getElementById('livePv');
  if(hero&&legoHero&&live){
    var miniStep1Hero=document.getElementById('miniStep1HeroImg');
    hero.style.display=n===0?'flex':'none';
    legoHero.style.display=(n===1&&(typeof S==='undefined'||S.tipo!=='mini'))?'flex':'none';
    if(miniStep1Hero){
      var _mostraM1=(n===1&&typeof S!=='undefined'&&S.tipo==='mini');
      miniStep1Hero.style.display=_mostraM1?'flex':'none';
      /* so gira enquanto esta na tela: fora dela, para o relogio */
      try{ _mostraM1?_galMiniAplica():(window._galMiniPara&&_galMiniPara()); }catch(e){}
    }
    if(miniHero)miniHero.style.display=n===2?'flex':'none';
    var isLegoFlow=(typeof S!=='undefined'&&S.tipo==='lego');
    live.style.display=(n===0||n===1||n===2||isLegoFlow)?'none':'flex';
    var legoWrap=document.getElementById('legoPreviewWrap');
    if(legoWrap) legoWrap.style.display=(n>=3&&isLegoFlow)?'flex':'none';
  }
  // Produto pronto do catalogo: o preview e a FOTO do produto, nao o quadro montado
  var _mh=document.getElementById('miniHeroImg');
  if(_mh && typeof _MINI_HERO_ORIG==='undefined'){ window._MINI_HERO_ORIG={h:_mh.innerHTML,p:_mh.style.padding,b:_mh.style.background}; }
  // n>=2: nas etapas Tipo e Modelo o painel volta a ser o hero da home.
  // sem essa guarda, o produto que ficou em S remontava a galeria e a imagem
  // de escala no meio da tela inicial ao clicar em "continuar comprando".
  if(typeof S!=='undefined' && S.tipo==='mini' && S.miniChoice==='incluso' && S.incProduto && n>=2){
    var _lv=document.getElementById('livePv'); if(_lv)_lv.style.display='none';
    var _lw=document.getElementById('legoPreviewWrap'); if(_lw)_lw.style.display='none';
    // manter o titulo do produto escolhido (nao recair para "Miniatura")
    if(n===2){
      setEl('tabStep2Lbl','Produto');
      setEl('step2Title', S.incProduto.n);
      setEl('step2Sub', S.incBrand||S.incBrandSel||'');
      setStyle('step2Title','display',''); setStyle('step2Sub','display','');
    }
    if(_mh && typeof INCLUSO_FOTOS!=='undefined'){
      _mh.style.display='flex'; _mh.style.padding='20px'; _mh.style.background='#0d0d0d';
      _mh.setAttribute('data-cat','1');
      var _mobC=window.innerWidth<=720;
      // mobile na etapa Pedido: so a foto principal do produto (sem miniaturas)
      _mh.innerHTML=_catGaleriaHTML(_mobC&&n===7);
      // painel lado a lado: galeria + imagem "homem + quadro" (mesma logica do passo 3 do mini)
      var _pvC=document.querySelector('.pv-panel');
      var _mpwC=document.getElementById('miniPreviewWrap');
      if(_pvC&&_mpwC){
        _pvC.style.justifyContent='center';
        _mpwC.style.position='relative'; _mpwC.style.display='flex'; _mpwC.style.flexDirection='column';
        if(_mobC){
          // mobile: galeria em cima (altura natural, colada no topo) e "homem + quadro" embaixo
          _pvC.style.flexDirection='column'; _pvC.style.alignItems='stretch';
          _mh.style.flex='0 0 auto'; _mh.style.minWidth='0'; _mh.style.width='100%';
          _mh.style.height='auto'; _mh.style.minHeight='0';
          _mh.style.alignItems='flex-start'; _mh.style.padding='10px 12px';
          _mpwC.style.flex='0 0 auto'; _mpwC.style.maxWidth='100%'; _mpwC.style.width='100%';
          _mpwC.style.marginLeft='0'; _mpwC.style.marginTop='14px'; _mpwC.style.height='auto';
          // na etapa Pedido o "homem + quadro" nao aparece no mobile
          if(n===7)_mpwC.style.display='none';
        } else {
          _pvC.style.flexDirection='row'; _pvC.style.alignItems='center';
          _mh.style.flex='1 1 0'; _mh.style.minWidth='0'; _mh.style.width='auto';
          _mh.style.height='100%'; _mh.style.minHeight='';
          _mh.style.alignItems='center';
          _mpwC.style.flex='0 0 32%'; _mpwC.style.maxWidth='32%'; _mpwC.style.width='';
          _mpwC.style.marginLeft='16px'; _mpwC.style.marginTop=''; _mpwC.style.height='auto';
        }
        // imagem de escala conforme a DIMENSAO do produto escolhido
        // sincroniza a barra inferior do mobile com o fluxo curto do catalogo
        if(typeof _mobUpdateNav==='function'){ _mobStep=n; _mobUpdateNav(); }
        var _msiC=document.getElementById('miniScaleImg');
        var _dimC=(S.incProduto&&S.incProduto.dim)||'';
        var _imgC=(typeof MINI_SCALE_IMGS!=='undefined')?MINI_SCALE_IMGS[_dimC]:null;
        if(_msiC){
          if(_imgC){
            _msiC.style.display='block'; _msiC.src=_imgC;
            var _wmC=document.querySelector('#wallModalBox img'); if(_wmC)_wmC.src=_imgC;
            _mpwC.style.display=(_mobC&&n===7)?'none':'flex';
          } else {
            // sem referencia de escala para essa dimensao: nao mostrar proporcao errada
            _mpwC.style.display='none';
          }
        }
      }
    }
  } else if(_mh && _mh.getAttribute('data-cat')==='1'){
    _mh.style.flex=''; _mh.style.minWidth=''; _mh.style.width='100%'; _mh.style.minHeight='';
    _mh.style.height='100%'; _mh.style.alignItems='center';
    // restaura o hero original do fluxo normal
    _mh.removeAttribute('data-cat');
    _mh.innerHTML=_MINI_HERO_ORIG.h; _mh.style.padding=_MINI_HERO_ORIG.p; _mh.style.background=_MINI_HERO_ORIG.b;
  }
  // Mini-only mode on step 2
  var q=document.querySelector('.quadro');
  var pv=document.getElementById('livePv');
  if(q){n===2?q.classList.add('mini-only'):q.classList.remove('mini-only');}
  if(pv){n===2?pv.classList.add('mini-only-pv'):pv.classList.remove('mini-only-pv');}
  if(q){n===5?q.classList.add('moldura-only'):q.classList.remove('moldura-only');}
  if(pv){n===5?pv.classList.add('moldura-only-pv'):pv.classList.remove('moldura-only-pv');}
  if(q){n===4?q.classList.add('fundo-only'):q.classList.remove('fundo-only');}
  // Detalhamento step: show frame photo on carbon-fiber bg; hide car/relevo/logos
  // Mini: o preview montado do quadro continua valendo no resumo (n=7). LEGO mantem a regra original (n<7).
  var _isMiniFlow=(typeof S!=='undefined'&&S.tipo==='mini');
  var _pvAtivo=(n>=3&&(n<7||_isMiniFlow));
  var _dpf=document.getElementById('detPvFrame');
  if(_dpf) _dpf.style.display=_pvAtivo?'block':'none';
  var _dpfundo=document.getElementById('detPvFundo');
  if(_dpfundo) _dpfundo.style.display=_pvAtivo?'block':'none';
  var _dpc=document.getElementById('detPvCar');
  if(_dpc){
    _dpc.style.display=(_pvAtivo&&_detTopViewUrl&&S.tipo==='mini')?'block':'none';
    _dpc.style.zIndex=(n===3)?'10':'5';
  }
  var _dpcl=document.getElementById('detPvCarLoader');
  if(_dpcl&&(n!==3||S.tipo!=='mini')) _dpcl.style.display='none';
  var _qd=document.querySelector('#livePv .quadro');
  if(_qd){
    if(_pvAtivo){
      if(S.tipo==='lego'&&S.legoDim){
        var _lr=_legoLegacyRatio(S.legoDim);
        if(_lr){_qd.style.aspectRatio=_lr;_qd.style.overflow='hidden';}
      } else if(S.quadroDim&&DIM_STYLE[S.quadroDim]){
        _qd.style.aspectRatio=DIM_STYLE[S.quadroDim].ratio;
        _qd.style.overflow='hidden';
      }
    } else {
      _qd.style.aspectRatio='';
      _qd.style.overflow='';
    }
  }
  // use visibility (not display) so layout is preserved
  var _detVis=['iCarro','relExtras','logoF1','logoBR','iMoldura'];
  // ledDark/ledGlow mantidos visÃÂ­veis no mini step 5 para preview LED funcionar
  _detVis.forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.style.visibility=_pvAtivo?'hidden':'';
  });
  // Remove .c-fundo from layout so aspect-ratio controls .quadro height
  var _cfundo=document.querySelector('#livePv .c-fundo');
  if(_cfundo) _cfundo.style.display=_pvAtivo?'none':'';
  if(n===3){initDetalhamento();if(S.tipo==='mini'){triggerDetTopView();}}
  else if(n===4){updateDetPreview();updateDetPvFundo();if(S.tipo==='mini'){renderUvMiniOptions();}else{renderFundoLayouts(S.fundo);}updateFundoLayoutsVisibility();if(S.tipo==='mini'&&_detTopViewUrl)setTimeout(applyDetCarOverlay,80);}
  else if(n>=5&&(n<7||_isMiniFlow)){updateDetPreview();updateDetPvFundo();if(S.tipo==='mini'&&_detTopViewUrl)setTimeout(applyDetCarOverlay,80);if((n===6||n===7)&&typeof updateFixedRelevo==='function'){
    updateFixedRelevo();
    // Step 6: restore visibility de logo IA para relevo preview
    if(S.tipo==='mini'){['logoF1','logoBR','relExtras'].forEach(function(id){var el=document.getElementById(id);if(el)el.style.visibility='';});}
    // Init LEGO badge images by copying from livePv
    var _lf1=document.getElementById('legoLogoF1');
    var _f1=document.getElementById('logoF1');
    if(_lf1&&_f1&&(!_lf1.src||_lf1.src===window.location.href))_lf1.src=_f1.src;
    // Clear legoRelExtras before re-adding
    var _lre=document.getElementById('legoRelExtras');
    if(_lre)_lre.innerHTML='';
    // Re-apply current relOpts to legoRelExtras
    if(typeof updateBadgeTL==='function')updateBadgeTL(null);
    if(typeof updateBadgeBR==='function')updateBadgeBR(null,null);
    if(typeof _aplicaRelevoLego==='function')_aplicaRelevoLego();
    if(typeof _aplicaRelevoOcultosLego==='function')_aplicaRelevoOcultosLego();
    if(typeof _relevoStep7Layout==='function')_relevoStep7Layout();
  }}
  if(n===7){_sumRemoved={moldura:false,led:false,rel:[]};buildSummary();}
  /* por ultimo, para nao ser desfeito pelos ajustes acima */
  _pintaEtapa(n);
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ SOFT-DELETE STATE (reset ao entrar no step 7) Ã¢ÂÂÃ¢ÂÂ
var _sumRemoved={moldura:false,led:false,rel:[]};

// Ã¢ÂÂÃ¢ÂÂ REMOVE OPCIONAL DO RESUMO Ã¢ÂÂÃ¢ÂÂ
function removeSumItem(type, key, label){
  if(type==='moldura'){
    _sumRemoved.moldura=true;
    var _lc=document.querySelector('#step-5 .ocard[onclick*="m-laca"]');
    if(_lc) selMoldura(_lc,'m-laca','Laca Preto');
    else { S.moldura='m-laca'; S.molduraLbl='Laca Preto'; calcPrice(); }
  } else if(type==='led'){
    if(S.led){ _sumRemoved.led=true; _sumRemoved.ledFio=S.ledFio; _sumRemoved.ledTipo=S.ledTipo; togLED(); }
  } else if(type==='rel'){
    _sumRemoved.rel.push({key:key,label:label||key});
    var _row=document.querySelector('.rrow[onclick*="\''+key+'\'"]');
    if(_row && _row.classList.contains('sel')) togRelevoOpt(_row, key, label||key, 89);
    // Remove visual elements from preview
    document.querySelectorAll('.rel-'+key).forEach(function(el){el.remove();});
  }
  buildSummary();
}
function restoreSumItem(type, key, label){
  if(type==='moldura'){
    _sumRemoved.moldura=false;
    var _fc=document.querySelector('#step-5 .ocard[onclick*="m-fibra"]');
    if(_fc) selMoldura(_fc,'m-fibra','Fibra de Carbono');
  } else if(type==='led'){
    var _sF=_sumRemoved.ledFio||'sem', _sT=_sumRemoved.ledTipo||'rgb';
    _sumRemoved.led=false;
    if(!S.led) togLED(); // liga com reset padrÃÂ£o
    // Restaurar fio/tipo que o cliente havia escolhido
    S.ledFio=_sF; S.ledTipo=_sT;
    var _fc2=document.getElementById('ledFioCom'),_fs2=document.getElementById('ledFioSem');
    if(_fc2) _fc2.classList.toggle('sel',_sF==='com');
    if(_fs2) _fs2.classList.toggle('sel',_sF==='sem');
    var _cw2=document.getElementById('ledCardWarm'),_cr2=document.getElementById('ledCardRgb');
    if(_cw2) _cw2.classList.toggle('on',_sT==='warm');
    if(_cr2) _cr2.classList.toggle('on',_sT==='rgb');
    ['ledGlow','legoLedGlow'].forEach(function(id){var el=document.getElementById(id);if(el)el.className='led-glow '+(_sT==='rgb'?'cold':_sT);});
    calcPrice();
  } else if(type==='rel'){
    _sumRemoved.rel=_sumRemoved.rel.filter(function(r){return r.key!==key;});
    var _row2=document.querySelector('.rrow[onclick*="\''+key+'\'"]');
    if(_row2 && !_row2.classList.contains('sel')) togRelevoOpt(_row2, key, label||key, 89);
    // Re-add visual to preview
    if(key==='bandeira' && typeof addBandeira==='function') addBandeira();
    else if(key==='piloto' && typeof addPiloto==='function') addPiloto();
  }
  buildSummary();
}

// Ã¢ÂÂÃ¢ÂÂ STEP 1: TIPO Ã¢ÂÂÃ¢ÂÂ
function selectTipo(t){
  /* REDOMA: por dentro ela viaja pela estrada do produto pronto da miniatura,
     que ja esta testada em producao. O S.ehRedoma e' o que diz a verdade para
     quem precisa saber -- as telas, o resumo e, na fase 3, o frete. */
  if(t==='redoma'){
    S.tipo='mini'; S.miniChoice='incluso'; S.ehRedoma=true; S.tela1='catalogo'; S.ehPronto=false;
    S.incProduto=null; S.incBrandSel=null;
    var _cR=document.getElementById('tRedoma'); if(_cR)_cR.classList.add('sel');
    var _cL=document.getElementById('tLego');   if(_cL)_cL.classList.remove('sel');
    var _cM=document.getElementById('tMini');   if(_cM)_cM.classList.remove('sel');
    if(typeof aplicarModoCatalogo==='function')aplicarModoCatalogo(false);
    setStyle('legoSection','display','none');
    setStyle('miniSection','display','none');
    setStyle('miniChoiceSection','display','none');
    setStyle('miniInclusoAISection','display','block');
    setStyle('step1NavBtns','display','none');
    setStyle('step1Title','display','');
    setStyle('step1Sub','display','');
    setEl('step1Title','Displays / Redomas de Acr\u00edlico');
    setEl('step1Sub',(typeof _smSubtitulo==='function')?_smSubtitulo():'Produtos prontos \u2014 escolha a linha e depois o modelo');
    S.smModo='pronta';   /* entrar na tela das redomas comeca nas prontas, como hoje */
    setEl('pvCat','Redoma / Display');
    var _t2r=document.getElementById('tabStep2'); if(_t2r)_t2r.style.display='none';
    var _smiR=document.getElementById('sidebarMiniInfo'); if(_smiR)_smiR.style.display='none';
    var _sliR=document.getElementById('sidebarLegoInfo'); if(_sliR)_sliR.style.display='none';
    _rotuloRedoma(true);
    renderInclusoBrands();
    calcPrice();
    return;
  }
  S.ehRedoma=false; S.ehPronto=false;
  /* a etapa 2 tem quatro telas possiveis; S.tela1 diz qual esta valendo, e e'
     com ela que o Voltar consegue repintar a etapa certa mais tarde */
  S.tela1=(t==='lego')?'lego':'escolha';
  _rotuloRedoma(false);
  var _cR0=document.getElementById('tRedoma'); if(_cR0)_cR0.classList.remove('sel');
  setStyle('miniInclusoAISection','display','none');
  S.tipo=t;
  // sair do modo catalogo logo no inicio (garante reset mesmo se algo abaixo falhar)
  S.incProduto=null;
  if(typeof aplicarModoCatalogo==='function')aplicarModoCatalogo(false);
  document.getElementById('tLego').classList.toggle('sel',t==='lego');
  document.getElementById('tMini').classList.toggle('sel',t==='mini');
  var _fc=document.getElementById('fundoFoscoCard');if(_fc)_fc.style.display=t==='mini'?'none':'';
  setStyle('legoSection','display',t==='lego'?'block':'none');
  setStyle('miniSection','display','none');
  setStyle('miniChoiceSection','display',t==='mini'?'block':'none');
  setStyle('step1NavBtns','display',t==='lego'?'':'none');
  setStyle('step1Title','display',t==='mini'?'none':'');
  setStyle('step1Sub','display',t==='mini'?'none':'');
  setEl('step1Title',t==='lego'?'Modelo LEGO':'Miniatura Die-cast / 3D');
  const pvCatQ=document.querySelector('#pvCat span,#pvCat');if(pvCatQ)pvCatQ.textContent=t==='lego'?'LEGO':'Miniatura';
  setEl('pvCat',t==='lego'?'LEGO':'Miniatura / Die-cast');
  if(t==='lego')renderLegoModels('Formula 1');
  else renderMiniSizes();
  calcPrice();

  var _cTL_L=document.getElementById('colorTL_lego');
  var _cTL_M=document.getElementById('colorTL_mini');
  if(_cTL_L)_cTL_L.style.display=t==='mini'?'none':'flex';
  if(_cTL_M)_cTL_M.style.display=t==='mini'?'flex':'none';
  var _cP_L=document.getElementById('colorPiloto_lego');
  var _cP_M=document.getElementById('colorPiloto_mini');
  if(_cP_L)_cP_L.style.display=t==='mini'?'none':'flex';
  if(_cP_M)_cP_M.style.display=t==='mini'?'flex':'none'
  var _tab2=document.getElementById('tabStep2');
  if(_tab2)_tab2.style.display=t==='mini'?'none':'';
  var _smi=document.getElementById('sidebarMiniInfo');
  if(_smi)_smi.style.display=t==='mini'?'block':'none';
  var _sli=document.getElementById('sidebarLegoInfo');
  if(_sli)_sli.style.display=t==='mini'?'none':'block';
  S.incProduto=null;
  if(typeof aplicarModoCatalogo==='function')aplicarModoCatalogo(false);
  // na tela TIPO volta a mostrar os "dois caminhos" (e nao o aviso da imagem por IA)
  var _ip0=document.getElementById('miniInfoPaths'); if(_ip0)_ip0.style.display='block';
  var _ia0=document.getElementById('miniInfoAI');    if(_ia0)_ia0.style.display='none';
}

// Ã¢ÂÂÃ¢ÂÂ LEGO BRAND Ã¢ÂÂÃ¢ÂÂ
function selLegoBrand(card,brand){
  document.querySelectorAll('#legoBrands .bcard').forEach(c=>c.classList.remove('sel'));
  card.classList.add('sel');
  S.legoBrand=brand;
  renderLegoModels(brand);
}

function renderLegoModels(brand){
  const models=LEGO_CATALOG[brand]||[];
  const el=document.getElementById('legoModels');
  if(!el)return; // sem o elemento, nao aborta o resto de selectTipo()
  el.innerHTML='';
  models.forEach(m=>{
    const d=document.createElement('div');
    d.className='mrow';
    d.innerHTML=`<span>${m.name}</span><span class="mrow-tag">${m.dim} \u00b7 ${m.scale}</span>`;
    d.onclick=()=>selLegoModel(d,m);
    el.appendChild(d);
  });
  if(models.length>0){
    /* a primeira medida ja nasce marcada ao abrir a marca -- a tela continua
       exatamente igual, so nao conta isso como produto visto */
    _fbAutoSel=true;
    try{ selLegoModel(el.querySelector('.mrow'),models[0]); }
    finally{ _fbAutoSel=false; }
  }
}


// Ã¢ÂÂÃ¢ÂÂ MODEL CAR IMAGES Ã¢ÂÂÃ¢ÂÂ
var MODEL_CAR_IMAGES={
  'Mercedes W14':'images/img_032.webp',
  'McLaren MP4/4 Senna':'images/img_033.webp',
};
var DEFAULT_CAR_SRC='images/img_006.webp';
var MODEL_MINI_IMAGES={
  'Mercedes W14':'images/img_034.webp',
  'McLaren MP4/4 Senna':'images/img_035.webp',
};
var DEFAULT_MINI_SRC='images/img_004.webp';

// Ã¢ÂÂÃ¢ÂÂ LOGO BR POR MODELO Ã¢ÂÂÃ¢ÂÂ
var MODEL_LOGO_BR={
  'Mercedes W14':'images/img_036.webp',
};
var DEFAULT_LOGO_BR_SRC='images/img_009.png';
var FERRARI_MODELS_SET=new Set(['Ferrari SF24 F1','Ferrari 488 GTE','Ferrari Daytona SP3']);
var MODEL_LOGO_BR_SIZE={
  'Mercedes W14':{h:'22px',w:'auto'},
};
var MODEL_CAR_SIZE={
  'McLaren MP4/4 Senna':'36.96%',
};






var INCLUSO_MODELS={
  'Ferrari':[
    {name:'Ferrari 458',imgs:[],price:null,desc:''},
    {name:'Ferrari 458 Scuderia Amarela',imgs:[],price:null,desc:''},
    {name:'Ferrari F50',imgs:[],price:null,desc:''},
  ],
};

var MODEL_RELEVO_IMAGES={
  'McLaren MP4/4 Senna':{
    placa:'images/img_037.webp',
    tracado:'images/img_038.webp',
    placa_cfg:{w:48,pos:'bottom-left',bottom:'10%'},
    tracado_cfg:{w:40,pos:'bottom-right',bottom:'calc(33% - 10px)',right:'calc(6% + 5px)'},
    bandeira_pos:'bottom-right',
    bandeira_bottom:'calc(24% - 10px)',
    bandeira_right:'calc(6% + 5px)',
  },
};
/* ===== PIXEL DA META: OS EVENTOS DO NAVEGADOR =====================
   O Purchase continua saindo do SERVIDOR, no momento em que o pedido vira
   pago -- nao e' disparado aqui, e por isso nao ha risco de contar a mesma
   venda duas vezes.
   O que sai daqui sao os tres eventos que so existem no navegador:
   ViewContent (olhou um produto), AddToCart (pos no carrinho) e
   InitiateCheckout (saiu do carrinho para fechar o pedido).
   Tudo passa por _fbEvento, que nao faz nada se o pixel nao tiver carregado.
   Nenhum destes eventos pode derrubar a tela: se qualquer um falhar, o
   cliente nem fica sabendo. */
function _fbOk(){ try{ return typeof fbq==='function'; }catch(e){ return false; } }
function _fbMoeda(){
  try{ return ((window.FP&&FP.region)==='EU')?'EUR':'BRL'; }catch(e){ return 'BRL'; }
}
function _fbCookie(n){
  try{
    var m=document.cookie.match('(^|;)\\s*'+n+'\\s*=\\s*([^;]+)');
    return m?decodeURIComponent(m[2]):'';
  }catch(e){ return ''; }
}
/* AS DUAS PISTAS QUE O SERVIDOR PRECISA
   _fbp diz QUEM e' o navegador; _fbc diz DE QUAL ANUNCIO aquela visita veio.
   Sao cookies do dominio -- o servidor nao tem como ve-los sozinho, e por
   isso o Purchase saia sem eles ate hoje.
   O _fbc so e' escrito quando o pixel carrega. Se o cliente chegou do anuncio
   e fechou o pedido antes disso, o fbclid que veio na URL ainda salva a
   ligacao: e' com ele que a Meta monta o mesmo identificador. */
function _fbIds(){
  /* 02/12/2026: cliente na Europa que NAO aceitou os cookies nao manda
     identificador nenhum -- nem o fbclid da URL. O servidor recebe so a
     regiao e a recusa, para nao mandar nada dele para a Meta. */
  var _rg='BR', _ce=null;
  try{ if(window.FPPX){ _rg=FPPX.regiao()||'BR'; _ce=FPPX.consent(); } }catch(e){}
  if(_rg==='EU'&&_ce!=='1') return { reg:'EU', ce:'0' };
  var fbp=_fbCookie('_fbp'), fbc=_fbCookie('_fbc');
  if(!fbc){
    try{
      var q=new URLSearchParams(location.search).get('fbclid');
      if(q) fbc='fb.1.'+Date.now()+'.'+q;
    }catch(e){}
  }
  var o={};
  if(fbp)o.fbp=fbp;
  if(fbc)o.fbc=fbc;
  o.reg=_rg; if(_rg==='EU')o.ce='1';
  return o;
}
function _fbEvento(nome,dados){
  /* 02/12/2026: com dois pixels (BR e EU) quem escolhe o destino e' o FPPX do
     index.html -- pela regiao da loja e, na Europa, so depois do consentimento */
  try{ if(window.FPPX){ FPPX.evento(nome,dados||{}); return; } }catch(e){}
  if(!_fbOk())return;
  try{ fbq('track',nome,dados||{}); }catch(e){}
}
/* PORQUE ESTE SINALIZADOR EXISTE
   Ao abrir uma marca, a tela ja deixa a primeira medida marcada sozinha. Isso
   nao e' o cliente escolhendo um produto: se contasse, quem passeia por cinco
   marcas geraria cinco visualizacoes de produtos que ele nem olhou -- e sao
   justamente esses ids que a Meta usa para remarketing. */
var _fbAutoSel=false;
/* UM UNICO LUGAR DECIDE O IDENTIFICADOR DO PRODUTO
   Os tres eventos tem de chamar o mesmo produto pelo mesmo nome, senao a Meta
   nao liga "olhou" com "pos no carrinho" e o remarketing por produto nao se
   forma. Para o que veio do catalogo -- quadro pronto e redoma -- vale o id
   do banco, que e' o unico que sobrevive a uma renomeacao no painel. Para o
   quadro personalizado, que nao existe no banco, vale o modelo escolhido: e'
   exatamente o mesmo texto que o ViewContent usa la em cima. */
function _fbIdItem(it){
  try{
    var c=(it&&it.cfg)||{};
    /* 'r' e 'p' porque redoma e quadro de catalogo sao DUAS tabelas, cada uma
       com a sua contagem: existe redoma 1 e existe quadro 1, e sem a letra os
       dois virariam o mesmo produto para a Meta. */
    if(c.redoma_sm&&c.redoma_sm.l)return 'rsm|'+c.redoma_sm.l+'x'+c.redoma_sm.p+'x'+c.redoma_sm.a+(c.redoma_sm.imp?'|imp':'');
    if(c.redoma_id!=null&&c.redoma_id!=='')return 'r'+c.redoma_id;
    if(c.produto_id!=null&&c.produto_id!=='')return 'p'+c.produto_id;
    return String((it&&it.tipo)||'item')+'|'+String((it&&it.titulo)||'');
  }catch(e){ return 'item'; }
}
/* o mesmo produto aberto tres vezes na mesma visita e' UMA visualizacao:
   sem isto, quem navega pelo catalogo infla o relatorio sozinho */
var _fbJaVi={};
function _fbViewContent(id,nome,valor){
  if(_fbAutoSel)return;
  var k=String(id||nome||'');
  if(!k||_fbJaVi[k])return;
  _fbJaVi[k]=1;
  _fbEvento('ViewContent',{ content_ids:[k], content_type:'product',
    content_name:String(nome||'').slice(0,120),
    value:Number(valor)||0, currency:_fbMoeda() });
}
var _fbCheckoutFeito=false;

function selLegoModel(row,model){
  /* o quadro LEGO nao tem preco proprio: o valor vem da MEDIDA escolhida,
     entao e' esse que vai no evento */
  try{
    var _fbV=0;
    try{ _fbV=_legoBase(model.dim,false)||0; }catch(e){}
    _fbViewContent('lego|'+model.name, model.name, _fbV);
  }catch(e){}
  var iCarro=document.getElementById('iCarro');
  if(iCarro){
    iCarro.src=MODEL_CAR_IMAGES[model.name]||DEFAULT_CAR_SRC;
    const _cDiv=iCarro.closest('.c-carro');
    if(_cDiv)_cDiv.style.width=MODEL_CAR_SIZE[model.name]||'';
  }
  var iMiniHero=document.getElementById('iMiniHero');
  if(iMiniHero)iMiniHero.src=MODEL_MINI_IMAGES[model.name]||DEFAULT_MINI_SRC;
  // imagens do modelo vindas do banco (foto do produto / top-view) tÃÂªm prioridade
  if(typeof LEGO_FUNDOS_DB!=='undefined' && LEGO_FUNDOS_DB && LEGO_FUNDOS_DB[model.name]){
    var _dbM=LEGO_FUNDOS_DB[model.name];
    if(_dbM.produto && _dbM.produto.length && iMiniHero) iMiniHero.src=_fotoUrl(_dbM.produto[0].img);
    if(_dbM.topview && _dbM.topview.length && iCarro) iCarro.src=_fotoUrl(_dbM.topview[0].img);
  }
  var logoBR=document.getElementById('logoBR');
  if(logoBR){
    const _hasModelLogo=!!MODEL_LOGO_BR[model.name];
    const _logoSrc=MODEL_LOGO_BR[model.name]||(FERRARI_MODELS_SET.has(model.name)?DEFAULT_LOGO_BR_SRC:null);
    const _bbrDiv=logoBR.closest('.b-br');
    if(_logoSrc){
      logoBR.src=_logoSrc;
      if(_bbrDiv)_bbrDiv.style.display='';
      const _sz=MODEL_LOGO_BR_SIZE[model.name];
      if(_sz){
        logoBR.style.height=_sz.h;
        logoBR.style.width=_sz.w;
        logoBR.style.maxWidth='none';
      } else {
        logoBR.style.height='';
        logoBR.style.width='';
        logoBR.style.maxWidth='';
      }
    } else {
      if(_bbrDiv)_bbrDiv.style.display='none';
    }
  }
  // Refresh fundo e moldura per-model (sem referÃÂªncia a F/M Ã¢ÂÂ definidos depois no INIT)
  const _iFund=document.getElementById('iFundo');
  if(_iFund){
    const _mf2=MODEL_FUNDO_IMAGES[model.name];
    const _fk2={'f-carbono':'fibra','f-uv':'brilho','f-fosco':'fosco'}[S.fundo];
    if(_mf2&&_mf2[_fk2]) _iFund.src=_mf2[_fk2];
  }
  const _iMold=document.getElementById('iMoldura');
  if(_iMold){
    const _mm2=MODEL_MOLDURA_IMAGES[model.name];
    const _mk2={'m-fibra':'fibra','m-laca':'laca'}[S.moldura];
    if(_mm2&&_mm2[_mk2]) _iMold.src=_mm2[_mk2];
  }
  var hSub=document.getElementById('headerSub');
  if(hSub)hSub.textContent='Visualizador \u00b7 '+model.name+' LEGO';
  document.querySelectorAll('#legoModels .mrow').forEach(r=>r.classList.remove('sel'));
  row.classList.add('sel');
  S.legoModel=model.name;
  S.legoF1=model.f1;
  S.legoDim=model.dim;
  updateFixedRelevo();
  if(typeof _aplicaRelevoLego==='function')_aplicaRelevoLego();
  // Mostrar/ocultar rrows de relevo por modelo
  (function(){
    var _mr=(typeof MODEL_RELEVO_IMAGES!=='undefined')&&MODEL_RELEVO_IMAGES[model.name];
    var _hasPlaca=!!(_mr&&_mr.placa);
    var _hasTracado=!!(_mr&&_mr.tracado);
    var _rPlaca=document.querySelector('.rrow[data-rel="placa"]');
    var _rTracado=document.querySelector('.rrow[data-rel="tracado"]');
    var _rPiloto=document.querySelector('.rrow[data-rel="piloto"]');
    if(_rPlaca) _rPlaca.style.display=_hasPlaca?'':'none';
    if(_rTracado) _rTracado.style.display=_hasTracado?'':'none';
    if(_rPiloto) _rPiloto.style.display=_hasPlaca?'none':'';
    var _pi=document.getElementById('pilotoInput');
    if(_pi&&_hasPlaca) _pi.style.display='none';
    // Remover relevos fixos do modelo anterior ao trocar
    var _op=document.querySelector('.rel-placa');
    if(_op) _op.remove();
    var _ot=document.querySelector('.rel-tracado');
    if(_ot) _ot.remove();
    // Desmarcar rows se modelo nÃÂ£o tem a imagem
    if(_rPlaca&&!_hasPlaca) _rPlaca.classList.remove('sel');
    if(_rTracado&&!_hasTracado) _rTracado.classList.remove('sel');
  })();
  if(typeof _aplicaRelevoOcultosLego==='function')_aplicaRelevoOcultosLego();
  setEl('pvMod',model.name);
  setEl('carLbl',model.name);
  updateBadgeTL(model.f1?'F1':'Logo '+model.name.split(' ')[0]);
  if(typeof _aplicaRelevoLego==='function')_aplicaRelevoLego();
  renderFundoLayouts(S.fundo);
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ MINI BRAND Ã¢ÂÂÃ¢ÂÂ


function selMiniBrandIncluso(card,brand){
  document.querySelectorAll('#miniBrands .bcard').forEach(c=>c.classList.remove('sel'));
  card.classList.add('sel');
  S.miniBrand=brand;
  // Mostrar galeria de modelos incluso
  setStyle('miniSection','display','none');
  setStyle('miniInclusoModelSection','display','block');
  setEl('inclusoModelTitle', brand + ' Ã¢ÂÂ Modelos disponÃÂ­veis');
  var models=INCLUSO_MODELS[brand]||[];
  var grid=document.getElementById('inclusoModelGrid');
  if(!grid)return;
  grid.innerHTML='';
  if(models.length===0){
    grid.innerHTML='<div style="color:#888;padding:20px;">Nenhum modelo cadastrado ainda.</div>';
    return;
  }
  models.forEach(function(m,i){
    var card=document.createElement('div');
    card.style.cssText='background:#1e1e1e;border:1.5px solid #333;border-radius:10px;overflow:hidden;cursor:pointer;transition:border-color .2s;';
    card.onmouseenter=function(){this.style.borderColor='#e07b00';};
    card.onmouseleave=function(){this.style.borderColor='#333';};
    card.onclick=function(){selInclusoModel(m);};
    var imgH=m.img?'<img src="'+m.img+'" style="width:100%;height:110px;object-fit:cover;">'
      :'<div style="width:100%;height:110px;background:#2a2a2a;display:flex;align-items:center;justify-content:center;color:#555;font-size:11px;">Foto em breve</div>';
    var priceH=m.price?'<div style="color:#e07b00;font-weight:700;font-size:13px;margin-top:4px;">R$ '+m.price.toFixed(2).replace('.',',')+'</div>':'';
    card.innerHTML=imgH+'<div style="padding:8px 10px;"><div style="color:#eee;font-size:12px;font-weight:600;line-height:1.3;">'+m.name+'</div>'+priceH+'</div>';
    grid.appendChild(card);
  });
}

function backToInclusoBrands(){
  setStyle('miniInclusoModelSection','display','none');
  setStyle('miniSection','display','block');
}

function selInclusoModel(model){
  S.inclusoModel=model;
  // marca vem do que o cliente escolheu no dropdown (form ativo), nao de um valor fixo
  var _fb=((document.getElementById('aiCarBrand')||{}).value||'').trim()||((document.getElementById('apenaCarBrand')||{}).value||'').trim();
  S.incBrand=_fb||S.miniBrand||'';
  S.miniChoice='incluso';
  // nesta tela o aviso e sobre a imagem gerada por IA (nao sobre os dois caminhos)
  var _ip=document.getElementById('miniInfoPaths'); if(_ip)_ip.style.display='none';
  var _ia=document.getElementById('miniInfoAI');    if(_ia)_ia.style.display='block';

  // Renomear tab e tÃÂ­tulo do step-2
  setEl('tabStep2Lbl','Produto');
  setEl('step2Title', model.name || 'Produto');
  setEl('step2Sub', S.incBrand || '');

  // Esconder conteÃÂºdo regular, mostrar incluso
  setStyle('step2RegularContent','display','none');
  setStyle('inclusoProdutoSection','display','block');

  var imgs = model.imgs||[];
  var firstImg = imgs[0]||'';

  // Ã¢ÂÂÃ¢ÂÂ Injetar imagem AI no painel hero (substitui Ferrari SF24 default) Ã¢ÂÂÃ¢ÂÂ
  var mhi = document.getElementById('miniHeroImg');
  if(mhi && firstImg){
    mhi.style.padding='0';
    mhi.style.background='#0d0d0d';
    mhi.innerHTML='<img src="'+firstImg+'" style="width:100%;height:100%;object-fit:contain;border-radius:0;display:block;">';
  }

  // Preencher galeria (ip2MainImgWrap oculto quando hÃÂ¡ imagem no hero)
  var mainWrapOuter = document.getElementById('ip2MainImgWrap');
  var mainWrap = document.getElementById('ip2MainImg');
  var thumbsWrap = document.getElementById('ip2Thumbs');
  if(firstImg && mainWrapOuter){
    // Imagem jÃÂ¡ no hero Ã¢ÂÂ esconde galeria duplicada
    mainWrapOuter.style.display='none';
    if(thumbsWrap) thumbsWrap.style.display='none';
  } else if(mainWrap){
    if(mainWrapOuter) mainWrapOuter.style.display='';
    if(thumbsWrap) thumbsWrap.style.display='';
    if(imgs.length===0){
      mainWrap.innerHTML='<div style="color:#555;font-size:13px;">Fotos em breve</div>';
    } else {
      mainWrap.innerHTML='<img id="ip2MainGalleryImg" src="'+firstImg+'" style="width:100%;height:100%;object-fit:contain;border-radius:10px;">';
      if(thumbsWrap){
        thumbsWrap.innerHTML='';
        imgs.forEach(function(src,i){
          var th=document.createElement('div');
          th.style.cssText='width:72px;height:54px;border-radius:7px;overflow:hidden;cursor:pointer;border:2px solid '+(i===0?'#e07b00':'#333')+';flex-shrink:0;';
          th.innerHTML='<img src="'+src+'" style="width:100%;height:100%;object-fit:contain;">';
          th.onclick=(function(s,el){return function(){
            var mg=document.getElementById('ip2MainGalleryImg');
            if(mg)mg.src=s;
            var mhi2=document.getElementById('miniHeroImg');
            if(mhi2)mhi2.innerHTML='<img src="'+s+'" style="width:100%;height:100%;object-fit:contain;border-radius:0;display:block;">';
            thumbsWrap.querySelectorAll('div').forEach(function(d){d.style.borderColor='#333';});
            el.style.borderColor='#e07b00';
          };})(src,th);
          thumbsWrap.appendChild(th);
        });
      }
    }
  }

  // DescriÃÂ§ÃÂ£o
  setEl('ip2Desc', model.desc || '');

  // Navegar para step-2
  goStep(2);
}

function backToInclusoModels(){
  setStyle('miniInclusoProductSection','display','none');
  setStyle('miniInclusoModelSection','display','block');
}

function confirmarInclusoModel(){
  var m=S.inclusoModel||{};
  var brand=S.incBrand||S.miniBrand||'';

  // Preencher cabeÃÂ§alho incluso
  setEl('iSumBrand', brand);
  setEl('iSumName', m.name||'');
  setEl('iSumDesc', m.desc||'');
  setEl('iSumPrice', m.price ? _brl(m.price) : 'Consulte o preÃÂ§o');

  // Imagem
  var imgWrap=document.getElementById('iSumImg');
  if(imgWrap){
    var imgs=m.imgs||[];
    imgWrap.parentElement.innerHTML=imgs.length>0
      ?'<img src="'+imgs[0]+'" style="width:130px;height:130px;object-fit:cover;">'
      :'<div style="width:130px;height:100px;display:flex;align-items:center;justify-content:center;color:#555;font-size:11px;">Foto em breve</div>';
  }

  // Preencher sum-block com dados do produto incluso
  setEl('sumCat','Quadro para Miniaturas');
  setEl('sumMod', brand + (m.name ? ' Ã¢ÂÂ ' + m.name : ''));
  setEl('sumDim', m.dim||'Ã¢ÂÂ');
  setEl('sumMold','Ã¢ÂÂ');
  setEl('sumFund','Ã¢ÂÂ');
  setEl('sumLed','Ã¢ÂÂ');
  setEl('sumMini','Inclusa no produto');
  setEl('sumRel','Ã¢ÂÂ');
  setEl('pvSku','Ã¢ÂÂ');
  setEl('sumTotal', m.price ? _brl(m.price) : 'Consulte o preÃÂ§o');

  // Navegar para step-7
  goStep(7);

  // Mostrar cabeÃÂ§alho incluso + manter sum-block
  setStyle('inclusoSummaryBlock','display','block');
  document.querySelector('#step-7 .sum-block').style.display='';
  document.querySelector('#step-7 .tags').style.display='none';
  document.querySelector('#step-7 .btn-fin').style.display='none';
  document.querySelector('#step-7 .btn-wpp').style.display='none';
  var backBtn=document.querySelector('#step-7 .btn-back');
  if(backBtn)backBtn.style.display='none';
}

function backToInclusoProduct(){
  setStyle('inclusoSummaryBlock','display','none');
  setStyle('miniInclusoProductSection','display','block');
  setStyle('miniInclusoModelSection','display','none');
  goStep(1);
}

function finalizarIncluso(){
  abrirWpp();
}


// Chave via URL hash (#key=sk-...) ou localStorage Ã¢ÂÂ nunca hardcoded
(function(){
  var hash=window.location.hash;
  var m=hash.match(/[#&]key=([^&]+)/);
  if(m&&m[1]){
    try{localStorage.setItem('funparts_oai_key',decodeURIComponent(m[1]));}catch(e){}
    // Limpa o hash da URL sem recarregar a pÃÂ¡gina
    history.replaceState(null,'',window.location.pathname+window.location.search);
  }
})();
var OPENAI_API_KEY=(function(){try{return localStorage.getItem('funparts_oai_key')||'';}catch(e){return '';}}());

function _pollinationsImage(carName, color, resolve, reject){
  var prompt=
    'Hyper-realistic professional product photo. 1:18 scale die-cast collectible miniature of a '+color+' '+carName+'. '
    +'Positioned on a dark walnut executive desk, 3/4 front-left view, car nose pointing left. '
    +'Correct proportions and silhouette faithful to original '+carName+'. '
    +color+' high-gloss metallic paint, realistic reflections, chrome details, detailed alloy wheels, realistic tires, '
    +'headlights, taillights, air intakes, front grille, side mirrors, visible interior. '
    +'Background: black leather executive chair left, large window right with soft-focus commercial skyscrapers, '
    +'green plant in black pot right, B&W decorative framed artwork, dark hardcover book foreground. '
    +'Soft natural window light from right, realistic paint and desk reflections, '
    +'natural soft shadow beneath miniature, sharp focus on car, blurred background. '
    +'Ultra-photorealistic, 8K, studio product photography, premium luxury composition. '
    +'No people, no text overlays, no distorted logos.';
  var seed=Math.floor(Math.random()*99999);
  var url='https://image.pollinations.ai/prompt/'+encodeURIComponent(prompt)
    +'?width=1344&height=896&model=gptimage&seed='+seed+'&nologo=true&enhance=true';
  console.log('[Funparts] Pollinations URL:', url);
  fetch(url,{signal:AbortSignal.timeout?AbortSignal.timeout(120000):undefined})
    .then(function(resp){
      console.log('[Funparts] Pollinations status:', resp.status, resp.headers.get('content-type'));
      if(resp.ok && (resp.headers.get('content-type')||'').startsWith('image/')){
        resolve(url);
      } else {
        reject(new Error('Erro ao gerar imagem (status '+resp.status+'). Tente novamente.'));
      }
    })
    .catch(function(e){
      console.error('[Funparts] Pollinations error:', e);
      reject(new Error('Sem conexÃÂ£o com o servidor de imagens. Verifique sua internet e tente novamente.'));
    });
}

function generateCarImage(brand, model, year, color){
  return new Promise(function(resolve, reject){
    var carName=(brand+' '+model+(year?' '+year:'')).trim();
    var _prompt=
      'Crie uma imagem hiper-realista em alta resoluÃÂ§ÃÂ£o de uma miniatura em escala 1:18 de um carro da marca '+brand+', modelo '+model+(year?', ano '+year:'')+', na cor '+color+'.\n'+
      'A imagem deve seguir como referÃÂªncia visual o cenÃÂ¡rio de um escritÃÂ³rio executivo moderno, com uma mesa de madeira escura e superfÃÂ­cie levemente brilhante, ambiente elegante, limpo e sofisticado.\n'+
      'O carro deve estar posicionado sobre a mesa como peÃÂ§a principal da composiÃÂ§ÃÂ£o, em visÃÂ£o frontal 3/4, levemente na diagonal, com a dianteira apontada para o lado esquerdo da imagem e a traseira para o lado direito, mantendo proporÃÂ§ÃÂµes realistas de uma miniatura colecionÃÂ¡vel escala 1:18.\n'+
      'O veÃÂ­culo deve ser extremamente detalhado, com aparÃÂªncia de miniatura premium die-cast, pintura brilhante na cor '+color+', reflexos realistas, rodas detalhadas, pneus realistas, farÃÂ³is, lanternas, entradas de ar, grade frontal, retrovisores, interior visÃÂ­vel quando aplicÃÂ¡vel, acabamento fiel ao modelo real '+model+(year?' '+year:'')+' da marca '+brand+'.\n'+
      'NÃÂ£o alterar as proporÃÂ§ÃÂµes originais do carro. NÃÂ£o deixar o carro mais largo, mais estreito, mais alto ou mais baixo do que o modelo real. Manter fielmente a silhueta, comprimento, largura, altura, entre-eixos, formato dos farÃÂ³is, lanternas, para-choques, rodas, portas, capÃÂ´, teto e demais caracterÃÂ­sticas do veÃÂ­culo original.\n'+
      'A composiÃÂ§ÃÂ£o deve parecer uma fotografia profissional de produto dentro de um escritÃÂ³rio.\n'+
      'CenÃÂ¡rio: Mesa executiva de madeira escura com textura realista e reflexos suaves. Cadeira de escritÃÂ³rio preta em couro ao fundo, posicionada no lado esquerdo. Porta-canetas preto com canetas metÃÂ¡licas no lado esquerdo da mesa. ArmÃÂ¡rio ou aparador de madeira ao fundo. Quadro decorativo preto e branco apoiado no aparador, levemente desfocado. Janela grande no lado direito, com vista desfocada para prÃÂ©dios comerciais. Planta verde em vaso preto no lado direito. Livro ou caderno escuro no canto direito da mesa. Caneta metÃÂ¡lica sobre o caderno no primeiro plano.\n'+
      'IluminaÃÂ§ÃÂ£o: Luz natural suave entrando pela janela lateral direita. Reflexos realistas na pintura do carro e na mesa. Sombras naturais e suaves abaixo da miniatura. Profundidade de campo realista, com o carro em foco e o fundo levemente desfocado.\n'+
      'Estilo visual: Hiper-realismo. Fotografia profissional de produto. Alta resoluÃÂ§ÃÂ£o. Ultra detailed. Realistic reflections. Realistic shadows. Premium collectible miniature. Executive office environment. Clean luxury composition.\n'+
      'Formato: ProporÃÂ§ÃÂ£o horizontal 16:9. Enquadramento centralizado no carro com espaÃÂ§o ao redor para mostrar o cenÃÂ¡rio. NÃÂ£o inserir pessoas. NÃÂ£o inserir textos aleatÃÂ³rios. NÃÂ£o distorcer logotipos ou emblemas do carro. NÃÂ£o criar um carro genÃÂ©rico; o veÃÂ­culo deve ser fiel ao modelo '+model+(year?' '+year:'')+' da marca '+brand+'.';

    function _setStatus(txt){var el=document.getElementById('aiLoadingStatus');if(el)el.textContent=txt;}

    // Ã¢ÂÂÃ¢ÂÂ Proxy Cloudflare Worker Ã¢ÂÂ chave OpenAI fica server-side Ã¢ÂÂÃ¢ÂÂ
    _setStatus('Gerando com OpenAI (alta resoluÃÂ§ÃÂ£o)Ã¢ÂÂ¦');
    var xhr=new XMLHttpRequest();
    xhr.open('POST','https://funparts-ai-proxy.rodox1209.workers.dev',true);
    xhr.setRequestHeader('Content-Type','application/json');
    xhr.timeout=120000;
    xhr.onload=function(){
      try{
        var data=JSON.parse(xhr.responseText);
        if(xhr.status>=400){
          reject(new Error((data.error&&data.error.message)||('HTTP '+xhr.status)));return;
        }
        var item=data.data&&data.data[0];
        if(!item){reject(new Error('Resposta vazia'));return;}
        if(item.b64_json)resolve('data:image/png;base64,'+item.b64_json);
        else if(item.url)resolve(item.url);
        else reject(new Error('Formato inesperado'));
      }catch(e){reject(new Error(e.message));}
    };
    xhr.onerror=function(){reject(new Error('Erro de conexÃÂ£o com o servidor'));};
    xhr.ontimeout=function(){reject(new Error('Tempo esgotado. Tente novamente.'));};
    xhr.send(JSON.stringify({model:'gpt-image-1',prompt:_prompt,n:1,size:'1536x1024',quality:'medium'}));
  });
}

function salvarApiKey(){
  var k=document.getElementById('aiApiKey')?document.getElementById('aiApiKey').value.trim():'';
  if(!k||!k.startsWith('sk-')){
    setStyle('aiErrorState','display','block');
    setEl('aiErrorState','Ã¢ÂÂ  Chave invÃÂ¡lida. Deve comeÃÂ§ar com sk-');
    return;
  }
  OPENAI_API_KEY=k;
  setStyle('aiKeySection','display','none');
  setStyle('aiKeyOk','display','block');
  setStyle('aiErrorState','display','none');
}

var AI_COLORS=[
  {name:'Vermelho Ferrari',hex:'#CC0000'},{name:'Vermelho Escuro',hex:'#8B0000'},
  {name:'Laranja',hex:'#FF6600'},{name:'Amarelo',hex:'#FFD700'},
  {name:'Verde BritÃÂ¢nico',hex:'#005C2E'},{name:'Verde Lima',hex:'#7DC26A'},
  {name:'Azul MetÃÂ¡lico',hex:'#1C4B9C'},{name:'Azul Celeste',hex:'#4DA6FF'},
  {name:'Turquesa',hex:'#00B5B0'},{name:'Roxo',hex:'#6B3FA0'},
  {name:'Rosa',hex:'#E8568A'},{name:'Preto',hex:'#111111'},
  {name:'Cinza Escuro',hex:'#444444'},{name:'Cinza Grafite',hex:'#777777'},
  {name:'Prata',hex:'#C0C0C0'},{name:'Branco',hex:'#EFEFEF'},
  {name:'Champagne',hex:'#D4B896'},{name:'Dourado',hex:'#C8A400'},
];

function initColorPalette(){
  var palette=document.getElementById('aiColorPalette');
  if(!palette||palette.children.length>0)return;
  AI_COLORS.forEach(function(c){
    var sw=document.createElement('div');
    sw.title=c.name;
    sw.style.cssText='aspect-ratio:1;border-radius:7px;background:'+c.hex+';cursor:pointer;border:2px solid #2a2a2a;transition:border .12s,transform .12s;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);';
    sw.onclick=function(){
      palette.querySelectorAll('div').forEach(function(s){s.style.border='2px solid #2a2a2a';s.style.transform='scale(1)';});
      sw.style.border='2px solid #e07b00';
      sw.style.transform='scale(1.18)';
      document.getElementById('aiCarColor').value=c.name;
    };
    palette.appendChild(sw);
  });
}

function initApenaColorPalette(){var palette=document.getElementById('apenaColorPalette');if(!palette||palette.children.length>0)return;AI_COLORS.forEach(function(c){var sw=document.createElement('div');sw.title=c.name;sw.style.cssText='aspect-ratio:1;border-radius:7px;background:'+c.hex+';cursor:pointer;border:2px solid #2a2a2a;transition:border .12s,transform .12s;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);';sw.onclick=function(){palette.querySelectorAll('div').forEach(function(s){s.style.border='2px solid #2a2a2a';s.style.transform='scale(1)';});sw.style.border='2px solid #e07b00';sw.style.transform='scale(1.18)';document.getElementById('apenaCarColor').value=c.name;};palette.appendChild(sw);});}
async function gerarVisualizacaoApenas(){initApenaColorPalette();var brand=(document.getElementById('apenaCarBrand')||{}).value||S.miniBrand||'';var model=(document.getElementById('apenaCarModel')||{}).value||S.miniModel||'';var year=(document.getElementById('apenaCarYear')||{}).value||'';var color=(document.getElementById('apenaCarColor')||{}).value||'';brand=brand.trim();model=model.trim();year=year.trim();color=color.trim();if(!brand||!model||!color){setStyle('apenaErrorState','display','block');hideAiPopup();setEl('apenaErrorState','Ã¢ÂÂ  Selecione uma marca, preencha o modelo e selecione uma cor.');return;}setStyle('apenaErrorState','display','none');setStyle('apenaGenerateBtn','display','none');setStyle('apenaGeneratedResult','display','none');setStyle('apenaLoadingState','display','block');showAiPopup();var carName=[brand,model,year].filter(Boolean).join(' ');S.miniBrand=brand;S.miniModel=model;S.aiCarName=carName;S.aiCarColor=color;_detTopViewUrl='';_detTopViewKey='';try{var imgUrl=await Promise.race([generateTopViewPromise((brand+' '+model+(year?' '+year:'')).trim(),color),new Promise(function(_r,rej){setTimeout(function(){rej(new Error('Tempo esgotado (90s). Verifique sua chave OpenAI.'));},90000);})]);setStyle('apenaLoadingState','display','none');setStyle('apenaGenerateBtn','display','block');setStyle('apenaGeneratedResult','display','block');hideAiPopup();var img=document.getElementById('apenaGeneratedImg');if(img)img.src=imgUrl;_detTopViewUrl=imgUrl;_detTopViewKey=([brand,model,year].filter(Boolean).join(' '))+'|'+color;var hero=document.getElementById('miniStep1HeroImg');if(hero){hero.style.display='flex';hero.style.padding='0';hero.style.background='#0d0d0d';hero.innerHTML='<img src="'+imgUrl+'" style="width:100%;height:100%;object-fit:cover;border-radius:0;display:block;">';}setEl('pvMod',brand+(model?' Ã¢ÂÂ '+model:''));goStep(3);}catch(e){setStyle('apenaLoadingState','display','none');setStyle('apenaGenerateBtn','display','block');setStyle('apenaErrorState','display','block');setEl('apenaErrorState','Ã¢ÂÂ  '+(e.message||'Erro desconhecido'));}}
async function gerarVisualizacaoIA(){
  initColorPalette();
  var brand=(document.getElementById('aiCarBrand')||{}).value||'';
  var model=(document.getElementById('aiCarModel')||{}).value||'';
  var year=(document.getElementById('aiCarYear')||{}).value||'';
  var color=document.getElementById('aiCarColor').value.trim();
  brand=brand.trim(); model=model.trim(); year=year.trim();
  var carName=(brand+' '+model+(year?' '+year:'')).trim();
  if(!brand||!model||!color){
    setStyle('aiErrorState','display','block');
    setEl('aiErrorState','Ã¢ÂÂ  Preencha a marca, o modelo e selecione uma cor.');
    return;
  }

  setStyle('aiErrorState','display','none');
  setStyle('aiGenerateBtn','display','none');
  setStyle('aiLoadingState','display','block');
  showAiPopup();
  S.aiCarName=carName;
  S.aiCarColor=color;
  S.incBrand=brand;
  try{
    var imgUrl=await generateCarImage(brand,model,year,color);
    var fakeModel={name:color+' '+carName,imgs:[imgUrl],price:null,desc:'VisualizaÃÂ§ÃÂ£o gerada por IA \u00b7 '+color+' '+carName};
    setStyle('aiLoadingState','display','none');
    setStyle('aiGenerateBtn','display','block');
    hideAiPopup();
    selInclusoModel(fakeModel);
  }catch(e){
    setStyle('aiLoadingState','display','none');
    setStyle('aiGenerateBtn','display','block');
    hideAiPopup();
    setStyle('aiErrorState','display','block');
    var msg=e.message||'Erro desconhecido';
    if(msg.includes('401')){
      msg='Chave invÃÂ¡lida ou expirada. Verifique a chave em platform.openai.com';
    }
    setEl('aiErrorState','Ã¢ÂÂ  '+msg);
  }
}

function backToMiniChoice(){
  /* A REDOMA NAO PASSA POR ESTA TELA.
     "Ja tenho a miniatura / quero com a miniatura inclusa" e' pergunta do
     fluxo de QUADRO. Quem estava comprando uma redoma e clicava em Voltar caia
     nela: a lista de linhas sumia, o titulo continuava dizendo Redomas, e a
     unica saida era "Iniciar nova personalizacao".
     No fluxo de redoma, Voltar volta para a escolha de categoria. */
  if(typeof _ehRedoma==='function' && _ehRedoma()){ goStep(0); return; }
  /* SOMENTE QUADRO (05/10/2026): quem esta nos quadros prontos ou na IA
     volta para a tela dos dois caminhos; dela, para "Com ou sem miniatura" */
  if((S.ehPronto || S.tela1==='apenas') && _temPronto()){ _mostraEscolhaApenas(); return; }
  S.ehPronto=false;
  setStyle('miniEscolhaApenasSection','display','none');
  _infoApenas(false);
  setStyle('miniInclusoAISection','display','none');
  setStyle('miniApenasSection','display','none');
  setStyle('miniChoiceSection','display','block');
  S.tela1='escolha';
  S.incProduto=null;
  if(typeof aplicarModoCatalogo==='function')aplicarModoCatalogo(false);
  setStyle('step1NavBtns','display','none');
}

/* === SOMENTE QUADRO: DOIS CAMINHOS (05/10/2026) ===
   "Somente quadro" deixa de ir direto para a IA e oferece:
     1) Quadros prontos para sua miniatura -- produtos de catalogo SEM a
        miniatura, cadastrados no painel (aba "Quadros prontos"), com
        categorias proprias. Viajam pela mesma estrada do "Quadro incluso
        miniatura" (lista, ficha, carrinho, preco conferido no servidor pelo
        produto_id); o S.ehPronto so troca a FONTE do catalogo e os textos
        que falam da miniatura.
     2) Personalize o quadro para sua miniatura -- a tela da IA, intocada.
   Sem nenhum quadro pronto publicado, "Somente quadro" continua indo direto
   para a IA: a tela nova nunca aparece com uma prateleira vazia. */
function selMiniChoice(choice){
  if(choice==='pronto'||choice==='ia'){ selApenasCaminho(choice); return; }
  if(choice==='apenas' && _temPronto()){ _mostraEscolhaApenas(); return; }
  S.ehPronto=false;
  _selMiniChoiceBase(choice);
}
function _mostraEscolhaApenas(){
  S.miniChoice='apenas'; S.ehPronto=false; S.tela1='escolhaApenas'; S.incProduto=null;
  if(typeof aplicarModoCatalogo==='function')aplicarModoCatalogo(false);
  ['miniChoiceSection','miniInclusoAISection','miniApenasSection','miniSection'].forEach(function(id){ setStyle(id,'display','none'); });
  setStyle('miniEscolhaApenasSection','display','block');
  setStyle('step1NavBtns','display','none');
  setStyle('step1Title','display','none');
  setStyle('step1Sub','display','none');
  setStyle('sidebarMiniInfo','display','block');
  _infoApenas(true);
  try{ _rotuloRedoma(false); }catch(e){}
}
function selApenasCaminho(c){
  setStyle('miniEscolhaApenasSection','display','none');
  _infoApenas(false);
  if(c==='pronto' && _temPronto()){
    S.ehPronto=true;
    _selMiniChoiceBase('incluso');
    setEl('step1Title','Quadros prontos para sua miniatura');
    setEl('step1Sub','Selecione o quadro da sua prefer\u00eancia');
    return;
  }
  S.ehPronto=false;
  _selMiniChoiceBase('apenas');
}
/* o aviso lateral da tela nova; ao sair dela o aviso antigo volta como estava */
function _infoApenas(on){
  var a=document.getElementById('miniInfoApenas'), p=document.getElementById('miniInfoPaths');
  if(!a) return;
  if(on){ a.style.display='block'; if(p)p.style.display='none'; }
  else if(a.style.display!=='none'){ a.style.display='none'; if(p)p.style.display='block'; }
}
function _selMiniChoiceBase(choice){
  S.miniChoice=choice;
  S.tela1=(choice==='incluso')?'catalogo':'apenas';
  // fora do catalogo o aviso lateral volta ao normal
  if(choice!=='incluso') setStyle('sidebarMiniInfo','display','block');
  setStyle('miniChoiceSection','display','none');
  setStyle('miniSection','display','block');
  setEl('step1Title','QUADRO PARA MINIATURAS');
  setEl('step1Sub','Selecione o quadro da sua preferÃÂªncia');
  setStyle('step1Title','display','');
  setStyle('step1Sub','display','');

  if(choice==='incluso'){
    // Modo incluso: mostrar seÃÂ§ÃÂ£o de IA em vez de brand logos
    setStyle('miniSection','display','none');
    setStyle('miniInclusoAISection','display','block');
    // o aviso dos "dois caminhos" so vale nas etapas anteriores
    setStyle('sidebarMiniInfo','display','none');
    setStyle('step1NavBtns','display','none');
    S.incProduto=null;
    aplicarModoCatalogo(false);
    renderInclusoBrands();

  } else {
    // Modo apenas: formulÃÂ¡rio AI
    setStyle('miniSection','display','none');
    setStyle('miniApenasSection','display','block');
    setStyle('step1NavBtns','display','none');
    setTimeout(initApenaColorPalette,50);
  }
}
function selMiniBrand(card,brand){
  if(S.miniChoice==='incluso'){
    selMiniBrandIncluso(card,brand);
    return;
  }
  document.querySelectorAll('#miniBrands .bcard').forEach(c=>c.classList.remove('sel'));
  card.classList.add('sel');
  S.miniBrand=brand;
  setEl('pvMod',brand+(S.miniModel?' Ã¢ÂÂ '+S.miniModel:''));
}

function updateMiniModel(){
  S.miniModel=document.getElementById('miniModelInput').value;
  setEl('pvMod',S.miniBrand+(S.miniModel?' Ã¢ÂÂ '+S.miniModel:''));
  setEl('carLbl',S.miniModel||S.miniBrand);
  updateBadgeTL(S.miniModel||S.miniBrand);
  const iF1=S.miniBrand==='Formula 1';
  S.legoF1=iF1;
  updateFixedRelevo();
}

function renderMiniSizes(){
  const el=document.getElementById('miniSizeOpts');
  el.innerHTML='';
  MINI_SIZES.forEach((sz,i)=>{
    const d=document.createElement('div');
    d.className='ocard'+(i===0?' sel':'');
    d.innerHTML=`<div class="ochk">${i===0?'Ã¢ÂÂ':''}</div><div class="oname">${sz.label}</div><div class="odesc">Escala: ${sz.scale}</div>`;
    d.onclick=()=>selMiniSize(d,sz);
    el.appendChild(d);
  });
  S.miniSize=MINI_SIZES[0].id;
  S.miniDim=MINI_SIZES[0].label;
}

function selMiniSize(card,sz){
  document.querySelectorAll('#miniSizeOpts .ocard').forEach(c=>{c.classList.remove('sel');c.querySelector('.ochk').textContent='';});
  card.classList.add('sel');
  card.querySelector('.ochk').textContent='Ã¢ÂÂ';
  S.miniSize=sz.id;
  S.miniDim=sz.label;
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ STEP 3: MINIATURA Ã¢ÂÂÃ¢ÂÂ
function selMiniOpt(opt){
  S.miniOpt=opt;
  document.getElementById('mOwnCard').classList.toggle('sel',opt==='own');
  document.getElementById('mBuyCard').classList.toggle('sel',opt==='buy');
  setStyle('ownSection','display',opt==='own'?'block':'none');
  setStyle('buySection','display',opt==='buy'?'block':'none');
  calcPrice();
}

function selDisp(row,key,label){
  document.querySelectorAll('#buySection .rrow').forEach(r=>r.classList.remove('sel'));
  row.classList.add('sel');
  S.disp=key;
}

function togCustom(row,label){
  row.classList.toggle('sel');
  const box=row.querySelector('.ckbox');
  const on=row.classList.contains('sel');
  box.textContent=on?'Ã¢ÂÂ':'';
  const extra=parseInt(row.querySelector('.ckextra').textContent.replace(/\D/g,''));
  if(on){S.customs.push(label);S.customExtra+=extra;}
  else{S.customs=S.customs.filter(c=>c!==label);S.customExtra-=extra;}
  calcPrice();
}

function trigUpload(){document.getElementById('fileInput').click();}
function handleFile(e){
  if(e.target.files[0]){
    const z=document.querySelector('.upload-z');
    z.querySelector('.utit').textContent='Ã¢ÂÂ '+e.target.files[0].name;
    z.querySelector('.udesc').textContent='Foto recebida. Nossa equipe validarÃÂ¡ a escala.';
  }
}

// Ã¢ÂÂÃ¢ÂÂ STEP 4: DETALHAMENTO Ã¢ÂÂÃ¢ÂÂ
var SCALE_FRAMES={
  '1:43':['25x35cm'],
  '1:24':['25x35cm','49x49cm'],
  '1:18':['49x49cm','40x66,5cm'],
  '1:12':['40x66,5cm']
};

var FIBRA_B64="images/img_039.jpg";
var FUNDO_IMAGES={
  "25x35cm":"images/img_040.jpg",
  "49x49cm":"images/img_041.jpg",
  "40x66,5cm":"images/img_042.jpg"
};
var DIM_IMAGES={
  "25x35cm":"images/img_043.png",
  "49x49cm":"images/img_044.png",
  "40x66,5cm":"images/img_045.png",
};
var DIM_STYLE={
  '25x35cm':  {cls:'m-fibra', ratio:'1303/1829'},
  '49x49cm':  {cls:'m-fibra', ratio:'525/527'},
  '40x66,5cm':{cls:'m-fibra', ratio:'800/1266'}
};
// Moldura images for miniatura preview (dimension ÃÂ tipo)
var MINI_MOLDURA_IMAGES={
  '25x35cm':  {fibra:'https://lh3.googleusercontent.com/d/1gISNsZWMTieUpIlOR8mXAEMfwcdxlnAY', laca:'https://lh3.googleusercontent.com/d/1AA0l-XiKaWFspkQYcEGqrnHQ2DC86PNX'},
  '40x66,5cm':{fibra:'https://lh3.googleusercontent.com/d/1Y2Pj3MoWsb75czP2alkPqBgbIIy0-4Eb', laca:'https://lh3.googleusercontent.com/d/1Yt_ldtRaI_TPGhPieFGsQ762A-3FXTT2'},
  '49x49cm':  {fibra:'https://lh3.googleusercontent.com/d/1SZLlOB6U2IKWYTr2CWC2G6craO8LgGv7', laca:'https://lh3.googleusercontent.com/d/1OXb1ET16x7qKrN5mxB8WTTPfKEFzpSbv'}
};
var MINI_SCALE_IMGS={
  '25x35cm':  'images/img_046.jpg',
  '49x49cm':  'images/img_047.jpg',
  '40x66,5cm':'images/img_048.jpg',
  '66,5x40cm':'images/img_049.jpg'
};
function updateMiniRefImg(){
  var el=document.getElementById('miniScaleImg');
  if(!el)return;
  var img=MINI_SCALE_IMGS[S.quadroDim];
  if(img){el.src=img;var wm=document.querySelector('#wallModalBox img');if(wm)wm.src=img;}
}

// Ã¢ÂÂÃ¢ÂÂ DETALHAMENTO: top-view car overlay Ã¢ÂÂÃ¢ÂÂ
var _detTopViewUrl='';
var _detTopViewKey='';

// Multiplicadores calibrados pelo usuÃÂ¡rio para cada combinaÃÂ§ÃÂ£o escala ÃÂ quadro
var DET_SIZE_MULT={
  '43_25x35':1.40,
  '24_25x35':1.20,
  '24_49x49':1.40,
  '18_49x49':1.36,
  '18_40x66.5':1.275
};
function getDetCarSize(scale,quadroDim){
  var ratio=parseInt((scale||'1:43').split(':')[1],10)||43;
  var carL=4500/ratio;
  var dims=(quadroDim||'25x35cm').replace('cm','').replace(',','.').split('x').map(parseFloat);
  var longMM=Math.max(dims[0]||35,dims[1]||35)*10;
  var dimKey=(quadroDim||'').replace('cm','').replace(',','.');
  var mult=DET_SIZE_MULT[ratio+'_'+dimKey]||1.0;
  return{hPct:Math.min(0.88,carL/longMM*mult)};
}

function generateTopViewPromise(carName,color){
  return new Promise(function(resolve,reject){
    var prompt=
      'Gere uma imagem de vista superior (top view) de uma miniatura colecionÃÂ¡vel diecast premium do carro '+carName+', na cor '+color+'.\n'+
      'POSICIONAMENTO OBRIGATÃÂRIO DA CÃÂMERA:\n'+
      'A cÃÂ¢mera deve estar posicionada exatamente acima do centro do veÃÂ­culo, apontada verticalmente para baixo em um ÃÂ¢ngulo exato de 90 graus.\n'+
      'A lente deve estar perfeitamente paralela ao plano horizontal do veÃÂ­culo.\n'+
      'NÃÂ£o utilizar perspectiva fotogrÃÂ¡fica. NÃÂ£o utilizar lente grande-angular. NÃÂ£o utilizar visÃÂ£o isomÃÂ©trica. NÃÂ£o utilizar vista diagonal. NÃÂ£o utilizar vista 3/4.\n'+
      'NÃÂ£o mostrar excessivamente as laterais, a dianteira ou a traseira do veÃÂ­culo.\n'+
      'ALINHAMENTO OBRIGATÃÂRIO:\n'+
      'O eixo longitudinal central do veÃÂ­culo deve estar perfeitamente reto e vertical na imagem.\n'+
      'ORIENTAÃÂÃÂO CRÃÂTICA Ã¢ÂÂ NÃÂO INVERTER: a DIANTEIRA do carro deve ficar na METADE SUPERIOR da imagem e a TRASEIRA na METADE INFERIOR.\n'+
      'Na PARTE DE CIMA da imagem devem aparecer: capÃÂ´, grade frontal, farÃÂ³is dianteiros e para-choque dianteiro.\n'+
      'Na PARTE DE BAIXO da imagem devem aparecer: porta-malas, aerofÃÂ³lio traseiro, lanternas traseiras e escapamento.\n'+
      'O carro aponta para cima, como se estivesse avanÃÂ§ando em direÃÂ§ÃÂ£o ao topo da imagem.\n'+
      'O centro do para-choque dianteiro, o centro do teto e o centro do para-choque traseiro devem formar uma ÃÂºnica linha vertical reta.\n'+
      'As rodas do lado esquerdo e direito devem permanecer perfeitamente alinhadas e simÃÂ©tricas.\n'+
      'O veÃÂ­culo nÃÂ£o pode estar rotacionado, inclinado ou posicionado diagonalmente.\n'+
      'FIDELIDADE DO VEÃÂCULO:\n'+
      'Preservar fielmente o modelo, carroceria, cor, proporÃÂ§ÃÂµes, teto, capÃÂ´, vidros, aerofÃÂ³lio, entradas de ar, rodas e todos os detalhes visÃÂ­veis da miniatura original.\n'+
      'NÃÂ£o modificar o design do veÃÂ­culo. NÃÂ£o inventar peÃÂ§as. NÃÂ£o alterar o modelo das rodas.\n'+
      'NÃÂ£o transformar a miniatura em um carro real em tamanho natural. Manter aparÃÂªncia hiper-realista de miniatura diecast premium.\n'+
      'PROPORÃÂÃÂES REAIS (crÃÂ­tico): um carro ÃÂ© tipicamente 2,3 a 2,5 vezes mais comprido do que largo. NÃÂ£o esticar nem alargar o veÃÂ­culo para preencher a largura da imagem. A largura da carroceria deve ocupar aproximadamente 40% da largura da imagem, deixando espaÃÂ§o transparente nas laterais.\n'+
      'COMPOSIÃÂÃÂO:\n'+
      'Mostrar o veÃÂ­culo inteiro, sem cortar nenhuma parte. Centralizar perfeitamente o veÃÂ­culo na tela.\n'+
      'Manter margens iguais nos quatro lados. Usar composiÃÂ§ÃÂ£o totalmente simÃÂ©trica.\n'+
      'Fundo transparente, uniforme e sem elementos adicionais. NÃÂ£o inserir piso, cenÃÂ¡rio, textos, logotipos adicionais ou objetos.\n'+
      'OPACIDADE (crÃÂ­tico): todas as superfÃÂ­cies do veÃÂ­culo Ã¢ÂÂ carroceria, para-brisa, vidros laterais e teto Ã¢ÂÂ devem ser materiais sÃÂ³lidos e totalmente opacos (pintados ou vidro fumÃÂª). Nenhum furo, ÃÂ¡rea vazada ou transparente dentro da silhueta do carro. A transparÃÂªncia deve existir apenas fora do contorno do veÃÂ­culo.\n'+
      'ILUMINAÃÂÃÂO:\n'+
      'IluminaÃÂ§ÃÂ£o de estÃÂºdio suave e uniforme, distribuÃÂ­da igualmente pelos dois lados.\n'+
      'Evitar sombras laterais fortes que prejudiquem a simetria.\n'+
      'Utilizar apenas uma sombra muito suave e centralizada abaixo da miniatura, caso seja necessÃÂ¡ria para preservar o volume.\n'+
      'RESULTADO FINAL:\n'+
      'Imagem tÃÂ©cnica, ortogrÃÂ¡fica, perfeitamente centralizada e simÃÂ©trica, adequada para aplicaÃÂ§ÃÂ£o automÃÂ¡tica em um mockup digital.\n'+
      'Vista superior pura. Top view exata. CÃÂ¢mera a 90 graus. Zero perspectiva. Zero rotaÃÂ§ÃÂ£o diagonal. Zero vista 3/4.\n'+
      'Alta nitidez em todo o veÃÂ­culo. Fundo transparente.\n'+
      'LEMBRETE FINAL DE ORIENTAÃÂÃÂO (obrigatÃÂ³rio): o capÃÂ´ e os farÃÂ³is dianteiros OBRIGATORIAMENTE na parte SUPERIOR da imagem; as lanternas traseiras na parte INFERIOR. Nunca inverter o carro.';
    var xhr=new XMLHttpRequest();
    xhr.open('POST','https://funparts-ai-proxy.rodox1209.workers.dev',true);
    xhr.setRequestHeader('Content-Type','application/json');
    xhr.timeout=120000;
    xhr.onload=function(){
      try{
        var data=JSON.parse(xhr.responseText);
        if(xhr.status>=400){
          reject(new Error((data.error&&data.error.message)||('HTTP '+xhr.status)));return;
        }
        var item=data.data&&data.data[0];
        if(!item){reject(new Error('Resposta vazia'));return;}
        if(item.b64_json)resolve('data:image/png;base64,'+item.b64_json);
        else if(item.url)resolve(item.url);
        else reject(new Error('Formato inesperado'));
      }catch(e){reject(e);}
    };
    xhr.onerror=function(){reject(new Error('Erro de conexÃÂ£o com o servidor'));};
    xhr.ontimeout=function(){reject(new Error('Tempo esgotado. Tente novamente.'));};
    xhr.send(JSON.stringify({
      model:'gpt-image-1',
      prompt:prompt,
      n:1,
      size:'1024x1536',
      quality:'medium',
      background:'transparent',
      output_format:'png'
    }));
  });
}

// Remove background from top-view image using canvas pixel processing
// Works regardless of background color returned by the API (white, gray, etc.)
function removeImageBackground(dataUrl){
  return new Promise(function(resolve){
    var canvas=document.createElement('canvas');
    var ctx=canvas.getContext('2d');
    var img=new Image();
    img.onload=function(){
      canvas.width=img.width;
      canvas.height=img.height;
      ctx.drawImage(img,0,0);
      try{
        var d=ctx.getImageData(0,0,canvas.width,canvas.height);
        var px=d.data;
        var w=canvas.width,h=canvas.height;
        // Sample 8 edge points to determine background color
        var corners=[
          [0,0],[w-1,0],[0,h-1],[w-1,h-1],
          [Math.floor(w/2),0],[0,Math.floor(h/2)],
          [Math.floor(w/2),h-1],[w-1,Math.floor(h/2)]
        ];
        var rs=0,gs=0,bs=0;
        corners.forEach(function(c){
          var i=(c[1]*w+c[0])*4;
          rs+=px[i];gs+=px[i+1];bs+=px[i+2];
        });
        var n=corners.length;
        var bgR=Math.round(rs/n),bgG=Math.round(gs/n),bgB=Math.round(bs/n);
        var tolerance=22;
        var feather=38;
        // Ã¢ÂÂÃ¢ÂÂ FLOOD-FILL from edges: only remove background pixels reachable from border Ã¢ÂÂÃ¢ÂÂ
        // Conservative tolerance preserves ALL interior areas (glass, windshield, trim)
        var visited=new Uint8Array(w*h);
        var qx=[],qy=[],qi=0;
        function isBg(x,y){
          var i=(y*w+x)*4;
          if(px[i+3]<10)return true;
          var dr=px[i]-bgR,dg=px[i+1]-bgG,db=px[i+2]-bgB;
          return(dr*dr+dg*dg+db*db)<tolerance*tolerance;
        }
        function seed(x,y){if(!visited[y*w+x]&&isBg(x,y)){visited[y*w+x]=1;qx.push(x);qy.push(y);}}
        for(var x=0;x<w;x++){seed(x,0);seed(x,h-1);}
        for(var y=1;y<h-1;y++){seed(0,y);seed(w-1,y);}
        var DX=[0,0,1,-1],DY=[1,-1,0,0];
        while(qi<qx.length){
          var cx=qx[qi],cy=qy[qi];qi++;
          for(var k=0;k<4;k++){var nx=cx+DX[k],ny=cy+DY[k];seed(nx,ny);}
        }
        // Apply transparency only to edge-reachable background pixels
        for(var i=0;i<w*h;i++){
          if(visited[i]){
            var p=i*4;
            var dr=px[p]-bgR,dg=px[p+1]-bgG,db=px[p+2]-bgB;
            var dist=Math.sqrt(dr*dr+dg*dg+db*db);
            if(dist<tolerance){px[p+3]=0;}
            else if(dist<feather){px[p+3]=Math.round(px[p+3]*((dist-tolerance)/(feather-tolerance)));}
          }
        }
        ctx.putImageData(d,0,0);
        // Crop to car bounding box so naturalWidth/naturalHeight = actual car ratio
        var minX=w,maxX=0,minY=h,maxY=0;
        for(var y=0;y<h;y++){for(var x=0;x<w;x++){if(px[(y*w+x)*4+3]>15){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}}}
        if(maxX>minX&&maxY>minY){
          var pad=6;
          minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);
          maxX=Math.min(w-1,maxX+pad);maxY=Math.min(h-1,maxY+pad);
          var cw=maxX-minX+1,ch=maxY-minY+1;
          var cc=document.createElement('canvas');cc.width=cw;cc.height=ch;
          cc.getContext('2d').putImageData(ctx.getImageData(minX,minY,cw,ch),0,0);
          // Resize to physical car aspect ratio (width:height = 1900:4500 Ã¢ÂÂ 0.422)
          // so naturalWidth/naturalHeight always matches real car proportions
          var targetW=Math.round(ch*(1900/4500));
          var rc=document.createElement('canvas');rc.width=targetW;rc.height=ch;
          rc.getContext('2d').drawImage(cc,0,0,cw,ch,0,0,targetW,ch);
          resolve(rc.toDataURL('image/png'));
        } else {
          resolve(canvas.toDataURL('image/png'));
        }
      }catch(e){
        // Canvas tainted or other error Ã¢ÂÂ return original
        resolve(dataUrl);
      }
    };
    img.onerror=function(){resolve(dataUrl);};
    img.src=dataUrl;
  });
}

// Correcao deterministica de orientacao: se a IA gerar o carro invertido, o giro resolve na hora.
function toggleCarFlip(){ S.carFlip=!S.carFlip; applyCarFlip(); }
function applyCarFlip(){
  var el=document.getElementById('detPvCar');
  if(el) el.style.transform=S.carFlip?'rotate(180deg)':'';
  var b=document.getElementById('btnFlipCar');
  if(b) b.style.display=(S.tipo==='mini'&&_detTopViewUrl)?'inline-block':'none';
}

function applyDetCarOverlay(){
  var el=document.getElementById('detPvCar');
  if(!el||!_detTopViewUrl||!S.miniScale||!S.quadroDim){if(el)el.style.display='none';return;}
  var sz=getDetCarSize(S.miniScale,S.quadroDim);
  var quadro=document.querySelector('#livePv .quadro');
  if(!quadro)return;
  var qW=quadro.offsetWidth,qH=quadro.offsetHeight;
  // Use the natural image dimensions to determine display ratio (prevents stretching)
  var natW=el.naturalWidth||1024;
  var natH=el.naturalHeight||1536;
  var carH=qH*sz.hPct;
  var carW=carH*(natW/natH);
  // Place in interior: border ~12% top, ~12% bottom Ã¢ÂÂ interior center at 50%
  var top=qH*0.12+(qH*0.76-carH)/2;
  var left=(qW-carW)/2;
  el.style.width=carW+'px';
  el.style.height=carH+'px';
  el.style.left=left+'px';
  el.style.top=top+'px';
  el.style.display='block';
  applyCarFlip();
}

async function triggerDetTopView(){
  if(S.tipo==='lego')return;
  var brand=(document.getElementById('aiCarBrand')||{}).value||(document.getElementById('apenaCarBrand')||{}).value||S.miniBrand||'';
  var model=(document.getElementById('aiCarModel')||{}).value||(document.getElementById('apenaCarModel')||{}).value||S.miniModel||'';
  var year=(document.getElementById('aiCarYear')||{}).value||(document.getElementById('apenaCarYear')||{}).value||'';
  var color=(document.getElementById('aiCarColor')||{}).value||(document.getElementById('apenaCarColor')||{}).value||S.aiCarColor||'';
  brand=brand.trim();model=model.trim();year=year.trim();color=color.trim();
  var carName=[brand,model,year].filter(Boolean).join(' ')||S.aiCarName||'';
  if(!carName||!color)return;
  var key=carName+'|'+color;
  if(_detTopViewKey===key&&_detTopViewUrl){var _cH=document.getElementById('detPvCar');if(_cH){if(_cH.src!==_detTopViewUrl){_cH.onload=function(){applyDetCarOverlay();};_cH.src=_detTopViewUrl;}else{applyDetCarOverlay();}}return;}
  var loader=document.getElementById('detPvCarLoader');
  var el=document.getElementById('detPvCar');
  if(loader)loader.style.display='block';
  if(el)el.style.display='none';
  showAiPopup('FanÃÂ¡tico, essa miniatura ÃÂ© sensacional.<br>JÃÂ¡ consegue imaginar ela em um quadro?<br>Em instantes iremos demonstrar alguns modelos para que consiga escolher qual irÃÂ¡ combinar com o seu ambiente.','Aguarde! Estamos gerando uma nova imagem da vista superior da sua miniatura.');
  try{
    var rawUrl=await generateTopViewPromise(carName,color);
    var url=await removeImageBackground(rawUrl);
    _detTopViewUrl=url;
    _detTopViewKey=key;
    if(el){el.src=url;el.onload=function(){applyDetCarOverlay();};}
    else{applyDetCarOverlay();}
  }catch(e){
    console.warn('[Funparts] top-view:',e.message);
    if(e.message==='sem-key'&&loader){
      loader.innerHTML='<div style="color:rgba(255,200,100,.7);font-size:10px;letter-spacing:.3px;text-align:center;padding:4px;">Adicione sua chave OpenAI<br>via URL: #key=sk-Ã¢ÂÂ¦</div>';
      loader.style.display='block';
      return;
    }
  }finally{
    hideAiPopup();
    if(loader&&loader.style.display!=='none'){loader.innerHTML='<div style="color:rgba(255,255,255,.45);font-size:11px;letter-spacing:.5px;animation:aiPulse 2s ease infinite;">Gerando top-viewÃ¢ÂÂ¦</div>';loader.style.display='none';}
  }
}

/* No celular, um quadro quadrado ou deitado tem que ser mandado pela LARGURA.
   Com height:100%;width:auto;max-width:100% a largura calculada estoura a
   coluna, o max-width corta so a largura e o quadro fica alto e estreito.
   No desktop a coluna e larga e o corte nunca acontece -- por isso la sempre
   esteve certo, e nada muda no desktop. */
function _fpQuadroMobile(el,ratio){
  if(!el)return;
  var l=0,a=0;
  if(ratio){
    var pp=String(ratio).split('/');
    l=parseFloat(String(pp[0]).replace(',','.'));
    a=parseFloat(String(pp[1]).replace(',','.'));
  }
  var naoEhRetrato=(l>0&&a>0&&l>=a);
  var celular=false;
  try{celular=window.innerWidth<=720;}catch(e){}
  var _col=el.parentNode;
  /* QUEM MANDA E' O LADO QUE APERTA
     A caixa nasce com height:100% e max-width:100%. Quando a largura que a
     proporcao pede estoura a coluna, o navegador corta a largura e MANTEM
     a altura -- a proporcao vai embora em silencio, sem erro nenhum.
     Medido no 114x49 no computador: pedia 2,327 e desenhava 1,165, quase
     a metade. No celular a coluna e' estreita e isso acontecia tambem com
     quadro em pe (o 53x83 desenhava 0,615 no lugar de 0,639).
     Entao: no celular quem manda e' sempre a largura; no computador, so
     quando o quadro e' mais largo que alto. Quadro em pe no computador
     continua exatamente como esta hoje. */
  if(celular||naoEhRetrato){
    el.style.width='100%';
    el.style.height='auto';
  }else{
    el.style.width='auto';      /* volta ao padrao que vem do HTML */
    el.style.height='100%';
  }
  /* quadro deitado e' baixo: sem isto ele fica colado no topo da coluna e
     sobra um vazio grande embaixo. E ao voltar para um quadro em pe tem de
     desfazer, senao o ajuste de um produto gruda no seguinte. */
  if(_col&&_col.id!=='legoPreviewWrap'&&!celular){
    _col.style.display=naoEhRetrato?'flex':'';
    _col.style.flexDirection=naoEhRetrato?'column':'';
    _col.style.justifyContent=naoEhRetrato?'center':'';
  }
}
/* refaz o ajuste quando o celular gira ou a janela muda de tamanho */
(function(){
  var _t=null;
  try{
    window.addEventListener('resize',function(){
      clearTimeout(_t);
      _t=setTimeout(function(){
        try{
          var q=document.getElementById('legoDetQuadro');
          if(q)_fpQuadroMobile(q,q.style.aspectRatio||'');
        }catch(e){}
      },140);
    });
  }catch(e){}
})();
/* A DIMENSAO E' LIDA PELOS NUMEROS, nao pelo separador.
   O 'x' que estava escrito aqui nao e' o mesmo caractere que separa as
   medidas no cadastro -- por isso '114x49cm' e '53x83cm' caiam fora e o
   quadro herdava a proporcao do produto anterior. Lendo os dois numeros,
   qualquer grafia funciona: '114x49cm', '63x126', '40x66,5cm'.
   Quadrado sai como 1/1 de proposito: e' a mesma lingua que o bloco de
   correcao do fp_addons fala. Se um escrevesse 49/49 e o outro 1/1, os
   dois ficariam se corrigindo em looping.
   A regra antiga fica logo abaixo como reserva, para nenhuma grafia que
   funcionava antes deixar de funcionar agora. */
function _legoLegacyRatio(dim){
  var _n=String(dim==null?'':dim).match(/[0-9]+(?:[.,][0-9]+)?/g);
  if(_n&&_n.length>=2){
    var _a=parseFloat(String(_n[0]).replace(',','.'));
    var _b=parseFloat(String(_n[1]).replace(',','.'));
    if(_a>0&&_b>0) return (Math.abs(_a-_b)<0.001)?'1/1':(_a+'/'+_b);
  }
  return _legoLegacyRatioAntigo(dim);
}
function _legoLegacyRatioAntigo(dim){
  // Compute CSS aspect-ratio from LEGO dim strings like "53ÃÂ83cm"
  if(!dim) return '';
  var sep=dim.indexOf('ÃÂ')>=0?'ÃÂ':'x';
  var parts=dim.replace('cm','').replace(',','.').split(sep);
  if(parts.length===2) return parts[0].trim()+'/'+parts[1].trim();
  return '';
}
function updateDetPreview(){
  // Ã¢ÂÂÃ¢ÂÂ LEGO branch: no car overlay, use legoDim for aspect-ratio Ã¢ÂÂÃ¢ÂÂ
  if(S.tipo==='lego'){
    var pvMod=document.getElementById('pvMod');
    if(pvMod) pvMod.textContent=S.legoModel||S.legoBrand||'LEGO';
    var pvSpec=document.getElementById('pvSpecDesc');
    if(pvSpec) pvSpec.textContent=S.legoDim||'';
    var _quadro=document.querySelector('#livePv .quadro');
    if(_quadro&&S.legoDim){
      var ratio=_legoLegacyRatio(S.legoDim);
      if(ratio){_quadro.style.aspectRatio=ratio;_quadro.style.overflow='hidden';}
      _quadro.classList.toggle('lego-53x83',/^53\s*[ÃÂx]\s*83/.test(S.legoDim));
    }
    // === LEGO preview: update legoPreviewWrap elements ===
    // Fundo gradient
    updateDetPvFundo();
    // Moldura frame - use Drive CDN based on selected moldura
    var _LEGO_FRAMES={'fibra':'https://lh3.googleusercontent.com/d/1l-7-oVLTWJ2-9owSFXGSbCncvSGvjuzP','laca':'https://lh3.googleusercontent.com/d/1MAnDITKvxgmlQuMKTTofzdl-7UvIhmLq'};
    // 49ÃÂ49cm: a moldura padrÃÂ£o do LEGO ÃÂ© retrato (1022ÃÂ1600 Ã¢ÂÂ 53ÃÂ83) e, esticada
    // por object-fit:fill num quadro quadrado, afinava as bordas de cima/baixo.
    // Usa as molduras QUADRADAS do fluxo Miniatura (fibra/laca) sÃÂ³ nessa dimensÃÂ£o.
    var _LEGO_FRAMES_49={'fibra':'https://lh3.googleusercontent.com/d/1SZLlOB6U2IKWYTr2CWC2G6craO8LgGv7','laca':'https://lh3.googleusercontent.com/d/1OXb1ET16x7qKrN5mxB8WTTPfKEFzpSbv'};
    /* MOLDURA POR MEDIDA
       A moldura entra esticada por cima do quadro (object-fit:fill). Se a
       arte da moldura nao tiver a MESMA proporcao da medida, a borda sai
       grossa de um lado e fina do outro -- foi por isso que o 49x49 ja
       tinha a dele. Aqui ficam as medidas com arte propria; quem nao esta
       na lista continua usando a moldura retrato de sempre.
       A chave e' a mesma normalizacao de medida usada nos precos, entao
       '114x49cm', '114 x 49' e '114X49CM' caem todas no mesmo lugar.
       AINDA SEM ARTE PROPRIA: 83x53 (deitado, 1,566) -- hoje usa a moldura
       retrato esticada, que e' o que ja acontecia antes desta lista. */
    var _LEGO_MOLDURAS={
      '49x49':  _LEGO_FRAMES_49,
      '114x49': {'fibra':'images/moldura-lego-114x49-fibra.png',
                 'laca':'images/moldura-lego-114x49-laca.png'}
    };
    var _is4949=/^49\s*[ÃÂx]\s*49/.test(S.legoDim||'');
    var ldfr=document.getElementById('legoDetFrame');
    if(ldfr){
      var _fk=(S.moldura==='m-fibra')?'fibra':'laca';
      var _mold=_LEGO_MOLDURAS[_dimChave(S.legoDim)]||_LEGO_FRAMES;
      ldfr.src=_mold[_fk];
      ldfr.style.display='block';
      ldfr.style.height=''; ldfr.style.top=''; // moldura quadrada jÃÂ¡ fica proporcional; sem hack de +5px
    }
    // 49ÃÂ49cm: encolhe o fundo 2px na altura para nÃÂ£o vazar por baixo da moldura quadrada.
    // Fora do 49ÃÂ49 restaura 100% (altura base do HTML) Ã¢ÂÂ nunca '' (isso zerava o fundo).
    var _lfu=document.getElementById('legoDetFundo');
    if(_lfu){ var _is5383m=/^53\s*[ÃÂx]\s*83/.test(S.legoDim||'')&&window.innerWidth<=720; _lfu.style.height=_is4949?'calc(100% - 2px)':(_is5383m?'calc(100% - 13px)':'100%'); }
    // Car image - top-view sobre o fundo. Banco (por modelo) tem prioridade.
    var lcar=document.getElementById('legoDetCar');
    if(lcar){
      var _lctv=(typeof LEGO_FUNDOS_DB!=='undefined'&&LEGO_FUNDOS_DB&&LEGO_FUNDOS_DB[S.legoModel]&&LEGO_FUNDOS_DB[S.legoModel].topview)||[];
      lcar.src=_lctv.length?_fotoUrl(_lctv[0].img):'https://lh3.googleusercontent.com/d/1e50Ft2Ixks4Rh0jOTcBfnhMCa9GSrh95';
      lcar.style.display='block';
      /* 0.8 e' o tamanho de sempre; a lista de excecoes multiplica em cima
         dele. Escrevo o valor sempre, mesmo quando nao ha excecao, para o
         quadro nunca ficar com a escala de um produto anterior. */
      /* a ordem importa: o translate vem ANTES do scale para o deslocamento
         ser de 22 pixels de verdade. Escrito ao contrario, os 22px tambem
         seriam esticados pela escala e andariam 24,2px. */
      var _tvA=_topviewAjuste(S.legoModel);
      lcar.style.transform=(_tvA.esquerda?('translateX(-'+_tvA.esquerda+'px) '):'')
        +'scale('+(0.8*_tvA.escala).toFixed(4)+')';
    }
    // Quadro aspect-ratio
    var ldq=document.getElementById('legoDetQuadro');
    if(ldq&&S.legoDim){
      var _lr=_legoLegacyRatio(S.legoDim);
      if(_lr){ldq.style.aspectRatio=_lr;}
      _fpQuadroMobile(ldq,_lr||ldq.style.aspectRatio||'');
      ldq.classList.toggle('lego-53x83',/^53\s*[ÃÂx]\s*83/.test(S.legoDim));
    }
    // Scale reference image (lazy-load from wallModal)
    var lsi=document.getElementById('legoScaleImg');
    if(lsi&&!lsi.getAttribute('data-loaded')){
      var wImg=document.querySelector('#wallModal img');
      if(wImg&&wImg.src){lsi.src=wImg.src;lsi.setAttribute('data-loaded','1');}
    }
    var msi=document.getElementById('miniScaleImg');
    if(msi&&!msi.getAttribute('data-loaded')){
      var wImg2=document.querySelector('#wallModal img');
      if(wImg2&&wImg2.src){msi.src=wImg2.src;msi.setAttribute('data-loaded','1');}
    }
    // Model info labels
    var lm=document.getElementById('legoPvMod');
    if(lm) lm.textContent=(S.legoModel||'').toUpperCase();
    var ldim=document.getElementById('legoPvDim');
    if(ldim) ldim.textContent=S.legoDim||'';
    var lf=document.getElementById('legoPvFundo');
    if(lf){var fa=document.getElementById('fAtual');if(fa)lf.textContent=fa.textContent.trim();}
    var lmat=document.getElementById('legoPvMaterial');
    if(lmat){var fa2=document.getElementById('fAtual');if(fa2)lmat.textContent=fa2.textContent.trim();}
    // detPvFundo/Frame not used in LEGO wrap (keep hidden)
    var _dpc=document.getElementById('detPvCar');
    if(_dpc) _dpc.style.display='none';
    var _dpcl=document.getElementById('detPvCarLoader');
    if(_dpcl) _dpcl.style.display='none';
    return;
  }
  // Ã¢ÂÂÃ¢ÂÂ MINI branch Ã¢ÂÂÃ¢ÂÂ
  // Ã¢ÂÂÃ¢ÂÂ car name from form fields Ã¢ÂÂÃ¢ÂÂ
  var brand=(document.getElementById('aiCarBrand')||{}).value||'';
  var model=(document.getElementById('aiCarModel')||{}).value||'';
  var year =(document.getElementById('aiCarYear') ||{}).value||'';
  var color=(document.getElementById('aiCarColor')||{}).value||'';
  brand=brand.trim(); model=model.trim(); year=year.trim(); color=color.trim();
  var carName=[brand,model,year].filter(Boolean).join(' ')||'Seu Carro';

  // Ã¢ÂÂÃ¢ÂÂ descriÃÂ§ÃÂ£o: Marca / Nome do carro / Cor (3 linhas, ao vivo) Ã¢ÂÂÃ¢ÂÂ
  updateCarDesc();

  // Ã¢ÂÂÃ¢ÂÂ update frame appearance & preview image Ã¢ÂÂÃ¢ÂÂ
  // Apply aspect-ratio directly to .quadro (no .frame-out in DOM)
  var _quadro=document.querySelector('#livePv .quadro');
  if(_quadro && S.quadroDim){
    var ds=DIM_STYLE[S.quadroDim];
    if(ds){
      _quadro.style.aspectRatio=ds.ratio;
      _quadro.style.overflow='hidden';
    }
  }
  // show frame preview image: dimensÃÂ£o + moldura especÃÂ­fica para mini
  var dpf=document.getElementById('detPvFrame');
  if(dpf){
    var _mkDpf=(S.moldura==='m-fibra')?'fibra':'laca';
    var _dimDpf=(typeof MINI_MOLDURA_IMAGES!=='undefined')&&MINI_MOLDURA_IMAGES[S.quadroDim];
    var _srcDpf=(_dimDpf&&_dimDpf[_mkDpf])||DIM_IMAGES[S.quadroDim];
    if(_srcDpf){dpf.src=_srcDpf;dpf.style.display='block';}
    else{dpf.style.display='none';}
  }
  // update fundo background element
  var _pvFundo=document.getElementById('detPvFundo');
  if(_pvFundo){
    updateDetPvFundo();
    _pvFundo.style.display='block';
  }
}

function initDetalhamento(){
  var isLego=S.tipo==='lego';
  // show/hide tipo-specific sections
  var legoSec=document.getElementById('legoDetSection');
  var miniSec=document.getElementById('miniDetSection');
  if(legoSec) legoSec.style.display=isLego?'block':'none';
  if(miniSec) miniSec.style.display=isLego?'none':'block';
  if(isLego){
    // populate LEGO info card
    var elMod=document.getElementById('legoDetModel');
    if(elMod) elMod.textContent=S.legoModel||'Set nÃÂ£o selecionado';
    var elBrand=document.getElementById('legoDetBrand');
    if(elBrand) elBrand.textContent=S.legoBrand||'';
    var elDim=document.getElementById('legoDetDim');
    if(elDim) elDim.textContent=S.legoDim||'53ÃÂ83cm';
    updateDetPreview();
    return;
  }
  // MINI flow
  if(!S.miniScale) S.miniScale='1:43';
  document.querySelectorAll('#scaleCards .ocard').forEach(function(c){
    var sc=c.getAttribute('data-scale');
    c.classList.toggle('sel',sc===S.miniScale);
    var chk=c.querySelector('.ochk');
    if(chk)chk.textContent=(sc===S.miniScale)?'Ã¢ÂÂ':'';
  });
  renderFrameCards();
  updateMiniRefImg();
  updateDetPreview();
}

function selMiniScale(el,scale){
  document.querySelectorAll('#scaleCards .ocard').forEach(function(c){
    c.classList.remove('sel');
    var chk=c.querySelector('.ochk');if(chk)chk.textContent='';
  });
  el.classList.add('sel');
  var chk=el.querySelector('.ochk');if(chk)chk.textContent='Ã¢ÂÂ';
  S.miniScale=scale;
  renderFrameCards();
  updateDetPreview();
  var _dpf=document.getElementById('detPvFrame');if(_dpf)_dpf.style.objectFit='fill';
  applyDetCarOverlay();
  calcPrice();
  updateMiniRefImg();
}

function renderFrameCards(){
  var fc=document.getElementById('frameCards');
  if(!fc)return;
  var frames=SCALE_FRAMES[S.miniScale]||[];
  if(!S.quadroDim||!frames.includes(S.quadroDim)) S.quadroDim=frames[0]||'';
  fc.innerHTML='';
  frames.forEach(function(dim){
    var d=document.createElement('div');
    d.className='ocard'+(dim===S.quadroDim?' sel':'');
    d.innerHTML='<div class="ochk">'+(dim===S.quadroDim?'Ã¢ÂÂ':'')+'</div>'
      +'<div class="oname" style="font-size:16px;font-weight:700;margin:6px 0 4px;">'+dim+'</div>';
    d.onclick=function(){selFrameSize(d,dim);};
    fc.appendChild(d);
  });
}

function selFrameSize(el,dim){
  document.querySelectorAll('#frameCards .ocard').forEach(function(c){
    c.classList.remove('sel');var chk=c.querySelector('.ochk');if(chk)chk.textContent='';
  });
  el.classList.add('sel');
  var chk=el.querySelector('.ochk');if(chk)chk.textContent='Ã¢ÂÂ';
  S.quadroDim=dim;
  updateDetPreview();
  applyDetCarOverlay();
  calcPrice();
  updateMiniRefImg();
}

// Ã¢ÂÂÃ¢ÂÂ STEP 5: MOLDURA Ã¢ÂÂÃ¢ÂÂ
function selMoldura(card,cls,lbl){
  document.querySelectorAll('#step-5 .ocard').forEach(c=>{c.classList.remove('sel');c.querySelector('.ochk').textContent='';});
  card.classList.add('sel');card.querySelector('.ochk').textContent='Ã¢ÂÂ';
  S.moldura=cls;S.molduraLbl=lbl;
  const molduraKey={'m-fibra':'fibra','m-laca':'laca'};
  const iMold=document.getElementById('iMoldura');
  if(iMold){
    const _mk=molduraKey[cls];
    if(S.tipo==='mini'){
      // Miniatura: #detPvFrame ÃÂ© o elemento visÃÂ­vel no step 5 (iMoldura fica visibility:hidden)
      const _mmi=(typeof MINI_MOLDURA_IMAGES!=='undefined')&&MINI_MOLDURA_IMAGES[S.quadroDim];
      const _dpf=document.getElementById('detPvFrame');
      if(_dpf&&_mmi&&_mmi[_mk]){_dpf.src=_mmi[_mk];_dpf.style.display='block';}
    } else {
      const _mm=MODEL_MOLDURA_IMAGES[S.legoModel];
      iMold.src=(_mm&&_mm[_mk])||(typeof M!=='undefined'&&_mk&&M[_mk])||iMold.src;
    }
  }
  setEl('pvMold',lbl);
  updateDetPreview();
  calcPrice();
}

function togLED(){
  S.led=!S.led;
  if(S.led){ S.ledFio='sem'; S.ledTipo='rgb'; var _fs=document.getElementById('ledFioSem'); if(_fs)_fs.classList.add('sel'); var _cr=document.getElementById('ledCardRgb'); if(_cr){_cr.classList.add('on');} }
  document.getElementById('ledToggle').classList.toggle('sel',S.led);
  setEl('ledPill',S.led?'Com LED Ã¢ÂÂ¨':'Sem LED');
  // Mostrar/ocultar seletor de tipo LED
  const ledTypesEl=document.getElementById('ledTypes');
  if(ledTypesEl) ledTypesEl.style.display=S.led?'block':'none';
  // Atualizar preview (livePv + legoDetQuadro)
  const _applyLed=function(glowId,darkId){
    const glow=document.getElementById(glowId);
    const dark=document.getElementById(darkId);
    if(glow){
      if(S.led){
        const t=S.ledTipo||'rgb';
        glow.className='led-glow '+(t==='rgb'?'cold':t);
        if(dark) dark.className='led-dark active';
      } else {
        glow.className='led-glow';
        if(dark) dark.className='led-dark';
      }
    }
  };
  _applyLed('ledGlow','ledDark');
  _applyLed('legoLedGlow','legoLedDark');
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ STEP 5: FUNDO Ã¢ÂÂÃ¢ÂÂ
const IMG_FUNDO = {
  'fibra-carbono':     {thumb:'https://lh3.googleusercontent.com/d/180eU2lPrL_faVZx7Zxld9S8vNfjNh9fg', preview:'https://lh3.googleusercontent.com/d/180eU2lPrL_faVZx7Zxld9S8vNfjNh9fg'},
  'bicolor-fibra-uv':  {thumb:'https://lh3.googleusercontent.com/d/1W1P3gYF1NvhMI5vIgIVyEjFVFV_63vEM', preview:'https://lh3.googleusercontent.com/d/1W1P3gYF1NvhMI5vIgIVyEjFVFV_63vEM'},
  'bicolor-brilho':    {thumb:'https://lh3.googleusercontent.com/d/1oDg48Qoev0YluqczYT-vD933Xsh7dXz5', preview:'https://lh3.googleusercontent.com/d/1oDg48Qoev0YluqczYT-vD933Xsh7dXz5'},
  'listras-brilho':    {thumb:'https://lh3.googleusercontent.com/d/16K-JcLjn9N3bIFPGAr2bN3ApbDQLilEC', preview:'https://lh3.googleusercontent.com/d/16K-JcLjn9N3bIFPGAr2bN3ApbDQLilEC'},
  'listras-lat-brilho':{thumb:'https://lh3.googleusercontent.com/d/1pcaDa8IrlLvQV4_PKHibSxSDt369yBs1', preview:'https://lh3.googleusercontent.com/d/1pcaDa8IrlLvQV4_PKHibSxSDt369yBs1'},
  'degradÃÂª-brilho':   {thumb:'https://lh3.googleusercontent.com/d/16w20v9vYp1gNmaTaE2rZTKY4xdD6SHVo', preview:'https://lh3.googleusercontent.com/d/16w20v9vYp1gNmaTaE2rZTKY4xdD6SHVo'},
  'bicolor-fosco':     {thumb:'https://lh3.googleusercontent.com/d/1dnIWj1KR2HaI7a03gln_DYRnp3a7Hz7Y', preview:'https://lh3.googleusercontent.com/d/1dnIWj1KR2HaI7a03gln_DYRnp3a7Hz7Y'},
  'listras-cent-fosco':{thumb:'https://lh3.googleusercontent.com/d/1E8-L1nkTe-MWYkbxWepmw_YBDfZNJYdf', preview:'https://lh3.googleusercontent.com/d/1E8-L1nkTe-MWYkbxWepmw_YBDfZNJYdf'},
  'listra-lat-fosco':  {thumb:'https://lh3.googleusercontent.com/d/1NDNeY-KiUQpn1nk4dEY2BFcsJvLDovMb', preview:'https://lh3.googleusercontent.com/d/1NDNeY-KiUQpn1nk4dEY2BFcsJvLDovMb'},
  'degradÃÂª-fosco':    {thumb:'https://lh3.googleusercontent.com/d/14F-XmnGxf62jY3mXlbYIWNNPNYz90ojO', preview:'https://lh3.googleusercontent.com/d/14F-XmnGxf62jY3mXlbYIWNNPNYz90ojO'},
};
const LEGO_FUNDO_LAYOUTS = {
  'f-carbono': [
    {name:'Fibra de Carbono', img:'https://lh3.googleusercontent.com/d/180eU2lPrL_faVZx7Zxld9S8vNfjNh9fg', preview:'https://lh3.googleusercontent.com/d/180eU2lPrL_faVZx7Zxld9S8vNfjNh9fg'},
  ],
  'f-uv': [
    {name:'Bicolor',          img:'https://lh3.googleusercontent.com/d/1oDg48Qoev0YluqczYT-vD933Xsh7dXz5', preview:'https://lh3.googleusercontent.com/d/1oDg48Qoev0YluqczYT-vD933Xsh7dXz5'},
    {name:'DegradÃÂª',          img:'https://lh3.googleusercontent.com/d/16w20v9vYp1gNmaTaE2rZTKY4xdD6SHVo', preview:'https://lh3.googleusercontent.com/d/16w20v9vYp1gNmaTaE2rZTKY4xdD6SHVo'},
    {name:'Listras Centrais', img:'https://lh3.googleusercontent.com/d/1AHeLsA7308V4u3ebwRSgGVBYPKq1WDFY', preview:'https://lh3.googleusercontent.com/d/1AHeLsA7308V4u3ebwRSgGVBYPKq1WDFY'},
    {name:'Listras Laterais', img:'https://lh3.googleusercontent.com/d/1pcaDa8IrlLvQV4_PKHibSxSDt369yBs1', preview:'https://lh3.googleusercontent.com/d/1pcaDa8IrlLvQV4_PKHibSxSDt369yBs1'},
  ],
  'f-fosco': [
    {name:'Bicolor',          img:'https://lh3.googleusercontent.com/d/1dnIWj1KR2HaI7a03gln_DYRnp3a7Hz7Y', preview:'https://lh3.googleusercontent.com/d/1dnIWj1KR2HaI7a03gln_DYRnp3a7Hz7Y'},
    {name:'DegradÃÂª',          img:'https://lh3.googleusercontent.com/d/14F-XmnGxf62jY3mXlbYIWNNPNYz90ojO', preview:'https://lh3.googleusercontent.com/d/14F-XmnGxf62jY3mXlbYIWNNPNYz90ojO'},
    {name:'Listras Centrais', img:'https://lh3.googleusercontent.com/d/1E8-L1nkTe-MWYkbxWepmw_YBDfZNJYdf', preview:'https://lh3.googleusercontent.com/d/1E8-L1nkTe-MWYkbxWepmw_YBDfZNJYdf'},
    {name:'Listras Laterais', img:'https://lh3.googleusercontent.com/d/1NDNeY-KiUQpn1nk4dEY2BFcsJvLDovMb', preview:'https://lh3.googleusercontent.com/d/1NDNeY-KiUQpn1nk4dEY2BFcsJvLDovMb'},
  ],
};
const FUNDO_LAYOUTS = {
  'f-carbono': [
    {name:'Vinil Fibra de Carbono', img:IMG_FUNDO['fibra-carbono'].thumb, preview:IMG_FUNDO['fibra-carbono'].preview},
  ],
  'f-uv': [
    {name:'Bicolor', img:IMG_FUNDO['bicolor-brilho'].thumb, preview:IMG_FUNDO['bicolor-brilho'].preview},
    {name:'Listras Centrais', img:IMG_FUNDO['listras-brilho'].thumb, preview:IMG_FUNDO['listras-brilho'].preview},
    {name:'Listras Laterais', img:IMG_FUNDO['listras-lat-brilho'].thumb, preview:IMG_FUNDO['listras-lat-brilho'].preview},
    {name:'DegradÃÂª', img:IMG_FUNDO['degradÃÂª-brilho'].thumb, preview:IMG_FUNDO['degradÃÂª-brilho'].preview},
  ],
  'f-fosco': [
    {name:'Bicolor', img:IMG_FUNDO['bicolor-fosco'].thumb, preview:IMG_FUNDO['bicolor-fosco'].preview},
    {name:'Listras Centrais', img:IMG_FUNDO['listras-cent-fosco'].thumb, preview:IMG_FUNDO['listras-cent-fosco'].preview},
    {name:'Listras Laterais', img:IMG_FUNDO['listra-lat-fosco'].thumb, preview:IMG_FUNDO['listra-lat-fosco'].preview},
    {name:'DegradÃÂª', img:IMG_FUNDO['degradÃÂª-fosco'].thumb, preview:IMG_FUNDO['degradÃÂª-fosco'].preview},
  ],
};


var MODEL_FUNDO_LAYOUTS={
  'McLaren MP4/4 Senna':{
    'f-carbono':[{name:'Vinil Fibra de Carbono',img:'images/img_049.webp',preview:'images/img_050.jpg'}],
    'f-uv':[{name:'Modelo 01',img:'images/img_051.webp',preview:'images/img_052.jpg'}],
    'f-fosco':[{name:'Modelo 01',img:'images/img_053.webp',preview:'images/img_054.jpg'}],
  },
};
function _imgSrc(s){
  if(!s)return '';
  if(s.startsWith('data:')||s.startsWith('http'))return s;
  return 'data:image/jpeg;base64,'+s;
}
function renderFundoLayouts(fundo){
  // Fase 4: fundos do modelo vindos do banco tÃÂªm prioridade
  var _dbOpts=null;
  if(S.tipo==='lego' && LEGO_FUNDOS_DB && LEGO_FUNDOS_DB[S.legoModel]){
    var _tipoMap={'f-carbono':'carbono','f-uv':'brilho','f-fosco':'fosco'};
    var _grp=LEGO_FUNDOS_DB[S.legoModel][_tipoMap[fundo]];
    if(_grp && _grp.length){
      _dbOpts=_grp.map(function(e){ var u=_fotoUrl(e.img); return {name:e.nome||'Fundo', img:u, preview:u}; });
    }
  }
  const _mfl=typeof MODEL_FUNDO_LAYOUTS!=='undefined'&&MODEL_FUNDO_LAYOUTS[S.legoModel];
  const _lfl=(S.tipo==='lego')&&typeof LEGO_FUNDO_LAYOUTS!=='undefined'&&LEGO_FUNDO_LAYOUTS[fundo];
  const opts = _dbOpts || (_mfl&&_mfl[fundo]) || _lfl || FUNDO_LAYOUTS[fundo] || [];
  const el = document.getElementById('fundoLayoutOpts');
  if(!el) return;
  el.innerHTML = '';
  opts.forEach((layout, i) => {
    const div = document.createElement('div');
    div.className = 'layout-row' + (i===0?' sel':'');
    div.innerHTML = '<img src="'+_imgSrc(layout.img)+'" class="layout-thumb"><span class="layout-name">'+layout.name+'</span>';
    div.onclick = function(){
      document.querySelectorAll('#fundoLayoutOpts .layout-row').forEach(r=>r.classList.remove('sel'));
      div.classList.add('sel');
      S.fundoLayout = layout.name;
      S.fundoLayoutPreview = layout.preview;
      setEl('fAtual', layout.name);
      var _lpvm=document.getElementById('legoPvMaterial');
      if(_lpvm) _lpvm.textContent=layout.name;
      var _lpvf=document.getElementById('legoPvFundo');
      if(_lpvf) _lpvf.textContent=layout.name;
      const iFund = document.getElementById('iFundo');
      if(iFund) iFund.src = _imgSrc(layout.preview);
      updateDetPvFundo();
    };
    el.appendChild(div);
  });
  if(opts[0]){
    S.fundoLayout = opts[0].name || '';
    S.fundoLayoutPreview = opts[0].preview || '';
    setEl('fAtual', opts[0].name || '');
    var _lpvm0=document.getElementById('legoPvMaterial');
    if(_lpvm0) _lpvm0.textContent=opts[0].name||'';
    var _lpvf0=document.getElementById('legoPvFundo');
    if(_lpvf0) _lpvf0.textContent=opts[0].name||'';
    const iFund = document.getElementById('iFundo');
    if(iFund && opts[0].preview) iFund.src = _imgSrc(opts[0].preview);
  }
}


var MODEL_FUNDO_IMAGES={
  'McLaren MP4/4 Senna':{
    fibra:'images/img_055.jpg',
    brilho:'images/img_052.jpg',
    fosco:'images/img_054.jpg',
  },
};

var MODEL_MOLDURA_IMAGES={
  'McLaren MP4/4 Senna':{
    fibra:'images/img_056.webp',
    laca:'images/img_057.webp',
  },
  'Concorde Airbus':{
    fibra:'images/moldura_concorde_airbus_fibra.webp',
    laca:'images/moldura_concorde_airbus_laca.webp',
  },
  'CONCORDE AIRBUS': {
    fibra: 'images/moldura_concorde_airbus_fibra.webp',
    laca:  'images/moldura_concorde_airbus_laca.webp',
  },
};
var UV_PALETTE=[
  {color:'#FF2200',name:'Vermelho Ferrari'},
  {color:'#FF6600',name:'Laranja McLaren'},
  {color:'#FFD700',name:'Amarelo'},
  {color:'#00CC55',name:'Verde Lamborghini'},
  {color:'#0066FF',name:'Azul Cobalto'},
  {color:'#00CCFF',name:'Azul Turbo'},
  {color:'#9900CC',name:'Roxo'},
  {color:'#FF0099',name:'Rosa Neon'},
  {color:'#FFFFFF',name:'Branco PÃÂ©rola'},
  {color:'#C0C0C0',name:'Prata MetÃÂ¡lico'},
];

function renderUvColorPalette(){
  var el=document.getElementById('fundoLayoutOpts');
  if(!el)return;
  el.innerHTML='';
  var label=document.createElement('div');
  label.className='sec-sub';
  label.style.cssText='font-size:9px;letter-spacing:1.2px;margin-bottom:10px;';
  label.textContent='Cor do DegradÃÂª Central';
  el.appendChild(label);
  var grid=document.createElement('div');
  grid.style.cssText='display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:4px 0;';
  UV_PALETTE.forEach(function(c){
    var s=document.createElement('div');
    s.className='uv-swatch'+(S.uvColor===c.color?' sel':'');
    s.title=c.name;
    s.style.cssText='width:100%;aspect-ratio:1/1;border-radius:50%;background:'+c.color+';cursor:pointer;box-sizing:border-box;'+(S.uvColor===c.color?'outline:2px solid #fff;outline-offset:3px;':'');
    s.onclick=function(){
      document.querySelectorAll('.uv-swatch').forEach(function(sw){sw.classList.remove('sel');sw.style.outline='';});
      s.classList.add('sel');s.style.outline='2px solid #fff';s.style.outlineOffset='3px';
      S.uvColor=c.color;
      updateDetPvFundo();
    };
    grid.appendChild(s);
  });
  el.appendChild(grid);
  if(!S.uvColor)S.uvColor=UV_PALETTE[0].color;
  updateDetPvFundo();
}

function hexToRgb(hex){
  var r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
  return {r:r,g:g,b:b};
}
function _renderMiniPickerSection(con,stateKey,defaultColor,label,swatchId){
  var lbl=document.createElement('div');
  lbl.className='sec-sub';
  lbl.style.cssText='margin-bottom:8px;margin-top:4px;';
  lbl.textContent=label;
  con.appendChild(lbl);
  var row=document.createElement('div');
  row.style.cssText='display:flex;gap:8px;align-items:center;margin-bottom:14px;';
  var sw=document.createElement('div');
  sw.id=swatchId;
  var col=S[stateKey]||defaultColor;
  sw.style.cssText='width:26px;height:26px;border-radius:50%;background:'+col+';border:2px solid rgba(255,255,255,0.25);cursor:pointer;flex-shrink:0;';
  var cb=function(c){S[stateKey]=c;var el2=document.getElementById(swatchId);if(el2)el2.style.background=c;updateDetPvFundo();};
  sw.onclick=function(){openColorPicker(S[stateKey]||defaultColor,cb,sw);};
  var btn=document.createElement('button');
  btn.textContent='Escolher cor';
  btn.style.cssText='background:transparent;border:1px solid rgba(255,255,255,0.18);color:#888;padding:3px 8px;border-radius:4px;font-size:9px;letter-spacing:0.8px;cursor:pointer;text-transform:uppercase;';
  btn.onclick=function(){openColorPicker(S[stateKey]||defaultColor,cb,btn);};
  row.appendChild(sw);row.appendChild(btn);con.appendChild(row);
}
function renderUvMiniOptions(){
  if(!S.uvLayoutType)S.uvLayoutType='deg';
  var el=document.getElementById('fundoLayoutOpts');
  if(!el)return;
  el.innerHTML='';
  var tabs=[{k:'deg',l:'DegradÃÂª Central'},{k:'stripe',l:'Listra Central'},{k:'diagonal',l:'Diagonal Sport'},{k:'faixa',l:'Faixa Deslocada'},{k:'meio',l:'Meio a Meio'},{k:'img',l:'Sua Imagem'}];
  var tabsDiv=document.createElement('div');
  tabsDiv.style.cssText='display:flex;flex-direction:column;gap:6px;margin-bottom:14px;';
  tabs.forEach(function(t){
    var b=document.createElement('button');
    var active=S.uvLayoutType===t.k;
    b.textContent=t.l;b.setAttribute('data-uvtab',t.k);
    b.style.cssText='padding:9px 14px;font-family:Barlow Condensed,sans-serif;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-radius:6px;cursor:pointer;text-align:left;border:1px solid '+(active?'#e07b00':'rgba(255,255,255,0.12)')+';background:'+(active?'#e07b00':'rgba(255,255,255,0.05)')+';color:'+(active?'#fff':'rgba(255,255,255,0.4)')+';transition:all 0.2s';
    b.onclick=function(){selUvLayout(t.k);};
    tabsDiv.appendChild(b);
  });
  el.appendChild(tabsDiv);
  var degDiv=document.createElement('div');
  degDiv.id='uvDegPanel';degDiv.style.display=S.uvLayoutType==='deg'?'':'none';_renderMiniPickerSection(degDiv,'uvColor','#FF2200','Cor do DegradÃÂª Central','cpSwatch_uvDeg');
  el.appendChild(degDiv);
  var swHtml=function(fn,cls){
    var h='<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:4px">';
    UV_PALETTE.forEach(function(c){h+='<div class="uv-swatch '+cls+'" data-color="'+c.color+'" title="'+c.name+'" onclick="'+fn+'(this,this.dataset.color)" style="aspect-ratio:1/1;border-radius:50%;background:'+c.color+';cursor:pointer;border:2px solid transparent;box-sizing:border-box"></div>';});
    return h+'</div>';
  };
  var strDiv=document.createElement('div');
  strDiv.id='uvStripePanel';strDiv.style.display=(['stripe','diagonal','faixa','meio'].indexOf(S.uvLayoutType)>=0)?'block':'none';
  _renderMiniPickerSection(strDiv,'uvStripeMain','#FF2200','Cor Principal','cpSwatch_uvMain');
  _renderMiniPickerSection(strDiv,'uvStripeAccent','#0066FF','Cor de Destaque','cpSwatch_uvAccent');
  el.appendChild(strDiv);
  var imgDiv=document.createElement('div');
  imgDiv.id='uvImgPanel';imgDiv.style.display=S.uvLayoutType==='img'?'flex':'none';imgDiv.style.flexDirection='column';imgDiv.style.alignItems='center';
  var btn=document.createElement('button');
  btn.className='btn-wall-example';btn.style.cssText='width:100%;margin:12px 0;font-size:9px;letter-spacing:0.8px;padding:12px;';
  btn.textContent='ENVIE A IMAGEM DA SUA PREFERÃÂNCIA';
  btn.onclick=function(){document.getElementById('uvFileIn').click();};
  var fi=document.createElement('input');
  fi.type='file';fi.id='uvFileIn';fi.accept='image/*';fi.style.display='none';
  fi.onchange=function(e){handleUvImageUpload(e);};
  imgDiv.appendChild(btn);imgDiv.appendChild(fi);
  if(S.uvImageDataUrl){var pi=document.createElement('img');pi.style.cssText='width:100%;border-radius:8px;margin-top:8px;';pi.src=S.uvImageDataUrl;imgDiv.appendChild(pi);}
  el.appendChild(imgDiv);
}
function selUvLayout(type){
  S.uvLayoutType=type;
  document.querySelectorAll('[data-uvtab]').forEach(function(b){
    var a=b.getAttribute('data-uvtab')===type;
    b.style.background=a?'#e07b00':'rgba(255,255,255,0.05)';
    b.style.color=a?'#fff':'rgba(255,255,255,0.4)';
    b.style.borderColor=a?'#e07b00':'rgba(255,255,255,0.12)';
  });
  var _fam=['stripe','diagonal','faixa','meio'];
  var dp=document.getElementById('uvDegPanel');if(dp)dp.style.display=type==='deg'?'block':'none';
  var sp=document.getElementById('uvStripePanel');if(sp)sp.style.display=_fam.indexOf(type)>=0?'block':'none';
  var ip=document.getElementById('uvImgPanel');if(ip)ip.style.display=type==='img'?'flex':'none';
  var _lbls={deg:'DegradÃÂª Central',stripe:'Listra Central',diagonal:'Diagonal Sport',faixa:'Faixa Deslocada',meio:'Meio a Meio',img:'Sua Imagem'};
  if(_lbls[type]&&typeof setEl==='function')setEl('fAtual',_lbls[type]);
  updateDetPvFundo();
}
function selUvStripeMain(el,hex){
  document.querySelectorAll('.uv-swatch-main').forEach(function(s){s.style.borderColor='transparent';});
  el.style.borderColor='#e07b00';S.uvStripeMain=hex;updateDetPvFundo();
}
function selUvStripeAccent(el,hex){
  document.querySelectorAll('.uv-swatch-accent').forEach(function(s){s.style.borderColor='transparent';});
  el.style.borderColor='#e07b00';S.uvStripeAccent=hex;updateDetPvFundo();
}
function handleUvImageUpload(e){
  var f=e.target.files[0];if(!f)return;
  var reader=new FileReader();
  reader.onload=function(ev){
    S.uvImageDataUrl=ev.target.result;
    var panel=document.getElementById('uvImgPanel');
    if(panel){var old=panel.querySelector('img');if(old)old.remove();var img=document.createElement('img');img.style.cssText='width:100%;border-radius:8px;margin-top:8px;';img.src=ev.target.result;panel.appendChild(img);}
    updateDetPvFundo();
  };
  reader.readAsDataURL(f);
}
function updateDetPvFundo(){
  ['detPvFundo','legoDetFundo'].forEach(function(elId){
    var el=document.getElementById(elId);
    if(!el)return;
    el.style.boxShadow='';
    // LEGO: use selected layout preview as background
    if(elId==='legoDetFundo'&&S.fundoLayoutPreview){
      el.style.background='';
      el.style.backgroundImage='url('+_imgSrc(S.fundoLayoutPreview)+')';
      el.style.backgroundSize='cover';
      el.style.backgroundPosition='center';
      el.style.display='block';
      return;
    }
    if(S.fundo==='f-uv'&&S.tipo==='mini'&&['stripe','diagonal','faixa','meio'].indexOf(S.uvLayoutType)>=0){
      var _m=S.uvStripeMain||'#FF2200',_a=S.uvStripeAccent||'#FFFFFF';
      el.style.background='';el.style.backgroundSize='100% 100%';el.style.backgroundPosition='center';
      if(S.uvLayoutType==='stripe'){el.style.backgroundImage='linear-gradient(to right,'+_m+' 0%,'+_m+' 42%,'+_a+' 42%,'+_a+' 58%,'+_m+' 58%,'+_m+' 100%)';}
      else if(S.uvLayoutType==='diagonal'){el.style.backgroundImage='linear-gradient(125deg,'+_m+' 0%,'+_m+' 50%,'+_a+' 50%,'+_a+' 100%)';}
      else if(S.uvLayoutType==='faixa'){el.style.backgroundImage='linear-gradient(to right,'+_m+' 0%,'+_m+' calc(20% - 19px),'+_a+' calc(20% - 19px),'+_a+' calc(32% - 19px),'+_m+' calc(32% - 19px),'+_m+' 100%)';}
      else if(S.uvLayoutType==='meio'){el.style.backgroundImage='linear-gradient(to right,'+_m+' 0%,'+_m+' 50%,'+_a+' 50%,'+_a+' 100%)';}
      el.style.display='block';return;
    }
    if(S.fundo==='f-uv'&&S.tipo==='mini'&&S.uvLayoutType==='img'){if(S.uvImageDataUrl){el.style.backgroundImage='url('+S.uvImageDataUrl+')';el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.style.display='block';}return;}
    if(S.fundo==='f-uv'&&S.uvColor){
      var rgb=hexToRgb(S.uvColor);
      var r=rgb.r,g=rgb.g,b=rgb.b;
      el.style.backgroundImage='none';
      el.style.background='radial-gradient(ellipse 110% 110% at center, '+
        'rgba('+r+','+g+','+b+',1) 0%, '+
        'rgba('+r+','+g+','+b+',1) 28%, '+
        'rgba('+r+','+g+','+b+',0.85) 42%, '+
        'rgba('+r+','+g+','+b+',0.55) 56%, '+
        'rgba('+r+','+g+','+b+',0.2) 68%, '+
        'rgba(0,0,0,0.6) 78%, #000 88%, #000 100%)';
    } else {
      var fb=(typeof FUNDO_IMAGES!=='undefined'&&S.quadroDim&&FUNDO_IMAGES[S.quadroDim])||FIBRA_B64;
      el.style.background='';
      el.style.backgroundImage='url('+fb+')';
      el.style.backgroundSize='cover';
      el.style.backgroundPosition='center';
    }
    el.style.display='block';
  });
}

// Mini: o menu "Modelo do Layout" so faz sentido no Acrilico UV (a Fibra nao aceita layout)
function updateFundoLayoutsVisibility(){
  var el=document.getElementById('fundoLayouts');
  if(!el)return;
  var mostra=(S.tipo!=='mini')||(S.fundo==='f-uv');
  el.style.display=mostra?'':'none';
}

function selFundo(card,cls,lbl){
  document.querySelectorAll('#step-4 .ocard').forEach(c=>{c.classList.remove('sel');c.querySelector('.ochk').textContent='';});
  card.classList.add('sel');card.querySelector('.ochk').textContent='Ã¢ÂÂ';
  S.fundo=cls;S.fundoLbl=lbl;
  const fundoKey={'f-carbono':'fibra','f-uv':'brilho','f-fosco':'fosco'};
  const iFund=document.getElementById('iFundo');
  if(iFund){
    const _mf=MODEL_FUNDO_IMAGES[S.legoModel];
    const _fk=fundoKey[cls];
    iFund.src=(_mf&&_mf[_fk])||(typeof F!=='undefined'&&_fk&&F[_fk])||iFund.src;
  }
  if(cls==='f-uv'){if(S.tipo==='lego'){renderFundoLayouts(cls);}else{renderUvMiniOptions();}}else{if(S.tipo!=='mini'){renderFundoLayouts(cls);}}
  updateFundoLayoutsVisibility();
  updateDetPvFundo();
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ Biblioteca de logos reais por marca (Mini) Ã¢ÂÂ chave normalizada (minusculas, sem espacos/pontuacao) Ã¢ÂÂÃ¢ÂÂ
// build: logos v2 (31 marcas) + IA de reserva corrigida
// Chave = nome EXATO da marca no dropdown. w = largura calibrada pela proporcao do logo.
var BRAND_LOGOS={
 'FÃÂ³rmula 1':{src:'images/logo_formula1.png',w:'23.0%'},
 'Ferrari':{src:'images/logo_ferrari.png',w:'13.5%'},
 'Porsche':{src:'images/logo_porsche.png',w:'13.4%'},
 'Lamborghini':{src:'images/logo_lamborghini.png',w:'16.1%'},
 'McLaren':{src:'images/logo_mclaren.png',w:'24.0%'},
 'Mercedes-Benz':{src:'images/logo_mercedes.png',w:'14.9%'},
 'BMW':{src:'images/logo_bmw.png',w:'15.1%'},
 'Audi':{src:'images/logo_audi.png',w:'24.0%'},
 'Aston Martin':{src:'images/logo_astonmartin.png',w:'24.0%'},
 'Bugatti':{src:'images/logo_bugatti.png',w:'20.3%'},
 'Nissan':{src:'images/logo_nissan.png',w:'16.5%'},
 'Toyota':{src:'images/logo_toyota.png',w:'18.0%'},
 'Ford':{src:'images/logo_ford.png',w:'22.8%'},
 'Chevrolet':{src:'images/logo_chevrolet.png',w:'21.7%'},
 'Dodge':{src:'images/logo_dodge.png',w:'24.0%'},
 'Honda':{src:'images/logo_honda.png',w:'16.5%'},
 'Bentley':{src:'images/logo_bentley.png',w:'24.0%'},
 'Rolls-Royce':{src:'images/logo_rollsroyce.png',w:'11.7%'},
 'Maserati':{src:'images/logo_maserati.png',w:'15.9%'},
 'Jaguar':{src:'images/logo_jaguar.png',w:'23.8%'},
 'Alfa Romeo':{src:'images/logo_alfaromeo.png',w:'15.0%'},
 'Koenigsegg':{src:'images/logo_koenigsegg.png',w:'13.1%'},
 'Pagani':{src:'images/logo_pagani.png',w:'20.2%'},
 'Lotus':{src:'images/logo_lotus.png',w:'15.1%'},
 'Subaru':{src:'images/logo_subaru.png',w:'20.6%'},
 'Mitsubishi':{src:'images/logo_mitsubishi.png',w:'15.6%'},
 'Land Rover':{src:'images/logo_landrover.png',w:'20.0%'},
 'Volkswagen':{src:'images/logo_volkswagen.png',w:'15.1%'},
 'Mini':{src:'images/logo_mini.png',w:'21.8%'},
 'Tesla':{src:'images/logo_tesla.png',w:'15.3%'},
 'Cadillac':{src:'images/logo_cadillac.png',w:'23.0%'}
};

// Ã¢ÂÂÃ¢ÂÂ Dropdown de marcas (Mini) Ã¢ÂÂ controla exatamente quais marcas existem Ã¢ÂÂÃ¢ÂÂ
var MINI_BRANDS=['FÃÂ³rmula 1','Ferrari','Porsche','Lamborghini','McLaren','Mercedes-Benz','BMW','Audi','Aston Martin','Bugatti','Nissan','Toyota','Ford','Chevrolet','Dodge','Honda','Bentley','Rolls-Royce','Maserati','Jaguar','Alfa Romeo','Koenigsegg','Pagani','Lotus','Subaru','Mitsubishi','Land Rover','Volkswagen','Mini','Tesla','Cadillac'];
function populateBrandSelect(id){
  var sel=document.getElementById(id);
  if(!sel||sel.dataset.filled)return;
  var html='<option value="" disabled selected>Selecione a marca...</option>';
  MINI_BRANDS.forEach(function(b){ html+='<option value="'+b+'">'+b+'</option>'; });
  html+='<option value="Outros">Outros (digitar)</option>';
  sel.innerHTML=html; sel.dataset.filled='1';
}
// prefix = 'aiCar' ou 'apenaCar'. O input hidden (prefix+'Brand') continua a fonte da verdade lida pelo resto do codigo.
function brandSelectChanged(prefix){
  var sel=document.getElementById(prefix+'BrandSelect');
  var other=document.getElementById(prefix+'BrandOther');
  var hid=document.getElementById(prefix+'Brand');
  if(!sel||!hid)return;
  if(sel.value==='Outros'){
    if(other){ other.style.display=''; try{other.focus();}catch(e){} }
    hid.value=(other&&other.value.trim())||'';
  } else {
    if(other)other.style.display='none';
    hid.value=sel.value||'';
  }
  if(typeof updateCarDesc==='function')updateCarDesc();
}
function brandOtherChanged(prefix){
  var other=document.getElementById(prefix+'BrandOther');
  var hid=document.getElementById(prefix+'Brand');
  if(other&&hid)hid.value=other.value;
  if(typeof updateCarDesc==='function')updateCarDesc();
}
(function(){
  function _fillBrands(){ populateBrandSelect('aiCarBrandSelect'); populateBrandSelect('apenaCarBrandSelect'); }
  if(document.readyState!=='loading'){ _fillBrands(); } else { document.addEventListener('DOMContentLoaded',_fillBrands); }
})();
// Ã¢ÂÂÃ¢ÂÂ AI LOGO GENERATION Ã¢ÂÂ mini step 6 Ã¢ÂÂÃ¢ÂÂ
var _aiLogoCache={};
function generateLogoAI(subject,type,targetElId,loaderId,pvLoaderId){
  if(!subject||!targetElId)return;
  var cKey=type+':'+subject;
  var el=document.getElementById(targetElId);
  if(!el)return;
  // indicador no painel lateral + spinner no proprio preview
  function _load(on){var L=loaderId&&document.getElementById(loaderId);if(L)L.style.display=on?'block':'none';}
  // enquanto gera: esconde o logo anterior (evita mostrar a imagem padrao de outra marca) e mostra o spinner
  function _pv(on){
    var P=pvLoaderId&&document.getElementById(pvLoaderId);
    if(P)P.style.display=on?'block':'none';
    el.style.display=on?'none':'';
    el.style.opacity='1';
  }
  if(_aiLogoCache[cKey]){el.src=_aiLogoCache[cKey];el.style.filter='drop-shadow(1px 2px 3px rgba(0,0,0,0.6))';_pv(false);_load(false);return;}
  _load(true);
  _pv(true);
  var prompt=type==='brand'
    ?'Official "'+subject+'" car brand logo emblem, faithful and accurate, full color, iconic badge, transparent background, no extra text, high detail. PNG.'
    :'"'+subject+'" car model nameplate badge. White. 100% transparent background. Clean automotive badge typography. Minimal. PNG.';
  var xhr=new XMLHttpRequest();
  xhr.open('POST','https://funparts-ai-proxy.rodox1209.workers.dev',true);
  xhr.setRequestHeader('Content-Type','application/json');
  xhr.timeout=90000;
  xhr.onload=function(){
    try{
      var d=JSON.parse(xhr.responseText);
      var item=d.data&&d.data[0];if(!item)return;
      var url=item.b64_json?'data:image/png;base64,'+item.b64_json:item.url;
      _aiLogoCache[cKey]=url;
      var e2=document.getElementById(targetElId);
      if(e2){e2.src=url;e2.style.filter='drop-shadow(1px 2px 3px rgba(0,0,0,0.6))';}
    }catch(e){}
    _pv(false); _load(false);
  };
  xhr.onerror=xhr.ontimeout=function(){_pv(false);_load(false);};
  xhr.send(JSON.stringify({model:'gpt-image-1',prompt:prompt,n:1,size:'1024x1024',quality:'high',background:'transparent',output_format:'png'}));
}

// Ã¢ÂÂÃ¢ÂÂ DescriÃÂ§ÃÂ£o do preview (Mini): Marca / Nome do carro / Cor Ã¢ÂÂ atualiza ao vivo Ã¢ÂÂÃ¢ÂÂ
function updateCarDesc(){
  // le do formulario ativo: 'aiCarÃ¢ÂÂ¦' (quadro incluso) ou 'apenaCarÃ¢ÂÂ¦' (somente quadro)
  function _v(a,b){var x=((document.getElementById(a)||{}).value||'').trim();return x||((document.getElementById(b)||{}).value||'').trim();}
  var b=_v('aiCarBrand','apenaCarBrand');
  var m=_v('aiCarModel','apenaCarModel');
  var c=_v('aiCarColor','apenaCarColor');
  // mantem o estado sincronizado com o que o cliente escolheu (usado no titulo/marca do produto)
  if(b) S.miniBrand=b;
  if(m) S.miniModel=m;
  var em=document.getElementById('pvMod'); if(em) em.textContent=b||'Seu Carro';
  var es=document.getElementById('pvSpecDesc'); if(es) es.textContent=m||'';
  var ec=document.getElementById('pvCarColor'); if(ec){ ec.textContent=c||''; ec.style.display=c?'':'none'; }
}

// Ã¢ÂÂÃ¢ÂÂ STEP 6: ALTO-RELEVO Ã¢ÂÂÃ¢ÂÂ
function updateFixedRelevo(){
  const tlEl=document.getElementById('fixedTL');
  const brEl=document.getElementById('brandRelDesc');
  // Mostra/oculta bloco de logo do modelo (exclusivo mini)
  var _mfbr=document.getElementById('miniFixedBR');
  if(_mfbr) _mfbr.style.display=S.tipo==='mini'?'flex':'none';
  // RESET: garante que os ajustes exclusivos do Mini nao vazem para o LEGO (volta ao CSS padrao)
  var _lfR=document.getElementById('logoF1');
  var _btlR=(_lfR&&_lfR.closest)?_lfR.closest('.b-tl'):null;
  if(_btlR){ _btlR.style.top=''; _btlR.style.left=''; }
  var _lbR=document.getElementById('logoBR');
  if(_lbR){ _lbR.style.maxWidth=''; }
  // Mini: logo real da marca tem cores proprias -> esconde o seletor de cor do TL
  var _tlc=document.getElementById('tlColorWrap');
  if(_tlc) _tlc.style.display=(S.tipo==='mini')?'none':'';
  // esconde indicadores de carregamento ao (re)entrar na etapa
  ['fixedTLLoad','fixedBRLoad','logoTLLoad','logoBRLoad'].forEach(function(id){var L=document.getElementById(id);if(L)L.style.display='none';});
  ['logoF1','logoBR'].forEach(function(id){var I=document.getElementById(id);if(I){I.style.display='';I.style.opacity='1';}});
  if(S.tipo!=='mini' && S.legoF1){
    tlEl.textContent='Ã°ÂÂÂ Logo FÃÂ³rmula 1 Ã¢ÂÂ Canto superior esquerdo';
    updateBadgeTL('F1');
  } else if(S.tipo==='mini'){
    // Mini: gera logo da MARCA do carro via IA (TL) e modelo (BR) Ã¢ÂÂ mesma marca usada na geraÃÂ§ÃÂ£o da imagem
    const brand=((document.getElementById('aiCarBrand')||{}).value||'').trim()||((document.getElementById('apenaCarBrand')||{}).value||'').trim()||S.miniBrand||'';
    const model=((document.getElementById('aiCarModel')||{}).value||'').trim()||((document.getElementById('apenaCarModel')||{}).value||'').trim()||S.miniModel||S.miniBrand||'';
    tlEl.textContent='Ã°ÂÂÂ·Ã¯Â¸Â Logotipo com marca do carro';
    // Mini: desloca o logo da marca um pouco para baixo e para a direita (padrao CSS: 7% / 9%)
    var _btlM=(_lfR&&_lfR.closest)?_lfR.closest('.b-tl'):null;
    if(_btlM){ _btlM.style.top='11%'; _btlM.style.left='13%'; }
    if(brand){
      var _lf=document.getElementById('logoF1');
      if(_lf){_lf.style.width='17%';}
      // casa pelo nome EXATO da marca (dropdown); fallback normalizado p/ texto livre em "Outros"
      var _bkey=brand.toLowerCase().replace(/[^a-z0-9]/g,'');
      var _entry=null;
      if(typeof BRAND_LOGOS!=='undefined'){
        _entry=BRAND_LOGOS[brand];
        if(!_entry){ for(var _k in BRAND_LOGOS){ if(_k.toLowerCase().replace(/[^a-z0-9]/g,'')===_bkey){ _entry=BRAND_LOGOS[_k]; break; } } }
      }
      var _tld=document.getElementById('fixedTLDesc');
      if(_entry&&_lf){
        // logo real da marca Ã¢ÂÂ cores originais, sem filtro de cor, largura calibrada
        _lf.src=(typeof _entry==='string')?_entry:_entry.src;
        _lf.style.width=(typeof _entry==='string')?'17%':(_entry.w||'17%');
        _lf.style.filter='drop-shadow(1px 2px 3px rgba(0,0,0,0.6))';
        _lf.style.opacity='1';
        var _tll=document.getElementById('fixedTLLoad'); if(_tll)_tll.style.display='none';
        if(_tld)_tld.textContent='Logotipo oficial da marca selecionada';
      } else {
        // marca sem logo cadastrado -> gera via IA (reserva)
        if(_tld)_tld.textContent='Gerado com IA conforme marca selecionada';
        generateLogoAI(brand,'brand','logoF1','fixedTLLoad','logoTLLoad');
      }
    }
    var _brEl2=document.getElementById('fixedBR');
    if(_brEl2) _brEl2.textContent='Ã°ÂÂÂÃ¯Â¸Â Logo do Modelo Ã¢ÂÂ Canto inferior direito';
    if(model){
      var _lb=document.getElementById('logoBR');
      // Mini: aumenta o logo do modelo (o CSS .b-br img limita a 13%, entao destravamos aqui)
      if(_lb){_lb.style.width='20%';_lb.style.maxWidth='20%';}
      generateLogoAI(model,'model','logoBR','fixedBRLoad','logoBRLoad');
    }
    // Limpa texto dos badges (logo IA substitui)
    setEl('badgeTLtxt','');setEl('badgeBRtxt','');
  } else {
    const nome=S.legoModel||S.miniModel||S.miniBrand||'Modelo';
    tlEl.textContent='Ã°ÂÂÂÃ¯Â¸Â Nome do modelo Ã¢ÂÂ Canto superior esquerdo';
    updateBadgeTL(nome.split(' ').slice(0,2).join(' ').toUpperCase());
  }
  const marca=S.tipo==='lego'?S.legoBrand:S.miniBrand;
  if(brEl&&S.tipo!=='mini') brEl.textContent=marca||'Conforme marca selecionada';
  if(S.tipo!=='mini') updateBadgeBR(marca||'FUNPARTS',S.relBR);
}

function colorToFilter(hex){
  const map={
    '#C0C0C0':'brightness(0) invert(1) sepia(0) saturate(0) brightness(0.78)',
    '#5BCCF0':'brightness(0) sepia(1) saturate(8) brightness(1.1) hue-rotate(2deg)',
    '#fff':   'brightness(0) invert(1)',
    '#E8600A':'brightness(0) sepia(1) hue-rotate(-35deg) saturate(12) brightness(1.05)',
    '#d5040f':'saturate(1.5) brightness(0.82) contrast(1.15)',
    '#1a1a1a':'brightness(0) invert(0.1)',
  };
  return map[hex]||'none';
}

function selRelColor(pos,dot,color){
  if(dot){
    var cont=document.getElementById('colorTL_lego');
    if(cont)cont.querySelectorAll('.cdot').forEach(function(d){d.classList.remove('sel');});
    dot.classList.add('sel');
  } else {
    var sw=document.getElementById('cpSwatch_'+pos.toLowerCase());
    if(sw)sw.style.background=color;
  }
  if(pos==='tl'){
    S.relTL=color;
    setStyle('badgeTLtxt','color',color);
    const logoF1=document.getElementById('logoF1');
    if(logoF1 && S.tipo!=='mini') logoF1.style.filter=colorToFilter(color)+' drop-shadow(1px 2px 2px rgba(0,0,0,0.45))';
    const legoLF1=document.getElementById('legoLogoF1');
    if(legoLF1) legoLF1.style.filter=colorToFilter(color)+' drop-shadow(1px 2px 2px rgba(0,0,0,0.45))';
  } else {
    S.relBR=color;
    updateBadgeBR(null,color);
    const bbrLine=document.querySelector('.b-br');
    if(bbrLine) bbrLine.style.borderRight='3px solid '+color;
  }
}
function togRelevoOpt(row,key,label,price){
  // preÃÂ§o do banco tem prioridade sobre o valor fixo do HTML
  /* 12/11/2026: os QUATRO relevos saem do painel (placa e tracado ficavam no valor fixo) */
  price=_fpRelPreco(key||label, price);
  row.classList.toggle('sel');
  const on=row.classList.contains('sel');
  const badge=row.querySelector('.rbadge');
  badge.textContent=on?`Ã¢ÂÂ ${label}`:`+ ${_fpValorCurto(price)}`;
  if(on){S.relOpts.push(label);S.relOptsExtra+=price;}
  else{S.relOpts=S.relOpts.filter(r=>r!==label);S.relOptsExtra-=price;}
  setStyle('pilotoInput','display',S.relOpts.includes('Nome do Piloto')?'block':'none');
  setStyle('bandeiraInput','display',S.relOpts.includes('Bandeira do PaÃÂ­s')?'block':'none');
  // Relevos de imagem fixa por modelo
  if(key==='placa'||key==='tracado'){
    var _old2=document.querySelector('.rel-'+key);
    if(_old2) _old2.remove();
    if(on){
      var _mr2=(typeof MODEL_RELEVO_IMAGES!=='undefined')&&MODEL_RELEVO_IMAGES[S.legoModel];
      var _img2=_mr2&&_mr2[key];
      if(_img2){
        var _cfg2=_mr2&&_mr2[key+'_cfg'];
        var _pos2=(_cfg2&&_cfg2.pos)||(key==='placa'?'bottom-left':'bottom-right');
        var _w2=(_cfg2&&_cfg2.w)||(key==='placa'?80:50);
        var _el2=addRelevo(_img2,label,_w2,null,_pos2);
        if(!_el2){var _el2b=document.querySelector('#relExtras .rel-item:last-child');if(_el2b)_el2=_el2b;}
        if(_el2){_el2.classList.add('rel-'+key);if(_cfg2&&_cfg2.bottom)_el2.style.bottom=_cfg2.bottom;if(_cfg2&&_cfg2.right)_el2.style.right=_cfg2.right;}
      }
    }
  }
  calcPrice();
}

function updateBadgeTL(text){
  // imagem personalizada do relevo (LEGO): nÃÂ£o aplicar filtro de cor, senÃÂ£o vira silhueta
  var _imgRelevo=(typeof _relevoModoLego==='function' && S.tipo==='lego' && _relevoModoLego()==='imagem');
  setEl('badgeTLtxt',text||'FUNPARTS');
  setStyle('badgeTLtxt','color',S.relTL||'#fff');
  const logoF1=document.getElementById('logoF1');
  // Mini usa o logo REAL e colorido da marca: NAO aplicar filtro de cor (senao vira silhueta branca)
  if(logoF1 && S.tipo!=='mini' && !_imgRelevo) logoF1.style.filter=colorToFilter(S.relTL||'#fff')+' drop-shadow(1px 2px 2px rgba(0,0,0,0.45))';
  // Mirror to LEGO preview
  setEl('legoBadgeTLtxt',text||'FUNPARTS');
  setStyle('legoBadgeTLtxt','color',S.relTL||'#fff');
  const lf1=document.getElementById('legoLogoF1');
  if(lf1){
    if(!lf1.src||lf1.src===window.location.href){var _s=document.getElementById('logoF1');if(_s)lf1.src=_s.src;}
    if(!_imgRelevo) lf1.style.filter=colorToFilter(S.relTL||'#fff')+' drop-shadow(1px 2px 2px rgba(0,0,0,0.45))';
  }
}

// modo do alto-relevo do topo do modelo LEGO atual: 'padrao' | 'imagem' | 'nenhum'
function _relevoModoLego(){
  var g=(typeof LEGO_FUNDOS_DB!=='undefined' && LEGO_FUNDOS_DB && typeof S!=='undefined'
         && LEGO_FUNDOS_DB[S.legoModel] && LEGO_FUNDOS_DB[S.legoModel].relevo) || null;
  return (g && g.length) ? (g[0].nome||'padrao') : 'padrao';
}
// Alto-relevo do topo por modelo LEGO (do banco): padrao | imagem | nenhum
function _aplicaRelevoLego(){
  if(typeof S==='undefined' || S.tipo!=='lego') return;
  var cfg=(typeof LEGO_FUNDOS_DB!=='undefined' && LEGO_FUNDOS_DB && LEGO_FUNDOS_DB[S.legoModel]
           && LEGO_FUNDOS_DB[S.legoModel].relevo && LEGO_FUNDOS_DB[S.legoModel].relevo[0]) || null;
  var modo = cfg ? (cfg.nome||'padrao') : 'padrao';
  var img  = cfg ? (cfg.img||'') : '';
  var lf1=document.getElementById('logoF1');
  var llf1=document.getElementById('legoLogoF1');
  var btlLive = lf1 && lf1.closest ? lf1.closest('.b-tl') : null;
  var btlLego = document.getElementById('legoBTL');
  var txtLive=document.getElementById('badgeTLtxt');
  var txtLego=document.getElementById('legoBadgeTLtxt');
  function _mostraWrap(v){ [btlLive,btlLego].forEach(function(w){ if(w)w.style.display=v?'':'none'; }); }
  if(modo==='nenhum'){ _mostraWrap(false); return; }
  _mostraWrap(true); // desfaz um eventual "nenhum" anterior
  if(modo==='imagem' && img){
    var u=_fotoUrl(img);
    [lf1,llf1].forEach(function(e){ if(e){ e.src=u; e.style.display=''; e.style.width=e.style.width||'17%'; e.style.filter='drop-shadow(1px 2px 2px rgba(0,0,0,0.45))'; } });
    [txtLive,txtLego].forEach(function(t){ if(t)t.style.display='none'; }); // imagem substitui o texto
  } else {
    // modo 'padrao' (ou 'imagem' sem img): restaura o logo F1 padrao (images/img_008.svg),
    // desfazendo uma imagem personalizada que tenha vazado de OUTRO modelo.
    // Obs.: o texto do badge (legoBadgeTLtxt) tem display:none por padrao no HTML, entao NAO reexibimos.
    [lf1,llf1].forEach(function(e){ if(e){ if((e.getAttribute('src')||'')!=='images/img_008.svg') e.src='images/img_008.svg'; e.style.display=''; } });
  }
}
// Oculta opcionais (bandeira / nome do piloto) por modelo LEGO, do banco.
// Some da etapa Alto-relevo E do preview (desmarcando se estava selecionado). SÃÂ³ LEGO.
function _aplicaRelevoOcultosLego(){
  if(typeof S==='undefined' || S.tipo!=='lego') return;
  var cfg=(typeof LEGO_FUNDOS_DB!=='undefined' && LEGO_FUNDOS_DB && LEGO_FUNDOS_DB[S.legoModel]) || null;
  function _oculto(chave){ var g=cfg&&cfg[chave]; return !!(g && g.length && g[0].nome==='oculto'); }
  var ocBand=_oculto('op_bandeira');
  var ocPil=_oculto('op_piloto');
  var rBand=document.querySelector('.rrow[onclick*="\'bandeira\'"]');
  var rPil=document.querySelector('.rrow[data-rel="piloto"]');
  if(rBand){
    if(ocBand){
      if(rBand.classList.contains('sel')){ try{ togRelevoOpt(rBand,null,'Bandeira do PaÃÂ­s',0); }catch(e){} }
      rBand.style.display='none';
      var _bi=document.getElementById('bandeiraInput'); if(_bi)_bi.style.display='none';
    } else { rBand.style.display=''; }
  }
  if(rPil && ocPil){
    if(rPil.classList.contains('sel')){ try{ togRelevoOpt(rPil,null,'Nome do Piloto',0); }catch(e){} }
    rPil.style.display='none';
    var _pi=document.getElementById('pilotoInput'); if(_pi)_pi.style.display='none';
  }
  // se nÃÂ£o oculto, quem decide a visibilidade do piloto ÃÂ© a regra de placa (jÃÂ¡ existente)
  if(typeof _relevoStep7Layout==='function')_relevoStep7Layout();
}
// Ajusta a ETAPA Alto-relevo (LEGO): esconde a caixa de relevo fixo quando o topo
// ÃÂ© "nenhum", esconde o rÃÂ³tulo de opcionais quando nÃÂ£o hÃÂ¡ opÃÂ§ÃÂ£o, e mostra a frase
// "Este produto nÃÂ£o contÃÂ©m a opÃÂ§ÃÂ£o de alto relevo" quando nÃÂ£o sobra nenhum relevo.
/* Texto da caixa da etapa Alto-relevo, nos quatro idiomas. Fica aqui, num lugar
   so, porque o tradutor generico do site nao alcanca texto criado por script. */
var _RELEVO_MSG={
  pt:{ imagem:['Este produto n\u00e3o cont\u00e9m a op\u00e7\u00e3o de edi\u00e7\u00e3o para o alto relevo.',''],
       nenhum:['Este produto cont\u00e9m alto relevo por\u00e9m n\u00e3o \u00e9 edit\u00e1vel.','N\u00e3o incluso na vers\u00e3o "Fosco".'] },
  en:{ imagem:['This product does not include the high relief editing option.',''],
       nenhum:['This product includes relief, but it is not editable.','Not included in the "Matte" version.'] },
  es:{ imagem:['Este producto no incluye la opci\u00f3n de edici\u00f3n del altorrelieve.',''],
       nenhum:['Este producto incluye altorrelieve, pero no es editable.','No incluido en la versi\u00f3n "Mate".'] },
  fr:{ imagem:['Ce produit ne permet pas de modifier le relief.',''],
       nenhum:['Ce produit comporte un relief, mais il n\u2019est pas modifiable.','Non inclus dans la version \u00ab\u00a0Mat\u00a0\u00bb.'] }
};
/* garante as duas linhas dentro da caixa (e as recria se algum outro script apagar) */
function _relevoMsgLinhas(msg){
  if(!msg) return null;
  var a=msg.querySelector('#relevoNenhumL1'), b=msg.querySelector('#relevoNenhumL2');
  if(!a){ a=document.createElement('div'); a.id='relevoNenhumL1'; msg.appendChild(a); }
  if(!b){ b=document.createElement('div'); b.id='relevoNenhumL2'; b.style.cssText='margin-top:5px;opacity:.72;'; msg.appendChild(b); }
  return [a,b];
}
/* escreve a frase do modo guardado, no idioma da tela */
function _relevoMsgAplica(){
  var msg=document.getElementById('relevoNenhumMsg');
  if(!msg) return;
  var modo=msg.getAttribute('data-modo')||'';
  if(!modo){ msg.style.display='none'; return; }
  var lg='pt';
  try{ lg=(window.FP&&FP.lang)||localStorage.getItem('fp_lang')||'pt'; }catch(e){}
  var tab=_RELEVO_MSG[String(lg).slice(0,2)]||_RELEVO_MSG.pt;
  var par=tab[modo]||_RELEVO_MSG.pt[modo];
  if(!par){ msg.style.display='none'; return; }
  var ls=_relevoMsgLinhas(msg);
  ls[0].textContent=par[0];
  ls[1].textContent=par[1]||'';
  ls[1].style.display=par[1]?'':'none';
  msg.style.display='';
}
try{ window._relevoMsgAplica=_relevoMsgAplica; }catch(e){}
function _relevoStep7Layout(){
  // acha o rÃÂ³tulo "Relevos opcionais" pelo texto (a ordem no DOM nÃÂ£o ÃÂ© confiÃÂ¡vel)
  function _achaOpcLabel(){
    var r=null;
    document.querySelectorAll('.sec-sub').forEach(function(e){ if(!r && e.textContent.trim().toLowerCase().indexOf('relevos opcionais')===0) r=e; });
    return r;
  }
  var fx=document.getElementById('fixedTL');
  if(!fx) return;
  var card=fx.closest('.rrow-left')?fx.closest('.rrow-left').parentElement:null;
  if(!card) return;
  var flexCol=card.parentElement;
  var fixedLabel=flexCol?flexCol.previousElementSibling:null;
  var msgEx=document.getElementById('relevoNenhumMsg');
  // fora do LEGO: garante tudo visÃÂ­vel e sem a frase (evita resÃÂ­duo ao trocar de categoria)
  if(typeof S==='undefined' || S.tipo!=='lego'){
    if(card)card.style.display='';
    if(fixedLabel)fixedLabel.style.display='';
    if(msgEx)msgEx.style.display='none';
    var _opcM=_achaOpcLabel();
    if(_opcM)_opcM.style.display='';
    return;
  }
  var cfg=(typeof LEGO_FUNDOS_DB!=='undefined' && LEGO_FUNDOS_DB && LEGO_FUNDOS_DB[S.legoModel]) || null;
  function _val(chave){ var g=cfg&&cfg[chave]; return (g&&g.length)?g[0].nome:null; }
  var topoModo=_val('relevo')||'padrao';
  // frase (criada uma vez)
  var msg=document.getElementById('relevoNenhumMsg');
  if(!msg && flexCol && flexCol.parentElement){
    msg=document.createElement('div');
    msg.id='relevoNenhumMsg';
    msg.style.cssText='padding:12px 14px;border:1px solid var(--border,#2c2c2c);border-radius:5px;background:var(--s2,#1a1a1a);color:var(--t2,#aaa);font-size:12px;line-height:1.5;';
    _relevoMsgLinhas(msg);
    flexCol.parentElement.insertBefore(msg, flexCol.nextSibling);
  }
  // a caixa editÃÂ¡vel (logo + cor) sÃÂ³ aparece no modo PadrÃÂ£o
  var ehPadrao=(topoModo==='padrao');
  if(card)card.style.display=ehPadrao?'':'none';
  if(fixedLabel)fixedLabel.style.display=ehPadrao?'':'none';
  // opcionais realmente visÃÂ­veis agora
  function _vis(sel){ var e=document.querySelector(sel); return !!(e && getComputedStyle(e).display!=='none'); }
  var algumaOpc=_vis('.rrow[onclick*="\'bandeira\'"]')||_vis('.rrow[data-rel="piloto"]')||_vis('.rrow[data-rel="placa"]')||_vis('.rrow[data-rel="tracado"]');
  var opcLabel=_achaOpcLabel();
  if(opcLabel)opcLabel.style.display=algumaOpc?'':'none';
  // frase conforme o modo:
  // imagem -> nÃÂ£o hÃÂ¡ ediÃÂ§ÃÂ£o do relevo; nenhum sem opcionais -> nÃÂ£o hÃÂ¡ relevo
  var modoMsg='';
  if(topoModo==='imagem') modoMsg='imagem';
  else if(topoModo==='nenhum' && !algumaOpc) modoMsg='nenhum';
  if(msg){ msg.setAttribute('data-modo',modoMsg); _relevoMsgAplica(); }
}
function updateBadgeBR(text,color){
  const marca=text||(S.tipo==='lego'?S.legoBrand:S.miniBrand)||'FUNPARTS';
  setEl('badgeBRtxt',marca.toUpperCase());
  if(color){setStyle('badgeBRtxt','color',color);setStyle('badgeBRline','background',color);}
  // Mirror to LEGO preview
  setEl('legoBadgeBRtxt',marca.toUpperCase());
  if(color){setStyle('legoBadgeBRtxt','color',color);setStyle('legoBadgeBRline','background',color);}
}

// Ã¢ÂÂÃ¢ÂÂ PREÃÂO Ã¢ÂÂÃ¢ÂÂ
function selLedFio(fio){
  S.ledFio=fio;
  var _fc=document.getElementById('ledFioCom'); if(_fc)_fc.classList.toggle('sel',fio==='com');
  document.getElementById('ledFioSem').classList.toggle('sel',fio==='sem');
  calcPrice();
}

function setLED(card, tipo){
  document.querySelectorAll('.led-card').forEach(c=>c.classList.remove('on'));
  card.classList.add('on');
  S.ledTipo=tipo;
  if(!S.led) return;
  const glow=document.getElementById('ledGlow');
  const dark=document.getElementById('ledDark');
  const _applyLedSet=function(glowId,darkId){
    const g=document.getElementById(glowId);
    const d=document.getElementById(darkId);
    if(g){
      g.className='led-glow';
      if(tipo==='warm')g.classList.add('warm');
      else if(tipo==='rgb')g.classList.add('cold');
    }
    if(d) d.className='led-dark active';
  };
  _applyLedSet('ledGlow','ledDark');
  _applyLedSet('legoLedGlow','legoLedDark');
  calcPrice();
}

var LEGO_MODEL_SKU={
  'Mini F1 Speed Champions':'FP-004',
  'Ferrari SF24 F1':'FP-012',
  'Ferrari 488 GTE':'FP-010',
  'Ferrari Daytona SP3':'FP-011',
  'McLaren P1':'FP-013',
  'Mercedes W14':'FP-014',
  'Renault F1':'FP-015',
  'McLaren F1 MCL35':'FP-016',
  'McLaren F1 MCL39':'FP-017',
  'BatmÃÂ³vel':'FP-018',
  'Ford Raptor':'FP-019',
  'Ford GT':'FP-020',
  'Nissan GTR Skyline':'FP-021',
  'Yamaha MT-10':'FP-022',
  'Aston Martin F1':'FP-023',
  'Ecto-01 Ghostbusters':'FP-025',
  'Bugatti Chiron':'FP-036',
  'Lamborghini Sian':'FP-037',
  'Porsche 911 RSR':'FP-038',
  'Dodge Charger R/T':'FP-029',
  'BMW 1000RR':'FP-031',
  'Ford Mustang GT 1960':'FP-032',
};
/* A CHAVE DE PRECO DA MEDIDA
   O preco base do quadro LEGO deixou de ser um valor unico por acabamento e
   passou a variar por medida. Cada medida tem duas chaves no painel:
       lego_base_carbono_53x83     lego_base_fosco_53x83
   Se a medida nao tiver preco proprio, cai no padrao de sempre
   (lego_base_carbono / lego_base_fosco) -- entao nada quebra enquanto voce
   ainda nao preencheu.
   A medida vem escrita de jeitos diferentes no cadastro: '53x83cm', '63x126',
   '40x66,5cm'. Normalizo antes de virar chave: minuscula, sem espaco, sem
   'cm', e o x sempre o comum. Assim as duas grafias caem na MESMA chave, e
   arrumar um cadastro torto depois nao orfana o preco ja preenchido.
   Esta regra existe igual em quatro lugares -- site, montador do pedido
   manual, verificacao do servidor e painel. Se mudar aqui, mude nos quatro:
   se dois discordarem, o cliente ve um preco e paga outro. */
function _dimChave(d){
  return String(d==null?'':d).toLowerCase()
    .replace(/\s+/g,'')
    .replace(/[\u00d7\u2715\u2716]/g,'x')
    .replace(/cm/g,'')
    .replace(/[^0-9x,.]/g,'');
}
/* o preco base do LEGO: primeiro a medida, depois o padrao, depois a reserva */
function _legoBase(dim, fosco){
  var raiz = fosco ? 'lego_base_fosco' : 'lego_base_carbono';
  var k = _dimChave(dim);
  /* zero conta como NAO preenchido: apagar o campo no painel volta ao padrao
     em vez de deixar o quadro sair de graca */
  var v = (typeof CAT_PRECOS!=='undefined' && CAT_PRECOS) ? CAT_PRECOS[raiz+'_'+k] : null;
  if(k && v!=null && Number(v)>0) return Number(v);
  return _preco(raiz, fosco?589:689);
}
try{ window._dimChave=_dimChave; window._legoBase=_legoBase; }catch(e){}
/* ESCALA DA TOP-VIEW, POR PRODUTO
   A arte top-view de todo quadro LEGO entra a 0.8 do tamanho do fundo. Um
   produto ou outro vem com margem propria na arte e precisa de um respiro
   diferente. Aqui ficam as EXCECOES -- e o numero e' MULTIPLICADOR sobre o
   0.8 de sempre: 1.10 = 10% maior. Produto que nao estiver nesta lista sai
   exatamente como sai hoje.
   A comparacao e' por PEDACO do nome, sem acento e sem ligar para maiuscula:
   o nome no painel pode sair 'Lego' ou 'LEGO', e um detalhe desses nao pode
   desfazer o ajuste sem ninguem perceber. */
/* escala:   multiplicador sobre o 0.8 de sempre (1.10 = 10% maior)
   esquerda: quantos PIXELS a arte anda para a esquerda (22 = 22px) */
var LEGO_TOPVIEW_ESCALA=[
  { contem:'minifigures f1', escala:1.10, esquerda:22 }
];
function _semAcento(s){
  s=String(s==null?'':s).toLowerCase();
  try{ s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,''); }catch(e){}
  return s.replace(/\s+/g,' ').trim();
}
/* devolve o ajuste inteiro do produto: quanto cresce e quanto anda */
function _topviewAjuste(nome){
  var n=_semAcento(nome);
  var pad={escala:1, esquerda:0};
  if(!n) return pad;
  for(var i=0;i<LEGO_TOPVIEW_ESCALA.length;i++){
    var r=LEGO_TOPVIEW_ESCALA[i];
    if(r && r.contem && n.indexOf(_semAcento(r.contem))>=0)
      return { escala:(Number(r.escala)||1), esquerda:(Number(r.esquerda)||0) };
  }
  return pad;
}
function _topviewEscala(nome){ return _topviewAjuste(nome).escala; }
try{ window._topviewEscala=_topviewEscala; window._topviewAjuste=_topviewAjuste; }catch(e){}
/* VALOR COMECA EM ZERO (29/12/2026, pedido do Rodolfo): na tela inicial o total e'
   zero e so aparece valor quando ha produto escolhido; voltou ao inicio, zera.
   Muda so o que a barra mostra: S._total, resumo, carrinho e eventos nao mudam.
     Tipo -> zero | LEGO -> valor do modelo marcado
     Miniaturas: escolhas e catalogo -> zero ate escolher o quadro
     Miniaturas: personalize com IA -> valor do quadro
     Redomas -> zero, ou o valor que o formulario aberto ja mostra */
function _valorTela(txt){
  try{
    var s=document.querySelectorAll('.cfg-sec'), n=0, i;
    for(i=0;i<s.length;i++) if(s[i].classList.contains('active')){ n=i; break; }
    if(n===0) return _brl(0);
    if(n!==1||S.tipo!=='mini') return txt;
    if(_ehRedoma()){
      var f=[['abForm','abPreco'],['fkForm','fkPreco'],['smForm','smPreco']];
      for(i=0;i<f.length;i++){
        var q=document.getElementById(f[i][0]), e=document.getElementById(f[i][1]);
        if(!q||!q.getClientRects().length) continue;
        var t=(e&&e.getClientRects().length)?String(e.__bfOrig||e.textContent||'').trim():'';
        return /\d/.test(t)?t:_brl(0);
      }
      return S.incProduto?txt:_brl(0);
    }
    if(S.incProduto||S.tela1==='apenas') return txt;
    return _brl(0);
  }catch(e){ return txt; }
}
function _mostraTotal(){
  var t=_valorTela(null); if(t==null) return;
  ['pvPrice','mobBarPrice','deskBarPrice'].forEach(function(id){
    var e=document.getElementById(id); if(e&&e.textContent!==t) e.textContent=t;
  });
}
function calcPrice(){
  /* os selos acompanham a moeda da regiao mesmo quando a conta para mais cedo (redoma, produto pronto) */
  try{ _precoFundoCartoes(); _precoOpcionais(); }catch(e){}
  /* Navegando nas redomas e ainda sem produto escolhido, o total nao pode
     mostrar o preco de um quadro LEGO -- era o que acontecia, porque o calculo
     caia no caminho do quadro. Enquanto nao ha escolha, nao ha total. */
  if(_ehRedoma() && !S.incProduto){
    S._total=0;
    var _tr=_valorTela('\u2014');
    setEl('pvPrice',_tr);
    var _mbr=document.getElementById('mobBarPrice'); if(_mbr)_mbr.textContent=_tr;
    var _dbr=document.getElementById('deskBarPrice'); if(_dbr)_dbr.textContent=_tr;
    return;
  }
  // Produto pronto do catalogo: o preco e o do proprio produto
  if(S.tipo==='mini' && S.miniChoice==='incluso' && S.incProduto){
    S._total=S.incProduto.p;
    var _f=_valorTela(_brl(S.incProduto.p));
    setEl('pvPrice',_f);
    var _mb=document.getElementById('mobBarPrice'); if(_mb)_mb.textContent=_f;
    var _db=document.getElementById('deskBarPrice'); if(_db)_db.textContent=_f;
    return;
  }
  // 1. Base pelo produto (Medida ÃÂ Fundo para LEGO, Escala ÃÂ Medida para Mini)
  /* a tabela fixa de medidas saiu daqui: o preco de cada medida agora e' do
     painel, e o padrao continua valendo para medida sem preco proprio */
  let base=479;
  if(S.tipo==='lego'){
    base=_legoBase(S.legoDim, S.fundo==='f-fosco');
  } else if(S.tipo==='mini'){
    const sz=MINI_SIZES.find(s=>s.id===S.miniSize);
    base=_preco('mini_base_'+S.miniSize, sz?sz.base:1990);
  }
  /* aqui, e nao em outro lugar: e' o unico ponto por onde TODA mudanca de
     medida, de fundo, de regiao e de catalogo passa. O cartao nunca fica
     atrasado em relacao ao total porque os dois saem da mesma passagem. */
  _precoFundoCartoes();
  _precoOpcionais();
  // 2. Upgrades (preÃÂ§os vindos do banco, com reserva)
  if(S.moldura==='m-fibra')base+=_preco('opt_moldura_fibra',75);
  if(S.led){
    const rgb=(S.ledTipo==='rgb');
    const sem=(S.ledFio==='sem');
    const _lk=rgb?(sem?'opt_led_rgb_sem':'opt_led_rgb_com'):(sem?'opt_led_warm_sem':'opt_led_warm_com');
    base+=_preco(_lk, rgb?(sem?589:489):(sem?489:389));
  }
  if(S.miniOpt==='buy')base+=_preco('opt_mini_comprar',250);
  if(S.disp==='3d'&&S.miniOpt==='buy')base+=_preco('opt_disp_3d',180);
  S.relOptsExtra=_fpRelSoma();
  base+=S.relOptsExtra+S.customExtra;
  S._total=base;
  const fmtd=_valorTela(_brl(base));
  setEl('pvPrice',fmtd);
  // Atualiza barra inferior em tempo real
  const mob=document.getElementById('mobBarPrice');
  if(mob) mob.textContent=fmtd;
  const desk=document.getElementById('deskBarPrice');
  if(desk) desk.textContent=fmtd;
}


// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ CATÃÂLOGO DE PRODUTOS PRONTOS Ã¢ÂÂ "Quadro incluso miniatura" (somente Mini) Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
var INCLUSO_CATALOG={
 "Ferrari":{logo:'images/logo_ferrari.png',itens:[{n:"Ferrari 296 GTB listras amarelas",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari 458 Speciale vermelha",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari 499P Lemans",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Ferrari 499P Lemans",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari ColeÃÂ§ÃÂ£o Burago",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:299},{n:"Ferrari F1 SF24",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Ferrari F1 SF24 - Hamilton",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari F50",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari FXXK",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari LaFerrari",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari SF24 - Mini",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:399}]},
 "FÃÂ³rmula 1":{logo:'images/logo_formula1.png',itens:[{n:"Red Bull F1 RB21",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Redbull F1 RB20 - Max Verstappen",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Ferrari SF25 F1",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"McLaren MCL39 F1",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"McLaren Senna",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:4350},{n:"Mercedes W16 F1",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"Red Bull RB21 F1",esc:"1:43",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"Set Mercedes F1 - 7 carros",esc:"1:43",dim:"66,5x40cm",mol:"Fibra de carbono",p:2250},{n:"Set Red Bull F1 - 7 carros",esc:"1:43",dim:"66,5x40cm",mol:"Fibra de carbono",p:2250}]},
 "Porsche":{logo:'images/logo_porsche.png',itens:[{n:"Porsche 911 GT3 - Azul",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Porsche 911 GT3 - Azul Tiffany",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Porsche 911 GT3 - Laranja",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Porsche 911 GT3 - Preta",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Porsche 911 RSR Martini",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Porsche 963 Lemans",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Porsche GT2rs Fibra - Amarela",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Porsche 911 Carrera RS - Branca",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990}]},
 "BMW":{logo:'images/logo_bmw.png',itens:[{n:"BMW GS1250",esc:"1:9",dim:"66,5x40cm",mol:"Fibra de carbono",p:1990},{n:"BMW M2 Azul",esc:"1:18",dim:"40x66,5cm",mol:"Laca Preto",p:1990},{n:"BMW M3",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"BMW M6 GT3 - Azul",esc:"1:32",dim:"49x49cm",mol:"Fibra de carbono",p:399}]},
 "Chevrolet":{logo:'images/logo_chevrolet.png',itens:[{n:"Opala Chevrolet - Amarelo",esc:"1:24",dim:"49x49cm",mol:"Laca Preto",p:1290},{n:"Opala Chevrolet - Bege",esc:"1:24",dim:"49x49cm",mol:"Laca Preto",p:1290},{n:"Opala Chevrolet - Laranja",esc:"1:24",dim:"49x49cm",mol:"Laca Preto",p:1290}]},
 "Corvette":{logo:'',itens:[{n:"Corvette Branca",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Corvette Rosa",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Corvette Vermelha",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290}]},
 "Ford":{logo:'images/logo_ford.png',itens:[{n:"Ford GT Gulf",esc:"1:32",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"FordGT Vermelho",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290},{n:"Mustang Shelby Branco listras azuis",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290}]},
 "Ducati":{logo:'',itens:[{n:"Moto Ducati 1199 Panigale - Vermelha",esc:"1:12",dim:"25x35cm",mol:"Fibra de carbono",p:399},{n:"Moto Ducati GP",esc:"1:6",dim:"66,5x40cm",mol:"Fibra de carbono",p:1990}]},
 "Lamborghini":{logo:'images/logo_lamborghini.png',itens:[{n:"Lamborghini Huracan Performante Vermelha",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990},{n:"Lamborghini Countach Laranja",esc:"1:18",dim:"40x66,5cm",mol:"Fibra de carbono",p:1990}]},
 "Volkswagen":{logo:'images/logo_volkswagen.png',itens:[{n:"Gol GTI Volkswagen",esc:"1:24",dim:"49x49cm",mol:"Laca Preto",p:1290},{n:"Fusca Volkswagen 1955 - Creme",esc:"1:18",dim:"49x49cm",mol:"Fibra de carbono",p:1290}]},
 "Audi":{logo:'images/logo_audi.png',itens:[{n:"Audi R8 Preto Fosco",esc:"1:18",dim:"49x49cm",mol:"Laca Preto",p:1290}]},
 "Filmes":{logo:'',itens:[{n:"RelÃÂ¢mpago McQueen",esc:"1:24",dim:"25x35cm",mol:"Fibra de carbono",p:299}]},
 "Harley Davidson":{logo:'',itens:[{n:"Moto Harley Davidson Street Glide - Preta",esc:"1:12",dim:"25x35cm",mol:"Laca Preto",p:399}]},
 "McLaren":{logo:'images/logo_mclaren.png',itens:[{n:"Mclaren MCL35",esc:"1:12",dim:"40x66,5cm",mol:"Fibra de carbono",p:2360}]},
 "Mercedes-Benz":{logo:'images/logo_mercedes.png',itens:[{n:"Mercedes W14",esc:"1:12",dim:"40x66,5cm",mol:"Fibra de carbono",p:2360}]},
 "Mitsubishi":{logo:'images/logo_mitsubishi.png',itens:[{n:"Lancer Evo Amarelo",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290}]},
 "Nissan":{logo:'images/logo_nissan.png',itens:[{n:"GTR Nissan LibertyWalk",esc:"1:24",dim:"49x49cm",mol:"Fibra de carbono",p:1290}]}
};
var INCLUSO_FOTOS=["images/produto_1.jpg","images/produto_2.jpg","images/produto_3.jpg","images/produto_4.jpg"];
// resolve a foto de um produto: caminho local, URL, data: ou chave no servidor (R2)
function _fotoUrl(f){
  if(!f) return f;
  if(/^(https?:|data:|images\/)/.test(f)) return f;
  return 'https://funparts-ai-proxy.rodox1209.workers.dev/img/'+encodeURIComponent(f);
}
// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ AJUDA "?" POR OPÃÂÃÂO (do banco) Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
function _ajudaSeletores(){
  return {
    fundo_carbono:'.ocard[onclick*="f-carbono"]',
    fundo_uv:'.ocard[onclick*="f-uv"]',
    fundo_fosco:'#fundoFoscoCard',
    moldura_fibra:'.ocard[onclick*="m-fibra"]',
    moldura_laca:'.ocard[onclick*="m-laca"]',
    led_warm:'#ledCardWarm',
    led_rgb:'#ledCardRgb',
    led_comfio:'#ledFioCom',
    led_semfio:'#ledFioSem',
    relevo_bandeira:'.rrow[onclick*="\'bandeira\'"]',
    relevo_piloto:'.rrow[data-rel="piloto"]'
  };
}
var _AJUDA_TITULOS={fundo_carbono:'Fibra de Carbono',fundo_uv:'AcrÃÂ­lico Brilho Ã¢ÂÂ UV',fundo_fosco:'Fosco',moldura_laca:'Moldura Laca Preto',moldura_fibra:'Moldura Fibra de Carbono',led_warm:'LED Neutro',led_rgb:'LED RGB',led_comfio:'LED com fio',led_semfio:'LED sem fio',relevo_bandeira:'Bandeira do paÃÂ­s',relevo_piloto:'Nome do piloto'};
function _injetaAjuda(){
  if(!INFOS) return;
  var sels=_ajudaSeletores();
  Object.keys(sels).forEach(function(chave){
    if(!INFOS[chave]) return;
    var els=document.querySelectorAll(sels[chave]);
    Array.prototype.forEach.call(els,function(el){
      if(el.querySelector('.ajuda-q')) return; // jÃÂ¡ injetado
      if(getComputedStyle(el).position==='static') el.style.position='relative';
      var b=document.createElement('button');
      b.className='ajuda-q'; b.type='button'; b.textContent='?'; b.title='Saiba mais';
      b.style.cssText='position:absolute;bottom:8px;right:8px;width:21px;height:21px;border-radius:50%;border:1px solid rgba(224,123,0,.85);background:rgba(224,123,0,.16);color:#f0a640;font-size:12px;font-weight:700;cursor:pointer;line-height:1;display:flex;align-items:center;justify-content:center;z-index:6;padding:0;font-family:inherit;';
      b.onclick=function(e){ e.stopPropagation(); e.preventDefault(); abreAjuda(chave); };
      el.appendChild(b);
    });
  });
}
function abreAjuda(chave){
  var info=INFOS && INFOS[chave]; if(!info) return;
  var ov=document.getElementById('ajudaOverlay');
  if(!ov){
    ov=document.createElement('div'); ov.id='ajudaOverlay';
    ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:100000;display:none;align-items:center;justify-content:center;padding:20px;';
    ov.innerHTML='<div style="background:#141414;border:1px solid #2c2c2c;border-radius:14px;max-width:760px;width:100%;max-height:88vh;overflow:auto;padding:24px;display:flex;gap:22px;flex-wrap:wrap;">'
      +'<img id="ajudaImg" alt="" style="width:320px;max-width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;background:#0d0d0d;display:none;">'
      +'<div style="flex:1;min-width:220px;"><div id="ajudaTit" style="font-family:\'Barlow Condensed\',sans-serif;font-size:21px;letter-spacing:1.6px;text-transform:uppercase;color:#e07b00;margin-bottom:12px;"></div>'
      +'<div id="ajudaTxt" style="font-size:14px;color:#ddd;line-height:1.7;white-space:pre-wrap;"></div>'
      +'<div style="text-align:right;margin-top:20px;"><button type="button" onclick="fechaAjuda()" style="background:#e07b00;border:none;color:#fff;border-radius:8px;padding:10px 22px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:1px;cursor:pointer;">Fechar</button></div>'
      +'</div></div>';
    ov.addEventListener('click',function(e){ if(e.target===ov) fechaAjuda(); });
    document.body.appendChild(ov);
  }
  var img=document.getElementById('ajudaImg');
  if(info.img){ img.src=_fotoUrl(info.img); img.style.display=''; } else { img.style.display='none'; }
  document.getElementById('ajudaTit').textContent=_AJUDA_TITULOS[chave]||'InformaÃÂ§ÃÂ£o';
  document.getElementById('ajudaTxt').textContent=info.texto||'';
  ov.style.display='flex';
}
function fechaAjuda(){ var ov=document.getElementById('ajudaOverlay'); if(ov)ov.style.display='none'; }

// fotos do produto atual (do banco); se nao houver, usa as 4 padrao
/* "17 x 17 x 20 cm" a partir dos tres numeros do cadastro. Se faltar algum,
   devolve vazio em vez de escrever "undefined" na cara do cliente. */
/* Os rotulos da tela de navegacao sao da miniatura ("Escolha a marca",
   "Modelos disponiveis"). Numa redoma isso soa errado -- nao existe marca nem
   modelo, existe linha e produto. Troco o texto sem tocar no HTML, para o
   fluxo de miniatura continuar com as palavras dele. */
function _rotuloRedoma(on){
  try{
    var ib=document.getElementById('inclusoBrands');
    var t1=ib?ib.previousElementSibling:null;
    if(t1&&t1.classList.contains('sec-sub')){
      if(!t1.getAttribute('data-pt0'))t1.setAttribute('data-pt0',t1.textContent);
      t1.textContent=on?'Escolha a linha':t1.getAttribute('data-pt0');
    }
    var w=document.getElementById('inclusoModelsWrap');
    var t2=w?w.querySelector('.sec-sub'):null;
    /* so o primeiro pedaco de texto: o contador "(1)" vive num span ao lado e
       nao pode ser apagado junto */
    if(t2&&t2.firstChild&&t2.firstChild.nodeType===3){
      if(!t2.getAttribute('data-pt0'))t2.setAttribute('data-pt0',t2.firstChild.nodeValue);
      t2.firstChild.nodeValue=on?'Produtos dispon\u00edveis ':t2.getAttribute('data-pt0');
    }
  }catch(e){}
}
function _redomaMedida(it){
  if(!it)return '';
  var n=[it.larg,it.prof,it.alt].map(function(x){return Number(x);});
  if(n.some(function(x){return !isFinite(x)||x<=0;}))return '';
  return n.map(function(x){return String(x).replace('.',',');}).join(' x ')+' cm';
}
/* a descricao vem do painel: texto do cliente nunca entra como HTML */
function _escTxt(s){
  return String(s==null?'':s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function _catFotos(){
  var p=(typeof S!=='undefined')?S.incProduto:null;
  if(p && p.fotos && p.fotos.length) return p.fotos.map(_fotoUrl);
  return INCLUSO_FOTOS;
}

/* Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ CATÃÂLOGO VINDO DO BANCO (Fase 2) Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ */
/* O site tenta ler o catÃÂ¡logo do banco. Se conseguir, substitui o embutido.  */
/* Se falhar (rede, banco fora), mantÃÂ©m o embutido Ã¢ÂÂ o site NUNCA quebra.     */
var CAT_PRECOS=null; // preÃÂ§os do banco (editÃÂ¡veis no painel)
var LEGO_FUNDOS_DB=null; // fundos LEGO por modelo, vindos do banco (Fase 4)
var INFOS=null; // textos/imagens de ajuda ("?") por opÃÂ§ÃÂ£o, do banco
// preÃÂ§o de uma chave do banco, com valor de reserva se o banco nÃÂ£o respondeu
function _preco(chave, fb){ return (CAT_PRECOS && CAT_PRECOS[chave]!=null) ? CAT_PRECOS[chave] : fb; }
/* O PRECO ESCRITO NO CARTAO DE FUNDO
   Os tres cartoes da etapa Fundo nasceram com "R$ 689,00" escrito a mao no
   index.html e nunca foram ligados a tabela de precos. Enquanto havia um preco
   so, ninguem notou. Quando o preco passou a ser por MEDIDA, o TOTAL passou a
   sair certo e o cartao ficou para tras -- em toda medida:
       49x49    cartao R$ 689   cobranca R$ 399   (289 a mais na tela)
       53x83    cartao R$ 689   cobranca R$ 495 no fosco
       114x49   cartao R$ 689   cobranca R$ 964   (275 aparecendo so no fim)
   Os dois lados custam venda: no quadro de entrada o cliente ve caro e vai
   embora; no quadro grande ele ve barato e leva susto no total.
   E em euro era pior: o cartao dizia "R$" com o total em EUR.

   A correcao NAO e' escrever os numeros certos a mao -- seria o mesmo erro de
   novo no dia em que voce mexer no painel. O cartao passa a chamar a MESMA
   funcao que o total (_legoBase / mini_base_*), entao nao ha como um mudar sem
   o outro mudar junto.
   Carbono e Acrilico Brilho dividem o mesmo preco: e' assim que o painel
   mostra a linha ("fibra de carbono / brilho"). So o Fosco tem preco proprio. */
/* PRECO DOS OPCIONAIS NA MOEDA DA REGIAO (12/11/2026)
   A equipe da Belgica viu "+ R$ 75,00" na moldura de fibra, "+ R$ 89" nos relevos
   e "+R$589" no LED com o site em euro. O TOTAL estava certo (ele sempre saiu da
   tabela do painel); o que estava errado era o SELO de cada opcional, escrito a mao
   no index.html e no resumo. Pior: o selo do LED nem batia com o total em real
   (cartao "R$ 199", resumo "+R$589", cobranca pela tabela do painel).
   Mesma correcao do cartao de fundo: o selo passa a chamar a MESMA conta do total,
   entao nao ha como um mostrar um valor e o outro cobrar outro. */
function _fpValorCurto(v){
  v=Number(v)||0;
  if(((window.FP&&window.FP.region)||'BR')!=='BR') return _brl(v);
  return 'R$ '+((Math.round(v)===v)?String(v):v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}));
}
function _fpMaisCurto(v){ return '+'+_fpValorCurto(v).replace('R$ ','R$'); }
function _fpRelChave(t){
  var s=String(t||'');
  if(/bandeira|flag|bandera|drapeau/i.test(s)) return 'bandeira';
  if(/piloto|pilote|driver/i.test(s)) return 'piloto';
  if(/placa|plaque|plate/i.test(s)) return 'placa';
  if(/circuito|circuit|tra.ado|trazado|layout/i.test(s)) return 'tracado';
  return '';
}
function _fpRelPreco(t,fb){ var k=_fpRelChave(t); if(fb==null) fb=89; return k?_preco('opt_relevo_'+k,fb):fb; }
/* a soma dos relevos e' refeita a cada conta: trocar de regiao com um relevo ja
   marcado deixava o valor da moeda anterior dentro do total */
function _fpRelSoma(){ var s=0; try{ (S.relOpts||[]).forEach(function(l){ s+=Number(_fpRelPreco(l,89))||0; }); }catch(e){} return s; }
function _fpLedPreco(){
  var rgb=(S.ledTipo==='rgb'), sem=(S.ledFio==='sem');
  var k=rgb?(sem?'opt_led_rgb_sem':'opt_led_rgb_com'):(sem?'opt_led_warm_sem':'opt_led_warm_com');
  return _preco(k, rgb?(sem?589:489):(sem?489:389));
}
function _precoOpcionais(){
  try{
    if(typeof S==='undefined' || !S) return;
    var i, el, t, m;
    var fb=document.querySelectorAll('.ocard[onclick*="m-fibra"] .rbadge');
    t='+ '+_brl(_preco('opt_moldura_fibra',75));
    for(i=0;i<fb.length;i++){ if(fb[i].textContent!==t) fb[i].textContent=t; }
    var rr=document.querySelectorAll('.rrow[onclick*="togRelevoOpt"]');
    for(i=0;i<rr.length;i++){
      if(rr[i].classList.contains('sel')) continue;
      el=rr[i].querySelector('.rbadge'); if(!el) continue;
      m=/togRelevoOpt\(this,'([a-z]+)'/.exec(String(rr[i].getAttribute('onclick')||'')); if(!m) continue;
      t='+ '+_fpValorCurto(_fpRelPreco(m[1],89));
      if(el.textContent!==t) el.textContent=t;
    }
    el=document.querySelector('#ledFioSem .tdesc');
    if(el){ t=_brl(_preco('opt_led_rgb_sem',589)); if(el.textContent!==t) el.textContent=t; }
  }catch(e){}
}
function _precoFundoCartoes(){
  try{
    if(typeof S==='undefined' || !S) return;
    var cards=document.querySelectorAll('.fundo-cards .ocard');
    for(var i=0;i<cards.length;i++){
      var b=cards[i].querySelector('.rbadge'); if(!b) continue;
      var oc=String(cards[i].getAttribute('onclick')||'');
      var v;
      if(S.tipo==='mini'){
        /* no fluxo de miniatura o fundo nao muda o preco: o que manda e' a
           escala/medida escolhida na etapa do produto */
        var _sz=(typeof MINI_SIZES!=='undefined')
          ? MINI_SIZES.filter(function(s){return s.id===S.miniSize;})[0] : null;
        v=_preco('mini_base_'+S.miniSize, _sz?_sz.base:1990);
      }else{
        v=_legoBase(S.legoDim, oc.indexOf('f-fosco')>=0);
      }
      var txt=_brl(v);
      if(b.textContent!==txt) b.textContent=txt;
    }
  }catch(e){}
}
/* Os icones da faixa de categorias LEGO. Sao os MESMOS que estavam escritos a
   mao no index.html -- ficam aqui como padrao, para o site continuar identico
   enquanto o painel nao escolher outro. */
var LEGO_CAT_ICONE={'Formula 1':'images/img_010.png','F\u00f3rmula 1':'images/img_010.png',
 'Ferrari':'images/img_011.png','McLaren':'images/img_012.png','Porsche':'images/img_013.png',
 'Lamborghini':'images/img_014.png','Mercedes':'images/img_015.png','Bugatti':'images/img_016.png',
 'BMW':'images/img_017.png','Ford':'images/img_018.png','Dodge':'images/img_019.png',
 'Nissan':'images/img_020.png','Land Rover':'images/img_021.png','Motos':'images/img_022.png',
 'Filmes':'images/img_024.png','Outros':'images/img_025.png'};
var LEGO_CAT_ICONE_DB={};   /* o que o painel escolheu, por nome de categoria */
function _fpIconeCat(nome){
  var k=String(LEGO_CAT_ICONE_DB[nome]||'');
  if(k==='-') return '';                       /* categoria sem icone, de proposito */
  if(k) return /^(https?:|images\/|data:)/.test(k)
    ? k : ('https://funparts-ai-proxy.rodox1209.workers.dev/img/'+encodeURIComponent(k));
  return LEGO_CAT_ICONE[nome]||'';
}
function _fpCardCat(nome, marcado){
  var d=document.createElement('div');
  d.className='bcard'+(marcado?' sel':'');
  d.setAttribute('data-ib', nome);
  d.onclick=function(){ selLegoBrand(d, nome); };
  var ico=document.createElement('div'); ico.className='bico';
  var src=_fpIconeCat(nome);
  if(src){ var im=document.createElement('img'); im.src=src; im.alt=nome; ico.appendChild(im); }
  else { var sp=document.createElement('span'); sp.style.fontSize='17px'; sp.textContent='\ud83c\udfc1'; ico.appendChild(sp); }
  var nm=document.createElement('div'); nm.className='bnm'; nm.textContent=nome;
  d.appendChild(ico); d.appendChild(nm);
  return d;
}
/* A faixa de categorias passa a nascer do catalogo. Antes os 15 cartoes eram
   fixos no index.html: categoria nova nao aparecia, categoria renomeada ficava
   com o nome velho no cartao e sem nenhum produto dentro, e categoria desligada
   deixava a prateleira vazia no lugar. */
function renderLegoBrandCards(){
  var el=document.getElementById('legoBrands'); if(!el) return;
  var nomes=Object.keys(LEGO_CATALOG||{});
  if(!nomes.length) return;        /* catalogo vazio: mantem o que ja esta na tela */
  /* NAO escolher marca sozinho: a etapa tem que abrir sem nenhuma selecionada.
     S.legoBrand ja nasce preenchido com um valor padrao, entao ele nao serve
     para essa decisao -- quem manda e' o que ja estava marcado NA TELA. */
  var sel=null;
  /* ATENCAO: o bloco da lista de modelos e' MOVIDO para dentro desta faixa pelo
     ajuste de layout. Trocar o innerHTML inteiro destruiria esse bloco e
     quebraria a etapa -- por isso troco so os cartoes, um a um. */
  var antigos=[];
  for(var i=0;i<el.children.length;i++){
    if(el.children[i].classList&&el.children[i].classList.contains('bcard'))antigos.push(el.children[i]);
  }
  /* se o cliente ja tinha clicado numa categoria antes de o catalogo chegar,
     a escolha dele e' preservada; se nao clicou em nada, continua sem nada */
  for(var j=0;j<antigos.length;j++){
    if(antigos[j].classList.contains('sel')){
      sel=antigos[j].getAttribute('data-ib')||
          ((antigos[j].querySelector('.bnm')||{}).textContent||'').trim();
      break;
    }
  }
  var ref=antigos.length?antigos[0]:el.firstChild;
  var frag=document.createDocumentFragment();
  nomes.forEach(function(b){ frag.appendChild(_fpCardCat(b, sel===b)); });
  el.insertBefore(frag, ref);
  antigos.forEach(function(c){ if(c.parentNode)c.parentNode.removeChild(c); });
  /* redesenha a lista da categoria escolhida: e' o que recoloca o bloco no
     lugar certo dentro da faixa */
  try{ if(sel && typeof renderLegoModels==='function' && LEGO_CATALOG[sel]) renderLegoModels(sel); }catch(e){}
}
/* CARROSSEL DA ETAPA "QUADRO PARA MINIATURAS"
   A caixa da esquerda dessa etapa (miniStep1HeroImg) nasceu vazia -- preta.
   Agora ela recebe as fotos que o painel publicar nas chaves galmini_1..N
   de cat_info, exatamente como o carrossel da primeira tela recebe as dele
   nas chaves carrossel_1..N. Prefixo diferente de proposito: 'galmini_' nao
   comeca com 'carrossel_', entao as duas galerias nunca se misturam, nem no
   site nem no painel.
   Sem foto publicada, nao mexo em nada: a caixa continua igual esta hoje.
   Nada aqui pode derrubar a etapa -- tudo dentro de try, e sem foto eu saio. */
var _GAL_MINI={
  base:'https://funparts-ai-proxy.rodox1209.workers.dev',
  prefixo:'galmini_',
  troca:5000,
  i:0,n:0,timer:null,x0:null,dx:0,arr:false,ligado:false
};
function _galMiniEsc(s){
  return String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;')
         .replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
/* CADA TELA TEM A SUA GALERIA NO PAINEL
       galmini_  ->  tela QUADRO PARA MINIATURAS
       galred_   ->  tela DISPLAYS / REDOMAS DE ACRILICO
   Por dentro a redoma anda pela estrada da miniatura (S.tipo fica 'mini'), e
   por isso ela herdava o carrossel da miniatura: uma galeria so' para as duas
   telas. Agora quem escolhe o prefixo e' o fluxo em que o cliente esta.
   ENQUANTO O RODOLFO NAO PUBLICAR NENHUMA FOTO EM "Redomas", a tela segue
   mostrando as de miniaturas -- exatamente como esta hoje. Prateleira preta e'
   pior do que foto emprestada, e ninguem merece ver o site piorar por causa de
   uma melhoria. A primeira foto publicada em Redomas assume a tela inteira. */
var _GAL_RED_PREFIXO='galred_';
function _galMiniLista(prefixo){
  var out=[];
  try{
    var inf=(typeof INFOS!=='undefined'&&INFOS)?INFOS:null;
    if(!inf) return out;
    var re=new RegExp('^'+prefixo+'(\\d+)$');
    var ks=[],k;
    for(k in inf){ if(re.test(k)) ks.push(k); }
    ks.sort(function(a,b){
      return (+String(a).replace(re,'$1'))-(+String(b).replace(re,'$1'));
    });
    for(var q=0;q<ks.length;q++){
      var it=inf[ks[q]]||{};
      if(!it.img) continue;
      out.push({url:_GAL_MINI.base+'/img/'+encodeURIComponent(it.img),
                legenda:it.texto||''});
    }
  }catch(e){}
  return out;
}
function _galMiniFotos(){
  var ehR=false;
  try{ ehR=(typeof _ehRedoma==='function') && _ehRedoma(); }catch(e){}
  if(ehR){
    /* miniatura abstrata (02/12/2026): com o botao aberto, a caixa da
       esquerda mostra as fotos do tamanho escolhido (as do painel) */
    try{ if(S&&S.smModo==='ab'&&typeof _abFotosPalco==='function'){ var _fa=_abFotosPalco(); if(_fa.length) return _fa; } }catch(e){}
    try{ if(S&&S.smModo==='fk'&&typeof _fkFotosPalco==='function'){ var _ff=_fkFotosPalco(); if(_ff.length) return _ff; } }catch(e){}
    var r=_galMiniLista(_GAL_RED_PREFIXO);
    if(r.length) return r;          /* galeria propria: manda nela */
  }
  return _galMiniLista(_GAL_MINI.prefixo);
}
function _galMiniPara(){
  if(_GAL_MINI.timer){ clearInterval(_GAL_MINI.timer); _GAL_MINI.timer=null; }
}
function _galMiniAnda(){
  var red=false;
  try{ red=window.matchMedia('(prefers-reduced-motion: reduce)').matches; }catch(e){}
  if(!_GAL_MINI.timer && !red && _GAL_MINI.n>1)
    _GAL_MINI.timer=setInterval(function(){ _galMiniIr(_GAL_MINI.i+1); },_GAL_MINI.troca);
}
function _galMiniIr(k){
  var tr=document.getElementById('fpTrackMini');
  if(!tr||!_GAL_MINI.n) return;
  _GAL_MINI.i=((k%_GAL_MINI.n)+_GAL_MINI.n)%_GAL_MINI.n;
  tr.style.transform='translateX('+(-_GAL_MINI.i*100)+'%)';
  var ds=document.getElementById('fpDotsMini');
  if(ds) for(var j=0;j<ds.children.length;j++)
    ds.children[j].className='fp-dot'+(j===_GAL_MINI.i?' on':'');
  var cap=document.getElementById('fpCapMini');
  if(cap){
    var im=tr.children[_GAL_MINI.i]?tr.children[_GAL_MINI.i].querySelector('img'):null;
    cap.textContent=im?(im.getAttribute('alt')||''):'';
  }
}
function _galMiniLiga(){
  var car=document.getElementById('fpCarMini'),tr=document.getElementById('fpTrackMini');
  if(!car||!tr) return;
  _GAL_MINI.n=tr.children.length; _GAL_MINI.i=0;
  var ds=document.getElementById('fpDotsMini'),cap=document.getElementById('fpCapMini');
  if(ds){
    ds.innerHTML='';
    if(_GAL_MINI.n<2){ ds.style.display='none'; if(cap)cap.style.display='none'; }
    else{
      ds.style.display=''; if(cap)cap.style.display='';
      for(var k=0;k<_GAL_MINI.n;k++){
        var b=document.createElement('button');
        b.className='fp-dot'+(k===0?' on':''); b.type='button';
        b.setAttribute('aria-label','Foto '+(k+1));
        b.setAttribute('data-i',k);
        b.onclick=function(e){ _galMiniIr(+e.currentTarget.getAttribute('data-i'));
                               _galMiniPara(); _galMiniAnda(); };
        ds.appendChild(b);
      }
    }
  }
  if(!_GAL_MINI.ligado){
    /* o arrasto e' ligado uma vez so, no documento: a caixa e' refeita
       sempre que o painel muda as fotos, e eu nao quero empilhar ouvinte */
    _GAL_MINI.ligado=true;
    function dentro(ev){
      var c=document.getElementById('fpCarMini');
      return !!(c && ev.target && c.contains(ev.target));
    }
    function ini(x){ _GAL_MINI.x0=x; _GAL_MINI.dx=0; _GAL_MINI.arr=true;
      _galMiniPara();
      var t=document.getElementById('fpTrackMini'); if(t)t.className='fp-track fp-drag'; }
    function mov(x){ if(!_GAL_MINI.arr) return; _GAL_MINI.dx=x-_GAL_MINI.x0;
      var t=document.getElementById('fpTrackMini');
      if(t)t.style.transform='translateX(calc('+(-_GAL_MINI.i*100)+'% + '+_GAL_MINI.dx+'px))'; }
    function fim(){ if(!_GAL_MINI.arr) return; _GAL_MINI.arr=false;
      var t=document.getElementById('fpTrackMini'); if(t)t.className='fp-track';
      var c=document.getElementById('fpCarMini');
      var lim=(c?c.clientWidth:300)*0.18;
      if(_GAL_MINI.dx<-lim)_galMiniIr(_GAL_MINI.i+1);
      else if(_GAL_MINI.dx>lim)_galMiniIr(_GAL_MINI.i-1);
      else _galMiniIr(_GAL_MINI.i);
      _galMiniAnda(); }
    document.addEventListener('touchstart',function(e){ if(dentro(e))ini(e.touches[0].clientX); },{passive:true});
    document.addEventListener('touchmove',function(e){ mov(e.touches[0].clientX); },{passive:true});
    document.addEventListener('touchend',fim);
    document.addEventListener('mousedown',function(e){ if(dentro(e)){ e.preventDefault(); ini(e.clientX); } });
    window.addEventListener('mousemove',function(e){ mov(e.clientX); });
    window.addEventListener('mouseup',fim);
    document.addEventListener('mouseover',function(e){ if(dentro(e))_galMiniPara(); });
    document.addEventListener('mouseout',function(e){
      var c=document.getElementById('fpCarMini');
      if(c && e.relatedTarget && !c.contains(e.relatedTarget))_galMiniAnda(); });
    document.addEventListener('visibilitychange',function(){
      document.hidden?_galMiniPara():_galMiniAnda(); });
  }
  _galMiniIr(0); _galMiniPara(); _galMiniAnda();
}
function _galMiniAplica(){
  try{
    var caixa=document.getElementById('miniStep1HeroImg');
    if(!caixa) return;
    var fotos=_galMiniFotos();
    /* nenhuma foto no painel: nao encosto na caixa, ela fica como esta hoje */
    if(!fotos.length){ _galMiniPara(); return; }
    /* miniatura abstrata: foto grande + miniaturas clicaveis, igual a ficha */
    if(fotos[0]&&fotos[0].ab&&typeof _abGaleria==='function'){ _galMiniPara(); _abGaleria(caixa,fotos); return; }
    var assin=fotos.map(function(f){ return f.url+'|'+f.legenda; }).join('~~');
    /* ja esta montada e igual: nao refaco (a etapa "somente quadro" troca o
       conteudo dessa caixa pela imagem da IA -- se isso acontecer, o track
       some e eu remonto na proxima visita) */
    if(caixa.getAttribute('data-gal')===assin && document.getElementById('fpTrackMini')){
      _galMiniAnda(); return;
    }
    _galMiniPara();
    caixa.setAttribute('data-gal',assin);
    caixa.style.padding='10px 40px';
    caixa.style.boxSizing='border-box';
    /* a caixa nasceu no HTML com fundo #1a1a1a e isso desenhava um retangulo
       cinza atras das fotos. O bloco da primeira tela (heroImg) nao tem fundo
       nenhum -- deixa o fundo do painel aparecer. Igualo os dois aqui, e nao
       no HTML, para a caixa VAZIA (sem foto publicada) continuar como esta
       hoje e para a tela da IA, que pinta a propria caixa, nao ser afetada. */
    caixa.style.background='transparent';
    /* mesma marcacao do carrossel da primeira tela: .fp-car > .fp-track >
       .fp-slide, com o mesmo CSS e o mesmo limite de 760px de largura.
       Sem nada em volta -- as duas telas tem que ficar identicas. */
    var h='<div class="fp-car" id="fpCarMini"><div class="fp-track" id="fpTrackMini">';
    for(var k=0;k<fotos.length;k++){
      h+='<div class="fp-slide"><img src="'+_galMiniEsc(fotos[k].url)+'" alt="'+
         _galMiniEsc(fotos[k].legenda)+'" loading="lazy" draggable="false"></div>';
    }
    /* NADA de faixa escura no pe: a foto quase nunca preenche a altura toda do
       quadro, entao qualquer fundo ali vira uma tarja visivel embaixo dela.
       Para a legenda e as bolinhas nao sumirem quando caem sobre uma foto
       clara, eu dou sombra nelas mesmas -- sombra nao desenha retangulo. */
    h+='</div>'+
       '<div class="fp-cap" id="fpCapMini" style="text-shadow:0 1px 4px rgba(0,0,0,.9)'+
       ',0 0 2px rgba(0,0,0,.75);"></div>'+
       '<div class="fp-dots" id="fpDotsMini" style="filter:drop-shadow(0 1px 2px '+
       'rgba(0,0,0,.9));"></div></div>';
    caixa.innerHTML=h;
    _galMiniLiga();
  }catch(e){}
}
try{ window._galMiniAplica=_galMiniAplica; window._galMiniPara=_galMiniPara; }catch(e){}
function _aplicaCatalogoBanco(c){
  if(!c) return;
  /* 11/11/2026: nome de categoria por idioma, digitado no painel */
  try{ window.__fpCatI18n=(c.i18n_cat&&typeof c.i18n_cat==='object')?c.i18n_cat:null; }catch(e){}
  if(c.lego_logos) LEGO_CAT_ICONE_DB=c.lego_logos;
  if(c.lego && Object.keys(c.lego).length){
    Object.keys(LEGO_CATALOG).forEach(function(k){ delete LEGO_CATALOG[k]; });
    Object.keys(c.lego).forEach(function(k){ LEGO_CATALOG[k]=c.lego[k]; });
    try{ renderLegoBrandCards(); }catch(e){}
  }
  if(c.mini && Object.keys(c.mini).length){
    Object.keys(INCLUSO_CATALOG).forEach(function(k){ delete INCLUSO_CATALOG[k]; });
    Object.keys(c.mini).forEach(function(k){ INCLUSO_CATALOG[k]=c.mini[k]; });
  }
  /* REDOMAS -- bloco proprio. Banco sem redoma nenhuma deixa a lista vazia e o
     card do passo 1 simplesmente nao aparece; o site segue igual ao de hoje. */
  try{
    Object.keys(REDOMA_CATALOG).forEach(function(k){ delete REDOMA_CATALOG[k]; });
    if(c.redoma) Object.keys(c.redoma).forEach(function(k){ REDOMA_CATALOG[k]=c.redoma[k]; });
    REDOMA_SM=c.redoma_sm||null;
    REDOMA_AB=c.redoma_ab||null;   /* miniatura abstrata (02/12/2026) */
    REDOMA_FK=c.redoma_fk||null;   /* redoma para Funko Pop (12/12/2026) */
    _mostraCardRedoma();
    var _ibR=document.getElementById('inclusoBrands');
    if(_ehRedoma() && _ibR) renderInclusoBrands();
  }catch(_er){ console.error('redoma-catalogo', _er && _er.message); }
  try{
    Object.keys(PRONTO_CATALOG).forEach(function(k){ delete PRONTO_CATALOG[k]; });
    if(c.pronto) Object.keys(c.pronto).forEach(function(k){ PRONTO_CATALOG[k]=c.pronto[k]; });
    _montaProntoVista();
  }catch(_ep){}
  if(c.precos) CAT_PRECOS=c.precos;
  if(c.fundos) LEGO_FUNDOS_DB=c.fundos;
  if(c.infos){ INFOS=c.infos; if(typeof _injetaAjuda==='function') setTimeout(_injetaAjuda,60);
               try{ _galMiniAplica(); }catch(e){} }
  // se alguma lista jÃÂ¡ estiver na tela, atualiza sem exigir novo clique
  try{
    var lm=document.getElementById('legoModels');
    if(lm && lm.children.length && typeof renderLegoModels==='function' && S && S.legoBrand) renderLegoModels(S.legoBrand);
    var ib=document.getElementById('inclusoBrands');
    if(ib && ib.children.length && typeof renderInclusoBrands==='function') renderInclusoBrands();
  }catch(e){}
  /* O CATALOGO CHEGOU. Se um anuncio pediu a categoria de redoma e eu tive de
     esperar, e' agora que o cliente vai para a tela certa.
     Isto fica no FIM de proposito: o bloco logo acima redesenha a lista de
     marcas, e redesenhar FECHA a lista de modelos. Rodando antes dele, o
     cliente do anuncio via a linha fechar sozinha na cara dele -- foi o que o
     teste pegou. */
  try{ if(_FP_ATALHO_ESPERA && typeof _fpAtalhoAnuncio==='function') _fpAtalhoAnuncio(); }catch(e){}
}
/* ATALHO DE ANUNCIO -- o cliente que clica num anuncio de uma linha especifica
   cai direto na etapa dela, sem passar pela escolha de tipo. Tres enderecos:
       ?p=lego       Quadros para LEGO
       ?p=miniatura  Quadro com a miniatura inclusa
       ?p=quadro     Somente o quadro (para a miniatura que o cliente ja tem)
   Vale tambem com # no lugar de ? (funparts.com.br/#lego), para o endereco
   caber num anuncio falado. Sem o parametro, ou com um valor que eu nao
   conheco, o site abre normal, do comeco -- anuncio com endereco errado nao
   pode virar tela quebrada. Os parametros de campanha (utm_*, fbclid, gclid)
   viajam junto sem atrapalhar: eu leio so o p. */
var _FP_ATALHOS={
  lego:['lego',null], legos:['lego',null],
  /* link proprio dos Quadros para LEGO (04/12/2026): funparts.com.br/quadros-para-lego
     (ou /lego). O caminho fica na barra enquanto o cliente esta nos quadros LEGO. */
  'quadros-para-lego':['lego',null], 'quadro-para-lego':['lego',null], 'quadros-lego':['lego',null],
  miniatura:['mini','incluso'], miniaturas:['mini','incluso'], incluso:['mini','incluso'],
  quadro:['mini','apenas'], quadros:['mini','apenas'], somente:['mini','apenas'],
  /* os dois caminhos de "Somente quadro" (05/10/2026) */
  prontos:['mini','pronto'], pronto:['mini','pronto'], 'quadros-prontos':['mini','pronto'],
  personalize:['mini','ia'], personalizar:['mini','ia'], ia:['mini','ia'],
  /* REDOMAS -- varias escritas para a mesma tela, porque quem monta o anuncio
     nem sempre lembra qual foi a combinada */
  redoma:['redoma',null], redomas:['redoma',null],
  display:['redoma',null], displays:['redoma',null], acrilico:['redoma',null],
  /* link proprio da Redoma com miniatura abstrata (02/12/2026):
     funparts.com.br/redoma-com-miniatura-abstrata (ou ?p=abstrata) */
  'redoma-com-miniatura-abstrata':['redoma',null,'ab'], abstrata:['redoma',null,'ab'], 'miniatura-abstrata':['redoma',null,'ab'],
  /* link proprio da Redoma para Funko Pop (12/12/2026):
     funparts.com.br/redoma-para-funko-pop (tambem /funko-pop, /funko e ?p=funko) */
  'redoma-para-funko-pop':['redoma',null,'fk'], 'funko-pop':['redoma',null,'fk'], funko:['redoma',null,'fk'],
  /* link proprio do PERSONALIZE das redomas (redoma sob medida, 08/12/2026):
     funparts.com.br/redoma-sob-medida (tambem /redoma-personalizada e ?p=sob-medida) */
  'redoma-sob-medida':['redoma',null,'sm'], 'redoma-personalizada':['redoma',null,'sm'], 'sob-medida':['redoma',null,'sm']
};
/* o atalho de redoma depende do catalogo do banco, que chega DEPOIS da pagina.
   Quem vem de anuncio e' visitante novo: nao tem copia guardada no navegador,
   entao a lista ainda esta vazia quando o atalho roda. Este sinal manda refazer
   o atalho assim que o banco responde -- senao o cliente do anuncio cairia
   numa prateleira vazia, que e' o pior lugar para gastar clique pago. */
var _FP_ATALHO_ESPERA=false;
/* LINK DE UM PRODUTO SO (24/09/2026) -- para o anuncio de UM produto cair
   direto na ficha dele, sem o cliente procurar na lista:
       ?p=r7   redoma de id 7          ?p=p3   quadro de catalogo de id 3
   E' o mesmo codigo que o pixel da Meta ja manda no ViewContent, entao o
   anuncio, o link e o evento falam do mesmo produto. O id e' o do banco: nao
   muda quando o nome, o preco ou a ordem mudam no painel.
   Produto que nao existe mais (apagado ou oculto) nao vira tela quebrada: o
   cliente cai na categoria dele. Mas so decido isso DEPOIS que o servidor
   respondeu -- produto novo ainda nao esta na copia guardada no navegador. */
var _FP_CAT_RESPONDEU=false;
function _fpAchaProduto(tipo,id){
  var cat=(tipo==='r')?REDOMA_CATALOG:INCLUSO_CATALOG, achou=null;
  try{
    Object.keys(cat||{}).forEach(function(b){
      (((cat[b]||{}).itens)||[]).forEach(function(it,i){
        if(!achou && it && Number(it.id)===id) achou={b:b,i:i};
      });
    });
  }catch(e){}
  /* quadro pronto (sem miniatura): mesma tabela do banco, entao o mesmo p<id> */
  if(!achou && tipo!=='r'){
    try{
      Object.keys(PRONTO_VISTA||{}).forEach(function(b){
        (((PRONTO_VISTA[b]||{}).itens)||[]).forEach(function(it,i){
          if(!achou && it && Number(it.id)===id) achou={b:b,i:i,pronto:true};
        });
      });
    }catch(e){}
  }
  return achou;
}
function _fpAtalhoDeNovo(){
  try{ if(_FP_ATALHO_ESPERA) _fpAtalhoAnuncio(); }catch(e){}
}
/* depois de abrir o produto, o p sai do endereco (o resto -- utm, fbclid --
   fica). Sem isso, "Continuar comprando" e "Nova personalizacao", que
   recarregam a pagina, abririam o MESMO produto de novo em vez da home. */
function _fpTiraP(){
  try{
    var u=new URL(location.href);
    u.searchParams.delete('p');
    if(/^#[rp]\d+$/i.test(u.hash)) u.hash='';
    history.replaceState(history.state,'',u.pathname+u.search+u.hash);
  }catch(e){}
}
/* === LINK DO PRODUTO NA BARRA (26/10/2026, opcao C) ===
   Produto pronto aberto (redoma, quadro pronto, quadro com miniatura) mostra na
   barra funparts.com.br/<nome-do-produto>; saiu da ficha, a barra volta para a
   raiz. O nome sai do cadastro do painel: sem acento, sem "para/da/premium...".
   So replaceState: o botao Voltar do navegador continua igual. O ?p=r15 antigo
   continua valendo. */
var _FP_SLUG_STOP={para:1,de:1,da:1,'do':1,das:1,dos:1,o:1,a:1,e:1,no:1,na:1,com:1,modelo:1,piloto:1,display:1,premium:1,acrilico:1,miniaturas:1};
var _FP_TITULO0='';
function _fpSlugBase(n,pre){
  var s=String(n||'');
  try{ s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,''); }catch(e){}
  var w=s.toLowerCase().split(/[^a-z0-9]+/).filter(function(x){ return x && !_FP_SLUG_STOP[x]; });
  if(w[0]==='redoma'||w[0]==='quadro'||w[0]==='adesivo') return w.join('-');
  return [pre].concat(w).join('-');
}
function _fpSlugMapa(){
  var lista=[];
  function junta(cat,t,pre){
    try{ Object.keys(cat||{}).forEach(function(b){ (((cat[b]||{}).itens)||[]).forEach(function(it){
      if(it && it.id!=null && !it.sm) lista.push({k:t+Number(it.id), s:_fpSlugBase(it.n,pre), dim:String(it.dim||'')});
    }); }); }catch(e){}
  }
  junta(REDOMA_CATALOG,'r','redoma'); junta(INCLUSO_CATALOG,'p','quadro'); junta(PRONTO_CATALOG,'p','quadro');
  var vistos={}, porK={}, porSlug={};
  lista.forEach(function(x){ if(porK[x.k]) return; porK[x.k]=x; vistos[x.s]=(vistos[x.s]||0)+1; });
  Object.keys(porK).forEach(function(k){
    var x=porK[k], s=x.s;
    if(vistos[s]>1){ var m=/(\d+)\s*[x\u00d7]\s*(\d+)/i.exec(x.dim); s+=m?('-'+m[1]+'x'+m[2]):('-'+k.slice(1)); }
    if(porSlug[s]) s+='-'+k.slice(1);
    porK[k]=s; porSlug[s]=k;
  });
  return {porK:porK, porSlug:porSlug};
}
function _fpSlugDoCaminho(){
  var c=String(location.pathname||'/').replace(/^\/+|\/+$/g,'').toLowerCase();
  if(!c || c.indexOf('/')>=0 || c.indexOf('.')>=0) return '';
  /* so os prefixos que o gerador cria: /trocas-e-devolucoes e outras paginas nunca entram aqui */
  if(_FP_LEGO_CAMINHOS[c]) return c;
  if(c==='funko-pop'||c==='funko') return c;   /* atalhos curtos da Redoma para Funko Pop (12/12/2026) */
  return /^(redoma|quadro|adesivo)(-[a-z0-9]+)+$/.test(c)?c:'';
}
/* QUADROS PARA LEGO NA BARRA (04/12/2026): enquanto o cliente esta nos quadros
   LEGO (da etapa Modelo em diante), a barra mostra funparts.com.br/quadros-para-lego.
   Voltou para a escolha do tipo, ou trocou de produto: a barra volta para a raiz. */
var _FP_LEGO_SLUG='quadros-para-lego';
/* PERSONALIZE das redomas na barra (08/12/2026): formulario da redoma sob medida
   aberto = funparts.com.br/redoma-sob-medida; saiu dele, a barra volta para a raiz */
var _FP_SM_SLUG='redoma-sob-medida';
function _fpNaSobMedida(){
  try{
    if(typeof S==='undefined'||!S||S.smModo!=='sm'||!(typeof _ehRedoma==='function'&&_ehRedoma())) return false;
    var f=document.getElementById('smForm');
    return !!(f&&f.style.display!=='none'&&f.getClientRects().length);
  }catch(e){ return false; }
}
/* trocar entre Redoma pronta / Personalize / Miniatura abstrata nao passa pelo
   goStep: depois de cada troca a barra e' conferida de novo */
(function(){
  function liga(){
    if(typeof window._smModo!=='function' || window._smModo.__fpUrl) return;
    var o=window._smModo;
    window._smModo=function(){ var r=o.apply(this,arguments); setTimeout(_fpUrlSync,0); return r; };
    window._smModo.__fpUrl=1;
  }
  if(document.readyState==='complete') setTimeout(liga,0);
  else window.addEventListener('load',function(){ setTimeout(liga,0); });
})();
var _FP_LEGO_CAMINHOS={'quadros-para-lego':1,'quadro-para-lego':1,'quadros-lego':1,'lego':1,'legos':1};
function _fpNaLego(){
  try{
    if(typeof S==='undefined'||!S||S.tipo!=='lego'||S.ehRedoma) return false;
    var at=document.querySelector('.stab.active'); var st=at?parseInt(at.getAttribute('data-step'),10):0;
    return !isNaN(st) && st>=1;
  }catch(e){ return false; }
}
function _fpUrlPoe(caminho){
  try{
    var u=new URL(location.href); u.searchParams.delete('p');
    if(/^#[rp]\d+$/i.test(u.hash)) u.hash='';
    if(u.pathname!==caminho) history.replaceState(history.state,'',caminho+u.search+u.hash);
  }catch(e){}
}
function _fpUrlVolta(){
  if(_fpSlugDoCaminho()) _fpUrlPoe('/');
  try{ if(_FP_TITULO0 && document.title!==_FP_TITULO0) document.title=_FP_TITULO0; }catch(e){}
}
/* depois de cada troca de etapa: ficha de produto pronto aberta = link dele */
function _fpUrlSync(){
  try{
    var sec=document.getElementById('inclusoProdutoSection');
    var it=(typeof S!=='undefined')?S.incProduto:null;
    var naFicha=!!(sec && sec.style.display!=='none' && it && it.id!=null && !it.sm && S.miniChoice==='incluso');
    if(naFicha){
      var at=document.querySelector('.stab.active'); var st=at?parseInt(at.getAttribute('data-step'),10):2;
      if(!isNaN(st) && st!==2) naFicha=false;
    }
    if(!naFicha){
      /* formulario da miniatura abstrata aberto: a barra mostra o link dele */
      if(typeof _abNaTela==='function' && _abNaTela()){
        if(!_FP_TITULO0) _FP_TITULO0=document.title;
        _fpUrlPoe('/'+_AB_SLUG); _AB_URL_POS=true; document.title=_abT('tt')+' \u00b7 Funparts'; return;
      }
      _AB_URL_POS=false;
      /* formulario da redoma para Funko Pop aberto: a barra mostra o link dele */
      if(typeof _fkNaTela==='function' && _fkNaTela()){
        if(!_FP_TITULO0) _FP_TITULO0=document.title;
        _fpUrlPoe('/'+_FK_SLUG); _FK_URL_POS=true; document.title=_fkT('tt')+' \u00b7 Funparts'; return;
      }
      _FK_URL_POS=false;
      if(_fpNaLego()){ _fpUrlPoe('/'+_FP_LEGO_SLUG); return; }
      if(_fpNaSobMedida()){ _fpUrlPoe('/'+_FP_SM_SLUG); return; }
      _fpUrlVolta(); return;
    }
    if(it.ab){ _fpUrlPoe('/'+_AB_SLUG); _AB_URL_POS=true; document.title=String(it.n||'').replace(/\s+/g,' ').trim()+' \u00b7 Funparts'; return; }
    if(it.fk){ _fpUrlPoe('/'+_FK_SLUG); _FK_URL_POS=true; document.title=String(it.n||'').replace(/\s+/g,' ').trim()+' \u00b7 Funparts'; return; }
    var k=(_ehRedoma()?'r':'p')+Number(it.id);
    var s=_fpSlugMapa().porK[k]; if(!s){ _fpUrlVolta(); return; }
    if(!_FP_TITULO0) _FP_TITULO0=document.title;
    _fpUrlPoe('/'+s);
    document.title=String(it.n||'').replace(/\s+/g,' ').trim()+' \u00b7 Funparts';
  }catch(e){}
}
(function(){
  /* embrulha o goStep por ULTIMO (o index.html e o fp_addons tambem embrulham) */
  function liga(){
    if(typeof window.goStep!=='function' || window.goStep.__fpUrl) return;
    var o=window.goStep;
    window.goStep=function(){ var r=o.apply(this,arguments); setTimeout(_fpUrlSync,0); return r; };
    window.goStep.__fpUrl=1;
  }
  if(document.readyState==='complete') setTimeout(liga,0);
  else window.addEventListener('load',function(){ setTimeout(liga,0); });
})();
function _fpAtalhoAnuncio(){
  var p='';
  try{
    p=String(new URLSearchParams(location.search).get('p')||'');
    if(!p) p=String(location.hash||'').replace('#','');
    p=p.toLowerCase().trim();
  }catch(e){}
  /* 26/10/2026: link com o nome do produto (funparts.com.br/redoma-...) vira o mesmo r<id>/p<id> */
  if(!p){
    var _sl=_fpSlugDoCaminho();
    if(_sl){
      var _sa=_fpSlugMapa().porSlug[_sl];
      if(_FP_ATALHOS[_sl]) p=_sl;
      else if(_sa) p=_sa;
      else if(!_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
      else { _fpUrlVolta(); p=(_sl.indexOf('redoma-')===0)?'redoma':''; }
    }
  }
  var r=_FP_ATALHOS[p];
  var _pm=/^([rp])(\d+)$/.exec(p), _alvo=null;
  if(!r && _pm){
    _alvo=_fpAchaProduto(_pm[1],parseInt(_pm[2],10));
    if(!_alvo && !_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
    r=_FP_ATALHOS[_pm[1]==='r'?'redoma':((_alvo&&_alvo.pronto)?'prontos':'miniatura')];
  }
  if(!r) return;
  /* catalogo ainda nao chegou: em vez de abrir a categoria vazia, eu espero */
  /* miniatura abstrata: espera o banco dizer se ela existe; sem ela, abre as redomas */
  /* Personalize: espera o banco dizer se ele existe nesta regiao; sem ele, abre as redomas */
  if(r[2]==='sm' && !(typeof _smDisponivel==='function' && _smDisponivel())){
    if(!_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
    _fpUrlVolta(); r=_FP_ATALHOS.redoma;
  }
  if(r[2]==='ab' && !(typeof _abDisponivel==='function' && _abDisponivel())){
    if(!_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
    _fpUrlVolta(); r=_FP_ATALHOS.redoma;
  }
  if(r[2]==='fk' && !(typeof _fkDisponivel==='function' && _fkDisponivel())){
    if(!_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
    _fpUrlVolta(); r=_FP_ATALHOS.redoma;
  }
  if(r[0]==='redoma' && typeof _temRedoma==='function' && !_temRedoma()){
    _FP_ATALHO_ESPERA=true;
    return;
  }
  /* quadros prontos ainda nao chegaram do banco: espero, como na redoma */
  if(r[1]==='pronto' && !_temPronto()){
    if(!_FP_CAT_RESPONDEU){ _FP_ATALHO_ESPERA=true; return; }
    r=_FP_ATALHOS.quadro;
  }
  _FP_ATALHO_ESPERA=false;
  try{
    if(typeof selectTipo==='function') selectTipo(r[0]);
    if(typeof goStep==='function') goStep(1);
    if(r[1] && typeof selMiniChoice==='function') selMiniChoice(r[1]);
    /* SO EXISTE UMA LINHA de redoma hoje. Obrigar quem veio de anuncio a
       clicar nela antes de ver qualquer produto e' um passo a toa -- e passo a
       toa em trafego pago custa dinheiro. Com uma linha so, ela ja vem aberta.
       Com duas ou mais, o cliente escolhe, como nas outras categorias. */
    if(r[0]==='redoma' && typeof selInclusoBrand==='function'){
      var _ls=Object.keys(REDOMA_CATALOG||{});
      if(_ls.length===1){
        selInclusoBrand(_ls[0]);
        /* CONSERTO (24/09/2026): o selInclusoBrand marca o cartao da linha, e o
           index.html leva a lista para DENTRO da grade, logo abaixo dele -- so
           que com uma linha so a grade fica escondida. Resultado: quem chegava
           pelo anuncio de redoma pela 1a vez (sem catalogo guardado) via
           "Redoma pronta" marcada e NENHUM produto. O _smLinhaUnica tira a
           lista da grade e desmarca o cartao, que e' o estado certo. */
        try{ if(typeof _smLinhaUnica==='function') _smLinhaUnica(); }catch(e){}
      }
    }
    /* link de produto: abre a linha dele e a ficha, como se o cliente tivesse
       clicado na lista (o VOLTAR da ficha leva para essa lista) */
    if(r[2]==='ab' && typeof _smModo==='function'){ _smModo('ab'); setTimeout(_fpUrlSync,0); }
    if(r[2]==='fk' && typeof _smModo==='function'){ _smModo('fk'); setTimeout(_fpUrlSync,0); }
    if(r[2]==='sm' && typeof _smModo==='function'){ _smModo('sm',true); setTimeout(_fpUrlSync,0); }
    /* quadros LEGO: a barra ja mostra /quadros-para-lego (vale tambem para o ?p=lego antigo) */
    if(r[0]==='lego') setTimeout(_fpUrlSync,0);
    if(_alvo && typeof selInclusoProduto==='function'){
      if(S.incBrandSel!==_alvo.b) selInclusoBrand(_alvo.b);
      selInclusoProduto(_alvo.i);
    }
  }catch(e){}
  if(_pm) _fpTiraP();
}
(function(){
  /* depois que o site terminou de se montar, senao a etapa e' desenhada por
     cima do atalho */
  function ir(){ setTimeout(_fpAtalhoAnuncio, 300); }
  if(document.readyState!=='loading') ir();
  else document.addEventListener('DOMContentLoaded', ir);
})();
/* O CATALOGO DA ULTIMA VISITA FICA GUARDADO NO NAVEGADOR
   O site desenha a primeira tela com o catalogo embutido no arquivo -- e esse
   embutido nao conhece as redomas. A tela so fica certa quando o /catalogo
   responde, e como o servidor monta essa resposta lendo o banco inteiro, ele
   demora. Nesse intervalo o cliente olha uma home errada: sem o card de
   redoma. Quem clica em "Nova personalizacao" ve isso toda vez, porque o
   botao recarrega a pagina.
   Guardando aqui a ultima resposta boa, a home ja nasce certa: eu aplico a
   copia ANTES de pedir a nova, e quando a nova chega ela passa por cima.
   A copia so serve para desenhar rapido -- quem manda continua sendo o
   servidor. Copia com mais de 24h eu ignoro, para nada velho ir para a tela. */
var _CAT_CACHE_KEY='funparts_catalogo_v1';
var _CAT_CACHE_HORAS=24;
function _catCacheLer(){
  try{
    var s=localStorage.getItem(_CAT_CACHE_KEY);
    if(!s) return null;
    var o=JSON.parse(s);
    if(!o || !o.em || !o.cat) return null;
    if((Date.now()-Number(o.em))>_CAT_CACHE_HORAS*3600000) return null;
    return o.cat;
  }catch(e){ return null; }
}
function _catCacheGravar(c){
  try{
    var s=JSON.stringify({em:Date.now(),cat:c});
    if(s.length>2000000) return;  /* grande demais: nao vale ocupar o espaco */
    localStorage.setItem(_CAT_CACHE_KEY,s);
  }catch(e){}                     /* aba anonima ou espaco cheio: segue sem */
}
function carregarCatalogoDoBanco(){
  try{
    var _ant=_catCacheLer();
    if(_ant){ try{ _aplicaCatalogoBanco(_ant); }catch(e){} }
    fetch('https://funparts-ai-proxy.rodox1209.workers.dev/catalogo',{cache:'no-store'})
      .then(function(r){ return r.ok?r.json():null; })
      .then(function(c){ _FP_CAT_RESPONDEU=true; if(c && !c.erro){ _aplicaCatalogoBanco(c); _catCacheGravar(c); } else _fpAtalhoDeNovo(); })
      .catch(function(){ _FP_CAT_RESPONDEU=true; _fpAtalhoDeNovo(); try{ _mostraCardRedoma(); }catch(e){} }); // falhou: fica com o embutido
  }catch(e){}
}
(function(){
  if(document.readyState!=='loading'){ carregarCatalogoDoBanco(); }
  else { document.addEventListener('DOMContentLoaded', carregarCatalogoDoBanco); }
})();

function _brl(v){var _r=(window.FP&&window.FP.region)||'BR';var _n=Number(v);if(_r==='US')return '$ '+_n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});if(_r==='EU')return 'â¬'+_n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});return 'R$ '+_n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
function _linProd(k,v){return '<div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:#888;">'+k+'</span><span style="color:#ddd;text-align:right;">'+v+'</span></div>';}

/* ═══ REDOMAS: a MESMA estrada do produto pronto ═══
   O caminho "Quadro incluso miniatura" ja faz tudo que a redoma precisa:
   grade de categorias, lista de produtos, pagina do produto com galeria e
   descricao, salto direto para o Pedido e as etapas de personalizacao
   escondidas. Em vez de escrever tudo de novo, a redoma entra nessa mesma
   estrada trocando so a FONTE do catalogo.
   O S.ehRedoma e' a unica chave: com ele ligado, as telas leem REDOMA_CATALOG
   em vez de INCLUSO_CATALOG. Desligado, o fluxo de miniatura sai
   caractere por caractere igual ao que esta no ar hoje. */
var REDOMA_CATALOG={};
function _ehRedoma(){ return typeof S!=='undefined' && !!S.ehRedoma; }
function _catFonte(){ return _ehRedoma()?REDOMA_CATALOG:(_ehPronto()?PRONTO_VISTA:INCLUSO_CATALOG); }
/* QUADROS PRONTOS (sem miniatura) -- chave "pronto" do /catalogo */
var PRONTO_CATALOG={};
/* o cliente vai DIRETO para os produtos (pedido dele, 05/10/2026): a tela
   le uma lista unica com os produtos de todas as categorias, na ordem do
   painel. Cada produto guarda a categoria de origem em _cat. */
var PRONTO_TODOS='Quadros prontos';
var PRONTO_VISTA={};
function _montaProntoVista(){
  var it=[];
  Object.keys(PRONTO_CATALOG).forEach(function(b){
    (((PRONTO_CATALOG[b]||{}).itens)||[]).forEach(function(p){ var q={}; for(var k in p)q[k]=p[k]; q._cat=b; it.push(q); });
  });
  PRONTO_VISTA={}; if(it.length) PRONTO_VISTA[PRONTO_TODOS]={logo:'',itens:it};
}
function _ehPronto(){ return typeof S!=='undefined' && !!S.ehPronto && !S.ehRedoma; }
function _temPronto(){ try{ return Object.keys(PRONTO_CATALOG).length>0; }catch(e){ return false; } }
/* ha redoma para vender? categoria vazia ja nao chega aqui (o servidor corta) */
function _temRedoma(){
  try{ return Object.keys(REDOMA_CATALOG).length>0 || (typeof _smDisponivel==='function'&&_smDisponivel()); }catch(e){ return false; }
}
/* o card do passo 1 so aparece quando ha o que vender -- prateleira vazia
   espanta mais do que categoria que ainda nao existe */
function _mostraCardRedoma(){
  /* 22/10/2026: o card nasce VISIVEL, junto com Lego e Miniaturas. So some se o
     servidor ja respondeu e disse que nao ha redoma nenhuma -- antes ele esperava
     o /catalogo (2 s) para aparecer, e o cliente via a home sem ele. */
  var l=document.getElementById('tipoRedomaLinha');
  if(l)l.style.display=(_temRedoma()||!_FP_CAT_RESPONDEU)?'':'none';
}
function renderInclusoBrands(){
  var el=document.getElementById('inclusoBrands'); if(!el)return;
  var h='';
  var _FONTE=_catFonte();
  Object.keys(_FONTE).forEach(function(b){
    var c=_FONTE[b];
    var ico=c.logo?('<img src="'+c.logo+'" alt="">'):'<span style="font-size:16px;">\uD83C\uDFC1</span>';
    h+='<div class="bcard" data-ib="'+b+'" onclick="selInclusoBrand(this.getAttribute(\'data-ib\'))"><div class="bico">'+ico+'</div><div class="bnm">'+b+'</div></div>';
  });
  el.innerHTML=h;
  var w=document.getElementById('inclusoModelsWrap'); if(w)w.style.display='none';
  /* redoma: os cartoes "Redoma pronta / Personalize" acima da grade */
  try{ if(typeof _smEscolha==='function')_smEscolha(el); }catch(e){}
}

function selInclusoBrand(b){
  S.incBrandSel=b;
  document.querySelectorAll('#inclusoBrands .bcard').forEach(function(c){c.classList.toggle('sel',c.getAttribute('data-ib')===b);});
  var its=((_catFonte()[b]||{}).itens)||[];
  var w=document.getElementById('inclusoModelsWrap'); if(w)w.style.display='block';
  var cnt=document.getElementById('inclusoModelsCount'); if(cnt)cnt.textContent='('+its.length+')';
  var lst=document.getElementById('inclusoModels'); if(!lst)return;
  _mrowCss();
  lst.innerHTML=its.map(function(it,i){
    /* a redoma nao tem escala de miniatura: no lugar dela vai a medida */
    var _tag=_ehRedoma()?_redomaMedida(it):it.esc;
    /* MINIATURA DA FOTO (24/09/2026): o cliente acha o produto pela imagem,
       nao pelo nome. E' a primeira foto do produto no painel -- para trocar,
       reordene as fotos la. Produto sem foto fica com um quadro neutro. */
    var _f=(it.fotos&&it.fotos.length)?_fotoUrl(it.fotos[0]):'';
    var _img=_f?'<img src="'+_f+'" alt="" loading="lazy" decoding="async">':'<i>\ud83c\udfc1</i>';
    return '<div class="mrow mrow-f" data-ii="'+i+'" onclick="selInclusoProduto(this.getAttribute(\'data-ii\'))">'
      +'<span class="mrow-img">'+_img+'</span>'
      +'<span class="mrow-tx"><span class="mrow-n">'+it.n+'</span>'
      +'<span class="mrow-g">'+(_tag?('<span>'+_tag+'</span> \u00b7 '):'')+'<b>'+_brl(it.p)+'</b></span></span>'
      +'<span class="mrow-ch">\u203a</span></div>';
  }).join('');
}

/* estilo da linha com miniatura, injetado uma vez. So vale para .mrow-f --
   a lista de modelos LEGO usa .mrow sozinha e nao muda. */
function _mrowCss(){
  if(document.getElementById('mrowCss')) return;
  var st=document.createElement('style'); st.id='mrowCss';
  st.textContent=
   '.mrow.mrow-f{justify-content:flex-start;gap:12px;padding:8px;border-radius:8px;margin-bottom:3px}'
  +'.mrow.mrow-f:not(.sel){color:#ddd}'
  +'.mrow-f .mrow-img{flex:none;width:64px;height:64px;border-radius:6px;overflow:hidden;background:#0b0b0b;display:flex;align-items:center;justify-content:center}'
  +'.mrow-f .mrow-img img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.mrow-f .mrow-img i{font-style:normal;font-size:20px;opacity:.5}'
  +'.mrow-f .mrow-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}'
  +'.mrow-f .mrow-n{line-height:1.25}'
  +'.mrow-f .mrow-g{font-size:10px;letter-spacing:1px;color:#E8600A;font-weight:600}'
  +'.mrow-f .mrow-g b{color:#fff;font-weight:700}'
  +'.mrow-f .mrow-ch{flex:none;margin-left:auto;color:#555;font-size:18px;padding-right:4px;line-height:1}'
  +'.mrow-f:hover .mrow-ch,.mrow-f.sel .mrow-ch{color:var(--orange)}';
  document.head.appendChild(st);
}
function trocarFotoIncluso(k){
  k=parseInt(k,10); S.incFotoIdx=k;
  var F=_catFotos();
  var m=document.getElementById('catMainPhoto'); if(m)m.src=F[k];
  document.querySelectorAll('#catThumbs img').forEach(function(t){
    t.style.borderColor=(parseInt(t.getAttribute('data-th'),10)===k)?'#e07b00':'transparent';
  });
}

// monta a galeria do produto pronto dentro da area de preview
function _catGaleriaHTML(soFoto){
  var idx=S.incFotoIdx||0;
  var _F=_catFotos();
  var thumbs=soFoto?'':_F.map(function(f,k){
    return '<img src="'+f+'" data-th="'+k+'" onclick="trocarFotoIncluso('+k+')" style="width:74px;height:58px;object-fit:cover;border-radius:6px;cursor:pointer;flex-shrink:0;border:2px solid '+(k===idx?'#e07b00':'transparent')+';">';
  }).join('');
  var _mobG=window.innerWidth<=720;
  // mobile: altura natural (sem esticar) para a foto colar no topo e as miniaturas logo abaixo
  var _wrap=_mobG
    ? 'width:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;'
    : 'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;';
  var _box=_mobG
    ? 'width:100%;display:flex;align-items:flex-start;justify-content:center;'
    : 'flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;';
  /* ALTURA MAXIMA DA FOTO NO DESKTOP: 682 px.
     Antes era max-height:100%. Porcentagem de altura so vale quando o pai
     tem altura definida, e aqui ele nao tem -- entao aquele limite nunca
     valeu de nada: medi a foto com 1.280 px de altura numa tela de 1.200.
     Um numero fixo nao depende do pai e e' o que o Rodolfo pediu.
     O CELULAR NAO MUDA: continua com os 46vh de sempre. */
  var _img=_mobG
    ? 'width:100%;max-height:46vh;object-fit:contain;border-radius:10px;display:block;'
    : 'max-width:100%;max-height:682px;object-fit:contain;border-radius:10px;display:block;';
  return '<div style="'+_wrap+'">'
    +'<div style="'+_box+'">'
    +'<img id="catMainPhoto" src="'+(_F[idx]||_F[0])+'" style="'+_img+'">'
    +'</div>'
    +'<div id="catThumbs" style="display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px;flex-shrink:0;width:100%;">'+thumbs+'</div>'
    +'</div>';
}

// Produto pronto: sem personalizacao -> esconde as etapas 3..6 e mostra a aba Produto
function aplicarModoCatalogo(on){
  [3,4,5,6].forEach(function(st){
    var t=document.querySelector('.stab[data-step="'+st+'"]');
    if(t)t.style.display=on?'none':'';
  });
  var t2=document.getElementById('tabStep2');
  if(t2)t2.style.display=on?'':(S.tipo==='mini'?'none':'');
  var nav=document.getElementById('step2NavBtns');
  if(nav)nav.style.display=on?'none':'';
}

function selInclusoProduto(i){
  i=parseInt(i,10);
  var b=S.incBrandSel, it=(((_catFonte()[b]||{}).itens)||[])[i];
  if(!it)return;
  _abreProdutoIncluso(it,b,i);
}
/* a ficha do produto pronto -- quadro de catalogo, redoma pronta e, agora, a
   redoma sob medida (que chega aqui montada pelo formulario, sem indice) */
/* TEXTO DO PRODUTO (05/10/2026): o texto que o Rodolfo escreve no painel, no
   idioma do cliente; idioma vazio cai no portugues. Fica ABAIXO da ficha
   (opcao A). textContent: texto do painel nunca entra como HTML. */
function _txDoItem(it){
  var t=(it&&it.tx)||null; if(!t) return '';
  var l='pt'; try{ l=(window.FP&&FP.lang)||'pt'; }catch(e){}
  return String(t[l]||t.pt||'').trim();
}
function _txPinta(it){
  var el=document.getElementById('ip2Txt'); if(!el) return;
  var x=_txDoItem(it);
  el.textContent=x; el.style.display=x?'':'none';
  try{
    if(window.FP && typeof FP.setLang==='function' && !FP.__txGancho){
      var o=FP.setLang; FP.__txGancho=1;
      FP.setLang=function(){ var r=o.apply(this,arguments); try{ _txPinta((S.incProduto&&!_ehRedoma())?S.incProduto:null); }catch(e){} return r; };
    }
  }catch(e){}
}
function _abreProdutoIncluso(it,b,i){
  if(_ehPronto() && it && it._cat) b=(Object.keys(PRONTO_CATALOG).length>1)?it._cat:PRONTO_TODOS;
  S.incProduto=it; S.incBrand=b; S.miniChoice='incluso'; S.incProdIdx=i;
  /* vale para quadro de catalogo E para redoma: os dois passam por aqui --
     por isso a letra, que e' o que separa as duas tabelas */
  try{
    var _pre=(function(){ try{ return _ehRedoma()?'r':'p'; }catch(e){ return 'p'; } })();
    _fbViewContent(it.id?(_pre+it.id):(b+'|'+it.n), it.n, it.p);
  }catch(e){}
  setEl('tabStep2Lbl','Produto');
  setEl('step2Title', it.n);
  setEl('step2Sub', b);
  setStyle('step2Title','display','');
  setStyle('step2Sub','display','');
  // galeria de fotos vai para a AREA DO PREVIEW (nao na coluna da direita)
  S.incFotoIdx=0;
  var wrapO=document.getElementById('ip2MainImgWrap'), th=document.getElementById('ip2Thumbs');
  if(wrapO)wrapO.style.display='none';
  if(th)th.style.display='none';
  // ficha tecnica
  var d=document.getElementById('ip2Desc');
  if(d && _ehRedoma() && it.ab){
    d.innerHTML=_abFicha(it,b);   /* miniatura abstrata: veiculo, cor, ano, fotos, prazo */
  } else if(d && _ehRedoma() && it.fk){
    d.innerHTML=_fkFicha(it,b);   /* funko pop: tamanho, funko, imagem do fundo, prazo */
  } else if(d && _ehRedoma()){
    /* a redoma tem ficha propria: medida, material e o texto de venda que o
       Rodolfo escreve no painel. Nada de escala, moldura ou miniatura. */
    d.innerHTML='<div style="display:flex;flex-direction:column;gap:7px;">'
      +_linProd('Categoria',b)
      +_linProd('Medida',_redomaMedida(it))
      +((it.sm&&it.sm.imp)?_linProd('Fundo','<span style="color:#7bd67b;">Impress\u00e3o UV '+it.sm.l+' \u00d7 '+it.sm.a+' cm</span>'+(it.sm.img?'':' <span style="color:rgba(255,255,255,.5)">\u00b7 imagem a enviar</span>')):'')
      +_linProd('Envio','<span style="color:#7bd67b;">Desmontada, montagem por encaixe</span>')
      +_linProd('Prazo de produ\u00e7\u00e3o','7 dias \u00fateis')
      +'</div>'
      +(it.desc?('<div style="margin-top:14px;color:rgba(255,255,255,.62);font-size:12.5px;line-height:1.75;white-space:pre-line;">'+_escTxt(it.desc)+'</div>'):'');
  } else if(d){
    d.innerHTML='<div style="display:flex;flex-direction:column;gap:7px;">'
      +((_ehPronto() && Object.keys(PRONTO_CATALOG).length<2)?'':_linProd('Marca',b))
      +_linProd('Dimens\u00e3o do quadro',it.dim)
      +_linProd('Escala da miniatura',it.esc)
      +_linProd('Moldura',it.mol)
      +_linProd('Fundo','Acr\u00edlico Brilho com Impress\u00e3o UV')
      +(_ehPronto()?_linProd('Miniatura','<span style="color:#ffaa00;">N\u00e3o inclusa</span>')
                   :_linProd('Miniatura','<span style="color:#7bd67b;">Inclusa</span>'))
      +'</div>';
  }
  _txPinta(_ehRedoma()?null:it);
  setStyle('miniInclusoAISection','display','none');
  setStyle('step2RegularContent','display','none');
  setStyle('inclusoProdutoSection','display','block');
  aplicarModoCatalogo(true);
  goStep(2);
  setStyle('inclusoProdutoSection','display','block');
  setStyle('step2RegularContent','display','none');
  calcPrice();
}

// ao girar o celular, refaz o layout da galeria do catalogo
window.addEventListener('resize',function(){
  if(typeof S==='undefined'||S.tipo!=='mini'||S.miniChoice!=='incluso'||!S.incProduto)return;
  clearTimeout(window._catRsz);
  window._catRsz=setTimeout(function(){
    var at=document.querySelector('.stab.active');
    var n=at?parseInt(at.getAttribute('data-step'),10):NaN;
    if(!isNaN(n)&&typeof goStep==='function')goStep(n);
  },180);
});

// "Editar configuracao" do resumo: catalogo volta pro produto, demais fluxos pro alto-relevo
function editarConfiguracao(){
  if(typeof S!=='undefined' && S.tipo==='mini' && S.miniChoice==='incluso' && S.incProduto){
    setStyle('miniInclusoAISection','display','none');
    setStyle('step2RegularContent','display','none');
    setStyle('inclusoProdutoSection','display','block');
    aplicarModoCatalogo(true);
    goStep(2);
    setStyle('inclusoProdutoSection','display','block');
    setStyle('step2RegularContent','display','none');
    return;
  }
  goStep(6);
}

function voltarInclusoCatalogo(){
  S.tela1='catalogo';
  S.incProduto=null;
  aplicarModoCatalogo(false);
  setStyle('inclusoProdutoSection','display','none');
  goStep(1);
  setStyle('miniSection','display','none');
  setStyle('miniInclusoAISection','display','block');
  calcPrice();
}

// Ã¢ÂÂÃ¢ÂÂ SUMÃÂRIO Ã¢ÂÂÃ¢ÂÂ
function buildSummary(){
  // Produto pronto do catalogo: resumo com todos os dados para cobranca
  if(_ehRedoma() && S.incProduto){
    /* a redoma tem resumo proprio: o do quadro falaria de moldura, fundo e
       miniatura, que aqui nao existem */
    var _ir=S.incProduto;
    setEl('sumCat','Display / Redoma de Acr\u00edlico');
    setEl('sumMod',(S.incBrand?S.incBrand+' \u2014 ':'')+_ir.n);
    setEl('sumDim',_redomaMedida(_ir)||'\u2014');
    setEl('sumMold','\u2014');
    setEl('sumFund','Acr\u00edlico cristal');
    setEl('sumLed','\u2014');
    setEl('sumMini','\u2014');
    setEl('sumRel','\u2014');
    setEl('pvSku','Redoma / '+(_redomaMedida(_ir)||'\u2014'));
    setEl('sumTotal',_brl(_ir.p));
    return;
  }
  if(S.tipo==='mini' && S.miniChoice==='incluso' && S.incProduto){
    var _it=S.incProduto;
    setEl('sumCat',_ehPronto()?'Quadro para Miniaturas \u2014 Quadro pronto (sem miniatura)':'Quadro para Miniaturas \u2014 Produto pronto');
    setEl('sumMod',(S.incBrand?S.incBrand+' \u2014 ':'')+_it.n);
    setEl('sumDim',_it.dim);
    setEl('sumMold',_it.mol);
    setEl('sumFund','Acr\u00edlico Brilho com Impress\u00e3o UV');
    setEl('sumLed','Sem LED');
    setEl('sumMini',_ehPronto()?'N\u00e3o inclusa':'Inclusa');
    setEl('sumRel','Incluso');
    setEl('pvSku',_it.esc+' / '+_it.dim);
    setEl('sumTotal',_brl(_it.p));
    return;
  }
  const cat=S.tipo==='lego'?'LEGO Technic / Creator / Icons':'Miniatura Die-cast / 3D';
  // Mini: le marca/modelo do formulario ativo (mesma fonte da descricao), com o estado como reserva
  function _fv(a,b){var x=((document.getElementById(a)||{}).value||'').trim();return x||((document.getElementById(b)||{}).value||'').trim();}
  const _mB=(S.tipo==='lego')?'':(_fv('aiCarBrand','apenaCarBrand')||S.miniBrand||'');
  const _mM=(S.tipo==='lego')?'':(_fv('aiCarModel','apenaCarModel')||S.miniModel||'');
  const mod=S.tipo==='lego'?(S.legoModel||'Ã¢ÂÂ'):((_mB||'Ã¢ÂÂ')+(_mM?' Ã¢ÂÂ '+_mM:''));
  const dim=S.tipo==='lego'?S.legoDim:S.miniDim;
  setEl('sumCat',cat);
  setEl('sumMod',mod);
  setEl('sumDim',dim);
  // Moldura Ã¢ÂÂ badge se for upgrade pago; cinza se removido
  if(S.moldura==='m-fibra'){
    document.getElementById('sumMold').innerHTML=S.molduraLbl+'<span class="sum-badge">'+_fpMaisCurto(_preco('opt_moldura_fibra',75))+' <button class="sum-rm" onclick="removeSumItem(\'moldura\')">ÃÂ</button></span>';
  } else if(_sumRemoved.moldura){
    document.getElementById('sumMold').innerHTML='<span class="sum-val-del">Fibra de Carbono</span><span class="sum-undo-badge">removido <button class="sum-undo-btn" onclick="restoreSumItem(\'moldura\')">Ã¢ÂÂ© desfazer</button></span>';
  } else { setEl('sumMold',S.molduraLbl); }
  setEl('sumFund',S.fundoLbl);
  // LED Ã¢ÂÂ badge com preÃÂ§o real; cinza se removido
  if(S.led){
    var _rgb=(S.ledTipo==='rgb'),_sem=(S.ledFio==='sem');
    /* 12/11/2026: o selo mostra o MESMO preco que o total soma (o do painel), na moeda da regiao */
    var _lp=_fpLedPreco();
    document.getElementById('sumLed').innerHTML='<span>Com ilumina\u00e7\u00e3o LED</span> \u2728<span class="sum-badge">'+_fpMaisCurto(_lp)+' <button class="sum-rm" onclick="removeSumItem(\'led\')">ÃÂ</button></span>';
  } else if(_sumRemoved.led){
    document.getElementById('sumLed').innerHTML='<span class="sum-val-del">Com iluminaÃÂ§ÃÂ£o LED Ã¢ÂÂ¨</span><span class="sum-undo-badge">removido <button class="sum-undo-btn" onclick="restoreSumItem(\'led\')">Ã¢ÂÂ© desfazer</button></span>';
  } else { setEl('sumLed','Sem LED'); }
  let mini='Ã¢ÂÂ';
  if(S.miniOpt==='own')mini='Envio prÃÂ³prio';
  else mini='Comprar conosco ('+({exist:'Die-cast',notsure:'A confirmar',_3d:'ImpressÃÂ£o 3D'}[S.disp]||'Die-cast')+')';
  if(S.customs.length)mini+='\nPersonalizaÃÂ§ÃÂµes: '+S.customs.join(', ');
  setEl('sumMini',mini);
  // Mini: logos fixos sempre incluÃÂ­dos no sumÃÂ¡rio
  var _fixedRelHtml='';
  if(S.tipo==='mini'){
    _fixedRelHtml='<span style="display:block;margin-bottom:2px;color:#aaa;">Ã¢ÂÂ Logo da Marca Ã¢ÂÂ canto sup. esq.</span><span style="display:block;margin-bottom:4px;color:#aaa;">Ã¢ÂÂ Logo do Modelo Ã¢ÂÂ canto inf. dir.</span>';
  }
  // Alto-relevo Ã¢ÂÂ ativos com badge; removidos em cinza com Ã¢ÂÂ©
  var _actRel=S.relOpts.map(function(opt){
    var _k=_fpRelChave(opt)||'piloto';
    return '<span style="display:block;margin-bottom:2px;">'+opt+'<span class="sum-badge">'+_fpMaisCurto(_fpRelPreco(opt,89))+' <button class="sum-rm" onclick="removeSumItem(\'rel\',\''+_k+'\',\''+opt.replace(/'/g,"\\'")+'\'  )">ÃÂ</button></span></span>';
  });
  var _remRel=_sumRemoved.rel.map(function(r){
    return '<span style="display:block;margin-bottom:2px;"><span class="sum-val-del">'+r.label+'</span><span class="sum-undo-badge">removido <button class="sum-undo-btn" onclick="restoreSumItem(\'rel\',\''+r.key+'\',\''+r.label.replace(/'/g,"\\'")+'\'  )">Ã¢ÂÂ© desfazer</button></span></span>';
  });
  var _allRel=_actRel.concat(_remRel);
  if(_fixedRelHtml||_allRel.length){ document.getElementById('sumRel').innerHTML=_fixedRelHtml+_allRel.join(''); }
  else { setEl('sumRel','Nenhum'); }
  setEl('sumTotal',_brl(S._total));
  // SKU
  let sku='Ã¢ÂÂ';
  if(S.tipo==='lego'){
    const bSku=LEGO_MODEL_SKU[S.legoModel]||'FP-???';
    const upgs=[];
    if(S.moldura==='m-fibra')upgs.push('FP-UPG-MOL');
    if(S.led){
      const rgb=(S.ledTipo==='rgb'),sem=(S.ledFio==='sem');
      upgs.push(rgb?(sem?'FP-UPG-LSR':'FP-UPG-LCR'):(sem?'FP-UPG-LSN':'FP-UPG-LCN'));
    }
    if(S.relOpts.includes('Bandeira do PaÃÂ­s'))upgs.push('FP-UPG-BAN');
    if(S.relOpts.includes('Nome do Piloto'))upgs.push('FP-UPG-NOM');
    sku=upgs.length?bSku+' + '+upgs.join(' + '):bSku;
  } else if(S.tipo==='mini'){
    const sz=MINI_SIZES.find(s=>s.id===S.miniSize);
    const bSku=sz?'FP-'+sz.scale.replace(':','').replace(/\//g,''):'FP-???';
    const upgs=[];
    if(S.moldura==='m-fibra')upgs.push('FP-UPG-MOL');
    if(S.led){
      const rgb=(S.ledTipo==='rgb'),sem=(S.ledFio==='sem');
      upgs.push(rgb?(sem?'FP-UPG-LSR':'FP-UPG-LCR'):(sem?'FP-UPG-LSN':'FP-UPG-LCN'));
    }
    sku=sz?(sz.scale+' / '+sz.label+(upgs.length?' + '+upgs.join(' + '):'')):'Ã¢ÂÂ';
  }
  setEl('pvSku',sku);
}

// Ã¢ÂÂÃ¢ÂÂ FINALIZAR Ã¢ÂÂÃ¢ÂÂ
function finalizar(){
  alert('Ã°ÂÂÂ Pedido recebido!\n\nNossa equipe entrarÃÂ¡ em contato via WhatsApp em atÃÂ© 2h para confirmar os detalhes e iniciar a produÃÂ§ÃÂ£o.\n\nÃ°ÂÂÂ¦ Prazo: 7Ã¢ÂÂ12 dias ÃÂºteis\nÃ°ÂÂÂ Embalagem premium inclusa');
}

/* WHATSAPP DA REGIAO (12/11/2026): quem compra na regiao Europa fala com a unidade da Belgica
   (+32 491 90 00 07); no Brasil continua o numero de sempre. Um lugar so, para os cinco botoes. */
function _fpZapNum(){ try{ if(((window.FP&&window.FP.region)||'BR')==='EU') return '32491900007'; }catch(e){} return '5511910646157'; }
function abrirWpp(){
  const mod=S.tipo==='lego'?(S.legoModel||'Ã¢ÂÂ'):(S.miniBrand+(S.miniModel?' Ã¢ÂÂ '+S.miniModel:''));
  const dim=S.tipo==='lego'?S.legoDim:S.miniDim;
  const msg=encodeURIComponent(
    'OlÃÂ¡! Configurei meu quadro Funparts:\n'+
    'Ã¢ÂÂ¢ Tipo: '+(S.tipo==='lego'?'LEGO':'Miniatura')+'\n'+
    'Ã¢ÂÂ¢ Modelo: '+mod+'\n'+
    'Ã¢ÂÂ¢ DimensÃÂ£o: '+dim+'\n'+
    'Ã¢ÂÂ¢ Moldura: '+S.molduraLbl+'\n'+
    'Ã¢ÂÂ¢ Fundo: '+S.fundoLbl+'\n'+
    'Ã¢ÂÂ¢ LED: '+(S.led?'Sim':'NÃÂ£o')+'\n'+
    'Ã¢ÂÂ¢ Miniatura: '+(S.miniOpt==='own'?'Envio prÃÂ³prio':'Comprar conosco')+'\n'+
    (S.relOpts.length?'Ã¢ÂÂ¢ Relevos extras: '+S.relOpts.join(', ')+'\n':'')+
    'Ã¢ÂÂ¢ Total estimado: '+_brl(S._total)+'\n\n'+
    'Gostaria de finalizar o pedido!'
  );
  window.open('https://wa.me/'+_fpZapNum()+'?text='+msg,'_blank');
}

// INIT
renderLegoModels('Formula 1');
renderMiniSizes();
selectTipo('lego');
calcPrice();
renderFundoLayouts(S.fundo);


// PREVIEW JS
const F={brilho:'images/img_005.jpg',fosco:'images/img_058.jpg',fibra:'images/img_059.jpg'};
const M={fibra:'images/img_007.webp',laca:'images/img_060.png'};
function setF(c,k,n){document.querySelectorAll('.fc').forEach(x=>{x.classList.remove('on');x.querySelector('.fk').textContent='';});c.classList.add('on');c.querySelector('.fk').textContent='Ã¢ÂÂ';document.getElementById('iFundo').src=F[k];setEl('fAtual',n);}
function setM(c,k){document.querySelectorAll('.mc').forEach(x=>x.classList.remove('on'));c.classList.add('on');document.getElementById('iMoldura').src=M[k];}
// Init: sync previews with defaults (S.fundo='f-carbono'Ã¢ÂÂF.fibra, S.moldura='m-fibra'Ã¢ÂÂM.fibra)
(function(){var eF=document.getElementById('iFundo');if(eF&&F.fibra)eF.src=F.fibra;})();

// Filtros CSS para colorir SVG F1
const F1_FILTERS = {
  vermelho: 'brightness(0) saturate(100%) invert(17%) sepia(100%) saturate(3000%) hue-rotate(0deg) brightness(1.1) drop-shadow(1px 2px 2px rgba(0,0,0,0.45))',
  preto:    'brightness(0) saturate(100%) drop-shadow(1px 2px 2px rgba(0,0,0,0.45))',
  branco:   'brightness(0) saturate(100%) invert(1) drop-shadow(1px 2px 2px rgba(0,0,0,0.45))',
};
function setF1Color(d, key) {
  document.querySelectorAll('#rTL .cd').forEach(x => x.classList.remove('on'));
  d.classList.add('on');
  setStyle('logoF1','filter',F1_FILTERS[key]);
}

// Ã¢ÂÂÃ¢ÂÂ RELEVOS EXTRAS Ã¢ÂÂÃ¢ÂÂ
const BANDEIRA_MODELO = 'images/img_061.png';
let pilotColor = '#FFFFFF';
let extraItems = [];


// Adicionar elemento arrastÃÂ¡vel ao quadro
function addRelevo(dataUrl, label, w, h, position) {
  const wrap = document.getElementById('relExtras');
  if (!wrap) { alert('Elemento relExtras nÃÂ£o encontrado'); return; }
  const legoWrap = document.getElementById('legoRelExtras');

  const div = document.createElement('div');
  div.className = 'rel-item';
  const pos = position || 'top-left';
  if (pos === 'top-right') div.style.cssText = 'right:12%;top:7%;left:auto;';
  else if (pos === 'top-left') div.style.cssText = 'left:6%;top:7%;';
  else if (pos === 'bottom-right') div.style.cssText = 'right:6%;bottom:5%;left:auto;';
  else if (pos === 'bottom-left') div.style.cssText = 'left:9%;bottom:5%;';
  else div.style.cssText = 'left:20%;top:20%;';

  const img = document.createElement('img');
  img.src = dataUrl;
  img.style.width = w + 'px';
  img.style.filter = 'drop-shadow(1px 2px 2px rgba(0,0,0,0.45))';
  img.title = label;
  div.appendChild(img);

  let isDragging = false, startX, startY, startL, startT;

  div.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX; startY = e.clientY;
    startL = parseFloat(div.style.left) / 100 * wrap.offsetWidth;
    startT = parseFloat(div.style.top) / 100 * wrap.offsetHeight;
    div.style.opacity = '0.85';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    const newL = Math.max(0, Math.min(startL + dx, wrap.offsetWidth - img.offsetWidth));
    const newT = Math.max(0, Math.min(startT + dy, wrap.offsetHeight - img.offsetHeight));
    div.style.left = (newL / wrap.offsetWidth * 100) + '%';
    div.style.top  = (newT / wrap.offsetHeight * 100) + '%';
  });

  document.addEventListener('mouseup', () => {
    if (isDragging) { isDragging = false; div.style.opacity = '1'; }
  });

  div.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY;
    startL = parseFloat(div.style.left) / 100 * wrap.offsetWidth;
    startT = parseFloat(div.style.top) / 100 * wrap.offsetHeight;
    isDragging = true; e.preventDefault();
  }, {passive:false});

  div.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const t = e.touches[0];
    const dx = t.clientX - startX, dy = t.clientY - startY;
    const newL = Math.max(0, Math.min(startL + dx, wrap.offsetWidth - img.offsetWidth));
    const newT = Math.max(0, Math.min(startT + dy, wrap.offsetHeight - img.offsetHeight));
    div.style.left = (newL / wrap.offsetWidth * 100) + '%';
    div.style.top  = (newT / wrap.offsetHeight * 100) + '%';
    e.preventDefault();
  }, {passive:false});

  div.addEventListener('touchend', () => { isDragging = false; });

  wrap.appendChild(div);
  extraItems.push(div);
  if(legoWrap){var _lc=div.cloneNode(true);_lc.style.pointerEvents='none';legoWrap.appendChild(_lc);}
  return div;
}

const BANDEIRAS = {
  'brasil': 'images/img_062.svg',
  'brazil': 'images/img_062.svg',
  'alemanha': 'images/img_063.svg',
  'germany': 'images/img_063.svg',
  'italia': 'images/img_064.svg',
  'italy': 'images/img_064.svg',
  'itÃÂ¡lia': 'images/img_064.svg',
  'franca': 'images/img_065.svg',
  'france': 'images/img_065.svg',
  'franÃÂ§a': 'images/img_065.svg',
  'espanha': 'images/img_066.svg',
  'spain': 'images/img_066.svg',
  'holanda': 'images/img_067.svg',
  'netherlands': 'images/img_067.svg',
  'paÃÂ­ses baixos': 'images/img_067.svg',
  'reino unido': 'images/img_068.svg',
  'uk': 'images/img_068.svg',
  'inglaterra': 'images/img_068.svg',
  'australia': 'images/img_069.svg',
  'austrÃÂ¡lia': 'images/img_069.svg',
  'canada': 'images/img_070.svg',
  'canadÃÂ¡': 'images/img_070.svg',
  'mexico': 'images/img_071.svg',
  'mÃÂ©xico': 'images/img_071.svg',
  'japao': 'images/img_072.svg',
  'japÃÂ£o': 'images/img_072.svg',
  'japan': 'images/img_072.svg',
  'eua': 'images/img_073.svg',
  'usa': 'images/img_073.svg',
  'estados unidos': 'images/img_073.svg',
  'austria': 'images/img_074.svg',
  'ÃÂ¡ustria': 'images/img_074.svg',
  'belgica': 'images/img_075.svg',
  'bÃÂ©lgica': 'images/img_075.svg',
  'belgium': 'images/img_075.svg',
  'suica': 'images/img_076.svg',
  'suÃÂ­ÃÂ§a': 'images/img_076.svg',
  'switzerland': 'images/img_076.svg',
  'finlandia': 'images/img_077.svg',
  'finlÃÂ¢ndia': 'images/img_077.svg',
  'dinamarca': 'images/img_078.svg',
  'denmark': 'images/img_078.svg',
  'monaco': 'images/img_079.svg',
  'mÃÂ´naco': 'images/img_079.svg',
  'portugal': 'images/img_080.svg',
  'argentina': 'images/img_081.svg',
  'china': 'images/img_082.svg',
  'noruega': 'images/img_083.svg',
  'norway': 'images/img_083.svg',
  'suecia': 'images/img_084.svg',
  'suÃÂ©cia': 'images/img_084.svg',
  'sweden': 'images/img_084.svg',
  'tailandia': 'images/img_085.svg',
  'tailÃÂ¢ndia': 'images/img_085.svg',
  'grecia': 'images/img_086.svg',
  'grÃÂ©cia': 'images/img_086.svg',
  'greece': 'images/img_086.svg',
  'polonia': 'images/img_087.svg',
  'polÃÂ´nia': 'images/img_087.svg',
  'poland': 'images/img_087.svg',
};
const PAISES_DISPONIVEIS = ["Argentina", "AustrÃÂ¡lia", "ÃÂustria", "BÃÂ©lgica", "Brasil", "CanadÃÂ¡", "China", "Dinamarca", "Espanha", "EUA", "FinlÃÂ¢ndia", "FranÃÂ§a", "GrÃÂ©cia", "Holanda", "Inglaterra", "ItÃÂ¡lia", "JapÃÂ£o", "MÃÂ©xico", "MÃÂ´naco", "Noruega", "PolÃÂ´nia", "Portugal", "Reino Unido", "SuÃÂ©cia", "SuÃÂ­ÃÂ§a", "TailÃÂ¢ndia"];

var _pilotoTimer=null;
function debAddPiloto(){clearTimeout(_pilotoTimer);_pilotoTimer=setTimeout(addPiloto,400);}
var _bandeiraTimer=null;
function debAddBandeira(){clearTimeout(_bandeiraTimer);_bandeiraTimer=setTimeout(addBandeira,600);}
function updateCarLbl(){debAddPiloto();}
function selPilotoColor(dot,c){
  if(dot){
    document.querySelectorAll('#colorPiloto_lego .cdot').forEach(function(d){d.classList.remove('sel');});
    dot.classList.add('sel');
  } else {
    var sw=document.getElementById('cpSwatch_piloto');
    if(sw)sw.style.background=c;
  }
  pilotColor=c;
  if(document.getElementById('inpPiloto').value.trim()) debAddPiloto();
}

function addBandeira() {
  const pais = document.getElementById('inpPais').value.trim();
  if (!pais) return;

  const key = pais.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim();

  // Tentar encontrar no banco
  const imgUrl = BANDEIRAS[key] || BANDEIRAS[pais.toLowerCase()];

  if (!imgUrl) {
    // Mensagem personalizada para paÃÂ­s nÃÂ£o disponÃÂ­vel
    const msg = document.getElementById('bandeiraMsgBox');
    if (msg) {
      msg.innerHTML = `<strong>Bandeira de "${pais}" nÃÂ£o disponÃÂ­vel para visualizaÃÂ§ÃÂ£o.</strong><br>
        Mas nÃÂ£o se preocupe! Ao efetuar a compra, nossa equipe irÃÂ¡ personalizar o seu quadro com a bandeira de <strong>${pais}</strong>. Ã°ÂÂÂ`;
      msg.style.display = 'block';
      setTimeout(() => { msg.style.display = 'none'; }, 6000);
    }
    return;
  }

  // Esconder mensagem se estava visÃÂ­vel
  const msg = document.getElementById('bandeiraMsgBox');
  if (msg) msg.style.display = 'none';

  // Remover bandeira anterior
  const oldBandeira = document.querySelector('.rel-bandeira');
  if (oldBandeira) {
    extraItems = extraItems.filter(x => x !== oldBandeira);
    oldBandeira.remove();
  }

  const _bPos=(S.legoModel&&(typeof MODEL_RELEVO_IMAGES!=='undefined')&&MODEL_RELEVO_IMAGES[S.legoModel]&&MODEL_RELEVO_IMAGES[S.legoModel].bandeira_pos)||'top-right';
  var _qW=(document.getElementById('legoDetQuadro')||{offsetWidth:400}).offsetWidth;
  var _fW=Math.max(14,Math.round(_qW*0.06));
  if(S.tipo==='mini') _fW=Math.round(_fW*2); // Mini: bandeira 100% maior
  const el=addRelevo(imgUrl, pais, _fW, Math.round(_fW*16/24), _bPos);
  if (el) {
    el.classList.add('rel-bandeira');
    // Marcar clone no legoRelExtras tambÃÂ©m
    var _lre=document.getElementById('legoRelExtras');
    if(_lre&&_lre.lastElementChild) _lre.lastElementChild.classList.add('rel-bandeira');
  }
  var _bBot=(typeof MODEL_RELEVO_IMAGES!=='undefined')&&S.legoModel&&MODEL_RELEVO_IMAGES[S.legoModel]&&MODEL_RELEVO_IMAGES[S.legoModel].bandeira_bottom;
  if(_bBot&&el) el.style.bottom=_bBot;
  var _bRight=(typeof MODEL_RELEVO_IMAGES!=='undefined')&&S.legoModel&&MODEL_RELEVO_IMAGES[S.legoModel]&&MODEL_RELEVO_IMAGES[S.legoModel].bandeira_right;
  if(_bRight&&el){el.style.right=_bRight;}
  // Mini: desce a bandeira 18px (padrao do CSS inline e top:7%)
  if(S.tipo==='mini'&&el){ el.style.top='calc(7% + 18px)'; }
  // campo mantido
}

function addPiloto() {
  const nome = document.getElementById('inpPiloto').value.trim().toUpperCase();
  if (!nome) {
    ['relExtras','legoRelExtras'].forEach(function(id){
      var _w=document.getElementById(id);
      if(_w)_w.querySelectorAll('.rel-piloto').forEach(function(el){el.remove();});
    });
    return;
  }

  const fontB64 = 'T1RUTwAMAIAAAwBAQ0ZGIHiWjEwAAA3kAAHAq0dQT1Phd7gMAAHOkAAAKIJHU1VCuP+4/gAB9xQAAAAwT1MvMmm6BvcAAAEwAAAAYGNtYXA85j7qAAAEhAAABjRoZWFkHLHTOAAAAMwAAAA2aGhlYQhCBDgAAAEEAAAAJGhtdHjwwwSkAAAK2AAAAwxtYXhwAMNQAAAAASgAAAAGbWV0YVS9LasAAfdEAAATem5hbWVaqtShAAABkAAAAvFwb3N0AAMAAAAACrgAAAAgAAEAAAABAADroP6/Xw889QADA+gAAAAA3IzHswAAAADcjMez/4L+7wT/BAIAAAADAAIAAQAAAAAAAQAAAvD/OAAABOb/gv9WBc0AAQAAAAAAAAAAAAAAAAAAAMMAAFAAAMMAAAAEAowBkAAFAAACigK7AAAAjAKKArsAAAHfADEBAgAAAAAAAAAAAAAAAIAAAAcAAAACAAAAAAAAAABYWFhYAEAAACCsAvD/OAAABAIBEQAAAAMAAAAAAoECvAAgACAAAgAAABYBDgABAAAAAAABAAgAAAABAAAAAAACAAcACAABAAAAAAADABUASAABAAAAAAAEAAgADwABAAAAAAAFACIAJgABAAAAAAAGAA8AFwABAAAAAAAIAAcAXQABAAAAAAAJAAwAZAABAAAAAAAMACIAcAABAAAAAAAQAAgAkgABAAAAAAARAAcAmgADAAEECQABABAAoQADAAEECQACAA4AsQADAAEECQADACoBMQADAAEECQAEABAAvwADAAEECQAFAEQA7QADAAEECQAGAB4AzwADAAEECQAIAA4BWwADAAEECQAJABgBaQADAAEECQAMAEQBgQADAAEECQAQABABxQADAAEECQARAA4B1URlc2lnbmVyUmVndWxhckRlc2lnbmVyRGVzaWduZXJSZWd1bGFyVmVyc2lvbiAxLjAwNTtGb250c2VsZiBNYWtlciAzLjUuNDEuMDA1O0Rlc2lnbmVyUmVndWxhckFydHl3YXlZZWhvciBMaXNueWlodHRwczovL2NyZWF0aXZlbWFya2V0LmNvbS9hcnR5d2F5RGVzaWduZXJSZWd1bGFyAEQAZQBzAGkAZwBuAGUAcgBSAGUAZwB1AGwAYQByAEQAZQBzAGkAZwBuAGUAcgBEAGUAcwBpAGcAbgBlAHIAUgBlAGcAdQBsAGEAcgBWAGUAcgBzAGkAbwBuACAAMQAuADAAMAA1ADsARgBvAG4AdABzAGUAbABmACAATQBhAGsAZQByACAAMwAuADUALgA0ADEALgAwADAANQA7AEQAZQBzAGkAZwBuAGUAcgBSAGUAZwB1AGwAYQByAEEAcgB0AHkAdwBhAHkAWQBlAGgAbwByACAATABpAHMAbgB5AGkAaAB0AHQAcABzADoALwAvAGMAcgBlAGEAdABpAHYAZQBtAGEAcgBrAGUAdAAuAGMAbwBtAC8AYQByAHQAeQB3AGEAeQBEAGUAcwBpAGcAbgBlAHIAUgBlAGcAdQBsAGEAcgAAAAAAAAEAAwABAAAADAAEBigAAAGGAQAABwCGAAAACgANACAAIQAiACMAJAAlACYAJwAoACkAKgArACwALQAuAC8AMAAxADIAMwA0ADUANgA3ADgAOQA6ADsAPAA9AD4APwBAAEEAQgBDAEQARQBGAEcASABJAEoASwBMAE0ATgBPAFAAUQBSAFMAVABVAFYAVwBYAFkAWgBbAFwAXQBfAGEAYgBjAGQAZQBmAGcAaABpAGoAawBsAG0AbgBvAHAAcQByAHMAdAB1AHYAdwB4AHkAegB7AHwAfQCgAKEAogCjAKUApwCpAKoAqwCtAK4AsACyALMAtwC5ALoAuwC/AMAAwQDCAMMAxADFAMYAxwDIAMkAygDLAMwAzQDOAM8A0QDSANMA1ADVANYA1wDYANkA2gDbANwA3QDfAOAA4QDiAOMA5ADlAOYA5wDoAOkA6gDrAOwA7QDuAO8A8QDyAPMA9AD1APYA+AD5APoA+wD8AP0A/wExAVIBUwFgAWEBeAF+IBMgFCAYIBkgGiAcIB0gHiAgICIgJiA5IDogrP//AAAAAAAKAA0AIAAhACIAIwAkACUAJgAnACgAKQAqACsALAAtAC4ALwAwADEAMgAzADQANQA2ADcAOAA5ADoAOwA8AD0APgA/AEAAQQBCAEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUwBUAFUAVgBXAFgAWQBaAFsAXABdAF8AYQBiAGMAZABlAGYAZwBoAGkAagBrAGwAbQBuAG8AcABxAHIAcwB0AHUAdgB3AHgAeQB6AHsAfAB9AKAAoQCiAKMApQCnAKkAqgCrAK0ArgCwALIAswC3ALkAugC7AL8AwADBAMIAwwDEAMUAxgDHAMgAyQDKAMsAzADNAM4AzwDRANIA0wDUANUA1gDXANgA2QDaANsA3ADdAN8A4ADhAOIA4wDkAOUA5gDnAOgA6QDqAOsA7ADtAO4A7wDxAPIA8wD0APUA9gD4APkA+gD7APwA/QD/ATEBUgFTAWABYQF4AX4gEyAUIBggGSAaIBwgHSAeICAgIiAmIDkgOiCs//8AAf/4//b/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+T/5P/k/+P/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/+L/4v/i/8D/wP/A/8D/v/++/73/vf+9/7z/vP+7/7r/uv+3/7b/tv+2/7P/s/+z/7P/s/+z/7P/s/+z/7P/s/+z/7P/s/+z/7P/s/+y/7L/sv+y/7L/sv+y/7L/sv+y/7L/sv+y/7H/sf+x/7H/sf+x/7H/sf+x/7H/sf+x/7H/sf+x/7H/sf+w/7D/sP+w/7D/sP+v/6//r/+v/6//r/+u/33/Xf9d/1H/Uf87/zbgouCi4J/gn+Cf4J7gnuCe4J3gnOCZ4Ifgh+AWAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIPADIAAAAAAAAAAAAAAAABvQAAAUH//wG2ADoCgQAMAy8ACwM7ABcDEQANANEAQgFWABYBVv/1Ab0APgH7ABQA5f/VAaYAEQDy/+QCOv/PAxwAEgGbAD8DMAALAxP/8gMz//cDNf/3AzgAEwLKADsDNAANAzcAFAEVAAQBE//3AlgADgH/ABACWAABAo0AOQMHABUDUP/JA0L//wKxAAwDG///Aun//wLS//8DQAANAyT//gFB//4Cj//QAwT//wKT//4D4//+A0X//wNjAA0DKv//A2MADQM7//8DHAACAsQALQNEABEDDwA/BJIAPwL3/80CzQA6AvH/5wGoAAQCGQBDAaj/0gHi/4IDDv/SAwQAAwKBAA4C4QADArMAAwKeAAMDAQAOAuoAAwE4AAMCYv/YAswAAwJnAAMDlgADAwYAAwMhAA8C7AADAyEADwL+AAMC4AAGAo8AKwMFABMC1AA8BDAAOwLB/9cClwA3Arv/7QHcACUBQ//qAd3/0QG9AAABM//XApAAEgK+/+8C9gBHAiMAIAMLABYB1P/7AxEAFAAAAAABmgA1AbwAOgGtAC4BngAkAPUAFADtAFABzwAVAxH/9wJe/9gDUP/JA1D/yQNQ/8kDUP/JA1D/yQNQ/8kE5v/JArEADALp//8C6f//Aun//wLp//8BQ///AUT//wFF//8BRv//A0X//wNjAA0DYwANA2MADQNjAA0DYwANAkgACgNjAA0DRAARA0QAEQNEABEDRAARAs0AOgMoAAQDDv/SAw7/0gMO/9IDDv/SAw7/0gMO/9IEYv/SAoEADgKzAAMCswADArMAAwKzAAMBOQADAToAAwE6AAMBOgADAwYAAwMhAA8DIQAPAyEADwMhAA8DIQAPAyEADwMFABMDBQATAwUAEwMFABMClwA3ApcANwE4AAMERgAMBCEADgMcAAIC4AAGAs0AOgK8/+0CJAARAw8AEQDiAEIA0QBCAOX/1QHJADgBtgA6Ad7/1QLqACsBJwATBAr/5AGxABQBsv/3AvkAEwEABAEAAQEBEERlc2lnbmVyUmVndWxhcgABAQEq+BsA+BwC+BwD+B0E+xL7pRwE//qWBR0AAAaBDx0AAAgGEYsdAAHAqxIAxQIAAQAjACsAMgA3AEAASQBOAFQAXABmAGwAcwB8AIcAkACaAKIApgCrALEAtwC8AMAAwwDGAMsAzwDTANYA2wDgAOQA6QDyAPYA+wECAQoBDAENAQ4BDwEQAREBEgETARQBFQEWARcBGAEZARoBGwEcAR0BHgEfASABIQEiASMBJAElASYBMQE6AUYBUAFRAVIBUwFUAVUBVgFXAVgBWQFaAVsBXAFdAV4BXwFgAWEBYgFjAWQBZQFmAWcBaAFpAWoBcwF+AYgBmAGiAaYBrgGxAbgBwQHMAdkB4wHtAfMB/gILAhkCJAIwAj4CSgJQAlYCYQJnAnACdQJ3An8ChQKLApYCnwKlAqsCtgK/AsUCywLRAtwC4gLrAvMC+QL/AwUDEAMZAx8DKQMvAzUDQANGA08DVANWA14DZANqA3UDfgOEA4oDlQOeA6QDqgOwA7sDwQPKA9AD1gPcA+cD8AP2A/8EBwQJBAsEEQQXBCAEJgQsBDIEOwRFBFMEXwRsBHgEfgSEBIwEmQSnBKtWZXJzaW9uIDEuMDA1O0ZvbnRzZWxmIE1ha2VyIDMuNS40RGVzaWduZXJSZWd1bGFyLm51bGxjb250cm9sTEZjb250cm9sQ1JzcGFjZWV4Y2xhbXF1b3RlZGJsbnVtYmVyc2lnbmRvbGxhcnBlcmNlbnRhbXBlcnNhbmRxdW90ZXNpbmdsZXBhcmVubGVmdHBhcmVucmlnaHRhc3Rlcmlza3BsdXNjb21tYWh5cGhlbnBlcmlvZHNsYXNoemVyb29uZXR3b3RocmVlZm91cmZpdmVzaXhzZXZlbmVpZ2h0bmluZWNvbG9uc2VtaWNvbG9ubGVzc2VxdWFsZ3JlYXRlcnF1ZXN0aW9uYXRBQkNERUZHSElKS0xNTk9QUVJTVFVWV1hZWmJyYWNrZXRsZWZ0YmFja3NsYXNoYnJhY2tldHJpZ2h0dW5kZXJzY29yZWFiY2RlZmdoaWprbG1ub3BxcnN0dXZ3eHl6YnJhY2VsZWZ0dmVydGljYWxiYXJicmFjZXJpZ2h0bm9uYnJlYWtpbmdzcGFjZWV4Y2xhbWRvd25jZW50c3Rlcmxpbmd5ZW5zZWN0aW9uY29weXJpZ2h0b3JkZmVtaW5pbmVndWlsbGVtb3RsZWZ0c29mdGh5cGhlbnJlZ2lzdGVyZWRkZWdyZWV0d29zdXBlcmlvcnRocmVlc3VwZXJpb3JwZXJpb2RjZW50ZXJlZG9uZXN1cGVyaW9yb3JkbWFzY3VsaW5lZ3VpbGxlbW90cmlnaHRxdWVzdGlvbmRvd25BZ3JhdmVBYWN1dGVBY2lyY3VtZmxleEF0aWxkZUFkaWVyZXNpc0FyaW5nQUVDY2VkaWxsYUVncmF2ZUVhY3V0ZUVjaXJjdW1mbGV4RWRpZXJlc2lzSWdyYXZlSWFjdXRlSWNpcmN1bWZsZXhJZGllcmVzaXNOdGlsZGVPZ3JhdmVPYWN1dGVPY2lyY3VtZmxleE90aWxkZU9kaWVyZXNpc211bHRpcGx5T3NsYXNoVWdyYXZlVWFjdXRlVWNpcmN1bWZsZXhVZGllcmVzaXNZYWN1dGVnZXJtYW5kYmxzYWdyYXZlYWFjdXRlYWNpcmN1bWZsZXhhdGlsZGVhZGllcmVzaXNhcmluZ2FlY2NlZGlsbGFlZ3JhdmVlYWN1dGVlY2lyY3VtZmxleGVkaWVyZXNpc2lncmF2ZWlhY3V0ZWljaXJjdW1mbGV4aWRpZXJlc2lzbnRpbGRlb2dyYXZlb2FjdXRlb2NpcmN1bWZsZXhvdGlsZGVvZGllcmVzaXNvc2xhc2h1Z3JhdmV1YWN1dGV1Y2lyY3VtZmxleHVkaWVyZXNpc3lhY3V0ZXlkaWVyZXNpc2RvdGxlc3NpT0VvZVNjYXJvbnNjYXJvbllkaWVyZXNpc3pjYXJvbmVuZGFzaGVtZGFzaHF1b3RlbGVmdHF1b3RlcmlnaHRxdW90ZXNpbmdsYmFzZXF1b3RlZGJsbGVmdHF1b3RlZGJscmlnaHRxdW90ZWRibGJhc2VkYWdnZXJidWxsZXRlbGxpcHNpc2d1aWxzaW5nbGxlZnRndWlsc2luZ2xyaWdodEV1cm8AAAABigGLAYwBjQGOAY8BkAGRAZIBkwGUAZUBlgGXAZgBmQGaAZsBnAGdAZ4BnwGgAaEBogGjAaQBpQGmAacBqAGpAaoBqwGsAa0BrgGvAbABsQGyAbMBtAG1AbYBtwG4AbkBugG7AbwBvQG+Ab8BwAHBAcIBwwHEAcUBxgHHAcgByQHKAcsBzAHNAc4BzwHQAdEB0gHTAdQB1QHWAdcB2AHZAdoB2wHcAd0B3gHfAeAB4QHiAeMB5AHlAeYB5wHoAekB6gHrAewB7QHuAe8B8AHxAfIB8wH0AfUB9gH3AfgB+QH6AfsB/AH9Af4B/wIAAgECAgIDAgQCBQIGAgcCCAIJAgoCCwIMAg0CDgIPAhACEQISAhMCFAIVAhYCFwIYAhkCGgIbAhwCHQIeAh8CIAIhAiICIwIkAiUCJgInAigCKQIqAisCLAItAi4CLwIwAjECMgIzAjQCNQI2AjcCOAI5AjoCOwI8Aj0CPgI/AkACQQJCAkMCRAJFAkYCRwJIAkkCSgJLAMMDAAABAAC0AAC2AAC4AAC6AAC9AAImAAOPAAtEAA40ABLsABbJABd/ABkBABqDAB4/AB/JACB/ACE1ACHrACKhACP/ACUJACcaACl9ACvBAC3dADIlADQXADhRADqOADv3AD1gAD7OAEDFAEIzAERWAEiQAErAAE1sAE7KAFAoAFIuAFPgAFYFAFgLAFi2AFnAAFucAFymAF6NAGA/AGGdAGNPAGWIAGfrAGn8AGtaAGziAG4+AHBvAHJ1AHP9AHWvAHeFAHg7AHoRAHrHAHwnAH5rAIAHAIHNAIP9AIX4AIhvAIphAIs2AIx+AI6jAI/rAJIbAJQWAJW9AJd6AJovAJzbAJ9dAKDlAKKiAKRzAKc+AKn+AKuwAK1iALEAALHeALVdALVgALbJALlYALzdAMDdAMQ8AMhIAMp4AMzDAMzFANKCANPgANXxANhUANkKANoUANtyAN3TAN/2AOM0AOZ9AOp3AO56APIQAPcfAPtEAP6UAQGoAQTHAQiXAQwDAQ3SAQ+hARIhARQ9ARfCARo5ARy7AR/uASMqASX5ASeDASi5AStPAS3wATFCATQwATbRATlKATvDAT5HAUF8AUS6AUeLAUvVAU6JAVIXAVVVAVieAVyYAWAuAWIcAWQKAWapAWjkAWyyAW9cAXIRAXV3AXjmAXvoAX09AYAIAYLeAYZlAYmIAYxeAY+BAZBWAZLGAZV0AZlPAZ2QAaB+AaPvAaSlAaVbAaYRAabHAad9AajmAapPAau4Aa3oAa6eAbC6AbHhAbMTAbZX+KP/ADIAAP8CvAAAFf8AAAAA//1EAAAF/wGrAAD/AAAAAAX/AAAAAP8CvAAABf/+cQAA///sAAAV/wFzAAD/AAAAAAX//0YAAP/+ywAABf//9AAA///rAAAV//9MAAD//tMAAAX/AAAAAP8CWQAABf8AwQAA//6/AAAV/wC5AAD//swAAAX//o4AAP8AAAAABf8AxQAA/wFJAAAV/wC1AAD/AS4AAAX/AAAAAP/9owAABQ6LDosOiw74UQ731f8AyLM+/wDR4UgV//98D1z/AAAAAAX//+oo9v8AAAAA///rMKT//+6euP///BcK///qij0I///pgo///3vKPQX///wcKf//6qFI/wAOlHv//+6Hrv8AFdcK/wAAAAAI/wCEBR//AAAAAAX/ABW9cf8AAAAA/wAU5mb/ABF4Uv8AA89c/wAVXrgI/wAWfXH/AIQ1wwX/AAPrhf8AFY9c///xa4X/ABFHrv//6ij2/wAAAAAI/wBY0ez/AelKPRX//3wPXP8AAAAABf//6kKP/wAAAAD//+sZmv//7p64///8FHv//+qhSAj//78mZv/+mVmaBf///Bma///qoUj/AA6XCv//7oeu/wAV1Hv/AAAAAAj/AIPwpP8AAAAABf8AFdR7/wAAAAD/ABTPXP8AEXhS/wAD6Pb/ABVeuAj/AEDzM/8BZqZmBf8AA89c/wAVXrj///GCj/8AEWFI///qEez/AAAAAAgO+Er/AeIIUP8DIeuFFf//pMUf/wAAAAAF///pUez/AAAAAP//6kKP///tnCn///wAAP//6VR7CP//3ozN//9BtcMF///88KT//+6Hrv8AC564///yD1z/ABFHrv8AAAAACP8AOfhS/wAAAAAF/wATDM3/AAAAAP8AEsUf/wANGZr/AAe1w/8AEn1xCP8ASvrh/wC0cKQF/wAKsKT/ABoCj///8MKP/wAYuFL//+VUe/8AAAAACP//BoKP/wAAAAAV//+kwo//AAAAAAX//+lUe/8AAAAA///qQo///+2cKf///AKP///pVHsI///eij3//0G1wwX///zwpP//7oeu/wALnrj///IPXP8AEUeu/wAAAAAI/wA5+FL/AAAAAAX/ABMMzf8AAAAA/wASxR//AA0Zmv8AB7XD/wASfXEI/wBK+uH/ALRwpAX/AAquFP8AGgKP///wxR//ABi4Uv//5VR7/wAAAAAIDvkV/wJoNk7/AeRCjxX//8HmZv///+Zm///VNcP////rhf//4OuF////6PYI/wAPUez/AFSUe/8ACkzN/wA3MzP/AAH4Uv8ACuuFCP8AAXrh/wAIIUj///qAAP8ABpR7///3uuH/AAAAAAj//83uFP8AAAAABf//97hS/wAAAAD///gcKf//+WuF///+hR////feuAj///9AAP//++PX///6x67//+ReuP//6lma//+Ix64I///5eFL////64f//+dwp/////XH///lUe/////hSCP//8auF////+uH///K1w/////hS///zrhT////64Qj////9cf8AAAAA/////XH/AAACj/////hS/wAAAAAI///tLhT////64f//7qFI////9cP//++9cf////hSCP8AD164/wBU3Cn/AApR7P8AN1wp/wAB+uH/AArzMwj/AAF9cf8ACCFI///6fXH/AAaUe///97rh/wAAAAAI///N7hT/AAAAAAX///e64f8AAAAA///4HCn///lrhf///oKP///33rgI////Qo////vhSP//+sKP///kVHv//+pMzf//iHhSCP//joUf////wo///+54Uv///9wp///73Cn/AAAAAAj///e4Uv////hS///4I9f///lmZv///oo9///33CkI///3K4X//861wwX///6Mzf//99ma/wAFgo////luFP8ACEKP/wAAB64I/wALDM3/AAACj/8AJv1x/wAAMzP/AFTuFP8AACj2CP///Sj2///wT1z///0AAP//72FI///8xR///+4o9gj/AAAAAP////1x/wAAAAD////4Uv8AAAAA/////XEI///9z1z///PhSP///aFI///y7hT///1wpP//8ePXCP///tHs///5eFL///7R7P//+WuF///+sKT///io9gj//45R7P///8KP///ucKT////cKf//+964/////XEI///3uuH////4Uv//+CFI///5Zmb///6Mzf//99wpCP//9yuF///OtcMF///+ij3///fZmv8ABYUf///5bhT/AAhCj/8AAAeuCP8ACxR7/wAAAo//ACcZmv8AADMz/wBVTM3/AAAo9gj///nMzf//3UAA///3fXH//9CAAP//85wp//+7czMI///+go////feuP8ABYo9///5Zmb/AAhHrv8AAAAACP8AMgeu/wAAAAAF/wAISj3/AAAAAP8AB+FI/wAGlHv/AAF64f8ACCZmCP8AAMUf/wAETM3/AAJAAP8ADzMz/wANSj3/AElXCgj/AAACj/8AAAo9/wAAB67/AAAKPf8AAAKP/wAAB64I/wAAcKT/AAJrhf8ABCZm/wAW9cP/AAXmZv8AIJR7CP8AIYAA/wAAD1z/ACgj1/8AABHs/wAmY9f/AAAR7Aj///nFH///3Rwp///3dcP//9BUe///85ma//+7cKQI///+hR////fcKf8ABYo9///5aPb/AAhFH/8AAAAACP8AMgeu/wAAAAAF/wAISj3/AAAAAP8AB+FI/wAGlHv/AAF64f8ACCZmCP8AAMUf/wAETM3/AAJCj/8ADzMz/wANR67/AElXCgj/AAACj/8AAAo9/wAAB67/AAAHrv8AAAKP/wAACj0I/wAAcKT/AAJuFP8ABC4U/wAXHrj/AAXuFP8AIMUfCP8AIczN/wAAD1z/ABfo9v8AAAzN/wACfXH/AAAAAAj/AAAHrv8AAAAA/wAACj3/AAAHrv8AAAzN/wAAAAAI/wBKij3/AAAj1////LXD/wAAI9f/AARcKf8AAAAACP8ACEUf/wAABR//AAfeuP8ABpwp/wABeFL/AAgmZgj/AAjR7P8AMUKPBf8AAXXD/wAIJmb///qAAP8ABpma///3uuH////64Qj//8JPXP///+Zm///VKPb////rhf//4Meu////6PYI/wAGzM3/ACWR7P8ABx64/wAnUez/AAX1w/8AIOuFCP8AIeZm/wAAD1z/ABf64f8AAAzN/wACgAD/AAAAAAj/AAAHrv8AAAAA/wAACj3/AAAHrv8AAAzN/wAAAAAI/wBKjM3/AAAmZv///LMz/wAAIUj/AARcKf8AAAAACP8ACEUf/wAABR//AAfeuP8ABpwp/wABeFL/AAgmZgj/AAjR7P8AMUKPBf8AAXXD/wAII9f///qAAP8ABpma///3uuH////64Qj//xCR7P//fiZmFf///d64///0MzP///2wpP//80o9///9h67///JUewj///7Hrv//+Uo9///+x67///kzM////qPX///4T1wI///449f////4Uv//+YUf////+uH///jmZv////rhCP//8hwp////+uH///MUe/////hS///0AAD////64Qj////9cf8AAAAA/////XH/AAACj/////hS/wAAAAAI///tRR/////64f//7rMz////9cP//+/R7P////rhCP8ABszN/wAlkez/AAchSP8AJ1ma/wAF+FL/ACD9cQj/ACFj1/8AAA9c/wAoAAD/AAAR7P8AJk9c/wAAFHsI///9I9f///A1w////Prh///vSj3///zAAP//7gUfCP////1x////+uH/AAACj/////rh/wAAAAD////9cQgO+cP/Avjew/8Cu4o9Ff//Qso9/wAAAAAF/wAHD1z/ACcKPQX/AAPPXP8AFY9c///xa4X/ABF4Uv//6ij2/wAAAAAI//97a4X/AAAAAAX//+oUe/8AAAAA///rFwr//+6KPf///DCk///qh64I///47hT//9jcKQX//74XCv8AAAAABf//mW4U/wAAAAD//54R7P//rjrh///tx67//5szMwj///MXCv//uKPXBf//7co9//+bGZr/AERhSP//rlR7/wBmlHv/AAAAAAj/ATvPXP8AAAAABf8ADRma/wAAAAD/AAi64f//9Zma///9rhT///MUewj///oR7P//3u4UBf///auF///zFHv///NzM///9ZcK///y64X/AAAAAAj//kjcKf8AAAAABf//6iuF/wAAAAD//+swpP//7qFI///8Fwr//+qKPQj//+zwpP//lnMzBf///Bwp///qij3/AA6Ue///7qFI/wAV1wr/AAAAAAj/AMjcKf8AAAAABf//9b1x///HQAAF///8MKT//+pwpP8ADpcK///uhR//ABXUe/8AAAAACP8AhJcK/wAAAAAF/wAV64X/AAAAAP8AFOj2/wAReFL/AAPPXP8AFXhSCP8ACkUf/wA42ZoF/wAtnCn/AAAAAAX/AAAAAP///+PXBf8AFHCk/wAAAAAF/wBmkez/AAAAAP8AYe4U/wBRwo//ABI4Uv8AZMzNCP8AC8zN/wBBaPYF/wASNcP/AGTR7P//u5wp/wBRwAD//5luFP8AAAAACP/+xDXD/wAAAAAF///y5mb/AAAAAP//90KP/wAKZmb/AAJR7P8ADOuFCP8AB/1x/wAsCj0F/wACT1z/AAzrhf8ADIzN/wAKZmb/AA0Zmv8AAAAACP8BqzXD/wAAAAAF/wAV1wr/AAAAAP8AFMzN/wARYUj/AAPo9v8AFXMzCP8AEjXD/wBkij0F/wAD7hT/ABWR7P//8Wj2/wARYUj//+omZv8AAAAACA75z/8AfoI8/wGG5mYV/wCyWZr/AAAAAAX/AC3Ue/8AAAAA/wAr5mb/ACSo9v8ACCFI/wAtDM0I/wAa49f/AJTKPQX/AAPzM/8AFePX///7B67/ABScKf//8weu/wAPh64I///zAo//AA+KPf//7I9c/wAIj1z//+muFP8AAAAACP//Taj2/wAAAAAF///SK4X/AAAAAP//1Bwp///bXCn///fcKf//0vMzCP//5Rwp//9rNcMF///8Cj3//+oZmv8ABPhS///rY9f/AAz1w///8HhSCP8ADP1x///wdcP/ABNzM///924U/wAWUez/AAAAAAj/ADRwpP8A3QUfFf8AAPCk/wAFFwr/AAUAAP8ABCuF/wAFMKT/AAAAAAj/AIZCj/8AAAAABf8AAmPX/wAAAAD/AAImZv///xHs/wABYUj///5XCgj/AAFcKf///mZm/wAAij3///264f///5Hs///9pmYI///oxR///39CjwX/AAAAAP////1xBf///xcK///65mb///sCj///+9ma///6x67/AAAAAAj//3mwpP8AAAAABf///ZcK/wAAAAD///3XCv8AAPCk///+lHv/AAG4Ugj///6zM/8AAYUf////eFL/AAJMzf8AAG4U/wACVwoI/wIiNcP//1VuFBX//02mZv8AAAAABf//0iuF/wAAAAD//9QZmv//21ma///33rj//9LzMwj//+UcKf//azXDBf///AzN///qHCn/AAT4Uv//62PX/wAM9cP///B4Ugj/AAz9cf//8HXD/wATcKT///dwpP8AFk9c/wAAAAAI/wCyXCn/AAAAAAX/AC3Ue/8AAAAA/wAr49f/ACSj1/8ACCPX/wAtCj0I/wAa49f/AJTPXAX/AAP1w/8AFeZm///7B67/ABScKf//8wo9/wAPh64I///zAo//AA+Hrv//7IzN/wAIj1z//+muFP8AAAAACP//y6FI//8kI9cV/wAAAAD////64QX///8XCv//+uPX///7Ao////vUe///+seu/wAAAAAI//95sKT/AAAAAAX///2cKf8AAAAA///93Cn/AADuFP///qj2/wABmZoI///+nrj/AAGo9v///3Mz/wACSj3/AABuFP8AAlR7CP8AF0Uf/wCAwo8F/wAA5mb/AAUZmv8ABP1x/wAEI9f/AAU4Uv8AAAAACP8AhkKP/wAAAAAF/wACY9f/AAAAAP8AAij2////Eez/AAFR7P///mj2CP8AAWPX///+VHv/AACMzf///bXD////kez///2rhQj/AH9mZv8B3XrhFf///sUf/wAC4Uj///1j1/8AAbXD///84Uj/AAAAAAj//7HUe/8AAAAABf//7tHs/wAAAAD//+9R7P//+OFI///0Fwr///OZmgj//XxeuP/9YNHsBf///dR7///9uuH///9wpP///OuF/wABOuH///0euAj/AAE64f///R64/wACmZr///5Hrv8AAyPX/wAAAAAI/wBOK4X/AAAAAAX/ABErhf8AAAAA/wAQrhT/AAceuP8AC+uF/wAMaPYI/wKDnrj/Ap8rhQX/AAIrhf8AAkUf/wAAjM3/AAMPXP///seu/wAC6PYIDvml/wLnZn3/AbPCjxX//lpFH/8AAAAABf//7MUf/wAAAAD///NFH/8AD4KP/wADVwr/ABM9cQj/AANwpP8AE2j2Bf8AA1cK/wATOuH/ABJmZv8AD5wp/wATPXH/AAAAAAj/AToKPf8AAAAABf8AD7Mz/wAAAAD/AAy64f8ADKPX/wAASj3/AA+1wwj/AAEcKf8AUt64///DOuH/AD8uFP//qVHs/wAAAAAI//8TVwr/AAAAAAX//5+mZv8AAAAA//+kMzP//7HzM///7wAA//+fpmYI///4wo///9bAAAX/AAAZmv8AAAAABf///Bma///pOuEF/wAALhT///5XCv///1ma///+gAD///+j1////lcKCP//+d64///clwr/AAhCj///3/XD/wARwAD//+dHrgj///hMzf//+p64///seFL///B4Uv//7f1x///h/XEI///7Eez///io9v//+71x///4MKT///x1w///+AKPCP//+3Mz///1x67///x4Uv//9VHs///9HCn///UHrgj///01w///9m4U///9gAD///WuFP///gzN///08zMI////z1z///8R7P///+j2////QAD////o9v///xR7CP///QUf///vAAAF///7cKT//+ZZmgX////j1/8AAAAABf///TXD///wT1z///9Zmv//8Nma/wABHCn///FmZgj/AAZUe///sbMz/wA88zP//8YcKf8AVKPX/wAAAAAI/wD9j1z/AAAAAAX/AFwrhf8AAAAA/wBYRR//AESo9v8AG2j2/wBY64UI/wACa4X/AAfmZv8AAfMz/wAH/XH/AAF9cf8ACC4UCP8AA4eu/wATyj0F/wAEdcP/ABlcKQX////mZv8AAAAABf8AAgzN/wALnrj/AAEeuP8ACrCk/wAAjM3/AAnZmgj/AABHrv8AA7XD////z1z/AANzM/8AABcK/wADnCkI/wBNq4X/AAAAAAX/AAtXCv8AAAAA/wAJkez/AAgXCv8AAgo9/wALI9cI/wAVFwr/AHd64QX/AAKFH/8ADk9c///1B67/AA0Cj///8Zma/wAAAAAI//7IFwr//zc4UhX///zCj///7YKPBf///KZm///sxR///+2cKf//8GPX///swo//AAAAAAj//4IAAP8AAAAABf//7MUf/wAAAAD///Mrhf8AD5wp/wADVwr/ABM64Qj/AANCj/8AEn1xBf8AA1ma/wATOuH/ABJj1/8AD5wp/wATPXH/AAAAAAj/AH39cf8AAAAABf8AEzrh/wAAAAD/AAzUe///8GPX///8pmb//+zFHwgO92X/APCF1v8DIeuFFf//pMUf/wAAAAAF///pVHv/AAAAAP//6kKP///tnCn///wAAP//6VR7CP//3o9c//9BtcMF///88KT//+6Hrv8AC5wp///yD1z/ABFHrv8AAAAACP8AOfrh/wAAAAAF/wATCj3/AAAAAP8AEseu/wANGZr/AAezM/8AEn1xCP8ASv1x/wC0cKQF/wAKqPb/ABoCj///8MUf/wAYuFL//+VUe/8AAAAACA736v8BRgHy/wLDAAAV///4MzP/AAF64f///DMz/wAA1Hv///guFP8AAYAACP//3XCk/wAGyj3//+6euP8AA24U///dbhT/AAbeuAj///gzM/8AAYAA///8MzP/AADUe///+DCk/wABgAAI///rR67/AAQUe///6Aeu///wHrj///e64f//6E9cCP//n9cK//7s4Uj//+ZCj///cWFI///88KT//uw64Qj///+4Uv//6DhS/wASNcP///AcKf8AFjMz/wAEFwoI/wAIRR//AAGUe/8ABC4U/wAAvXH/AAhcKf8AAX1xCP8AJP1x/wAG49f/ABJ64f8AA1R7/wAlFHv/AAbj1wj/AAhFH/8AAZR7/wAEFHv/AAC9cf8ACFwp/wABfXEI/wAWHrj/AAQXCv8AEb1x/wAUij3/AABFH/8AFVwpCP8AAuFI/wD3zM3/ABc9cf8AgDrh/wBWZmb/APcj1wj/AAdwpP8AFVR7///1szP/ABSHrv//60Uf/wAEGZoIDvfq/wEW2/D/AturhRX///e64f///oKP///7z1z///8rhf//96Zm///+fXEI///bBR////khSP//7YUf///8pmb//9rrhf//+SFICP//97rh///+go////vMzf///yuF///3qPb///6Cjwj//+nhSP//++Zm///uQAD//+t1w////71x///qoUgI///9Hrj//wgzM///6MKP//9/x67//6mXCv//CNmaCP//+JR7///quuH/AApKPf//63XD/wAUvXH///vrhQj/AAfMzf///muF/wADzM3///9Cj/8AB89c///+go8I/wAikez///k1w/8AEVwp///8kez/ACKUe///+RwpCP8AB89c///+hR//AAPMzf///yj2/wAHz1z///6Cjwj/ABS1w///++j2/wAX+uH/AA/j1/8ACEUf/wAXsKQI/wBgKPb/ARMcKf8AGb1x/wCOoUj/AAMPXP8BE8UfCP8AAFwp/wAXuFL//+3Hrv8AD+PX///pz1z///vrhQgO+FH/AcXclv8CZsUfFf///IAA/wADYUj///uhSP8AAdcK///63rj////KPQj//5EPXP//+mPXBf8APbXD/wBcaPYF/wACnCn/AAQHrv8AANma/wAE49f///7hSP8ABMKPCP///t64/wAExR////0XCv8ABAAA///7yj3/AAKAAAj//9GR7P8AG71xBf//+89c/wACgAD///sR7P8AAK4U///7Sj3///61wwj///tFH////rrh///8HCn///zwpP///aPX///7tcMI///KNcP//5qeuAX//8orhf8AZXXDBf///a4U/wAENcP///wZmv8AAw9c///7RR//AAFKPQj///tPXP8AAUUf///7D1z///9Ue///+89c///9gAAI///Rkez//+RFHwX///vHrv///Xrh///9Fwr///wCj////t64///7OuEI///+4Uj///s64f8AANwp///7HCn/AAKmZv//++ZmCP8APaj2//+jqPYF//+RAo//AAWcKQX///tUe/8AAEzN///7PXH///4Zmv///Hrh///8lwoI///8euH///ycKf///hHs///7cKT/AAAAAP//+xwpCP8AAAAA///J64UF/wAAAAD///scKf8AAe4U///7cKT/AAOFH////JcKCP8AA4Uf///8mZr/AASUe////j1x/wAE8KT/AAAmZgj/AG7j1/8ABZwpBf//wko9//+jlwoF///9Y9f///v4Uv///yZm///7HCn/AAEeuP//+0AACP8AARwp///7OuH/AALuFP//+/1x/wAEMzP///19cQj/AC5wpP//5EeuBf8ABDXD///9fXH/AATuFP///09c/wAEsKT/AAFMzQj/AAS64f8AAUeu/wAD49f/AAMPXP8AAlwp/wAESj0I/wA1zM3/AGVhSAX/ADXR7P//moeuBf8AAlHs///7zM3/AAPj1////PCk/wAEuuH///61wwj/AAS4Uv///rMz/wAE64X/AACzM/8ABDXD/wACgAAI/wAuaPb/ABu4UgX/AAQ4Uv8AAoKP/wAC64X/AAQCj/8AAR64/wAEwo8I/wABHCn/AATCj////yZm/wAE49f///1Zmv8ABBmaCP//wlcK/wBcVwoF/wBu+uH///pj1wX/AATcKf///6PX/wAEkez/AAH4Uv8AA4eu/wADZmYI/wADgo//AANmZv8AAfCk/wAEkez/AAAAAP8ABOPXCP8AAAAA/wA2FHsF/wAAAo//AATj1////hHs/wAEkez///x64f8AA2PXCA74j/8ByECC/wG5uuEV//+iFHv/AAAAAAX/ABFwpP8AYhHsBf8AA6FI/wAUVwr///JZmv8AEHXD///ro9f/AAAAAAj//5Eo9v8AAAAABf//66j2////5mb//+yrhf//74zN///8Xrj//+umZgj//+6R7P//nfCkBf//ofhS/wAAAAAF///rpmb/AAAAAP//7JR7///vczP///x4Uv//68KPCP//7GPX//+RI9cF///8kez//+uo9v8ADXhS///vjM3/ABRXCv8AAAAACP8AXgUf/wAAAAAF///ugo///54HrgX///xhSP//66j2/wANpmb//++Mzf8AFEUf////5mYI/wBu1wr////o9gX/ABRCj/8AABcK/wATaPb/ABCHrv8AA564/wAUXCkI/wARgAD/AGH4UgX/AF3rhf8AAAAABf8AFFma/wAAAAD/ABNrhf8AEIzN/wADoUj/ABQ9cQj/ABOZmv8AbtwpBf8AA4eu/wAUVwr///JZmv8AEIo9///ruuH/AAAAAAgO93n/AINS0/8AuGuFFf//pMKP/wAAAAAF///pVHv/AAAAAP//6kKP///tnCn///wCj///6VR7CP//3ozN//9BtcMF///88KT//+6KPf8AC564///yDM3/ABFHrv8AAAAACP8AOfhS/wAAAAAF/wATDM3/AAAAAP8AEsUf/wANGZr/AAe1w/8AEn1xCP8ASvrh/wC0cKQF/wAKqPb/ABoHrv//8MUf/wAYszP//+VXCv8AAAAACA74Ov8BdP9k/wG5sKQV//7byj3/AAAAAAX//+uj1/8AAAAA///slwr//+9zM////HhS///rvXEI///sZmb//5EPXAX///yMzf//66j2/wANeFL//++PXP8AFFwp/wAAAAAI/wEkNcP/AAAAAAX/ABRXCv8AAAAA/wATa4X/ABCKPf8AA6FI/wAUPXEI/wATnCn/AG7cKQX/AANuFP8AFFcK///ybhT/ABCMzf//66j2/wAAAAAIDveG/wCSa1z/ALhrhRX//5EmZv8AAAAABf//649c/wAAAAD//+yuFP//73XD///8Xrj//+vCjwj//+x9cf//kSZmBf///F64///rj1z/AA2R7P//76PX/wAUXCn/AAAAAAj/AG7XCv8AAAAABf8AFFcK/wAAAAD/ABNrhf8AEKFI/wADoUj/ABRCjwj/ABOcKf8AbtmaBf8AA4Uf/wAUWZr///JuFP8AEFcK///rqPb/AAAAAAgO+M7/AlQ6Uv8CuyuFFf//WJHs/wAAAAAF///j7hT/AAAAAP//5eZm///xyj3///DFH///6GZmCP/+a9R7//2M64UF///2bhT///E9cf8ACrCk///seFL/ABGKPf8AAAAACP8Ap3Ck/wAAAAAF/wAcDM3/AAAAAP8AGhwp/wAOOFL/AA89cf8AF5maCP8BlCj2/wJzFHsF/wAJlwr/AA7cKf//9Wj2/wATa4X//+5XCv8AAAAACA75sP8Cb2qB/wLAj1wV//6+D1z/AAAAAAX//5k9cf8AAAAA//+dnCn//63euP//7ceu//+az1wI///C3rj//q364QX//+3KPf//mtR7/wBEkez//63zM/8AZwo9/wAAAAAI/wFBq4X/AAAAAAX/AGbzM/8AAAAA/wBiYUj/AFIMzf8AEh64/wBlK4UI/wA9I9f/AVIFHwX/ABKAAP8AZTCk//+7OuH/AFIhSP//mQzN/wAAAAAI//+L3rj//g64UhX///2Ue///8xR7///zeFL///WAAP//8szN/wAAAAAI//8iZmb/AAAAAAX///LmZv8AAAAA///3Qo//AAqAAP8AAjrh/wAM64UI/wA03rj/ASR9cQX/AAJo9v8ADO4U/wAMo9f/AAp9cf8ADRma/wAAAAAI/wDdgo//AAAAAAX/AA1Hrv8AAAAA/wAIuuH///WAAP///a4U///zFHsIDvgv/wErL2//ACbuFBX/AHFcKf8Cc0KPBf8AA+PX/wAVjM3///FR7P8AEXhS///qK4X/AAAAAAj//wX4Uv8AAAAABf//6hHs/wAAAAD//+sZmv//7oeu///8GZr//+p1wwj//+zzM///lf1xBf///DCk///qbhT/AA59cf//7oeu/wAV7hT/AAAAAAj/ADX9cf8AAAAABf8ADS4U/wAAAAD/AAi9cf//9Zma///9lHv///MUewj//60hSP/+NTXDBf///DCk///qbhT/AA6Ue///7oeu/wAV1wr/AAAAAAj/AISUe/8AAAAABf8AFeuF/wAAAAD/ABTo9v8AEXhS/wAD0ez/ABV1wwgO+cT/AKieRP////rhFf8BzAKP/wAAAAAF/wAUij3////R7AX/ABXuFP8AAAAA/wAUuFL/ABF4Uv8AA7XD/wAVj1wI/wASNcP/AGno9gX/AAOeuP8AFZHs///xVHv/ABF1w///6g9c/wAAAAAI//5HUez/AAAAAAX///LmZv8AAAAA///2/XH/AAqCj/8AAlHs/wAM6PYI/wAF2Zr/ACEuFAX/AAIj1/8ADOuF/wAMczP/AAp9cf8ADTCk/wAAAAAI/wE87hT/AAAAAAX/AGbzM/8AAAAA/wBhpmb/AFImZv8AEV64/wBlFHsI/wAMRR//AEemZgX/ABFhSP8AZUUf//+6sKT/AFIhSP//mQzN/wAAAAAI//4rQo//AAAAAAX//+oPXP8AAAAA///rR67//+6Hrv///Eo9///qczMI///uuFL//5sXCgX///xeuP//6nCk/wAOrhT//+6Hrv8AFe4U/wAAAAAI/wGsyj3/AAAAAAX/AA0cKf8AAAAA/wAI64X///WZmv///cUf///zFHsI///4Xrj//9PHrgX///3euP//8xR7///zjM3///WAAP//8szN/wAAAAAI//7DEez/AAAAAAX//5kR7P8AAAAA//+ebhT//63zM///7oeu//+a1HsI///0q4X//75R7AX//+6Hrv//muj2/wBFaPb//63Zmv8AZvCk/wAAAAAIDvmn/wLycib/Ab81wxX/AAxFH/8AR6PXBf8AEXrh/wBlMKT//7qrhf8AUiFI//+ZD1z/AAAAAAj//itAAP8AAAAABf//6hR7/wAAAAD//+tHrv//7oeu///8R67//+pzMwj//+664f//mxcKBf///F64///qcKT/AA6uFP//7oeu/wAV64X/AAAAAAj/AazMzf8AAAAABf8ADTCk/wAAAAD/AAjUe///9Zma///9xR////MUewj///hhSP//08euBf///cUf///zFHv///OMzf//9YAA///y5mb/AAAAAAj//xNAAP8AAAAABf//6lma/wAAAAD//+tKPf//7nCk///8MKT//+pCjwj///twpP//5nMz///6Vwr//99j1///+3Ck///mWZoI///8MKT//+pXCv8ADoAA///uXCn/ABWmZv8AAAAACP8A7Lrh/wAAAAAF/wANMzP/AAAAAP8ACLrh///1gAD///2uFP//8xR7CP//9+j2///T3CkF///9sKT///MUe///81ma///1mZr///LmZv8AAAAACP/+UzXD/wAAAAAF///qFHv/AAAAAP//6zCk///uhR////wCj///6nMzCP//7bCk//+bFwoF///8Fwr//+pzM/8ADpR7///uh67/ABXwpP8AAAAACP8B1Lrh/wAAAAAF/wBm8zP/AAAAAP8AYkzN/wBSIUj/ABJPXP8AZUeuCP8ADOj2/wBHo9cF/wAGgo//ACPFH///+Wj2/wAgI9f///L64f8AHA9cCP8AFwo9/wAcJmb/ABHXCv8AICj2/wAGI9f/ACPhSAgO+cf/Atgzj/8BHQzNFf8AL8KP/wEGMKQF/wAD5mb/ABWR7P//8Wj2/wAReFL//+oR7P8AAAAACP//e4AA/wAAAAAF///qEez/AAAAAP//6xma///uhR////wXCv//6nCkCP//0Jwp//77TM0F//8uZmb/AADAAAX/AAAAAP8AAAAA/wBBhR//AFgUe/8AABR7/wAAeFII/wDInCn/AQ2hSAX/AAhzM/8AC1R7/wABTM3/AA8mZv//+a4U/wAMoUgI///5fXH/AAyj1///8xcK/wAH/XH///HhSP8AAAAACP//Wa4U/wAAAAAF///zRR//AAAAAP//9Bwp///58zP///iPXP//9f1xCP8AAAAA/wAAAAD//wLo9v/+q0o9/wAAAAD////mZgj//+6euP//6JcK///u6Pb//+g4Uv//7kAA///o3CkI///vGZr//+nhSP//8Qo9///qij3///sR7P//5CFICP//9Trh///DCj0F///8GZr//+oUe/8ADmZm///uKPb/ABV1w////+j2CP8By4zN///+I9cF///0qPb//78mZgX///wcKf//6m4U/wAOlHv//+6Hrv8AFeuF/wAAAAAI/wCEgAD/AAAAAAX/ABXrhf8AAAAA/wAU6Pb/ABF64f8AA+Zm/wAVj1wI/wALJmb/AEAZmgX/ABVeuP8AAC4U/wAUWZr/ABFhSP8AA+Zm/wAV1woI/wASNcP/AGc4UgX/AAO1w/8AFVwp///yK4X/ABDo9v//6164/wABBR8IDvnJ/wJdMJH/AbZAABX//tdUe/8AAAAABf//8szN/wAAAAD///dHrv8ACoAA/wACT1z/AAzrhQj/AAXzM/8AISuFBf8AAlR7/wAM64X/AAyhSP8ACoAA/wANGZr/AAAAAAj/AaRuFP8AAAAABf8AFeuF/wAAAAD/ABTo9v8AEXrh/wAD5mb/ABWMzQj/ABMj1/8AaeuFBf8AA+Zm/wAVkez///FUe/8AEVwp///qKPb/AAAAAAj//+t1w/8AAAAABf8AAAAA////64UF//3QlHv///8R7AX//9qPXP///+Zm///cUez//+G4Uv//+WZm///ajM0I///JAo///shHrgX///r4Uv//45Hs/wATD1z//+jcKf8AHG4U/wAAAAAI/wGujM3////o9gX/AA0zM/8AAAAA/wAIuFL///WAAP///bCk///zFwoI///4Ao///9PFHwX///2rhf//8xR7///zXCn///WZmv//8uZm/wAAAAAI//4yOuH/AAAAAAX//+oR7P8AAAAA///rMzP//+6FH////AAA///qczMI///tsKT//5sXCgX///wwpP//6nMz/wAOfXH//+6Hrv8AFe4U/wAAAAAI/wH1uFL/AAAAAAX/AGbzM/8AAAAA/wBiTM3/AFIhSP8AEk9c/wBlR64I/wAM64X/AEej1wX/ABI1w/8AZRR7//+7bhT/AFIj1///mQzN////+uEIDvnM/wJiRGv/AbZFHxX//sMUe/8AAAAABf//8szN/wAAAAD///dFH/8ACoAA/wACUez/AAzo9gj/AAXwpP8AIS4UBf8AAlR7/wAM6Pb/AAyj1/8ACoKP/wANGZr/AAAAAAj/Aa3PXP8AAAAABf8AFfCk/wAAAAD/ABTPXP8AEXhS/wAD/XH/ABWPXAj/ABMj1/8Aaej2Bf8AA8zN/wAVkez///Frhf8AEV64///qKPb/AAAAAAj//+t64f8AAAAABf8AAAAA////6Pb//j7Zmv8AAAAA/wAAAAD/AAAAAAj//5kMzf8AAAAA//+dtcP//63cKf//7bCk//+a6PYI///4euH//9YZmgX////o9v8AAAAA///L3rj//tgo9v8AAAAA/wAAAAAI///+eFL///dMzf///xHs///3MzP///+64f//9y4UCP///31x///vZmb/AAHmZv//70o9/wAElwr///AFHwj/AARPXP//8Prh/wAGq4X///Go9v8ACN64///zHrgI/wAItcP///NXCv8ACtHs///0z1z/AAxcKf//9twpCP8ADLrh///2lHv/AA5Mzf//+Meu/wAPEez///shSAj/AAfuFP///XCk/wAIJmb///4XCv8ACDrh///+tcMI/wAERR////9XCv8ABEo9////gAD/AARPXP///6j2CP8ABG4U////o9f/AARuFP///5wp/wAEcKT///+9cQj/ABjAAP///o9c/wAY1Hv/AAD1w/8AGMeu/wAAAAAI/wAMjM3/AAAAAP8ADI9c/wAAAAD/AAyMzf8AAAAACP8ADbhS/wAAAAD/AA264f8AAAAA/wANuFL/AAAAAAj/AA4wpP8AAAAA/wAOLhT/AAAAAP8ADjCk/wAAAAAI/wAN8KT/AAAAAP8ADfCk/wAAAAD/AA3zM/8AAAAACP8ADP1x/wAAAAD/AA0AAP8AAAAA/wAM/XH/AAAAAAj/AAtXCv8AAAAA/wALVHv/AAAAAP8AC1cK/wAAAAAI/wAI+uH/AAAAAP8ACPhS/wAAAAD/AAj4Uv8AAAAACP8ABej2/wAAAAD/AAXj1/8AAAAA/wAF6Pb/AAAAAAj/AAIhSP8AAAAA/wACHrj/AAAAAP8AAiFI/wAAAAAI/wBm8zP/AAAAAP8AYkzN/wBSIUj/ABJMzf8AZUeuCP8ADOuF/wBHo9cF/wASTM3/AGUUe///u24U/wBSI9f//5kPXP8AAAAACP//xV64//8UAAAV///9q4X///MUe///83XD///1mZr///LMzf8AAAAACP/+7P1x/wAAAAAF///x9cP/AAAAAP//9qFI/wALa4X/AAJo9v8ADgeuCP8ABw9c/wAoDM0F/wACgAD/AA4Hrv8ADWFI/wALbhT/AA4KPf8AAAAACP8BE3rh/wAAAAAF/wANMzP/AAAAAP8ACLhS///1gAD///2wpP//8xR7CA75Xv8AO5za/wItNcMV///8Xrj//+pwpP8ADq4U///uij3/ABXuFP8AAAAACP8BO0KP/wAAAAAF///HaPb//6mXCv//xn1x//+oTM3/AAAAAP8AAAAACP//+Eo9///0R64F////QAD///+64QX//0HmZv/+3euFBf//+gzN///25mb///6zM///9U9c/wAD5mb///eMzQj/AAPmZv//93Ck/wAIczP///rj1/8ACgo9/wAAAAAI/wAALhT/AAAAAP8AABma////64X/AAAwpP8AAAAACP8Awej2/wAAAAAF/wAMuuH/AAAAAP8AC1cK/wAF8KT/AAaXCv8ACgo9CP8AZdcK/wCbWZoF/wCDGZr/AMfcKQX/AAAZmv8AABR7////5mb/AAAwpP8AABma/wAAGZoI/wCufXH/AQno9gX/AADrhf8AAWFI/wAA7hT/AAGAAP8AAMAA/wABeuEI/wAIuuH/AA1hSP8AAdma/wAPszP///pXCv8ADHMzCP//+lR7/wAMo9f///OPXP8AB4Uf///xOFL/AAAAAAj//dGAAP///oUfBf8AAEUf////5mYF///ta4X/AAAAAAX/AAAAAP8AABmaBf//63XD/wAAAAAF///qKPb/AAAAAP//6zMz///unrj///xHrv//6lmaCA75yP8C9GFe/wEEVwoV/wAAvXH/AAlMzf8AAEUf/wAJAo////9zM/8ACL1xCP///3Ck/wAJSj3///5rhf8ACNHs///9Zmb/AAhzMwj///iR7P8AHnhS///xyj3/AA/PXP//+gzN/wAFYUgI/wAaq4X/ABjMzf8AE5wp/wAgPXH/AAZo9v8AI5cKCP8AAEeu/wABrhT////PXP8AAZR7/wAA1wr/AAGrhQj/AAQuFP8AFtmaBf8AABR7/wAAAAAF/wAHVwr/AClzMwX/ABECj/8AYQAA//+/Uez/AE6Cj///nzCk/wAAAAAI//6lij3/AAAAAAX//58wpP8AAAAA//+jjM3//7F9cf//7v1x//+fFwoI///4qPb//9aR7AX/AAAZmv8AAAAABf///Bma///pJmYF/wAAMKT///5R7P///1ma///+bhT///+hSP///lHsCP//+d64///caPb/AAhFH///38KP/wAR7hT//+czMwj///hKPf//+pwp///sT1z///BmZv//7eFI///hszMI///6+uH///iPXP//+89c///4MzP///xj1///+AKPCP//+3Mz///1x67///x4Uv//9TXD///9BR////TzMwj///04Uv//9lR7///9fXH///WzM////gzN///01woI////z1z///8Ue////+j2////Qo/////mZv///xHsCP///PCk///u/XEF///7cKT//+ZCjwX////o9v8AAAAABf///TXD///wNcP///9Zmv//8MAA/wABHCn///FrhQj/AAZuFP//sTXD/wA9OFL//8W9cf8AVRwp/wAAAAAI/wFrkez/AAAAAAX/AFyhSP8AAAAA/wBY1Hv/AEUMzf8AG5cK/wBZeFII/wACaPb/AAfj1/8AAfMz/wAIFwr/AAGAAP8ACCuFCP8AA4Uf/wAT+uEF/wAEXrj/ABlcKQX/AAIKPf8AC5wp/wABMzP/AArHrv8AAHMz/wAJ8KQI//8msKT//9VFHxX///yPXP//7KuF///tmZr///BPXP//7KuF/wAAAAAI//8U2Zr/AAAAAAX//+yo9v8AAAAA///zGZr/AA+wpP8AA24U/wATVHsI/wADQo//ABKUewX/AANuFP8AE1Hs/wASY9f/AA+zM/8AE1R7/wAAAAAI/wDrKPb/AAAAAAX/ABNXCv8AAAAA/wAM6Pb///BMzf///JHs///srhQI//8LtcP/AQBzMxX/AANzM/8AE1Hs/wASY9f/AA+zM/8AE1R7/wAAAAAI/wDLwAD/AAAAAAX/ABNXCv8AAAAA/wAM0ez///Bj1////KZm///sq4UI///8j1z//+xmZgX///x4Uv//7KuF///tnCn///Bj1///7MUf/wAAAAAI//80PXH/AAAAAAX//+yuFP8AAAAA///zLhT/AA+cKf8AA1cK/wATVHsIDvnL/wDV4sr/AQf64RX/ATzrhf8AAAAABf8ADTMz/wAAAAD/AAi64f//9YAA///9rhT///MUewj///oPXP//3tR7Bf///auF///zEez///NcKf//9YKP///y5mb/AAAAAAj//lIwpP8AAAAABf//6g9c/wAAAAD//+swpP//7oeu///8Ao///+pwpAj//+zcKf//lhR7Bf///BcK///qcKT/AA6Ue///7oeu/wAV8KT/AAAAAAj/ABSFH/8AAAAABf8AAAAA/wAAGZoF/wHBJmb/AAAAAAX/AGbzM/8AAAAA/wBiSj3/AFIhSP8AEk9c/wBlFwoI/wAHhR//ACnmZgX/AAAZmv8AAAAABf8ANB64/wEn1HsF/wARkez/AGOFH///vY9c/wBQpmb//5x9cf8AAAAACP8AAC4U/wABBR8F//6W8zP/AAAAAAX//5kPXP8AAAAA//+dsKT//63euP//7bMz//+auuEI///zFHv//7hcKQX//+2zM///muj2/wBEq4X//63euP8AZvMz/wAAAo8I/wA6nCn/AOv9cRX/AAJUe/8ADOj2/wAMh67/AApo9v8ADTMz/wAAAAAI/wETBR//AAAAAAX/AA4Hrv8AAAAA/wAJYUj///SUe////ZR7///x9cMI///48KT//9f1wwX///2AAP//8fhS///ynrj///SPXP//8fhS/wAAAAAI//7shR//AAAAAAX///LMzf8AAAAA///3RR//AAqAAP8AAlHs/wAM64UIDvep/wDw8Oj/Amd64RX//5EMzf8AAAAABf//66Zm/wAAAAD//+yXCv//73XD///8Xrj//+u9cQj//+x9cf//kUAABf///HhS///reFL/AA2R7P//74zN/wAUVwr/AAAAAAj/AG7XCv8AAAAABf8AFFwp/wAAAAD/ABNo9v8AEIo9/wADoUj/ABRAAAj/ABOZmv8AbtmaBf8AA4eu/wAUcKT///JwpP8AEHMz///rqPb/AAAAAAj//8J64f/+pGj2Ff//kQ9c/wAAAAAF///rj1z/AAAAAP//7KuF///vdcP///xeuP//68AACP//7H1x//+RKPYF///8YUj//+uMzf8ADY9c///vjM3/ABRcKf8AAAAACP8AbtcK/wAAAAAF/wAUVwr/AAAAAP8AE24U/wAQjM3/AAOeuP8AFFmaCP8AE5wp/wBu1woF/wADh67/ABRZmv//8oeu/wAQcKT//+umZv8AAAAACA73p/8ApRm6/wENNcMV//+kxR//AAAAAAX//+lUe/8AAAAA///qQo///+2cKf///AAA///pVHsI///ej1z//0G1wwX///zwpP//7p64/wALgo////H4Uv8AEUeu/wAAAAAI/wA5+uH/AAAAAAX/ABMKPf8AAAAA/wASxR//AA0Zmv8AB7hS/wASfXEI/wBK+uH/ALRwpAX/AAquFP8AGeuF///wwAD/ABjPXP//5W4U/wAAAAAI/wBOa4X/AVuXChX//5Eo9v8AAAAABf//66Zm/wAAAAD//+yUe///73XD///8Xrj//+u9cQj//+x9cf//kUKPBf///GFI///rj1z/AA2o9v//76PX/wAUVwr/AAAAAAj/AG7Zmv8AAAAABf8AFFma/wAAAAD/ABNo9v8AEIo9/wADoUj/ABRCjwj/ABOcKf8AbtcKBf8AA4eu/wAUQo////JXCv8AEHCk///rpmb/AAAAAAgO+Oz/AjSM0/8CdiPXFf//mRma///PrhT//vMrhf//gcAA//9h64X//7XCjwj//+ZFH///8+uF///+rhT//9vuFP8AGMUf///yEewI/wB/wAD//7ghSP8BFlcK//9jbhT/ACbwpP//6hcKCP8ACx64///5wAD/AA3o9v8ABqFI/wACOFL/AAyMzQj/ABcj1/8Ag1HsBf8AAx64/wARnrj///eXCv8AEbMz///wZmb/AAjFHwj//9NzM/8AGRHs///Xh67/ABbKPf//21wp/wAUnCkI///5a4X/AAOzM/8AAGPX/wAJlHv/AAbXCv8AAzXDCP8ANMKP/wAYxR//ADRCj/8AGIeu/wAukez/ABXcKQj/ABGPXP8ACEAA/wAMWZr/ABAuFP8AA164/wATGZoI/wAGwo//ACZZmv8AC6uF/wBCKPb/AAe4Uv8AK8o9CP8AA0Uf/wASbhT//+064f8ADnhS///vDM3///gMzQgO+JP/Ac6g5v8CQJR7Ff/++BcK/wAAAAD/ALhCj/8AAAAA//75Fwr/AAAAAAj//+uj1/8AAAAA///slwr//+91w////HhS///rwo8I///sZmb//5EmZgX///yMzf//649c/wANeFL//++j1/8AFFma/wAAAAAI/wEIGZr/AAAAAP//R49c/wAAAAD/AQcCj/8AAAAACP8AFFcK/wAAAAD/ABNrhf8AEIzN/wADnrj/ABRAAAj/ABOeuP8AbtmaBf8AA1R7/wAUQAD///JzM/8AEIeu///ro9f/AAAAAAj//9euFP/+8hmaFf/+9+j2/wAAAAD/ALhwpP8AAAAA//74/XH/AAAAAAj//+uo9v8AAAAA///slHv//+9zM////HhS///rwo8I///sY9f//5Eo9gX///yR7P//66PX/wANeFL//++PXP8AFFcK/wAAAAAI/wA5IUj/AAAAAP8AGUUf/wAAAAD/AAo4Uv8AAAAACP8ABKuF/wAAAAD/AAGUe/8AAAAA////8zP/AAAAAAj/ABCzM/8AAAAA/wA48zP/AAAAAP8Aqi4U/wAAAAAI/wAUWZr/AAAAAP8AE2uF/wAQij3/AAOeuP8AFEKPCP8AE5wp/wBu1woF/wADcKT/ABQ9cf//8nCk/wAQjM3//+umZv8AAAAACA747P8CNtsQ/wF7lwoV//+AQAD/AEfeuP/+6aj2/wCckez//9kPXP8AFej2CP//9OFI/wAGQAD///IXCv//+V64///9yj3///NzMwj//+jUe///fK4UBf///OPX///uYUj/AAho9v//7kzN/wAPmZr///c64Qj/ACz9cf//5q4U/wAo1Hv//+kFH/8AJOj2///rOuEI/wAGI9f///yMzf///564///3FHv///mcKf///P1xCP//yt64///nDM3//8tXCv//50zN///RGZr//+n64Qj//+5wpP//98AA///zpmb//+/R7P///KFI///s5mYI///5OuH//9mmZv//9FcK//+91wr///hHrv//1DhSCP///MAA///tj1z/ABLFH///8Yeu/wAQ8zP/AAfzMwj/AGbmZv8AMFHs/wEM1Hv/AH5AAP8AnhcK/wBKPXEI/wAZuuH/AAwUe/8AAVHs/wAkEez//+c4Uv8ADe4UCA75If8BQgI9/wDTx64V//98D1z/AAAAAAX//+orhf8AAAAA///rMKT//+6euP///Bma///qij0I///pgo///3vKPQX///wZmv//6qFI/wAOlHv//+6Hrv8AFdR7/wAAAAAI/wCEB67/AAAAAAX/ABW9cf8AAAAA/wAU0ez/ABF4Uv8AA+Zm/wAVXrgI/wAWeuH/AIQ1wwX/AAPo9v8AFY9c///xaPb/ABFHrv//6iuF/wAAAAAI/wCvVHv/AelKPRX//oo1w/8AAAAABf//6iuF/wAAAAD//+sZmv//7p64///8Fwr//+qhSAj//+2Cj///m3hSBf///Bma///qoUj/AA59cf//7p64/wAV1Hv/AAAAAAj/AU41w/8AAAAABf8ADRma/wAAAAD/AAij1///9Zma///9rhT///MUewj///Oj1///vIzN/wAHzM3/AAAZmv//u3Ck/wAAAAAI//+vij3/AAAAAP//srCk///NWZr//9meuP//uWPXCP//+p64///2VHv/AAArhf//9DMz/wAFx67///ZwpAj/AAWo9v//9m4U/wAKUez///o9cf8ACwzN/wAAAAAI/wBJsKT/AAAAAP8APMKP/wAAAAD/AFBCj/8AAAAACP8AZpHs/wAAAAD/AGHwpP8AUcUf/wASfXH/AGS4Ugj/AA0XCv8AR1cKBf8AEmuF/wBkzM3//7vMzf8AUbCk//+ZhR//AAAAAAgO+Zv/AtBYGP8CXpcKFf//4ej2/wAkAAD//9OKPf8AE9R7///NXrj/AAAAAAj//sXj1/8AAAAABf//nGPX/wAAAAD//6QeuP//s0eu///uTM3//54PXAj//9CmZv/++fMzBf//9wUf///OQo//AAuZmv//0MzN/wAeD1z//9wHrgj/AB4Zmv//3AAA/wAsdcP//+wo9v8AMqZm/wAAAAAI/wE6FHv/AAAAAAX/ACzcKf8AAAAA/wAth67/ABAXCv8AJdma/wAdMKQI/wAEGZr/AAMo9v8AAoo9/wAEvXH/AABR7P8ABR64CP8AAFR7/wAFD1z///44Uv8ABMKP///8a4X/AAOXCgj//+BXCv8AH8AABf//+geu/wAF/XH///ZwpP8AAOPX///5Uez///sj1wj//+jAAP//7yFI///k5mb///a1w///5go9/wAAAAAI//7F64X/AAAAAAX//+VUe/8AAAAA///pLhT/AAm9cf//8ThS/wARsKQI///xQo//ABGmZv//+nrh/wAYHrj/AASzM/8AGiFICP8AL1Hs/wEF5mYF/wAK7hT/ADxuFP8AOtR7/wAxJmb/AD1mZv8AAAAACP8BOhwp/wAAAAAF/wAapmb/AAAAAP8AFs9c///2RR//AA7FH///7lHsCP8ADsKP///uVwr/AAWHrv//5+FI///7Sj3//+XeuAj//90Hrv//PePXBf///jXD///2DM3///dXCv//+Mo9///149f/AAAAAAj//9G4Uv8AAAAABf//+Q9c/wAAAAD///mCj/8AAz1x///7I9f/AAXj1wj///mMzf8AB9cK///9IUj/AAvMzf8AAgUf/wAKa4UI/wAYgo//AIfAAAX/AAJhSP8ADSZm///81wr/AAycKf//99wp/wAJvXEI///33rj/AAm4Uv//9Aeu/wAFlwr///NHrv8AAAAACP//K7Mz/wAAAAAF///ZYUj/AAAAAP//3vXD///kaPb///kmZv//2frhCP//3cKP//9Cij0F///9x67///OHrv8AA2Zm///zRR//AAgeuP//9kzNCP8ACCZm///2RR//AAvwpP//+qZm/wANeuH/AAAAAAj/ANNUe/8AAAAABf8AEN64/wAAAAD/ABEAAP8ABdR7/wAN8zP/AAqUewj/AAT9cf8AA8euBf8ABT1x///8kewF/wAQwo////UHrv8AEz1x///6NcP/ABOcKf8AAAAACP8AP0eu/wAAAAAF/wAmq4X/AAAAAP8AIRHs/wAbo9f/AAbcKf8AJhmaCP8AGcUf/wCOjM3/AAlPXP8ANBcK/wACT1z/AAzXCgj/AACXCv8AA0zNBf8ACQAA/wAxrhT///RmZv8ALzhS///h8KT/ACP4Ugj//vuKPf/+teFIFf//V1cK/wAAAAAF/wAabhT/AJJrhQX/AKiwpP8AAAAABQ755P//y5YF/wAQFwoV/wAER67///YMzf8ACdma///53rj/AAvMzf8AAAAACP8AqIzN/wAAAAAF/wAMczP/AAAAAP8ADKPX/wAG4Uj/AAe1w/8ACsUfCP8AGko9/wAlK4UF/wANqPb/ABUAAAX/AVHUe/8AAAAABf8AEdcK///GHCkF/wADVwr///UMzf8ACRwp///5HCn/AAsPXP8AAAAACP8An564/wAAAAAF/wAKaPb/AAAAAP8ACpma/wAGIUj/AAb1w/8ACfMzCP8ABt64/wAJ8KT/AAI64f8ADFma///8qPb/AAo4Ugj//zfFH/8CZfrhBf//8xcK/wAkyj3//90o9v///vrh/wAAAAD/AAAAAAj//+2AAP8AAAAA///v8KT/AABeuP//8VHs/wAAAAAI///7uFL/AAAUe////HXD////0ez///vrhf8AABmaCP///lR7/wAAAAD///4Mzf8AAAAA///+Uez/AAAAAAj///R64f8AAC4U///1gAD/AAAZmv//9iZm////nrgI/wAAAAD///9rhQX////R7P8AAAAA////6Pb/AAAAAP///8zN////64UI/wAAAAD/AACmZgX//9w64f///pwp///lszP///khSP//62FI///kNcMI//5qzM3//ZoKPQX///iUe///9ceu///+Cj3///OhSP8ABEUf///1/XEI/wHwK4X/AZjj1xX/ADmZmv//SZwpBf//TtHs/wAAAAAFDvnW/wAgOdz////64RX/Ag6j1/8AAAAABf8AYFcK/wAAAAD/AFwXCv8ATNR7/wARFwr/AF7Hrgj/AAsmZv8APbCkBf8AApma/wAOlwr/AAHcKf8ADWPX/wAAMKT/AAzPXAj/AABHrv8AD7Mz///9q4X/AA74Uv//+ZcK/wAPgo8I///+a4X/AAPPXP//6Zwp/wApEez///19cf///a4UCP8AG2Zm/wAZAAD/ABRCj/8AILCk/wAGgAD/ACQ9cQj/AABKPf8AAa4U////z1z/AAGUe/8AANcK/wABq4UI/wAKHrj/ADgHrgX/ABIeuP8AZOZm//+7uFL/AFHCj///mWuF/wAAAAAI//4NDM3/AAAAAAX//+ouFP8AAAAA///rLhT//+6euP///Bma///qjM0I//+PeuH//ZFPXAX///wXCv//6oo9/wAOlHv//+6euP8AFdcK////+uEI/wDbAAD/AQaXChX/AAC9cf8ABEUf/wAEMKT/AANwpP8ABFwp/wAAAAAI/wET8zP/AAAAAAX/ABOFH/8AAAAA/wAM5mb///B64f///JHs///s3CkI///8eFL//+yrhQX///yPXP//7Nwp///ta4X///B9cf//7H1x/wAAAAAI//7sDM3/AAAAAAX///uhSP8AAAAA///9Hrj/AAOHrv8AAMAA/wAERR8I/wA7R67/AUf9cRX/AADAAP8ABEUf/wAELhT/AAOHrv8ABFwp/wAAAAAI/wECNcP/AAAAAAX/ABOCj/8AAAAA/wAM6Pb///B9cf///I9c///s3CkI///8eFL//+yrhQX///yR7P//7Nwp///taPb///B64f//7H1x/wAAAAAI//79yj3/AAAAAAX///uhSP8AAAAA///9Hrj/AANzM/8AAMAA/wAEXCkIDvlF/wCnm8f/AAAAABX/AYPR7P8AAAAABf8AFdR7/wAAAAD/ABTR7P8AEV64/wAD49f/ABV4Ugj/ABMMzf8AaaFIBf8AA+PX/wAVeFL///Frhf8AEWFI///qKPb/AAAAAAj//q9Hrv8AAAAABf//8uZm/wAAAAD///dHrv8ACmPX/wACUez/AAzrhQj/ADSuFP8BIiuFBf8AAlR7/wAM0ez/AAyHrv8ACoAA/wANBR//AAAAAAj/AVC4Uv8AAAAABf8AFdR7/wAAAAD/ABTPXP8AEWFI/wAD6Pb/ABV1wwj/ABKuFP8AZzrhBf8AA+PX/wAVdcP///Frhf8AEV64///qKPb/AAAAAAj//n0cKf8AAAAABf//mbMz/wAAAAD//55Cj///rpwp///tnCn//5t1wwj//8IcKf/+r8KPBf//7Zwp//+bFHv/AERKPf//rhHs/wBmq4X/AAAAAAgO+a//ACAi7P8AAAKPFf8B1QUf/wAAAAAF/wBmlHv/AAAAAP8AYe4U/wBRxR//ABI1w/8AZMzNCP8APNwp/wFQz1wF/wAST1z/AGTmZv//u564/wBRwo///5lo9v8AAAAACP/+Kvrh/wAAAAAF///qK4X/AAAAAP//6zCk///uoUj///wZmv//6oeuCP//jzMz//2PoUgF///8GZr//+qKPf8ADnrh///unrj/ABXXCv8AAAKPCP8BBnrh/wHyAAAV/wACUez/AAzo9v8ADIzN/wAKaPb/AA0Zmv8AAAAACP8A3uZm/wAAAAAF/wANGZr/AAAAAP8ACLhS///1mZr///2wpP//8xR7CP//y09c//7coUgF///9rhT///MUe///83XD///1mZr///L64f8AAAAACP//IRwp/wAAAAAF///y5mb/AAAAAP//90Uf/wAKZmb/AAJR7P8ADOuFCA75ff8AIGB5/wAAAo8V/wJNh67/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqCj/8AAlHs/wAMz1wI/wAYnrj/AIj1wwX/AAJUe/8ADOuF///3Qo//AApmZv//8uZm/wAAAAAI//5mQo//AAAAAAX///ueuP8AAAAA///9Hrj/AAOHrv8AAMAA/wAER64I/wAMK4X/AENcKQX/AAC64f8ABEeu/wAEMKT/AAOHrv8ABF64/wAAAAAI/wFJj1z/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqAAP8AAk9c/wAM0ewI/wAV8KT/AHk9cQX/AAJUe/8ADOuF///3Qo//AApmZv//8uZm/wAAAAAI//62cKT/AAAAAAX///uj1/8AAAAA///9GZr/AAOHrv8AAMAA/wAER64I/wANAo//AEgwpAX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wGZwAD/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqAAP8AAk9c/wAM64UI/wAX49f/AIQFHwX/AAJUe/8ADM9c///3Qo//AAqCj///8uZm/wAAAAAI//2yeFL/AAAAAAX//+oo9v8AAAAA///rFwr//+6FH////Bwp///qij0I//+PY9f//ZDUewX///wwpP//6oeu/wAOlHv//+6KPf8AFeuF/wAAAo8IDvlm/wAgSXb/AAAAABX/AIQHrv8AAAAABf8AFdR7/wAAAAD/ABTPXP8AEWFI/wAD6Pb/ABV1wwj/ACerhf8A23XDBf8AAL1x/wAER67/AAQwpP8AA4eu/wAEXCn/AAAAAAj/AUjo9v8AAAAABf8ADRma/wAAAAD/AAyMzf8ACmZm/wACUez/AAzrhQj/ABXUe/8AeQ9cBf8AAlR7/wAM0ez///dFH/8ACoAA///y49f/AAAAAAj//rcXCv8AAAAABf//+6FI/wAAAAD///0euP8AA4eu/wAAvXH/AARHrgj/AA0FH/8ASBcKBf8AAMAA/wAER67/AAQuFP8AA4eu/wAEXCn/AAAAAAj/AZjo9v8AAAAABf8ADRma/wAAAAD/AAyMzf8ACmZm/wACT1z/AAzrhQj/ABfKPf8Ag9maBf8AAlR7/wAMoUj///dCj/8ACmZm///y5mb/AAAAAAj//bOXCv8AAAAABf//6iuF/wAAAAD//+suFP//7qFI///8GZr//+qKPQj//4+Ue//9kfMzBf///DCk///qh67/AA6Ue///7qFI/wAV1Hv/AAAAAAgO+dT/AyQO2P8Cu3CkFf/+A2Zm/wAAAAAF//+ZI9f/AAAAAP//nePX//+uCj3//+2wpP//muuFCP//w+PX//6zeFIF///tgo///5scKf8AREo9//+uCj3/AGarhf8AAAAACP8B6Io9///++uEF/wAAFwr/AAAAAP8AFFma/wAAAAD/AAAXCv8AAAAACP8AFdcK////5mb/ABTmZv8AEXrh/wAD5mb/ABV1wwj/AECUe/8BZZ64Bf8AA+Zm/wAVdcP///Fo9v8AEWFI///qK4X/AAAAAAj//remZv8AAAAABf//8uZm/wAAAAD///N1w///9ZcK///9q4X///MXCgj//+ouFP//hx64Bf///auF///zFHv/AAi9cf//9Zma/wANGZr/AAAAAAj/AJbMzf8AAAAABf8ABGFI/wAAAAD/AALhSP///IzN////QAD///uj1wj///O64f//vCuFBf///0Uf///7uFL///vPXP///HhS///7oUj/AAAAAAj//udo9v8AAAAABf//8uZm/wAAAAD///dFH/8ACmj2/wACUez/AAzo9gj/ADRmZv8BIkUfBf8AAlR7/wAM6Pb/AAyKPf8ACmj2/wANAo//AAAAAAj/AcpAAP8AAAAABf8AFdcK/wAAAAD/ABTR7P8AEV64/wAD49f/ABV1wwj/ABIhSP8AZIo9Bf8AA+PX/wAVeFL///GFH/8AEWFI///qHCn////64QgO+bj/AwR53P8Cu7hSFf//e/rh/wAAAAAF///qK4X/AAAAAP//6y4U///uoUj///wZmv//6oo9CP//2LMz//8mlHsF////Qo////u4Uv//+89c///8kez///uj1/8AAAAACP//AB64/wAAAAAF///7oUj/AAAAAP///R64/wADbhT/AADAAP8ABEeuCP8AJ0zN/wDZa4UF/wADz1z/ABV1w///8YAA/wARXrj//+oo9v8AAAAACP//e/1x/wAAAAAF///qKPb/AAAAAP//6y4U///uoUj///wZmv//6oo9CP//j5R7//2R8zMF///8Fwr//+qHrv8ADpR7///uoUj/ABXXCv8AAAAACP8AhAeu/wAAAAAF/wAV1wr/AAAAAP8AFM9c/wARYUj/AAPmZv8AFXXDCP8AKAzN/wDdaPYF/wAAvXH/AARHrv8ABDCk/wADh67/AARcKf8AAAAACP8A/+FI/wAAAAAF/wAEXrj/AAAAAP8AAuFI///8jM3///9AAP//+6PXCP//2AzN//8ilwoF///8HCn//+qHrv8ADpR7///uoUj/ABXXCv8AAAAACP8AhAeu/wAAAAAF/wAV0ez/AAAAAP8AFNHs/wARYUj/AAPmZv8AFXXDCP8AcGuF/wJuDM0F/wADuFL/ABV1w///8YAA/wARXrj//+oo9v8AAAAACA731f8AnbIu/wK7uFIV///qKPb/AAAAAP//6y4U///uoUj///wZmv//6oo9CP//j5R7//2R8zMF///8Fwr//+qHrv8ADpR7///uoUj/ABXXCv8AAAAACP8AhAeu/wAAAAAF/wAV1wr/AAAAAP8AFM9c/wARYUj/AAPmZv8AFXXDCP8AcG4U/wJuDM0F/wAD49f/ABV1w///8YUf/wARXrj//+oo9v8AAAAACA75I/8BY8GL/wAAAAAV/wAAAAD////o9gX/AGaR7P8AAAAA/wBh8KT/AFHFH/8AEjXD/wBk5mYI/wBWZmb/Ad5PXAX/AAPmZv8AFXXD///xa4X/ABFeuP//6ij2/wAAAAAI//97+FL/AAAAAAX//+orhf8AAAAA///rLhT//+6hSP///Bwp///qij0I//+t8zP//jnAAAX///2wpP//8y4U///zczP///WAAP//8uZm/wAAAAAI//6+hR//AAAAAAX//+ouFP8AAAAA///rLhT//+6euP///Bma///qij0I///s9cP//5ZcKQX///wXCv//6oeu/wAOlHv//+6hSP8AFdcK/wAAAAAIDvmY////t03/ACbXChX///wXCv//6oo9/wAOlHv//+6euP8AFdcK/wAAAAAI/wCEB67/AAAAAAX/ABXXCv8AAAAA/wAUz1z/ABFhSP8AA+Zm/wAVdcMI/wAKIUj/ADfuFAX/AAEHrv8ABZHs/wAC+FL/AAVMzf8ABF64/wAEK4UI/wBeeuH/AFqAAAX/AH6j1///RLCkBf8ABfCk///3R67/AAoeuP//+uPX/wALnrj/AAAAAAj/AM3Mzf8AAAAABf8ADXhS/wAAAAD/AAoKPf8AD2j2///5OFL/AAoj1wj//ygo9v8BPz1xBf///go9/wAC4Uj/AADAAP8ABEeu/wADD1z/AALhSAj/AUzo9v8BQNHsBf8ACmZm/wAKOFL///uPXP8AD24U///yhR//AAAAAAj//zI1w/8AAAAABf//9GFI/wAAAAD///QCj///+vrh///25mb///crhQj//uVCj//+75cKBf//8kAA///2D1z/AAKzM/8AEHCk/wAAAAD/AAAAAAj/ACtj1/8A8BcKBf8AA+Zm/wAVeFL///Fo9v8AEV64///qK4X/AAAAAAj//3v4Uv8AAAAABf//6iuF/wAAAAD//+suFP//7p64///8GZr//+qKPQgO+Sf/AG8i0v8ClOPXFf//j5R7//2R8zMF///8Fwr//+qHrv8ADpR7///uoUj/ABXXCv8AAAAACP8CBMUf/wAAAAAF/wAV1wr/AAAAAP8AFNHs/wARYUj/AAPmZv8AFXXDCP8AEwo9/wBpo9cF/wAD5mb/ABV1w///8WuF/wARYUj//+oo9v8AAAAACP/+vm4U/wAAAAAF///y5mb/AAAAAP//90Uf/wAKZmb/AAJR7P8ADOuFCP8AUgo9/wHGQAAF/wAEAAD/ABV1w///8YAA/wARXrj//+oo9v8AAAAACP//e/rh/wAAAAAF///qK4X/AAAAAP//6zCk///uoUj///wZmv//6oo9CA76d/8AnZiV/wK7XCkV///qK4X/AAAAAP//6y4U///unrj///wZmv//6oo9CP//j6uF//2SVHsF///8Fwr//+qHrv8ADpR7///uoUj/ABXXCv8AAAAACP8AdzXD/wAAAAAF/wAV1Hv/AAAAAP8AFNHs/wARYUj/AAPj1/8AFXXDCP8ALLMz/wD3bhQF/wBRwo///vhPXAX/AAP9cf//8kAA/wAMXCn///crhf8AD24U/wAAAAAI/wCd3Cn/AAAAAAX/AA9uFP8AAAAA/wAPmZr/AAjUe/8ACOuF/wANwAAI/wCxSj3/AQj9cQX//9MFH///B0UfBf///BcK///qh67/AA6Zmv//7qFI/wAV1Hv/AAAAAAj/AHc4Uv8AAAAABf8AFdHs/wAAAAD/ABTR7P8AEWFI/wAD5mb/ABV1wwj/AHBXCv8CbauFBf8ABAAA/wAVdcP///Fo9v8AEWFI///qKPb/AAAAAAj//2b64f8AAAAABf//8JHs/wAAAAD///BmZv//9yuF///3FHv///JAAAj//t1FH//+TA9cBf//+3Ck///5B67///UKPf8AAdwp///9lHv/AAgrhQj//4iFH/8BsOFIBf///AAA/wANwAD///Oj1/8ACNR7///wlHv/AAAAAAgO+dn/ASMvif8BiI9cFf8A13XD//6FSj0F/wAF9cP///dCj/8ACh64///649f/AAuzM/8AAAAACP8AkMUf/wAAAAAF/wAV1Hv/AAAAAP8AFNHs/wARYUj/AAPmZv8AFXXDCP8AcFcK/wJtq4UF/wADz1z/ABWPXP//8WZm/wARXrj//+orhf8AAAAACP//fOj2/wAAAAAF///qKPb/AAAAAP//6y4U///uoUj///wcKf//6oo9CP//xYzN//68YUgF///+a4X///d1w///9KZm///98zP///r9cf8AB24UCP//Ohma/wFfxR8F///6DM3/AAjR7P//9ceu/wAFBR////Rj1/8AAAAACP//WNma/wAAAAAF///qKPb/AAAAAP//6y4U///uoUj///wZmv//6oo9CP//j6uF//2SUewF///8Fwr//+qHrv8ADpcK///uo9f/ABXXCv8AAAAACP8AgxcK/wAAAAAF/wAV1wr/AAAAAP8AFNHs/wARYUj/AAPj1/8AFXMzCP8AP164/wFeeFIF/wABeuH/AAiKPf8AC24U/wACDM3/AAUHrv//+JHsCA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eD1z//649cf//7co9//+bMKQI///DI9f//q8wpAX//+3KPf//mzMz/wBEYUj//6464f8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh8KT/AFHAAP8AEjXD/wBk0ewI/wA83Cn/AVDPXAX/ABI4Uv8AZMzN//+7nCn/AFHFH///mWj2/wAAAAAI//+MQAD//hCUexX///2rhf//8xR7///zczP///WZmv//8uj2/wAAAAAI//7P+uH/AAAAAAX///LmZv8AAAAA///3RR//AApmZv8AAlHs/wAM64UI/wA0rhT/ASNhSAX/AAJR7P8ADOZm/wAMij3/AAprhf8ADRma/wAAAAAI/wEv64X/AAAAAAX/AA0cKf8AAAAA/wAIuuH///WXCv///a4U///zFwoIDvm+/wMqYr3/AgW1wxX/ABI1w/8AZOPX//+7nrj/AFGuFP//mWuF/wAAAAAI//4NJmb/AAAAAAX//+ouFP8AAAAA///rK4X//+6euP///Bma///qij0I//+PeuH//ZFmZgX///wXCv//6oeu/wAOlwr//+6hSP8AFdcK/wAAAAAI/wCD2Zr/AAAAAAX/ABXR7P8AAAAA/wAU0ez/ABFhSP8AA+Zm/wAVdcMI/wAXUez/AIEmZgX/AADAAP8ABEUf/wAELhT/AAOHrv8ABFwp/wAAAAAI/wE/uFL/AABHrgX/AGaR7P8AAAAA/wBh8KT/AFHAAP8AEjXD/wBk0ewI//9ECj3/AIPAABX//+0KPf//l0o9Bf///HhS///s8zP//+2Cj///8H1x///slHv/AAAAAAj//v3KPf8AAAAABf//+6PX/wAAAAD///0euP8AA3Ck/wAAwAD/AARcKQj/ABycKf8AnlHsBf8AAMAA/wAER67/AAQwpP8AA4eu/wAEXCn/AAAAAAj/AQIzM/8AAAAABf8AE2uF/wAAFHv/AA0AAP//8GZm///8kez//+zcKQgO+ff/AxdAuv8AtpR7Ff8APNma/wFQz1wF/wASNcP/AGTmZv//u5wp/wBRwo///5luFP8AAAAACP/+bDMz/wAAAAAF//+ZbhT/AAAAAP//nhHs//+uPXH//+3KPf//my4UCP//wyPX//6vMzMF///tyj3//5sXCv8ARGFI//+uPXH/AGaXCv8AAAAACP8BFwUf/wAAAAAF/wADPXH/AAAAAP8AAoKP///+DM3/AACmZv///R64CP8AFYzN//+h+FIF/wAC+FL///MZmv8ACxcK///3nrj/AAyXCv///ceuCP8AGQeu///7lwr/ABvPXP8AC9cK/wAXIUj/AAgUewj/ABmFH/8ACOuF/wAZHCn/AAoMzf8AGZ64/wAInrgI/wAA1wr/AABHrgX/ABW64f8AB/1x/wAN1wr/ABarhf//+3Mz/wAT49cI///0kez/ADHj1wX///9FH/8AA3Ck/wAB8KT/AAO4Uv8AA24U/wACCj0I/wA4aPb/ACBuFP8AK6uF/wA3qPb/AAuFH/8AP9R7CP//MFR7/wAYD1wV///9rhT///MUe///83Mz///1mZr///LmZv8AAAAACP/+0BcK/wAAAAAF///y49f/AAAAAP//90Uf/wAKZmb/AAJR7P8ADOuFCP8ANK4U/wEjXrgF/wACVHv/AAzo9v8ADIo9/wAKaPb/AA0Cj/8AAAAACP8BL+j2/wAAAAAF/wANHrj/AAAAAP8ACLhS///1mZr///2wpP//8xR7CA75z/8AIDxW////+uEV/wCD7hT/AAAAAAX/ABXXCv8AAAAA/wAU0ez/ABFeuP8AA+Zm/wAVdcMI/wAXUez/AIEmZgX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wCftcP/AAAwpAX/AAfj1/8AAAAA/wAGmZr///wXCv8AA0KP///5mZoI/wBLQo///20j1wX/AAi64f//7p64/wAP49f///3zM/8AL/Ck/wAAwAAI/wAcEez///+euP8AKqZm/wACJmb/AETAAP8AAAAACP8AFhwp/wAAAAD/AA2R7P8AFyFI///1IUj/ABNUewj//63FH/8AjyPXBf///dma/wADz1z/AAJUe/8ABRwp/wAEj1z/AAI9cQj/AD94Uv8AHtcK/wAyQo//ADvXCv8ADIo9/wBFNcMI/wActcP/AJ8rhQX/ABJMzf8AZOZm//+7nrj/AFHCj///mW4U/wAAAAAI//4NDM3/AAAAAAX//+ouFP8AAAAA///rK4X//+6euP///Bma///qjM0I//+PeuH//ZFPXAX///wXCv//6oo9/wAOlwr//+6euP8AFdcK/wAAAAAI/wEJFHv/AgVuFBX/AADAAP8ABEUf/wAELhT/AAOHrv8ABFwp/wAAAAAI/wECMzP/AAAAAAX/ABOFH/8AAAAA/wAM6Pb///B9cf///IzN///s3CkI///tD1z//5dKPQX///x4Uv//7PMz///tgo////B64f//7JHs/wAAAAAI//79zM3/AAAAAAX///uj1/8AAAAA///9Hrj/AANzM/8AAL1x/wAEXCkIDvmw/wHtlfD/AAAXChX/AAAAAP///+ZmBf8AFHCk/wAAAAAF/wBmkez/AAAAAP8AYfCk/wBRwAD/ABI1w/8AZNHsCP8AC8zN/wBBZmYF/wASNcP/AGTPXP//u5ma/wBRwo///5luFP8AAAAACP/+xDCk/wAAAAAF///y49f/AAAAAP//90Uf/wAKZmb/AAJR7P8ADOuFCP8AB/1x/wAsCj0F/wACUez/AAzrhf8ADIo9/wAKZmb/AA0Zmv8AAAAACP8BqzXD/wAAAAAF/wAV1wr/AAAAAP8AFNHs/wARYUj/AAPmZv8AFXXDCP8AEjXD/wBkh64F/wAD6Pb/ABWPXP//8WZm/wARYUj//+oo9v8AAAAACP/+LQeu/wAAAAAF//+ZbhT/AAAAAP//ng9c//+uQAD//+3KPf//my4UCP//8xR7//+4o9cF///tyj3//5scKf8ARGFI//+uUez/AGaXCv8AAAAACP8BO89c/wAAAAAF/wANHCn/AAAAAP8ACLhS///1mZr///2uFP//8xR7CP//+hHs///e7hQF///9q4X///MUe///83Mz///1lwr///Lo9v8AAAAACP/+SOZm/wAAAAAF///qKPb/AAAAAP//6y4U///uoUj///wZmv//6oo9CP//7PMz//+WczMF///8Fwr//+qKPf8ADpcK///uoUj/ABXXCv8AAAAACA75WP8C0/Nx/wK7uFIV//2a3rj/AAAAAAX//+oo9v8AAAAA///rLhT//+6hSP///Bma///qij0I///t4Uj//5t1wwX///wXCv//6oeu/wAOmZr//+6j1/8AFdR7/wAAAAAI/wDBEez/AAAAAAX/AAReuP8AAAAA/wAC9cP///yPXP///yuF///7oUgI//+qKPb//iUhSAX///wXCv//6oeu/wAOlHv//+6hSP8AFdcK/wAAAAAI/wCEBR//AAAAAAX/ABXUe/8AAAAA/wAU0ez/ABFhSP8AA+Zm/wAVdcMI/wBV3Cn/AdreuAX/AAC9cf8ABEeu/wAELhT/AAOHrv8ABF64/wAAAAAI/wDBFHv/AAAAAAX/ABXR7P8AAAAA/wAU0ez/ABFhSP8AA+Zm/wAVczMI/wASNcP/AGSKPQX/AAPMzf8AFXXD///xhR//ABFeuP//6i4U/wAAAAAIDvnY/wMo7C7/Ar24UhX//4AmZv8AAAAABf//6ij2/wAAAAD//+suFP//7qFI///8GZr//+qKPQj//63FH//+OOj2Bf///bCk///zFwr///NzM///9ZcK///y5mb/AAAAAAj//uwKPf8AAAAABf//8uZm/wAAAAD///dFH/8ACmj2/wACUez/AAzo9gj/AFI64f8BxxcKBf8AA+j2/wAVdcP///GAAP8AEV64///qKPb/AAAAAAj//4KUe/8AAAAABf//6iuF/wAAAAD//+srhf//7qFI///8GZr//+qKPQj//6lR7P/+IEo9Bf//7co9//+beuH/AEQZmv//rmj2/wBmNcP///+64Qj/AVceuP///yj2Bf8AADMz/wAAAAD/AAArhf8AABma/wAAMzP/AAAAAAj/ABP4Uv///+ZmBf8AZpHs////uFL/AGIhSP8AUcKP/wASNcP/AGTo9gj/AFbeuP8B4KPXBf8AA8zN/wAVXCn///Fo9v8AEV64///qLhT/AAAAAAgO+aP/AzE7fv8CuyPXFf//X4o9/wAAAAAF///vLhT/AAAAAP//7zCk///1lwr///ehSP//8GPXCP//FMAA//5J1HsF///7nrj///frhf//83hS/wACVHv///5R7P8ACTCkCP//s6FI/wGyvXEF///9TM3/AA+cKf//8uZm/wAKaPb//+8wpP8AAAAACP//X4o9/wAAAAAF///vo9f/AAAAAP//8bMz///wHrj/AAKwpP//8MAACP8APZcK//6oa4X//+4rhf8AZVwp/wBFB67//nCR7Aj/AAKzM///8GPX/wANGZr///U64f8AEOj2/wAAAAAI/wDuI9f/AAAAAAX/ABDR7P8AAAAA/wAQ/XH/AAqzM/8ACF64/wAPmZoI/wDND1z/AX/rhf//0IKP//+noUj/ALsj1/8BWhwpCP8ACBR7/wAPVHv///d1w/8AD+PX///vo9f////4UggOHASS/wS1cgL/ArsAABX//1xKPf8AAAAABf//73hS/wAAAAD//+9cKf//9d64///3czP///CrhQj//0n64f/+t4zNBf//+564///4Ao////Oo9v8AAlHs///+OFL/AAkZmgj//8KuFP8BRlHsBf///R64/wAPVHv///MAAP8ACjhS///vXrj/AAAAAAj//44Ue/8AAAAABf//72FI/wAAAAD//+9Cj///9ceu///3j1z///CR7Aj//0rrhf/+tkAABf//+564///4Ao////OmZv8AAjrh///+OuH/AAkcKQj//8FHrv8BRRmaBf///Qo9/wAPVHv///MUe/8ACiFI///vXrj/AAAAAAj//1xhSP8AAAAABf//74o9/wAAAAD///GzM///7+4U/wACyj3///DZmgj/AHiZmv/9ffhSBf8AAuFI///wkez/AA0FH///9ceu/wAQoUj/AAAAAAj/AIpwpP8AAAAABf8AEIeu/wAAAAD/ABChSP8ACiPX/wAIczP/AA864Qj/ALMj1/8BQfCkBf8ABFwp/wAH49f/AAxCj////cUf/wABxR////b9cQj/AD4o9v/+wWZmBf8AAvXD///wwo//AA0Cj///9d64/wAQij3/AAAAAAj/AIpwpP8AAAAABf8AEKFI/wAAAAD/ABC9cf8ACjhS/wAIcKT/AA9uFAj/AWCZmv8CggeuBf8ACKPX/wAPPXH///d1w/8AEBR7///vkez/AAACjwgO+Yv/AwqL+v8Cuv1xFf//PtR7/wAAAAAF///zXrj/AAAAAP//8vrh///6D1z///bMzf//9fXDCP//fzhS//9z+uEF///7ij3///sR7P//97hS/wABOFL///yo9v8ABfCkCP//sxR7/wCJyj0F///6Uez/AAoKPf//9Trh/wAF8KT///NFH/8AAAAACP//PtR7/wAAAAAF///sq4X/AAAAAP//8N64///qWZr/AAij1///8KuFCP8AopcK//7czM0F/wAEj1z///fUe////gzN///07hT///h64f//99R7CP/+5sKP//7OI9cF///x3rj///CR7P8ABz1x///qcKT/ABNrhf8AAAAACP8AwSuF/wAAAAAF/wAMo9f/AAAAAP8ADQKP/wAF8zP/AAkwpP8ACgeuCP8AjkAA/wCaszMF/wAEj1z/AATrhf8ACC4U///+5mb/AANXCv//+fMzCP8AVRwp//9nh64F/wAFj1z///X4Uv8ACuFI///6DM3/AAyj1/8AAAAACP8AwSuF/wAAAAAF/wATUez/AAAAAP8ADyPX/wAVj1z///dcKf8AD24UCP//VThS/wEx3CkF///7czP/AAguFP8AAfMz/wALD1z/AAeHrv8ACCuFCP8BC8Uf/wEjMzMF/wAOOFL/AA9Ue///+KuF/wAVpmb//+yrhf8AAAAACA75Yf8C9IDh/wK7z1wV//9Yj1z/AAAAAAX///H4Uv8AAAAA///xyj3///jCj///9rXD///0GZoI//9cwAD//y7zMwX///tuFP//+iZm///2cKT/AAF9cf///Qeu/wAHDM0I//+paPb/AM5cKQX///srhf8AC+Zm///0Y9f/AAc9cf//8g9c/wAAAAAI//9Ykez/AAAAAAX//+2uFP8AAAAA///xDM3//+xo9v8ABoKP///weFII/wCqTM3//mn4UgX/AADXCv//+PCk/wAAuuH///lPXP8AAMAA///48KQI///cCj3//zj9cQX///wUe///6oo9/wAOmZr//+6euP8AFdcK/wAAAAAI/wCEAo//AAAAAAX/ABXXCv8AAAAA/wAU0ez/ABFhSP8AA+Zm/wAVdcMI/wAj+FL/AMcCjwX/AALcKf8ABmj2/wACzM3/AAY4Uv8AAuFI/wAGaPYI/wE+Uez/AZe1wwX/AAwXCv8AD564///4MKT/ABOZmv//7Z64/////XEIDvmF/wLnvFb/ArsXChX//aRZmv8AAAAABf//6ij2/wAAAAD//+suFP//7p64///8GZr//+qKPQj//+3KPf//m3hSBf///BcK///qh67/AA6Zmv//7qFI/wAV1wr/AAAAAAj/ATBeuP8AAAAABf8AB3Ck/wAAAAD/AAGrhf//9uZm///5fXH///tZmgj//pDR7P/+3IeuBf//4uj2///rSj3//+vZmv//4T1x///6I9f//9+R7Aj//+8uFP//oxcKBf///BcK///qij3/AA6XCv//7p64/wAV1wr/AAAAAAj/AmEj1/8AAAAABf8AFdHs/wAAAAD/ABTR7P8AEWFI/wAD5mb/ABV1wwj/ABL1w/8AaS4UBf8AA+j2/wAVdcP///FmZv8AEV64///qLhT/AAAAAAj//s7FH/8AAAAABf//+Kj2/wAAAAD///5AAP8ACQKP/wAGgAD/AAS9cQj/AWsZmv8BI49cBf8AHLXD/wAUz1z/ABP1w/8AHnrh/wAF3rj/ACA9cQj/AA/64f8AWKPXBf8ABAAA/wAVXCn///FmZv8AEWFI///qK4X/AAACjwgO+Dz/AbNKNv8DHfCkFf//0IzN/wAAAAD//761w/8AABR7////B67/AAAAAAj//5luFP8AAEo9//+d4Uj//65AAP//7co9//+bFHsI///GZmb//sFPXP8APRR7/wFKq4X//53Cj//94E9cCP//7co9//+bdcP/AEQXCv//rm4U/wBmNcP///+1wwj/ACyuFP///+PX/wBG8zP///9euP8AAAAA/wAAAAAI/wAWmZr/AAAAAP8AFYUf/wAR+uH/AAQHrv8AFjCkCP8AEtR7/wBoAAAF/wAECj3/ABZKPf//8Oj2/wAR+FL//+lmZv8AAAAACP//9auF/wAAAAD//8vo9v8AAAAA///1uFL/AAAAAAj///Lo9v8AAAAA///3Qo//AApo9v8AAlHs/wAM5mYI/wAc8KT/AKA1w/8AOxcK/wFALhT/AAA64f8AAUAACP8AAk9c/wAM64X/AAyMzf8ACmPX/wANGZr/AAAAAAj/ACZXCv8AAAAA///30ez/AAAAAP8AJsUf/wAAAAAI/wAWmZr/AAAAAP8AFYUf/wAR+uH/AAQHrv8AFjCkCP8AEtcK/wBn/XEF/wAEFHv/ABZR7P//8OZm/wAR+uH//+lo9v8AAAAACA74rf8B0iQk/wAmI9cV//9OKPb/AmU64QX///fUe/8AHEAA///mFHv/ABNrhf//4p64/wAAAAAI//+Ah67/AAAAAAX//+weuP8AAAAA///xsKT//+zzM/8ABXrh///s3rgI/wCx1wr//ZrFHwX/AAgrhf//48AA/wAZ64X//+yUe/8AHV64/wAAAAAI/wB/euH/AAAAAAX/ABPeuP8AABcK/wAOUez/ABMPXP//+oUf/wATB64IDvg8/wEIST3/Ax1MzRX//9NR7P8AABwp//+5Cj3/AAChSP8AAAAA/wAAAAAI///paPb/AAAAAP//6nrh///uBR////v1w///6c9cCP//7SuF//+YAAAF///7+FL//+m1w/8ADxR7///uBR//ABaZmv8AAAAACP8AClR7/wAAAAD/ADQZmv8AAAAA/wAKR67/AAAAAAj/AA0Ue/8AAAAA/wAIvXH///WZmv///bCk///zGZoI///jDM3//1/KPf//xOj2//6/z1z////Hrv///sAACP///a4U///zFwr///NzM///9Zwp///y5mb/AAAAAAj//9mo9v8AAAAA/wAIMKT/AAAAAP//2ThS/wAAAAAI///pZmb/AAAAAP//6n1x///uBR////v1w///6c9cCP//7SuF//+YAAAF///7+FL//+m1w/8ADxR7///uB67/ABaZmv8AAAAACP8AL3Mz/wAAAAD/AEFMzf///+j2/wAA9cP/AAAAAAj/AGaR7P///7hS/wBiHrj/AFHAAP8AEjXD/wBk6PYI/wA5mZr/AT6zM///wuuF//61Uez/AGJAAP8CH7MzCP8AEij2/wBkgo///7vj1/8AUZHs//+Zz1z/AABKPQgO+Hb/AaFY9v8AAAKPFf/+INR7/wAAAAAF///rqPb/AAAAAP//7JR7///vczP///x4Uv//68KPCP//7GPX//+RJmYF///8kez//+umZv8ADXhS///vjM3/ABRXCv8AAAAACP8B3yZm/wAAAAAF/wAUXCn/AAAAAP8AE2j2/wAQjM3/AAOhSP8AFEKPCP8AE5ma/wBu1woF/wADczP/ABQ9cf//8nCk/wAQjM3//+umZv8AAAAACA75ov8CH+Yx/wJceFIV///14Uj/ABzZmv//5so9/wAHdcP///NzM/8AAAAACP//9zXD////6Pb//8DMzf8AALMz///0Vwr////Hrgj/AAAAAP8AABcKBf//4Drh///+wAD//+Gj1////YUf///oeuH//+BKPQj//pNmZv/914UfBf//7szN///oOFL/AA0wpP//4lma/wAbx67/AAAAAAj/AJewpP8AAAAABf8ADSFI/wAAAAD/AA064f8ABxR7/wAIKPb/AAtj1wj/ABfPXP8AIaZmBf8ACnhS/wAQHrgF/wEoMKT/AAAAAAX/AA64Uv//0D1xBf8AA8Uf///znCn/AAqcKf//9/1x/wAMo9f/AAAAAAj/AI+rhf8AAAAABf8AGDCk/wAAAAD/ABPFH/8AG/1x///4OuH/ABfFHwj//vBrhf8AssKPFf//dDrh/wAAAAAF/wBeT1z/AI/euAUO+Zj/AlrCH/8CgpcKFf/+PvXD/wAAAAAF///pMzP/AAAAAP//6vMz///ucKT///vrhf//6Y9cCP//mr1x//3PlwoF///7z1z//+jwpP8AD/Ck///s4Uj/ABeKPf8AAAAACP8B2fhS/wAAAAAF/wBZdcP/AAAAAP8AVbCk/wBHij3/AA/Zmv8AV/MzCP8ACsUf/wA7lwr/AANCj/8ADpcK/wAASj3/ABMHrgj/AABo9v8AF/Ck///5lHv/ABorhf//6Rma/wAdnCkI/wAYXrj/ABfR7P8AEEzN/wAdgo//AAV4Uv8AHnrhCP8AABcK/wAAnrj/AAAR7P8AAJ64/wAAFwr/AAFuFAj/AAmrhf8ANBR7Bf8AEQKP/wBeo9f//7+1w/8ATPhS//+fx67/AAAAAAj//53Ue///EpmaFf//F8o9////nrgF/wAAAAD/AAAAAP////1x/wAAEez/AAAFH/8AACj2CP8AC/XD/wBBuFIF/wAAKPb/AADuFP8AATrh/wABBR//AADwpP8AAAAACP8A6GFI/wAAAAAF/wAj3Cn/AAAAAP//8Eeu//+8euH//91j1/8AAAAACP//5pR7//8aij0V//8H0ez///+rhQX/AAAAAP8AAAAA/////XH/AAAMzf8AAAKP/wAAHrgI/wAL9cP/AEHR7AX/AAAo9v8AAOj2/wABMKT/AADzM/8AAPrh/wAAAAAI/wD4WZr/AAAAAAX/ACPXCv8AAAAA///wUez//7x64f//3WFI/wAAAAAIDvkV/wJwQl//AoMuFBX//qPMzf8AAAAABf//oUzN/wAAAAD//6UcKf//tE9c///u+uH//6LzMwj//8hMzf/+0V64Bf//96Zm///SPXH/AApcKf//1OZm/wAbHrj//9964Qj/ABseuP//331x/wAoj1z//+4XCv8ALoeu/wAAAAAI/wFdB67/AAAAAAX/ABZuFP8AAAAA/wAVgAD/ABHwpP8ABAAA/wAWD1wI/wARIUj/AF8R7AX/AAQ1w/8AFwzN///wDM3/ABMhSP//6HMz/wAAAAAI//7Q9cP/AAAAAAX///wj1/8AAAAA///8szP/AAFmZv///d64/wACjM0I///94Uj/AAKMzf///zMz/wADeuH/AACuFP8AA8o9CP8AL2Zm/wEFI9cF/wABlHv/AAimZv8ACLhS/wAHUez/AAjFH/8AAAAACP8BLweu/wAAAAAF/wAWyj3/AAAAAP8AFQzN/wARj1z/AAQUe/8AFmuFCP8AEMzN/wBc49cF/wAENcP/ABcKPf//8BHs/wATIUj//+hwpP8AAAAACA75df8CQBm+/wKEGZoV//5Z4Uj/AAAAAAX//+mR7P8AAAAA///qgo///+4PXP//+/1x///p8KQI//+aeuH//c4R7AX///vPXP//6PMz/wAP3rj//+zhSP8AF4o9/wAAAAAI/wGmHrj/AAAAAAX/AF8AAP8AAAAA/wBbBR//AEv4Uv8AENwp/wBdYUgI/wA2x67/AS8hSAX/AAhHrv8ALbXD///1o9f/ACsMzf//5OZm/wAgdcMI///k2Zr/ACCCj///124U/wAR49f//9F4Uv8AAAAACP/+rNHs//4xGZoV///94Uj/AAKHrv///zMz/wADgAD/AACrhf8AA8euCP8AL1R7/wEGQAAF/wABij3/AAimZv8ACMeu/wAHSj3/AAjR7P8AAAAACP8AyJwp/wAAAAAF/wAD3Cn/AAAAAP8AA0zN///+nCn/AAIhSP///XMzCP8AAh64///9czP/AADKPf///IUf////VHv///wzMwj//9CXCv/++cKPBf///nCk///3WZr///dHrv//+LXD///3OFL/AAAAAAj//zdj1/8AAAAABf///CPX/////XH///y1w/8AAWj2///93rj/AAKMzQgO+Uf/Aqu7B/8CgxmaFf/97W4U/wAAAAAF///ph67/AAAAAP//6nhS///uBR////v64f//6eZmCP//mqPX//3PJmYF/wAAAAD////9cQX///4FH///9NR7/wACnrj///VwpP8ABrrh///39cMI/wAGvXH///f1w/8ACf1x///7j1z/AAteuP8AAAAACP8CEpHs/wAAAAAF/wAO3Cn/AAAAAP8ADbXD/wALcKT/AAKhSP8ADpwpCP8AFij2/wB7QAAF/wABVwr/AAduFP///kKP/wAHD1z///uAAP8ABWFICP//+4AA/wAFYUj///lcKf8AAvXD///4czP/AAAAAAj//o9o9v///89cBf8ACvMz/wA8q4UF/wAAKPb/AADuFP8AATXD/wABBR//AAD1w/8AAAAACP8BKJwp/wAAAAAF/wAO2Zr/AAAAAP8ADbMz/wALbhT/AAKmZv8ADpmaCP8AE71x/wBtHrgF/wABVwr/AAduFP///kKP/wAHD1z///uAAP8ABWFICP//+4AA/wAFYUj///lcKf8AAvXD///4czP/AAAAAAj//teUe////89cBf8AC7XD/wBBAo8F/wAAKPb/AADuFP8AATXD/wABBR//AADzM/8AAAAACP8BcMUf/wAAAAAF/wAO3rj/AAAAAP8ADbMz/wALeFL/AAKhSP8ADqPXCP8AFYAA/wB20ewF/wACwo//AA84Uv//9Vma/wAM+FL///BMzf8AAAAACA75Mv8CqneV/wKCAo8V//3ubhT/AAAAAAX//+k1w/8AAAAA///q8KT//+5uFP//++uF///pkewI//+a0ez//dAmZgX/AAAAAP////rhBf///gKP///02Zr/AAKcKf//9XMz/wAGuFL///gAAAj/AAa1w///9/hS/wAJ+FL///uUe/8AC1wp/wAAAAAI/wB21Hv/AAAAAAX/ABbKPf8AAAAA/wAVDM3/ABGPXP8ABBcK/wAWbhQI/wAjtcP/AMWPXAX/AAAmZv8AAOuF/wABOFL/AAEFH/8AAPMz/wAAAAAI/wEoBR//AAAAAAX/AA7euP8AAAAA/wANtcP/AAtuFP8AAqFI/wAOmZoI/wATpmb/AGzzMwX/AAFXCv8AB2j2///+Qo//AAcKPf//+4AA/wAFY9cI///7fXH/AAVmZv//+V64/wAC+FL///hzM/8AAAAACP/+2CZm////z1wF/wALuFL/AEDuFAX/AAAo9v8AAOuF/wABNcP/AAEFH/8AAPCk/wAAAAAI/wFwB67/AAAAAAX/AA7euP8AAAAA/wANtcP/AAtuFP8AAp64/wAOmZoI/wAVaPb/AHaj1wX/AAFXCv8AB0o9///+R67/AAbzM///+4zN/wAFVwoI///7jM3/AAVXCv//+SZm/wADEez///iHrv8AAAAACA75lf8C3Prm/wKA1woV//42QAD/AAAAAAX//6DPXP8AAAAA//+kwo///7PXCv//7wzN//+iY9cI///J6Pb//tS9cQX//+6mZv//oVR7/wBATM3//7LcKf8AYEeu/wAAAAAI/wHquuH///74Uv//xZR7/wAAHCn/ABnXCv8AAAAACP8AAA9c/wAAAAD/AAAMzf8AAAAA/wAAFHv/AAAAAAj/ABZmZv8AAAAA/wAVcKT/ABHo9v8ABAKP/wAWFwoI/wA6HCn/AUHZmgX/AAIKPf8ACyPX///9a4X/AAqPXP//+U9c/wAIAo8I///5Sj3/AAgKPf//9geu/wAEbhT///SeuP8AAAAACP/+2HhS/wAAAAAF///xIUj/AAAAAP//8kzN///0kez///1euP//8Wj2CP//7FcK//+TNcMF///+q4X///iUe/8AAb1x///48KT/AAR64f//+p64CP8ABIAA///6nrj/AAaj1////Qeu/wAHjM3/AAAAAAj/AIeMzf8AADMzBf//9PXD///C6PYF////1wr///8R7P///seu///++uH///8PXP8AAAAACP//A3hS/wAAAAAF///8I9f/AAAAAP///LMz/wABZmb///3euP8AAozNCP///eFI/wACh67///8zM/8AA4AA/wAArhT/AAPMzQj/AC8mZv8BBTrhBf8AAY9c/wAIpmb/AAi9cf8AB0zN/wAIxR//AAAAAAj/AZxrhf8AAAAABf8AFmuF/wAAAAD/ABWAAP8AEfCk/wAEAAD/ABYMzQj/ABBR7P8AWnhSBf8ABDCk/wAXHrj///AUe/8AEwzN///ogo//AAAAAAgO+X7/AsL0lf8CggKPFf//iSuF/wAAAAAF///pNcP/AAAAAP//6vMz///ubhT///vrhf//6ZHsCP//3J64//88Sj0F////1wr///8XCv///s9c////DM3///8FH/8AAAAACP//GeFI////uFIF/wAjXrj/AMOwpAX/AAQcKf8AFxR7///wFwr/ABMUe///6IKP/wAAAAAI//+JLhT/AAAAAAX//+kzM/8AAAAA///q8zP//+5uFP//++uF///pkewI//+a1Hv//dAo9gX///vHrv//6OPX/wAP/XH//+zuFP8AF4KP/wAAAAAI/wB21Hv/AAAAAAX/ABbKPf8AAAAA/wAVD1z/ABGPXP8ABBR7/wAWbhQI/wAkCj3/AMdR7AX/AAAo9v8AAOj2/wABNcP/AAEFH/8AAPCk/wAAAAAI/wDmHrj/AAAzMwX//9wKPf//OLrhBf///fhS///03rj/AAKR7P//9XMz/wAGszP///f64Qj/AAa1w///9/Mz/wAJ9cP///uR7P8AC2PX/wAAAAAI/wB20ez/AAAAAAX/ABbKPf8AAAAA/wAVD1z/ABGPXP8ABBR7/wAWa4UI/wBlLhT/Ai/ZmgX/AAAAAP8AAAo9Bf8ABAeu/wAXJmb///APXP8AEwKP///ojM3/AAAAAAgO98z/ARCL5f8CggKPFf//iRcK/wAAAAAF///pMzP/AAAAAP//6vCk///ua4X///vuFP//6ZR7CP//mtR7//3QKPYF///9+FL///TcKf8AApHs///1dcP/AAawpP//9/1xCP8ABrhS///38KT/AAn1w///+5R7/wALYUj/AAAAAAj/AHbR7P8AAAAABf8AFszN/wAAAAD/ABUMzf8AEY9c/wAEFHv/ABZuFAj/AGUwpP8CL9cKBf8ABDCk/wAXHrj///AUe/8AEw9c///ogo//AAAAAAgO+Pb/Aj7wFP8CggzNFf//iSuF/wAAAAAF///pNcP/AAAAAP//6vCk///ucKT///vrhf//6ZR7CP//tiuF//5nK4UF///+cKT///dcKf//9zrh///4szP///cwpP8AAAAACP/+3quF/wAAAAAF///pMzP/AAAAAP//6vMz///ucKT///vrhf//6Y9cCP//7t64//+g7hQF///99cP///TcKf8AApR7///1czP/AAarhf//9/rhCP8ABrhS///3+FL/AAn1w///+49c/wALY9f/AAAAAAj/AU164f///+j2Bf8AXwKP/wAAAAD/AFsAAP8ATAUf/wAQ3rj/AF1uFAj/AE3Cj/8BrnrhBf8AAgo9/wALI9f///1rhf8ACoeu///5T1z/AAgFHwj///lKPf8ACAo9///2DM3/AARuFP//9Jwp/wAAAAAIDvlg/wLlq9L/AoKuFBX//0bHrv8AAAAABf//8+PX/wAAAAD///O4Uv//+tR7///2tcP///b9cQj//wIwpP//C2PXBf///+PX////6Pb////hSP///+4U////5mb////o9gj/AAAAAP8AAAKP/wAAAAD/AAAFH/8AAAAA/wAAAo8I/wAnCj3/ANgR7AX/AAQzM/8AFwo9///wD1z/ABMhSP//6HMz/wAAAAAI//+JK4X/AAAAAAX//+k1w/8AAAAA///q8KT//+5wpP//++4U///pkewI//+a5mb//dA9cQX///vMzf//6PMz/wAP8KT//+zeuP8AF4o9/wAAAAAI/wB21wr/AAAAAAX/ABbKPf8AAAAA/wAVDM3/ABGPXP8ABBR7/wAWcKQI/wAJHCn/ADJUewX/AACwpP8AA7Mz/wACB67/AAOhSP8AAweu/wAC49cI/wBPzM3/AExuFAX/AG3rhf//XWuFBf8ABozN///2YUj/AAruFP//+nrh/wAMgAD/AAAAAAj/ALk64f8AAAAABf8ACGFI/wAAAAD/AAgPXP8ABPrh/wAEHrj/AAeuFAj/AAOUe/8ABrXD////1wr/AAdrhf///CPX/wAFxR8I//891wr/AR8j1wX////64f8AABwp/wAAFHv/AACZmv8AALXD/wAAqPYI/wErqPb/ASDHrgX/AA1j1/8ADSj2///5BR//ABRrhf//7oKP/wAAAAAIDvj7/wIWskv/ALE9cRX//t6Ue/8AAAAABf///CPX/wAAAAD///yzM/8AAWZm///93rj/AAKKPQj///3hSP8AAozN////NcP/AAN64f8AAK4U/wADyj0I/wBJ0ez/AZjKPQX/AARMzf8AFxcK///wHrj/ABMcKf//6HXD/wAAAAAI//+JLhT/AAAAAAX//+k1w/8AAAAA///q8KT//+5wpP//++uF///pj1wI//+a1Hv//dArhQX///34Uv//9Nwp/wACkez///V1w/8ABrCk///3+uEI/wAGuFL///fzM/8ACfXD///7kez/AAthSP8AAAAACP8B0Rma/wAAAAAF/wAWyj3/AAAAAP8AFQ9c/wARj1z/AAQUe/8AFmuFCP8AESFI/wBfEewF/wAEMzP/ABcUe///8A9c/wATIUj//+hzM/8AAAAACA76Kv8DbuGU/wKBq4UV//92Sj3/AAAAAAX///Aj1/8AAAAA///v3Cn///bwpP//9vMz///yB64I//76T1z//neXCgX///9AAP///twp///+2Zr/AAACj////1cK/wAAFHsI////h67/AAAR7P///muF/wAAXrj///+AAP8AAaPXCP//lHCk/wGFrhQF///7o9f/AA8Hrv//8nhS/wAJszP//+9rhf8AAAAACP//dkUf/wAAAAAF///pNcP/AAAAAP//6vCk///ucKT///vrhf//6ZHsCP//muZm//3QgAAF///7zM3//+jzM/8AD/Ck///s3rj/ABePXP8AAAAACP8Aa0o9/wAAAAAF/wAWyj3/AAAAAP8AFQzN/wARj1z/AAQUe/8AFm4UCP8AI8Uf/wDGBR8F/wBCIUj//yq64QX/AARcKf//8Prh/wANh67///ZHrv8AEJR7/wAAAAAI/wCOFHv/AAAAAAX/AA/cKf8AAAAA/wAQIUj/AAkR7P8ACQzN/wAN+FII/wCPNcP/ANYKPQX//9zAAP//PRcKBf///fhS///03rj/AAKR7P//9XMz/wAGsKT///f9cQj/AAa4Uv//9/Ck/wAJ9cP///uR7P8AC2Zm/wAAAAAI/wBrR67/AAAAAAX/ABbKPf8AAAAA/wAVDM3/ABGPXP8ABBR7/wAWbhQI/wBlGZr/Ai964QX/AARHrv8AFwAA///wI9f/ABM1w///6Fwp/wAAAAAIDvma/wLe/2n/AoHCjxX//4oFH/8AAAAABf//6TMz/wAAAAD//+rzM///7nCk///764X//+mPXAj//8trhf/+3MUfBf///8AA///+uuH///8XCv///4o9////R67////cKQj///+Hrv///+Zm///+aPb////PXP///yj2/wABOFII//9Nnrj/AT0AAAX///mAAP8ACaPX///1DM3/AAWHrv//81wp/wAAAAAI//9plHv/AAAAAAX//+kzM/8AAAAA///q8zP//+5wpP//++uF///pj1wI//+a5mb//dB9cQX///vKPf//6OFI/wAQDM3//+z1w/8AF3hS/wAAAAAI/wB1+FL/AAAAAAX/ABbKPf8AAAAA/wAVD1z/ABGPXP8ABBR7/wAWa4UI/wA5B67/ATtrhQX/AAAAAP8AAAo9Bf8AACuF/wAA+uH/AACZmv8AAJma/wABB67/AAA4Ugj/AAB64f8AABcK/wABoUj/AAA4Uv8AAN64///+wAAI/wDCK4X//qq64QX/AAaPXP//9mFI/wAK9cP///p9cf8ADIo9/wAAAAAI/wCCR67/AAAAAAX/ABbMzf8AAAAA/wAVDM3/ABGPXP8ABBR7/wAWcKQI/wBlGZr/Ai+HrgX/AAQcKf8AFyZm///wCj3/ABMXCv//6Hrh/wAAAAAIDvm1/wJ/pMf/AoQEcRX//pStKP8AAAAABf//oQCm/wAAAAD//6T8O///tAWK///vIB3//6Kewgj//8k7/P/+0N7xBf//7xBu//+iSg7/AD9klv//sivU/wBhDmT/AAAAAAj/AWtS2P8AAAAABf8AXv9a/wAAAAD/AFsDxf8AS/p2/wAQ3+P/AF1hPgj/ADbEBP8BLyEPBf8AEOlM/wBdrIn//8CuPf8ATd2W//+e5Q//AAAAAAj//mGDeP/+OulhFf8AL2m3/wEGP3UF/wABi0n/AAim2P8ACMY3/wAHSp7/AAjSw/8AAAAACP8BEYKE/wAAAAAF/wAD3DX/AAAAAP8AA08K///+lzn/AAIh3v///XN4CP8AAiHe///9dpv/AADIx////IHo////U3X///w2nQj//9CvYv/++cOuBf///m5x///3WSj///c5yf//+LI////3MGD/AAAAAAj//u5hP/8AAAAABf///CPL/wAAAAD///yw9v8AAWWj///93iL/AAKMiAj///3kaP8AAoyI////NBb/AAN+GP8AAK+u/wADyWMIDvmA/wJar/b/AoKCjxX//j8Hrv8AAAAABf//6ZR7/wAAAAD//+qCj///7g9c///7+uH//+nwpAj//5q9cf/9z6j2Bf//+89c///o5mb/AA/4Uv//7OuF/wAXhR//AAAAAAj/AHarhf8AAAAABf8AFso9/wAAAAD/ABUMzf8AEY9c/wAEEez/ABZuFAj/ABT9cf8AdEUfBf8AACuF/wAA7hT/AAE4Uv8AAQUf/wAA8KT/AAAAAAj/AR+9cf8AAEAABf8AXwAA/wAAAAD/AFsCj/8AS/rh/wAQ4Uj/AF1hSAj/ABnUe/8Ajyj2Bf8AERHs/wBelHv//7+9cf8ATPXD//+fsKT/AAAAAAj//8BwpP//Pg9cFf//7vXD//+hx64F///9Uez///GeuP//8frh///0Sj3///Fo9v8AAAAACP//F8zN////z1wF/wAZxR//AI6KPQX/AAAmZv8AAOuF/wABOuH/AAECj/8AAPCk/wAAAAAI/wDoZmb/AAAAAAX/AAbKPf8AAFma/wAFczP///1AAP8AA8KP///7h64I/wADx67///uFH/8AAW4U///56Pb///7Ue///+XhSCA75tf8Cf8Ji/wKEGZoV//6UlHv/AAAAAAX//6EFH/8AAAAA//+k+uH//7QFH///7yFI//+inrgI///JOFL//tDeuAX///fAAP//0keu/wAKaPb//9TwpP8AGyFI///fij0I/wAbI9f//9+FH/8AKI9c///uHCn/AC6FH/8AAAAACP8A+uuF/wAAaPYF/wATY9f//6tZmgX/AAIMzf//9zhS/wAFUez///ieuP8AB5R7///7YUgI/wAMzM3///g4Uv8AEvhS/wAAWZr/AA4Zmv8AA24UCP8AEaPX/wAET1z/ABFUe/8ABYzN/wAQ2Zr/AAa9cQj/ABIPXP8ABzrh/wASJmb/AAbAAP8AEk9c/wAGuuEI/wAA49f/AABUe/8AAOZm/wAAVHv/AADj1/8AAFR7CP8AFkeu/wAIMKT/AA5Cj/8AF5ma///7QAD/ABTR7Aj///W64f8ALMzNBf////Mz/wAAQAD/AABPXP8AANcK/wABB67/AACj1wj/ADZuFP8AH1Hs/wAmpmb/ADSrhf8ACkeu/wA464UI/wA2x67/AS8hSAX/ABEKPf8AXqFI//+/rhT/AE0Cj///n71x/wAAAAAI//5hlwr//jro9hX/AC9o9v8BBj1xBf8AAY9c/wAIpmb/AAi9cf8AB0zN/wAIxR//AAAAAAj/ARGCj/8AAAAABf8AA9wp/wAAAAD/AANPXP///pcK/wACIUj///11wwj/AAIhSP///XXD/wAAyj3///yCj////1R7///8NcMI///QqPb//vnAAAX///5zM///91wp///3OuH///izM///9yuF/wAAAAAI//7ufXH/AAAAAAX///wj1/8AAAAA///8rhT/AAFo9v///d64/wACh64I///94Uj/AAKMzf///zMz/wADgAD/AACwpP8AA8euCA75kv8CWsRw/wKClwoV//4+9cP/AAAAAAX//+mR7P8AAAAA///qgo///+4PXP//+/1x///p8KQI//+auuH//c+XCgX///vPXP//6OZm/wAP+FL//+zrhf8AF4Uf/wAAAAAI/wB2vXH/AAAAAAX/ABbHrv8AAAAA/wAVDM3/ABGPXP8ABBma/wAWbhQI/wAVAAD/AHRHrgX/AAAo9v8AAOj2/wABOuH/AAEHrv8AAO4U/wAAAAAI/wCPuuH/AAArhQX/AATFH/8AAAAA/wAD0ez///3Ue/8AAej2///8QAAI/wBC3Cn//3wj1wX/AAihSP//7tR7/wAOwo////zcKf8AIc9c/wAAAAAI/wA2PXH/AAAAAP8AFXrh/wABuFL/AD9j1/8AAAAACP8AC4o9/wAAAAD/AApR7P8ABdma/wAFuuH/AAnCjwj/AAW4Uv8ACceu/wAAB67/AAvcKf//+lcK/wAKFHsI//+264X/AIBUewX/AAAAAP8AAEeu/wAAcKT/AADo9v8AARma/wAAij0I/wA88KT/AB2cKf8ALNR7/wA41wr/AAs64f8APd64CP8AGdR7/wCPQAAF/wARJmb/AF6Zmv//v7rh/wBNBR///5+zM/8AAAAACP//wHMz//8+JmYV///u8zP//6HKPQX///1R7P//8Zwp///x+uH///RHrv//8WuF/wAAAAAI//8Xyj3///+euAX/AAAAAP8AAAAA////+uH/AAAUe/8AAAeu/wAAKPYI/wAZwo//AI564QX/AAArhf8AAO4U/wABMzP/AAEFH/8AAPCk/wAAAAAI/wDoZmb/AAAAAAX/AAaj1/8AAAAA/wAFtcP///2KPf8AA71x///7h64I/wADvXH///uKPf8AAWj2///58KT///7R7P//+XrhCA75dP8CrxD+/wKBzM0V//5buFL/AAAAAAX//6EAAP8AAAAA//+k+uH//7QFH///7yPX//+inrgI///0YUj//7/KPQX///fCj///0kzN/wAKYUj//9T1w/8AGxma///fkewI/wAbJmb//9+FH/8AKJHs///uHrj/AC6Mzf8AAAAACP8BHDhS/wAAAAAF/wAD3Cn/AAAAAP8AA0zN///+mZr/AAIj1////XMzCP8AAh64///9czP/AADHrv///IKP////VHv///wzMwj///qmZv//4j1xBf///nCk///3Vwr///c4Uv//+LMz///3MKT/AAAAAAj//nTUe/8AAAAABf//6TCk/wAAAAD//+rzM///7m4U///77hT//+mR7Aj//+7cKf//oQeuBf//+8zN///o5mb/ABAAAP//7OuF/wAXgAD/AAAAAAj/Aa7mZv///+uFBf8AXv1x/wAAAAD/AFsFH/8AS/hS/wAQ3rj/AF1hSAj/AAqeuP8AOt64Bf8ACD1x/wAtq4X///WcKf8AKwUf///k49f/ACBzMwj//+TZmv8AIIAA///XbhT/ABHj1///0XhS/wAAAAAI//7jxR//AAAAAAX///wj1/8AAAAA///8sKT/AAFmZv///eFI/wACij0I///93rj/AAKMzf///zhS/wADeuH/AACrhf8AA8o9CP8ABzCk/wAno9cF/wABjM3/AAio9v8ACMUf/wAHSj3/AAjUe/8AAAAACP8BgHrh/wAAAAAF/wAWz1z/AAAAAP8AFQzN/wARkez/AAQR7P8AFmj2CP8AEGZm/wBaeuEF/wAELhT/ABc64f//7/rh/wATDM3//+iFH/8AAAAACA75I/8ClHD2/wKCAo8V//3YLhT/AAAAAAX//+k4Uv8AAAAA///q7hT//+5uFP//++uF///pkewI///vszP//6WHrgX///364f//9Nwp/wACj1z///V4Uv8ABrCk///3+uEI/wAGuFL///fzM/8ACfXD///7j1z/AAtmZv8AAAAACP8ArZHs/wAAMzMF//+ywAD//lSeuAX///364f//9Nwp/wACj1z///VzM/8ABrCk///3/XEI/wAGtcP///fwpP8ACfhS///7lHv/AAthSP8AAAAACP8AdtHs/wAAAAAF/wAWx67/AAAAAP8AFQ9c/wARj1z/AAQXCv8AFm4UCP8ATUKP/wGra4UF/wAALhT/AADwpP8AATXD/wABAo//AADwpP8AAAAACP8ArcUf/wAAAAAF/wAWzM3/AAAAAP8AFQzN/wARj1z/AAQR7P8AFm4UCP8AEGPX/wBaeuEF/wAAAAD/AAAFHwX/AAQeuP8AFyuF///wAAD/ABL9cf//6JcK/wAAAAAIDvmZ/wLivef/AoPXChX//4zzM/8AAAAABf//6TCk/wAAAAD//+rzM///7m4U///77hT//+mR7Aj//7X9cf/+Zm4UBf///nMz///3WZr///c4Uv//+LMz///3LhT/AAAAAAj//wej1/8AAAAABf///CZm/wAAAAD///yzM/8AAWPX///93rj/AAKMzQj///3euP8AAozN////MzP/AAN9cf8AAKuF/wADzM0I/wBKAo//AZmPXAX/AAQzM/8AFwzN///wIUj/ABMhSP//6HMz/wAAAAAI//+PHCn/AAAAAAX//+mXCv8AAAAA///qgAD//+4PXP//+/rh///p8KQI//+yAAD//lBHrgX//+8XCv//opcK/wA/DM3//7JMzf8AYMKP////vXEI/wE01Hv///89cQX/AAE1w/8AABR7Bf8AEUKP////64UF/wAAKPb/AAAAAP8AACj2/wAAAAD/AAAo9v8AAAAACP8AXuZm/wAAAAD/AFrPXP8AS89c/wAQ3rj/AF1hSAj/AE4uFP8BsJHsBf8AAAAA/wAACj0F/wAEHCn/ABb4Uv//8AzN/wATFHv//+h4Uv8AAAAACA75aP8C6P3c/wKBQo8V//9vlwr/AAAAAAX//+61w/8AAAAA///uoUj///VKPf//93hS///wEewI//8sRR///nWj1wX///9XCv///seu///+1Hv////o9v///yj2/wAAI9cI////eFL/AAAUe////kAA/wAAbhT///+mZv8AAej2CP//u0eu/wGHQo8F///9DM3/ABEKPf//8ceu/wALdcP//+3FH/8AAAAACP//b5cK/wAAAAAF///toUj/AAAAAP//8Ao9///uY9f/AAMhSP//7mFICP8AEOuF//+ho9cF/wAerhT//1UMzf8AAAAA/wAAAAD/ACHKPf//PFHsCP8AFBwp//+Lij0F/wAC8KT//+8FH/8ADpma///0Jmb/ABHzM/8AAAAACP8A1lHs/wAAAAAF/wARUez/AAAAAP8AEXCk/wAKzM3/AAieuP8AEBcKCP8AN0KP/wBneuEF/wBr1Hv/AMno9v8AAAAA/wAAAAD/AGTCj/8AulcKCP8ALlma/wBVwAAF/wAACj3/AAAMzQX/AASZmv8ACLhS/wAADM3/AAmwpP//+3XD/wAHij0I///7tcP/AAcR7P//+Hrh/wAED1z///chSP8AAAAACA76xP8EWt7C/wJ1+uEV///73Cn/AAccKf//+Drh/wAEPXH///cmZv8AAAAACP//bKj2/wAAAAAF///uwo//AAAAAP//7yj2///1x67///cuFP//8Cj2CP//XCuF//7YXrgF////Uez///7Mzf///twp////6Pb///84Uv8AAB64CP///3hS/wAAFHv///5AAP8AAG4U////nrj/AAHuFAj//8jR7P8BJa4UBf///Nma/wAQvXH///HR7P8AC0AA///uCj3/AAAAAAj//5l4Uv8AAAAABf//7uZm/wAAAAD//+61w///9XMz///3Zmb///BKPQj//10FH//+1zhSBf///0o9///+szP///6zM/////1x////WZr/AAAeuAj///964f8AABcK///+Sj3/AABmZv///6FI/wAB64UI///Hj1z/ASSXCgX///zCj/8AEK4U///x1wr/AAszM///7h64/wAAAAAI//9suuH/AAAAAAX///bo9v8AAAAA///23rj///uR7P//+c9c///4jM0I///6OFL///kPXP///Yeu///3czP/AAF64f//+AKPCP8AbIUf//2+LhQF/wADI9f//+8zM/8ADjCk///0tcP/ABH64f8AAAAACP8AfJcK/wAAAAAF/wAQ+uH/AAAAAP8AETXD/wAKcKT/AAicKf8AD4o9CP8AoT1x/wEhwo8F/wAArhT/AAFAAP8AATrh/wAABR//AAC1w////+PXCP8AAIAA////64X/AAGwpP///5R7/wAAXCn///4hSAj/ADfwpP/+4UUfBf8AA0AA///vYUj/AA4rhf//9NcK/wAR3Cn/AAAAAAj/AHyXCv8AAAAABf8AER64/wAAAAD/ABFPXP8ACozN/wAIlwr/AA+1wwj/AT1Ue/8CQco9Bf8ABN64/wAIpmb/AABFH/8ACbCk///7j1z/AAecKQgO+VX/AsfjAv8CgUo9Ff//UiPX/wAAAAAF///y8KT/AAAAAP//8pR7///54Uj///aZmv//9cKPCP//jA9c//+B8zMF////T1z///89cf///wzN/////XH///+Hrv8AAAzNCP///vXD/wAAHCn///8Ue/8AAJwp////gAD/AADj1wj//7rCj/8AfAeuBf//+c9c/wAK9cP///QwpP8ABoeu///yaPb/AAAAAAj//1Ij1/8AAAAABf//9Oj2/wAAAAD///VzM///+b1x///6Hrj///XuFAj///r64f//92Zm////nCn///ZAAP8ABFcK///4TM0I/wCSUez//vnuFAX/AALUe///+uuF///+kez///jzM///+wKP///6mZoI//8C4Uj//uyzMwX///fwpP//9zCk///9nCn///SMzf8ABD1x///2YUgI/wADxR////dzM/8ACDrh///649f/AAoFH/8AAAAACP8Ardwp/wAAAAAF/wANDM3/AAAAAP8ADWuF/wAGHrj/AAlj1/8ACj1xCP8AgAUf/wCLNcMF/wAAx67/AADXCv8AAP1x/wAAAAD/AAB64f////MzCP8AAHhS////8KT/AAEuFP///7rh/wAAuFL///6zMwj/AEyR7P//dso9Bf8ABhwp///1BR//AAvKPf//+XCk/wANo9f/AAAAAAj/AK3Zmv8AAAAABf8ACxR7/wAAAAD/AAqMzf8ABj1x/wAF4Uj/AAoKPQj/AAUHrv8ACJcK/wAAZmb/AAnFH///+6Zm/wAHwAAI//9mTM3/ARNHrgX///04Uv8ABQAA/wABfXH/AAc1w/8ABOZm/wAFVwoI/wDxAAD/AQYPXAX/AAgUe/8ACL1x/wACaPb/AAtrhf//+8o9/wAJqPYI///8QAD/AAiZmv//98eu/wAFI9f///X64f8AAAAACA75K/8Cw5c9/wJYhR8V/wAOD1z/ABIrhf//9fCk/wAXZmb//+pwpP8AAAAACP//aUzN/wAAAAAF///xY9f/AAAAAP//8ZHs///4q4X///ZwpP//88AACP//bRR7//9D2ZoF////QAD///8PXP///uj2/////XH///94Uv8AABR7CP///5Hs/wAAEez///6Mzf8AAEzN////WZr/AAGHrgj//7IUe/8Auaj2Bf//+rrh/wAM/XH///NcKf8ACA9c///w5mb/AAAAAAj//2lR7P8AAAAABf//9auF/wAAAAD///XR7P//+l64///5+uH///bmZgj///qZmv//9+PX///+1wr///bAAP8AA1wp///3+uEI/wCY7hT//pNhSAX/AACuFP//+keu/wAAmZr///qFH/8AAJma///6R64I///fz1z//03CjwX///vHrv//6Oj2/wAP+uH//+zo9v8AF4eu/wAAAAAI/wB20ez/AAAAAAX/ABbHrv8AAAAA/wAVDM3/ABGPXP8ABBma/wAWbhQI/wAgOuH/ALJhSAX/AAcUe/8AD8o9Bf8BHgeu/wFuWZoFDvlP/wKnxJj/AoFuFBX//eC1w/8AAAAABf//6TMz/wAAAAD//+rwpP//7m4U///78KT//+mUewj//++Zmv//pYeuBf//+89c///o5mb/AA/9cf//7O4U/wAXgAD/AAAAAAj/ARHPXP8AAGFIBf8AAAo9////2Zr////o9v///z1x///+uuH///8Uewj//rXHrv/++d64Bf//5H1x///sY9f//+0Hrv//4xHs///6bhT//+Ej1wj///DZmv//rF64Bf//+89c///o8zP/AA/zM///7N64/wAXj1z/AAAAAAj/AiQ4Uv8AAAAABf8AFseu/wAAAAD/ABUMzf8AEY9c/wAEFHv/ABZwpAj/ABEPXP8AXqPXBf8ABDMz/wAXHrj///ACj/8AEw9c///ogAD/AAAAAAj//u164f///5wpBf////hS/wAAJmb/AAAR7P8AAMUf/wABRR//AADwpAj/AUaMzf8BBjhSBf8AGzMz/wATtcP/ABLFH/8AHM9c/wAFjM3/AB6Hrgj/AA5j1/8AT8UfBf8ABEAA/wAW6Pb///AXCv8AEy4U///obhT/AAAAAAgO+HD/AegdEP8DHfCkFf//0Io9/wAAAAD//76euP8AABR7////B67/AAAAAAj//5luFP8AAEo9//+d4Uj//65AAP//7co9//+bFHsI///8mZr//+04Uv///QUf///vfXH///1hSP//8WuFCP//+uFI///jmZr///QMzf//5U9c///uPXH//+k9cQj//7xo9v//qWuFBf//+lcK///5TM3///1uFP//9zrh/wAC0ez///gFHwj/AAAcKf///6uF/wAABR////+euP8AACFI////o9cI/wAfz1z//7QmZgX/AA1Mzf//4Eeu/wAD3Cn//90zM///+eZm///eJmYI///58KT//95o9v//+Qeu///ZY9f///f1w///04KPCP//7co9//+beFL/AEQZmv//rm4U/wBmMzP///+1wwj/ACyuFP///+PX/wBG9cP///9euP8AAAAA/wAAAAAI/wAWeFL/AAAAAP8AFa4U/wASGZr/AAQCj/8AFh64CP8AAAAA/wAAAAD/ABLHrv8AZ7XD/wAADM3/AAA64Qj/AALMzf8AD2j2///2Eez/AA89cf//8e4U/wAGY9cI///+aPb/AAC4Uv///mPX/wAAj1z///5euP8AAHCkCP//+U9c/wAB1Hv///kmZv///64U///464X/AAAAAAj///ReuP8AAAAA///0XCn/AAAAAP//9F64/wAAAAAI///o9cP/AAAAAP//7pma/wAU6Pb/AAQXCv8AFquFCP8ABY9c/wAez1z/AAT64f8AG5Hs/wAEczP/ABi4Ugj/AATFH/8AGnCk///9Ao//ABszM///9ZcK/wAYyj0I///wpmb/ACSXCv//6xHs/wAx5mb/AAAAAP8AAAAACP///9wp/wAAWZr////9cf8AAGFI////49f/AABXCgj///0uFP8AB/XD/wACj1z/AAjKPf8ABaj2/wAGszMI/wBJbhT/AF4KPQX/AA3zM/8AEdwp/wAJXCn/ABTj1/8ABAKP/wAWSj0I/wABDM3/AAXcKf8AAR64/wAGMzP/AAEwpP8ABpHsCP8AA/Ck/wAV3Cn/ABLzM/8AEAUf/wAWNcP/AAArhQj/ABjo9v8AAC4U/wAb2Zr/AAA4Uv8AAAAA/wAAAAAI/wAWfXH/AAAAAP8AFaj2/wASGZr/AAQCj/8AFh64CP8AEtcK/wBn8zMF/wAECj3/ABYmZv//8PCk/wASIUj//+l9cf8AAAAACA731/8BNyy6/wMtszMV//98dcP/AAAAAAX//+pFH/8AAAAA///rR67//+6zM////B64///qo9cI///9eFL///IPXP//1go9//8ZT1z//5KPXP/9on1xCP///Bwp///qoUj/AA6FH///7rCk/wAVwo//AAAAAAj/AINzM/8AAAAABf8AFb1x/wAAAAD/ABS4Uv8AEU9c/wAD49f/ABVeuAj/AARKPf8AF71x/wCMYUj/AwdMzf8ACT1x/wAzGZoI/wAD3Cn/ABVcKf//8ZR7/wARTM3//+pCj/8AAAAACA74cf8Bw2YU/wGJFHsV////49f/AABUe/////1x/wAAYUj////cKf8AAFwpCP//4DCk/wBL3CkF///ysKT/AB+1w////CZm/wAizM3/AAYcKf8AIdmaCP8ABgzN/wAhlwr///kMzf//3nhS/wAICj3/ACx9cQj/ABI1w/8AZIeu//+75mb/AFGR7P//mczN/wAASj0I///TUez/AAAcKf//uQzN/wAAoUj/AAAAAP8AAAAACP//6YUf/wAAAAD//+pR7P//7eZm///8AAD//+nhSAj/AAAAAP8AAAAA///tOFL//5hcKf////Ck////szMI///+MzP///YFH/8AAlwp///1nrj/AAaeuP//+DrhCP8ABMo9///6YUj/AAaPXP///KPX/wAHZmb///4MzQj/ABGo9v//+164/wAWj1z/AANmZv8AD2PX/wAAAAAI/wAXCj3/AAAAAP8AEWZm///rGZr///vo9v//6VR7CP//+nCk///hMKT/AAjuFP8ALJHs///7jM3//+dHrgj///s64f//5Y9c/wAC/XH//+TMzf8ACmj2///nNcMI/wAPWZr//9to9v8AFO4U///OGZr/AAAAAP8AAAAACP8AACPX////o9f/AAACj////564/wAAHCn///+rhQj/AALR7P//+Ao9///9cKT///c1w///+lcK///5TM0I//+2kez//6H1wwX///IMzf//7iPX///ouuH//6L4Uv//+/rh///pszMI///+8zP///omZv///uFI///5zM3///7PXP//+W4UCP///A9c///qIUj//+0Mzf//7/1x///px67////Uewj//+cZmv///89c///kJmb////Hrv8AAAAA/wAAAAAI///pgo//AAAAAP//6lR7///t5mb///wAAP//6eFICP//7Sj2//+YD1wF///8AAD//+ncKf8ADwo9///t3rj/ABaFH/8AAAAACP8AL3XD/wAAAAD/AEFhSP///+uF/wAA9cP/AAAAAAj/AGaR7P///7XD/wBiIUj/AFHAAP8AEjXD/wBk64UI/wADY9f/ABLFH/8AEOPX/wBYq4X/AAKhSP8ADpHsCP8ABSFI/wAcZmb/AAvwpP8AGrCk/wARwo//ABbCjwj/AEOZmv8AVpR7Bf8ABaj2/wAGszP/AAKPXP8ACMeu///9LhT/AAf4UggO+FEO98f/AMvKuf8BBA9cFf//fBHs/wAAAAAF///qKPb/AAAAAP//6zCk///uh67///wXCv//6p64CP//vwzN//6ZXCkF///8MKT//+qhSP8ADoAA///unrj/ABXrhf8AAAAACP8Ag/Mz/wAAAAAF/wAVvXH/AAAAAP8AFOPX/wARYUj/AAPrhf8AFV64CP8AQNma/wFmo9cF/wAD5mb/ABVhSP//8WuF/wAReFL//+oo9v8AAAAACP8ALnXD/wEG7hQV//97+uH/AAAAAAX//+pCj/8AAAAA///rFwr//+6KPf///DCk///qoUgI///phR///3vHrgX///wZmv//6nMz/wAOlHv//+64Uv8AFdR7/wAAAAAI/wCD8KT/AAAAAAX/ABXXCv8AAAAA/wAUz1z/ABFhSP8AA+j2/wAVczMI/wAWeuH/AIQ4UgX/AAPj1/8AFV64///xa4X/ABF1w///6ij2/wAAAAAIDvkk/wJ0Ahf/Ap+hSBX//2xKPf8AAAAABf8ACFR7/wAuuuEF/wABoUj/AAkwpP//+aj2/wAHjM3///ao9v////hSCP//0L1x////2ZoF///28zP////1w///96Zm///4/XH///5o9v//9xcKCP//949c///QrhQF//+H5mb/AAAAAAX//6FMzf8AAAAA//+lHCn//7RPXP//7vhS//+i8zMI///IT1z//tFeuAX///emZv//0j1x/wAKXCn//9TmZv8AGx64///feuEI/wAbHrj//999cf8AKI9c///uGZr/AC6Hrv8AAAAACP8AeEo9/wAAAAAF///3q4X//9FFHwX///8zM///+5R7/wABCj3///vMzf8AAquF///81HsI/wACsKT///zPXP8AA/XD///+QAD/AASFH/8AAAeuCP8ALzXD/wAAKPYF/wAJD1z/AAAHrv8ACFma/wAHAAD/AAGXCv8ACOuFCP8ACGuF/wAvVHsF/wCUXCn/AAAAAAX/ABZuFP8AAAAA/wAVfXH/ABHwpP8ABAKP/wAWD1wI/wARIUj/AF8R7AX/AAQ1w/8AFwzN///wDM3/ABMhSP//6HMz/wAAAAAI//7Q+FL/AAAAAAX///wj1/8AAAAA///8szP/AAFmZv///d64/wACij0I///94Uj/AAKMzf///zMz/wADeuH/AACuFP8AA8o9CP8AL2Zm/wEFJmYF/wABlHv/AAimZv8ACLhS/wAHT1z/AAjFH/8AAAAACP8BLwo9/wAAAAAF/wAWyj3/AAAAAP8AFQ9c/wARj1z/AAQUe/8AFm4UCP8AEMzN/wBc49cF/wAEMzP/ABcCj///8A9c/wATIUj//+hzM/8AAAAACA75Uv8CfdSF/wK4qPYV//8FUez/AAAAAAX//5luFP8AAAAA//+eEez//6464f//7ceu//+bMzMI///zFHv//7ij1wX///8Ue///+uj2////czP///sAAP///4Uf///7B64I///v+FL/AAAAAP//7v1x/wAAAAD//+2hSP8AAAAACP//7Bwp/wAAAAD//+0PXP//8C4U///8czP//+xzMwj//+6j1///n+PXBf///HMz///sczP/AA1Hrv//8C4U/wAT49f/AAAAAAj/ADgR7P////1xBf8AAtwp///78KT/AAFHrv//+rhS///+8zP///oo9gj///gCj///0/MzBf///a4U///zFwr///NzM///9ZcK///y5mb/AAAAAAj///HZmv8AAAAA///xQAD/AAAAAP//8IAA/wAAAAAI///9pmb/AAAAAAX//+oo9v8AAAAA///rMKT//+6hSP///BcK///qij0I///tyj3//5t1wwX///wcKf//6nMz/wAOlHv//+6euP8AFdcK/wAAAAAI/wA8gAD/AAAAAP//txwp/wAAFwr/AjYCj////+j2CP8AFT1x/wAAAAD/ABQ9cf8AEOZm/wADzM3/ABTeuAj/ABKHrv8AZsAABf8AA8zN/wAU4Uj///HPXP8AEOZm///qwo//AAAAAAj//yaUe/8AAAAA/wBbMzP/AAAAAP//ZKuF/wAAAAAI/wACa4X/AAvKPf8ACtHs/wA6uuH/AAGPXP8AC/rhCP8Af5R7////+uEF/wAT49f/AAAAAP8AEvCk/wAP0ez/AAOPXP8AE4o9CP8AEVcK/wBgMzMF/wADjM3/ABOMzf//8rhS/wAP0ez//+wcKf8AAAAACP//8lR7/wAAAAD//6meuP8AAAAA///yPXH/AAAAAAj///+Ue/8AAAAA////0ez/AAAAAP////XD/wAAAAAI////5mb/AAAAAP///+uF/wAAAAD////hSP8AAAAACP//8uPX/wAAAAD///dFH/8ACmZm/wACT1z/AAzrhQj/AAf9cf8ALAo9Bf8AAlHs/wAM64X/AAyMzf8ACmZm/wANGZr/AAAAAAj/ANLo9v8AAAAABf8AFdcK/wAAAAD/ABTPXP8AEWFI/wAD6Pb/ABV1wwj/ABI1w/8AZIeuBf8AA+j2/wAVj1z///Fo9v8AEWFI///qK4X/AAAAAAgO+Yr/AwZF0f8Cu5cKFf//WJHs/wAAAAAF///x+FL/AAAAAP//8ceu///4wAD///a1w///9BmaCP//XMKP//8u8zMF///7cKT///omZv//9nCk/wABfXH///0Cj/8ABw9cCP//qWj2/wDOWZoF///7KPb/AAvmZv//9GPX/wAHQAD///IR7P8AAAAACP//WJR7/wAAAAAF///tsKT/AAAAAP//8Qo9///sY9f/AAaAAP//8HrhCP8AkDhS//6oMzMF///yVwr/AAACjwX////R7P8AAAAA////1wr////o9v///9Hs/wAAAAAI//+nx67/AAAXCgX///bwpP8AAAUf///3oUj///kFH////lwp///3FwoI///3fXH//9GFHwX///5Ue///9tHs/wAGT1z///hrhf8ACVR7/////XEI/wCQAAD////XCgX/AAAhSP///sAA/wAAJmb///7Cj/8AACFI///+uFII///3IUj//87uFAX//8p4Uv8AAA9cBf///9Hs/wAAAAD////XCv///+Zm////z1z/AAAAAAj//6fHrv8AABmaBf//9vMz/wAAAo////ehSP//+Qeu///+Xrj///cXCgj///d9cf//0YUfBf///lHs///20ez/AAZR7P//+Gj2/wAJVHv////9cQj/AI2PXP///9cKBf//8zrh//+5Sj0F///8Fwr//+qKPf8ADpR7///uoUj/ABXXCv8AAAAACP8AhAUf/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARXrj/AAPo9v8AFXXDCP8ADLrh/wBGeuEF/wBiRR/////j1wX/AAAwpP8AAAAA/wAAKPb/AAAUe/8AACuF/wAAAo8I/wA+D1z////o9gX/AAkMzf////rh/wAIXrj/AAb64f8AAaFI/wAI6PYI/wAIgo//AC5wpAX/AADPXP8ABHMz///++uH/AAQ1w////VcK/wADMzMI///9Vwr/AAMwpP///BHs/wABwo////uAAP8AAAAACP//X964/wAAMKQF/wAI6Pb/ADFUewX/AACFH/8AATCk/wAAh67/AAErhf8AAIeu/wABKPYI/wBdx67////mZgX/AAAwpP8AAAAA/wAAKPb/AAAZmv8AACuF/wAAAAAI/wA+DM3////mZgX/AAkPXP////1x/wAIXrj/AAb4Uv8AAaFI/wAI6PYI/wAIgAD/AC5zMwX/AADPXP8ABHMz///+/XH/AAQ1w////VcK/wADMzMI///9Vwr/AAMwpP///A9c/wABwo////uCj/8AAAAACP//jrCk/wAAI9cF/wEMoUj/AVgPXAX/AAwZmv8AD564///4MzP/ABOZmv//7Zwp/wAAAAAIDvi3/wGp4ub/AfIZmhX//zvcKf8AAAAABf//50zN/wAAAAD//+4Ue/8AFVHs/wAEXrj/ABhj1wj/AAaMzf8AJa4UBf8AA9Hs/wAVQAD/ABMPXP8AD+4U/wAVfXH/AAAAAAj/ANMPXP8AAAAABf8ACqj2/wAAAAD/AApMzf8ACJcK/wAB5mb/AAp9cQj/AAgZmv8ALLMzBf8AAYeu/wAIbhT///mFH/8AB8AA///3bhT/AAAAAAj//xYPXP8AAAAABf//wTXD/wAAAAD//8PXCv//zceu///02Zr//8JKPQj///HAAP//rnCk///+lwr/AAVhSP8AC6Zm///X+FII///1HCn///W1wwX//+3Mzf//7tHs///0HCn//+pZmv//+7Ck///oNcMI///swAD//6EXCgX///W4Uv//xxcK/wAlRR///9IMzf8AO3XD/wAAAAAI/wDEI9f/AAAAAAX/ABjAAP8AAAAA/wAR6Pb//+qcKf//+5Hs///npmYI///5IUj//9t4UgX///w1w///6xHs///s7hT///AXCv//6oeu/wAAAAAI//8plHv/AAAAAAX///VUe/8AAAAA///1tcP///do9v///hR7///1fXEI///364X//9NhSAX///51w///95Hs/wAGfXH///hCj/8ACIzN////+uEI/wDtT1z////wpAX/AD7PXP8AAAAA/wA8Jmb/ADI4Uv8ACyj2/wA9tcMI/wAN+uH/AEtuFP8AAvrh///+aPb///JcKf8AKrCkCP8ACkzN/wAKjM0F/wATij3/ABP64f8ADK4U/wAXsKT/AAR64f8AGNcKCP8AEpcK/wBXczMF/wAKB67/ADeFH///27Ck/wAu4Uj//8PCj/8AAAAACP//85wp//+KFHsV///x0ez//7j4UgX///wrhf//6uFI///s8zP///AUe///6oeu/wAAAAAI///UwAD////wpP//tkeu////8KT//71j1/8AAAAACP//50Uf/wAAAAD//+4j1/8AFVwp/wAEXCn/ABhZmgj/AA8cKf8AR+PXBf8AA64U/wAUa4X/ABMMzf8AD+uF/wAVeFL/AAAAAAj/ALbR7P8AAAAABf8AGLrh/////XH/ABHmZv//6p64///7lHv//+ej1wgO+Z//AjJ0cP8CBXhSFf//GFma/wAAAAAF///QK4X/AAAAAP//0hR7///ZxR////dj1///0P1xCP//4Uo9//9ZKPYF///764X//+mXCv8ABPhS///rAo//AA0hSP//8EeuCP8ADRma///wRR//ABPHrv//91ma/wAWx67/AAAAAAj/AOgcKf8AAAAABf8AB9wp/wAAAAD/AAfMzf8ABoUf/wABaPb/AAe4Ugj/AAlzM/8ANGj2Bf8AAJwp/wADUez///9Mzf8AAw9c///+K4X/AAI1wwj///4hSP8AAjrh///9Fwr/AAE9cf///Jma/wAAAAAI//8xOuH/AAAAAAX///sXCv8AAAAA///7dcP/AAIKPf///Qo9/wADjM0I///9B67/AAOKPf///szN/wAE0ez/AADcKf8ABNcKCP8AGiPX/wCP/XEF/wABszP/AAlPXP8ACLrh/wAHSj3/AAluFP8AAAAACP8AzsKP/wAAAAAF/wAH3Cn/AAAAAP8AB8zN/wAGhR//AAFo9v8AB7hSCP8ACUUf/wAzOFIF/wAAnCn/AANR7P///0zN/wADDM3///4o9v8AAjhSCP///iPX/wACMzP///0cKf8AAT1x///8lHv/AAAAAAj/ACEMzf8AkO4UFf/+qLCk/wAAAAD/ABiR7P8AAFma///zK4X///7R7Aj//6UZmv//99wp//+sFwr//7fKPf//7xwp//+ih64I///w8zP//6y64f//++j2///q1wr//+RhSP//ZauFCP//68KP//+OcKT/AE6Ue///sYKP/wBi8zP/AAAAAAj/AVdR7P8AAAAA///nbhT///+o9v8ADNR7/wABLhQI/wBa49f/AAghSP8AU+uF/wBIOuH/ABDj1/8AXXXDCP8ADwo9/wBTRR//AAQZmv8AFSj2/wAbnrj/AJpUewj/ABQ4Uv8AcYzN//+xbhT/AE59cf//nQzN/wAAAAAI/wBPz1z//1FcKRX//9zR7P//PUo9Bf//8QAA//+8lHsF///2MzP//9PzM///4qj2///ZuFL//9ZFH///7s9cCP//9zhS///8YUj///beuP///Uo9///2szP///5Zmgj///GUe////YAA/wAYQo//AACmZv/+p9ma/wAAAAAI///Iz1z/AAAAAP//3Z64/wApXCn/AAm9cf8ANfhSCP8AIzCk/wDCtcMF/wAQQAD/AEkKPQX/AAXHrv8AGfrh/wAM7hT/ABgwpP8AE8o9/wARyj0I/wATR67/ABFUe/8AF+PX/wAMGZr/ABkmZv8ABH1xCP8ADmj2/wACgAD//+fAAP///1ma/wFYI9f/AAAAAAj/ADc1w/////1x/wAiYUj//9amZv//9kAA///KB64IDvho/wGgsub/AMuuFBX//5vj1/8BMv1xBf//+Yo9/wASY9f//+6R7P///31x/wAAAAD/AAAAAAj///bCj/8AAAAA///3+FL/AAAuFP//+Kj2/wAAAAAI///92Zr/AAAMzf///j1x////5mb///31w/8AAAzNCP///yuF/wAAAAD///8FH/8AAAAA////KPb/AAAAAAj///pAAP8AABma///6wAD/AAAKPf//+xHs////z1wI/wAAAAD///+4UgX////o9v8AAAAA////9cP/AAAAAP///+Zm////8zMI/wAAAAD/AABR7AX//+4euP///0zN///y2Zr///yR7P//9a4U///yGZoI//81aPb//s0CjwX///xKPf//+uPX////BR////nUe/8AAiPX///6+FII/wACJmb///sHrv8ABOj2///87hT/AAXo9v8AAAAACP8AVEUf/wAAAAAF/wAGOuH/AAAAAP8ABk9c/wADczP/AAPcKf8ABWFICP8ADSZm/wASlHsF/wAG0ez/AAqAAAX/AKjrhf8AAAAABf8ACOuF///jDM0F/wABq4X///qHrv8ABI9c///8jM3/AAWFH/8AAAAACP8AT9Hs/wAAAAAF/wAFNcP/AAAAAP8ABUo9/wADEez/AAN64f8ABPhSCP8AA2uF/wAFAo//AAEeuP8ABi4U///+Uez/AAUcKQj//xho9v8AYPXDFf8AO8o9/wBbMzMF/wAcz1z//6TMzQUO+aX/APtA1P8BTHXDFf//+6Zm/wAHMKT/AAHFH/8AChcK/wAG49f/AAcwpAj/ALEj1/8AuRR7Bf8ADtR7/wAPnrj///umZv8AE5ma///tmZr/AAAAAAj//1iR7P8AAAAABf//8fhS/wAAAAD///CCj///+MAA///0nCn///QcKQj//3vPXP//dePX///Kkez//8hCj/8AAVR7/wABXrgI///0PXH///O64f///PXD///ux67/AAduFP//871xCP8ARaj2//+Mx67/AAGwpP//989c/wAkGZr//8RKPQj/AAcwpP//9Bwp/wAM8KT///jAAP8ADgUf/wAAAAAI/wCncKT/AAAAAAX/ABJj1/8AAAAA/wALQo//ABOZmv//9q4U/wAPnrgI/wGuBR//AYEwpBX/AA7Ue/8AD564///7pmb/ABOZmv//7Zwp/wAAAAAI//9Yj1z/AAAAAAX///H4Uv8AAAAA///wgo////jAAP//9J64///0HCkI//97z1z//3Xj1///ypHs///IQo//AAFR7P8AAV64CP//9EAA///zuuH///z1w///7seu/wAHa4X///O9cQj/AEWo9v//jMeu/wABsKT///fPXP8AJBma///ESj0I/wAHMzP///QcKf8ADPCk///4wAD/AA4FH/8AAAAACP8Ap24U/wAAAAAF/wASY9f/AAAAAP8AC0Uf/wATmZr///arhf8AD564CP//mRcK/wCvoUgF///7pmb/AAcwpP8AAcUf/wAKFwr/AAbj1/8ABzCkCA6LDvgu/wEnjSH/AmwPXBX//5GhSP8AAAAABf//+yuF/wAAAAD///tmZv///CZm////I9f///tCjwj//+ccKf//dkKPBf///yPX///7QAD/AAM4Uv///Cj2/wAE1Hv/AAAAAAj/AB0uFP8AAAAABf8ABNR7/wAAAAD/AAScKf8AA9cK/wAA3Cn/AATAAAj/AAUmZv8AHI9cBf8AACj2/wAA8KT/AADwpP8AAMo9/wAA9cP/AAAAAAj/ACNUe/8AAAo9Bf8AAcKP/wAAAAD/AAFzM////yFI/wAAtcP///6XCgj/ABCo9v//34KPBf8AAeuF///8Jmb/AAOFH////4zN/wAKnCn/AAArhQj/AAY4Uv///+j2/wAJa4X/AAB64f8ADzXD/wAAAAAI/wAE49f/AAAAAP8AAwAA/wAFHrj///2Zmv8ABEUfCP//7c9c/wAfqPYF////hR//AADZmv8AAIUf/wABIUj/AAECj/8AAH1xCP8ADgzN/wAG0ez/AAscKf8ADT1x/wACxR//AA9MzQj/AAZZmv8AIzXDBf8ABAzN/wAWVHv///DcKf8AEhcK///pUez/AAAAAAj//+2o9v//um4UFf///zhS///7x67///vrhf///JHs///7szP/AAAAAAj//8bhSP8AAAAABf///weu/wAAAAD///9cKf8AAMKP/wAALhT/AAD4Ugj/AAZR7P8AIwUfBf8AACj2/wAA8zP/AADuFP8AAMeu/wAA+FL/AAAAAAj/ADkeuP8AAAAABf8ABE9c/wAAAAD/AALcKf///JHs////PXH///vCjwj/AH6o9v8AY3XDFf//8Jwp/wASYUj//+hPXP8ACoo9///mHCn/AAAAAAj//6QXCv8AAAKPBf//unCk/wAAB67/AAACj/8AAAAA///8Vwr///+euAj///8R7P///+ZmBf//0Drh///7uuH//9WcKf//2Y9c///3j1z//9FMzQj///mZmv//3MAABf///Cj2///q7hT///wCj///6hma///21wr//8zUewj///swpP//5QKP/wAF8KT//+bj1/8AD5R7///tZmYI/wAPY9f//+2cKf8AF6uF///1dcP/ABnmZv8AAAAACP8AWwAA/////XEF/wANeuH/AAAAAP8ACuPX/////XH/AAjXCv8AAAAACP8AJWFI/wAAAAD/AACR7P8AAA9c/wAC+FL/AABPXAj/AADuFP8AABmaBf8AL8Uf/wAERR//ACpj1/8AJnMz/wAIbhT/AC6zMwj/AAYzM/8AIij2Bf8AA+Zm/wAVa4X/AAP4Uv8AFcUf/wAJT1z/ADQHrgj/AATR7P8AGv1x///6D1z/ABkcKf//8G4U/wASmZoI///j64X//8MR7BX//+5wpP//nsKPBf//+IAA///eSj0F///7Jmb//+oo9v//8Y9c///uMzP//+ywpP//+Ao9CP//+8Uf///+Qo////uj1////rXD///7oUj///84Ugj///7cKf///8o9Bf///Cj2////Qo////89cf////1x//+0gAD/AAAMzQj//6qZmv8AAAeuBf//85ma/wAAAAD///Vrhf8ABHhS///5MzP/AAgj1wj///k1w/8ACB64///9euH/AAso9v8AAjCk/wAMKPYI/wARkez/AGE9cQX/AAghSP8AJIUfBf8AAuPX/wANB67/AAZXCv8ACzMz/wAJD1z/AAgo9gj/AAlR7P8ACFwp/wALlwr/AAXCj/8AC7rh/wACFwoI/wABHrj/AAA1wwX/AAMmZv8AAJma/wABEez/AAAcKf8AKej2/wAAAAAI/wAJMzP/AAAAAP8ACy4U/wAAAAD/AA2Zmv////1xCP8AVWPX////+FIF/wAMa4X/AAAAAP8ACo9c///7h67/AAbMzf//99wpCP8ABszN///349f/AAKHrv//9NcK///9zM3///PUewgO+FD/AZF/Bv8DD6j2Ff//NiPX/wAAAAAF///MuFL/AAAAAP//zweu///XHrj///bj1///zZmaCP//4ZR7//9XlwoF///249f//82Zmv8AIjCk///XHrj/ADNKPf8AAAAACP8Aydma/wAAAAAF/wAzSj3/AAAAAP8AMPhS/wAo4Uj/AAkZmv8AMmZmCP8AHm4U/wCoaPYF/wAJHCn/ADJmZv//3c9c/wAo4Uj//8y1w/8AAAAACP//xh64//8ITM0V///+1wr///mKPf//+bhS///6z1z///l1w/8AAAAACP//Z/1x/wAAAAAF///5dcP/AAAAAP//+6FI/wAFMzP/AAEo9v8ABnMzCP8AGlR7/wCRrhQF/wABK4X/AAZ1w/8ABkKP/wAFNcP/AAaPXP8AAAAACP8Al/Mz/wAAAAAF/wAGj1z/AAAAAP8ABFwp///6yj3///7XCv//+Yo9CA74Qf8BbIXS/wK+wo8V//8VoUj/AAAAAAX///UHrv8AAAAA///1o9f///dCj////iPX///1OuEI///3XCn//82MzQX///4wpP//9TXD/wAHVwr///dHrv8ACvhS/wAAAAAI/wDWY9f/AAAAAAX/AAaKPf8AAAAA/wAEeFL///rKPf///uFI///5jM0I///8MKT//+nhSAX///7uFP//+YzN///5x67///rAAP//+WPX/wAAAAAI//9hij3/AAAAAAX//8yHrv8AAAAA///PNcP//9b9cf//90Uf///NZmYI///6VHv//98mZgX///dFH///zXMz/wAiszP//9bwpP8AM3hS/wAAAAAI/wDmAo//AAAAAAX/AApFH////+ZmBf8ACvXD/wAAAAD/AApcKf8ACL1x/wAB3Cn/AArFHwj/AAkcKf8ANPXDBf8AAc9c/wAKyj3///io9v8ACLhS///1B67/AAAAAAj//yOrhf8AAAAABf//+XMz/wAAAAD///t9cf8ABUAA/wABK4X/AAZ1wwj/AALrhf8AEJR7Bf8AARHs/wAGdcP/AAY64f8ABT1x/wAGmZr/AAAAAAj/AJ54Uv8AAAAABf8AM3XD/wAAAAD/ADDXCv8AKRHs/wAIsKT/ADKMzQj/AAYeuP8AI9HsBf8ACLCk/wAyo9f//91Zmv8AKRHs///MhR//AAAAAAgO+DL/AV15tP8CvseuFf//FaFI/wAAAAAF///1B67/AAAAAP//9aZm///3RR////4hSP//9ThSCP//91wp///NjM0F///+MKT///U4Uv8AB1cK///3RR//AAr4Uv8AAAAACP8A1mPX/wAAAAAF/wAGmZr/AAAAAP8ABGj2///6yj3///7hSP//+Y9cCP///DCk///p4UgF///+49f///mKPf//+cUf///6wo////lwpP8AAAAACP//iaPX/wAAAAAF///1LhT/AAAAAP//9aFI///3OFL///4Zmv//9R64CP///bhS///zOuH///0rhf//77Ck///9uFL///MuFAj///4XCv//9S4U/wAHQAD///crhf8ACtHs/wAAAAAI/wB2Xrj/AAAAAAX/AAaXCv8AAAAA/wAEYUj///rAAP///tcK///5ij0I///78zP//+nuFAX///7XCv//+Yo9///5sKT///rPXP//+XCk/wAAAAAI//8pnCn/AAAAAAX///UHrv8AAAAA///1lwr///dCj////gKP///1OuEI///21wr//82MzQX///4Mzf//9ThS/wAHTM3///dFH/8ACvXD/wAAAAAI/wDqXrj/AAAAAAX/ADN4Uv8AAAAA/wAxJmb/ACkPXP8ACSj2/wAyo9cI/wAGdcP/ACPR7AX/AAM9cf8AEeFI///8tcP/ABAUe///+X1x/wAOB64I/wALhR//AA4Ue/8ACOuF/wAQD1z/AAMPXP8AEfCkCP8ABiFI/wAj0ewF/wAIwo//ADKUe///3Vma/wApD1z//8yHrv8AAAAACA73if8Awq0k/wG5o9cV//+RKPb/AAAAAAX//+uPXP8AAAAA///sq4X//+9zM////GFI///rwo8I///sfXH//5Eo9gX///xeuP//64zN/wANkez//++j1/8AFFma/wAAAAAI/wBu1wr/AAAAAAX/ABRZmv8AAAAA/wATa4X/ABChSP8AA6FI/wAUQo8I/wATmZr/AG7cKQX/AAOFH/8AFFcK///ycKT/ABBZmv//66Zm/wAAAAAIDveB/wDucrz/Ar4FHxX//4L9cf8AAAAABf//9Qeu/wAAAAD///WMzf//90Uf///+DM3///U4Ugj///Z64f//ywAABf///hcK///1OFL/AAdAAP//90Uf/wAK+FL/AAAAAAj/ABr64f8AAAAABf8ABpma/wAAAAD/AAReuP//+szN///+yj3///mMzQj//9aPXP//GpcKBf///hcK///1OFL/AAdPXP//90eu/wAK64X/AAAAAAj/AEJKPf8AAAAABf8ACvhS/wAAAAD/AApzM/8ACLrh/wAB5mb/AAq64Qj/ADiuFP8BOaFIBf8AAfCk/wAKwo////io9v8ACLrh///1FHv/AAAAAAgO+GP/AWw9Kv8CEBcKFf//NiPX/wAAAAAF///MtcP/AAAAAP//zweu///XHrj///bmZv//zZmaCP//4ZHs//9XmZoF///249f//82XCv8AIjMz///XHrj/ADNHrv8AAAAACP8Aydwp/wAAAAAF/wAzR67/AAAAAP8AMPhS/wAo4Uj/AAkcKf8AMmj2CP8AHm4U/wCoZmYF/wAJGZr/ADJmZv//3c9c/wAo4Uj//8y4Uv8AAAAACP//xhma//8ISj0V///+1wr///mKPf//+brh///6z1z///lzM/8AAAAACP//aAAA/wAAAAAF///5czP/AAAAAP//+6FI/wAFMzP/AAEo9v8ABnMzCP8AGlcK/wCRrhQF/wABKPb/AAZ1w/8ABkKP/wAFNcP/AAaPXP8AAAAACP8Al/XD/wAAAAAF/wAGjM3/AAAAAP8ABF64///6yj3///7Ue///+Yo9CA75pf8BmG7P/wF2+FIV//+6Vwr/AHM4Uv///k9c/wAILhT//9vmZv8AO7hSCP//+M9c/wAL49f///MPXP8AB0AA///x+uH/AAAAAAj//1iPXP8AAAAABf//7Zwp/wAAAAD///S9cf//7GZm/wAJUez///BhSAj/AGbrhf//UF64Bf8ABFma///4z1z///44Uv//9ej2///5HCn///jPXAj//07cKf//RuuFBf//8SuF///wY9f/AARZmv//7GPX/wASZmb/AAAAAAj/AKduFP8AAAAABf8ADgeu/wAAAAD/AA99cf8AB0AA/wALY9f/AAvj1wj/AIQwpP8Aihwp/wA1bhT/ADe9cf///q4U///+oUgI/wALuFL/AAxCj/8AAwo9/wARNcP///iXCv8ADEUfCP8BX3hS/wAAAAAV//+6WZr/AHM4Uv///k9c/wAILhT//9vj1/8AO7hSCP//+M9c/wAL49f///MPXP8AB0AA///x+uH/AAAAAAj//1iR7P8AAAAABf//7Zma/wAAAAD///S9cf//7GZm/wAJVHv///BhSAj/AGbo9v//UF64Bf8ABFma///4z1z///44Uv//9ej2///5Hrj///jPXAj//07cKf//RuuFBf//8SuF///wY9f/AARZmv//7GPX/wASY9f/AAAAAAj/AKdwpP8AAAAABf8ADgeu/wAAAAD/AA99cf8AB0AA/wALYUj/AAvj1wj/AIQwpP8Aihwp/wA1bhT/ADe9cf///q4U///+oUgI/wALuuH/AAxCj/8AAwo9/wARNcP///iUe/8ADEUfCA748v8BI1Xd/wE5HCkV/wCD8KT/AAAAAAX/ABXUe/8AAAAA/wAUzM3/ABFhSP8AA+j2/wAVczMI/wAWfXH/AIQ4UgX/AAPmZv8AFV64///xaPb/ABF1w///6i4U/wAAAAAI//97+uH/AAAAAAX//+pCj/8AAAAA///rLhT//+6KPf///Bma///qoUgI///phR///3vHrgX///wXCv//6nMz/wAOlHv//+64Uv8AFdR7/wAAAAAI/wDnK4X//sjAABX//rHKPf8AAAAABf//8uZm/wAAAAD///dcKf8ACmZm/wACUez/AAzrhQj/AAxcKf8AQ3Mz///4MKT////mZv8ARJHs/wAAAAAI/wBQdcP/AAAAAP8ATUzN/wAypmb/ACZj1/8ARpwpCP8ABV64/wAJq4X////Ue/8AC8zN///6OuH/AAmPXAj///pXCv8ACZHs///1rhT/AAXCj///9PMz/wAAAAAI//+2T1z/AAAAAP//wz1x/wAAAAD//6+9cf8AAAAACP//mWuF/wAAAAD//54R7P//rjrh///tgAD//5tHrgj///Lrhf//uKj2Bf//7ZcK//+bLhT/AEQzM///rlHs/wBmfXH/AAAAAAj/AXXKPf8AAAAABf8AFdR7/wAAAAD/ABTmZv8AEWFI/wAD6Pb/ABVeuAj/ABKAAP8AZIeuBf8AA964/wAVYUj///GCj/8AEWFI///qK4X/AAAAAAgO+eT/AxNYlP8AMLCkFf//N8Uf/wJl+FIF///zFwr/ACTMzf//3Sj2///++FL/AAAAAP8AAAAACP//7YKP/wAAAAD//+/uFP8AAF64///xUez/AAAAAAj///u4Uv8AABma///8eFL////PXP//++j2/wAAFwoI///+VHv/AAAAAP///gzN/wAAAAD///5Ue/8AAAAACP//9Hrh/wAAMKT///V9cf8AABcK///2Jmb///+hSAj/AAAAAP///3CkBf///9Hs/wAAAAD////mZv8AAAAA////0ez////mZgj/AAAAAP8AAKj2Bf//3Drh///+nCn//+W1w///+R64///rXCn//+Q4Ugj//mrMzf/9mgeuBf//+JR7///1x67///4KPf//86PX/wAERR////X4Ugj/AARHrv//9gzN/wAJ2Zr///ncKf8AC89c/wAAAAAI/wCoh67/AAAAAAX/AAxzM/8AAAAA/wAMo9f/AAbj1/8AB7XD/wAKxR8I/wAaSj3/ACUo9gX/AA2rhf8AFQAABf8BUdR7/wAAAAAF/wAR1wr//8YcKQX/AANZmv//9Qeu/wAJHCn///khSP8ACwzN/wAAAAAI/wCfnCn/AAAAAAX/AApo9v8AAAAA/wAKmZr/AAYj1/8ABvXD/wAJ8KQI/wAG3rj/AAnzM/8AAjrh/wAMXCn///yrhf8ACjhSCP/+MNR7/wDB6PYV/wB3lHv/ALZhSAX/ADmcKf//SZ64Bf//0vhS/wI0+FIV/wAJ8zP///Q9cf8ADtcK///49cP/AA7o9v8AAAAACP8AHrhS/wAAAAD/ACjXCv8AAAAA/wAjYUj/AAAAAAj/AAZAAP8AAAAA/wAFyj3/AANPXP8AAyuF/wAFYUgI/wADK4X/AAVj1/8AABR7/wAGqPb///z4Uv8ABXXDCP//q7Ck/wCYYUgF///26Pb/ABBhSP//7k9c/wAKlHv//+2rhf8AAAAACP//7gAA/wAAAAD//629cf8AAAAA///Lx67/AAAAAAj///keuP8AAAAA///5wAD///wAAP///Rwp///5x64I///9HCn///nCj/8AAP1x///4qPb/AARwpP//+sAACA755P8DE1YF/wAwsKQV//83x67/AmX4UgX///MXCv8AJMzN///dKPb///74Uv8AAAAA/wAAAAAI///tgAD/AAAAAP//7/Ck/wAAXrj///FR7P8AAAAACP//+7hS/wAAGZr///x4Uv///89c///76Pb/AAAXCgj///5Ue/8AAAAA///+DM3/AAAAAP///lHs/wAAAAAI///0euH/AAAwpP//9YAA/wAAFwr///YmZv///6FICP8AAAAA////cKQF////0ez/AAAAAP///+j2/wAAAAD////Mzf///+ZmCP8AAAAA/wAAqPYF///cOuH///6cKf//5bhS///5Hrj//+tcKf//5DhSCP/+aszN//2aB64F///4lHv///XHrv///go9///zo9f/AARFH///9fhSCP8ABEeu///2DM3/AAnZmv//+dwp/wALzM3/AAAAAAj/AKiKPf8AAAAABf8ADHMz/wAAAAD/AAyhSP8ABuPX/wAHtcP/AArFHwj/ABpMzf8AJSj2Bf8ADaZm/wAVAAAF/wFR1wr/AAAAAAX/ABHXCv//xhwpBf8AA1ma///1B67/AAkZmv//+SFI/wALDM3/AAAAAAj/AJ+euP8AAAAABf8ACmZm/wAAAAD/AAqZmv8ABiPX/wAG9cP/AAnwpAj/AAbj1/8ACfMz/wACOuH/AAxcKf///Kj2/wAKOFII//4w1wr/AMHo9hX/AHeUe/8AtmFIBf8AOZma//9JnrgF//+70ez/AiIrhRX/ACJrhf8AAAAA/wAmXrj/AAAAAP8AHmuF/wAAAAAI/wASVHv/AAAAAP8AD964///+Zmb/AA+XCv8AECPXCP8Am6uF/wChFHsF/wAE64X/AAUZmv8AAWZm/wAHij3///064f8ABoeuCP///Trh/wAGhR////mcKf8ABD1x///46Pb/AAAAAAj//79KPf8AAAAA//+7Qo//AAAAAP//4Bma/wAAAAAI///wOFL/AAAAAP//8Vma///4QAD///dAAP//8weuCP//lfCk//9itcMF///8WZr///qXCv///6FI///5BR//AAMPXP//+j1xCP8AAxHs///6OuH/AAX9cf///GFI/wAGhR//AAAAAAgO+eT/AxNYlP8AMLCkFf//N8Uf/wJl+FIF///zFwr/ACTMzf//3Sj2///++FL/AAAAAP8AAAAACP//7YAA/wAAAAD//+/wpP8AAF64///xUez/AAAAAAj///u4Uv8AABma///8eFL////PXP//++j2/wAAFwoI///+VHv/AAAAAP///gzN/wAAAAD///5R7P8AAAAACP//9Hrh/wAAMKT///WAAP8AABcK///2Jmb///+hSAj/AAAAAP///3CkBf///9Hs/wAAAAD////mZv8AAAAA////z1z////mZgj/AAAAAP8AAKj2Bf//3Drh///+nCn//+W4Uv//+R64///rXCn//+Q4Ugj//mrMzf/9mgeuBf//+JR7///1x67///4KPf//86PX/wAERR////X4Ugj/AARHrv//9gzN/wAJ2Zr///ncKf8AC8zN/wAAAAAI/wCoij3/AAAAAAX/AAxzM/8AAAAA/wAMo9f/AAbj1/8AB7Mz/wAKxR8I/wAaTM3/ACUo9gX/AA2rhf8AFQAABf8BUdR7/wAAAAAF/wAR1wr//8YcKQX/AANZmv//9Qeu/wAJGZr///khSP8ACw9c/wAAAAAI/wCfnCn/AAAAAAX/AApo9v8AAAAA/wAKmZr/AAYj1/8ABvXD/wAJ8KQI/wAG3rj/AAnzM/8AAj1x/wAMXCn///yo9v8ACjhSCP/+MNR7/wDB6PYV/wB3lHv/ALZhSAX/ADmZmv//SZ64Bf//KQ9c/wIlWZoV/wAtwAD/AAAAAP8AQ/hS/wAAAAD/AA8XCv8AAAAACP8ADU9c/wAAAAD/AAzCj/8ABYzN/wAJAAD/AAmuFAj/ADGKPf8ANW4UBf8AJ2uF///PGZoF/wAJ9cP///OcKf8ADyPX///4oUj/AA9hSP8AAAAACP8AFBR7/wAAAAD/ABBhSP8AAAAA/wANZmb/AAAAAAj/AAC9cf8AAAAA/wANZmb/AAAAAP8AJcAA/wAAAAAI/wAEdcP/AAAAAP8ABMzN/wAAAAD/AAUj1/8AAAAACP8ABsUf/wAAAAD/AAYrhf8AA964/wAC9cP/AAYXCgj/AALzM/8ABhcK////MKT/AAc9cf//+89c/wAFT1wI//+LOuH/AJO1wwX///fmZv8ACkAA///znrj/AAYAAP//8vMz/wAAAAAI///lYUj/AAAAAP//5u4U/wAAAAD//9oUe/8AAAAACP//4Oj2/wAAAAD//+XFH///9Zwp///ugo///+zPXAj//4ZcKf//eo9cBf//+0o9///61Hv///7Hrv//+IzN/wAC1Hv///mZmgj/AALR7P//+Zwp/wAGVHv///veuP8ABv1x/wAAAAAIDvnk/wMTWJT/ADCwpBX//zfFH/8CZfhSBf//8xcK/wAkzM3//90o9v///vhS/wAAAAD/AAAAAAj//+2AAP8AAAAA///v8KT/AABeuP//8VHs/wAAAAAI///7uFL/AAAZmv///HhS////z1z///vo9v8AABcKCP///lR7/wAAAAD///4Mzf8AAAAA///+Uez/AAAAAAj///R64f8AADCk///1gAD/AAAXCv//9iZm////oUgI/wAAAAD///9wpAX////R7P8AAAAA////5mb/AAAAAP///89c////5mYI/wAAAAD/AACo9gX//9w64f///pwp///luFL///keuP//61wp///kOFII//5qzM3//ZoHrgX///iUe///9ceu///+Cj3///Oj1/8ABEUf///1+FII/wAER67///YMzf8ACdma///53Cn/AAvMzf8AAAAACP8AqIo9/wAAAAAF/wAMczP/AAAAAP8ADKPX/wAG49f/AAezM/8ACsUfCP8AGkzN/wAlKPYF/wANq4X/ABUAAAX/AVHUe/8AAAAABf8AEdcK///GHCkF/wADWZr///UHrv8ACRma///5IUj/AAsPXP8AAAAACP8An5wp/wAAAAAF/wAKaPb/AAAAAP8ACpma/wAGI9f/AAb1w/8ACfCkCP8ABuFI/wAJ8zP/AAI64f8ADFwp///8qPb/AAo4Ugj//jDUe/8Awej2Ff8Ad5R7/wC2YUgF/wA5mZr//0meuAX//zkwpP8COPrhFf8AUI9c/wAAAAAF/wAS/XH/AAAAAP///U9c/wAWQo//AAomZv8ACkKPCP8AEGFI/wAQjM3/ABlZmv//+EUf/wAP+uH///OR7Aj/AAqZmv//98AA/wAMgo////gj1/8ADHMz///6uuEI/wAaQAD///TmZv8AHJR7/wACOFL/ABvHrv///x64CP8AUQUf///9czP/AC4KPf8ARRcK/wAEeuH/AEoKPQj/AAA1w/8AA2uFBf8AAJwp/wAKJmb///fwpP8ACI9c///11Hv/AAAAAAj/AAAAAP8AAAAA//+t/XH/AAAAAP////1x/wAAAAAI///uz1z/AAAAAP8AAMeu///tWZr///dAAP//9brhCP//9Nwp///y8KT//+1XCv///z1x///xcKT/AAccKQj///feuP8AA/XD///5T1z/AAZAAP//+DCk/wAEOFII///3uFL/AAR64f//9/1x/wAE1wr///eHrv8ABCFICP//4E9c/wAPcKT//59Mzf8ACNR7///P8KT//8po9gj//+PzM///4LhS///4R67//949cf///Io9///Y1HsI////Fwr///Wo9v8ACDrh///3I9f/AApFH/8AAAAACA755P8DE1iU/wAwx64V//83xR//AmX4UgX///MXCv8AJMzN///dKPb///74Uv8AAAAA/wAAAAAI///tgAD/AAAAAP//7/Ck/wAAXCn///FR7P8AAAAACP//+7hS/wAAGZr///x4Uv///9Hs///76Pb/AAAUewj///5Ue/8AAAAA///+DM3/AAAAAP///lHs/wAAAAAI///0euH/AAAzM///9YAA/wAAFwr///YmZv///6FICP8AAAAA////cKQF////0ez/AAAAAP///+j2/wAAAAD////Mzf///+ZmCP8AAAAA/wAAqPYF///cOuH///6Zmv//5bhS///5IUj//+tcKf//5DhSCP/+aszN//2aB64F///4lHv///XHrv///go9///zoUj/AARFH///9frhCP8ABEeu///2DM3/AAnZmv//+dwp/wALzM3/AAAAAAj/AKiKPf8AAAAABf8ADHMz/wAAAAD/AAyhSP8ABuPX/wAHtcP/AArFHwj/ABpMzf8AJSZmBf8ADaZm/wAVAo8F/wFR1wr/AAAAAAX/ABHXCv//xhwpBf8AA1ma///1B67/AAkZmv//+SFI/wALDM3/AAAAAAj/AJ+euP8AAAAABf8ACmZm/wAAAAD/AAqZmv8ABiPX/wAG9cP/AAnuFAj/AAbmZv8ACfMz/wACOuH/AAxeuP///Kj2/wAKOFII//4w1Hv/AMHmZhX/AHeUe/8AtmPXBf8AOZma//9JnCkF/wA8aPb/Ag5KPRX/AGuPXP8AAAAABf8AE71x/wAAAAD/ABLUe/8AECPX/wADh67/ABOmZgj/ABMFH/8Aa5HsBf8AA24U/wATwAD///LUe/8AD9ma///sQo//AAAAAAj//5RwpP8AAAAABf//7Cj2/wAAAAD//+1AAP//7/Mz///8euH//+xcKQj//+0R7P//lHCkBf///H1x///sKPb/AA0o9v//8CFI/wATwAD/AAAAAAj//uAKPf8AAAAAFf8Aa49c/wAAAAAF/wATvXH/AAAAAP8AEtR7/wAQI9f/AAOHrv8AE6ZmCP8AEwUf/wBrkewF/wADbhT/ABPAAP//8tR7/wAP2Zr//+xCj/8AAAAACP//lHCk/wAAAAAF///sKPb/AAAAAP//7UAA///v8zP///x64f//7FwpCP//7RHs//+UcKQF///8euH//+wo9v8ADSj2///wIUj/ABPCj/8AAAAACA755P8DE1iU/wAwsKQV//83xR//AmX4UgX///MXCv8AJMzN///dKPb///74Uv8AAAAA/wAAAAAI///tgAD/AAAAAP//7/Ck/wAAXrj///FR7P8AAAAACP//+7hS/wAAGZr///x4Uv///89c///76Pb/AAAXCgj///5Ue/8AAAAA///+DM3/AAAAAP///lHs/wAAAAAI///0euH/AAAwpP//9YAA/wAAFwr///YmZv///6FICP8AAAAA////cKQF////0ez/AAAAAP///+j2/wAAAAD////Mzf///+ZmCP8AAAAA/wAAqPYF///cOuH///6cKf//5bhS///5Hrj//+tcKf//5DhSCP/+aszN//2aB64F///4lHv///XHrv///go9///zo9f/AARFH///9fhSCP8ABEeu///2DM3/AAnZmv//+dwp/wALzM3/AAAAAAj/AKiKPf8AAAAABf8ADHMz/wAAAAD/AAyhSP8ABuPX/wAHtcP/AArFHwj/ABpMzf8AJSj2Bf8ADaZm/wAVAAAF/wFR1wr/AAAAAAX/ABHXCv//xhwpBf8AA1ma///1B67/AAkZmv//+SFI/wALDM3/AAAAAAj/AJ+euP8AAAAABf8ACmZm/wAAAAD/AAqZmv8ABiPX/wAG9cP/AAnwpAj/AAbmZv8ACfMz/wACOuH/AAxcKf///Kj2/wAKOFII//4w1Hv/AMHo9hX/AHeUe/8AtmFIBf8AOZma//9JnrgF///qXCn/Ag564RX/AAEwpP////XD/wABMKT////XCv8AATXD/wAAAAAI/wABI9f/AAAAAP8AASFI/wAAKPb/AAEmZv8AAAo9CP8AATCk////9cP/AAEwpP///9cK/wABNcP/AAAAAAj/AAEmZv8AAAAA/wABIUj/AAAo9v8AASPX/wAACj0I/wABMKT////1w/8AAS4U////1wr/AAE4Uv8AAAAACP8AASPX/wAAAAD/AAEhSP8AACj2/wABI9f/AAAKPQj/AEpZmv///YUf/wA1Cj3/ADm4Uv8AA8Uf/wBEszMI/wAEAo//AEhcKf//ylwp/wA+/XH//7rHrv///cAACP///seu/wAACj3///7XCv8AACZm///+x67/AAAAAAj///7Zmv8AAAAA///+3rj////Zmv///twp////9cMI///+yj3/AAAKPf///tHs/wAAJmb///7PXP8AAAAACP///tma/wAAAAD///7hSP///9ma///+3Cn////1wwj///7Hrv8AAAo9///+z1z/AAAmZv///szN/wAAAAAI///+2Zr/AAAAAP///t64////2Zr///7cKf////XDCP///szN/wAACj3///7XCv8AACZm///+yj3/AAAAAAj///7XCv8AAAAA///+4Uj////Zmv///twp////9cMI//+XD1z/AAN64f//wZR7//9yYUj/AE2Hrv//rRR7CP8AFHrh///qFwr/AB0Zmv//8MzN/wAi8zP/AAEhSAj//+RXCv8AnGuFFf8ADWuF/wAtAo//AEMR7P///YUf/wAKlwr//9I9cQj/AAAPXP///8AA/wAADM3////AAP8AAA9c////vXEI/wAD2Zr//+69cf///u4U///uSj3///sHrv//74UfCP//8jMz///SVwr//7weuP8AAgeu///2Hrj/AC6mZgj///x9cf8AEI9c/wAAx67/ABJR7P8ABTrh/wARij0IDhwE5v8E6c5X/wK6/XEV/wAAAAD/AAAAAP/86rhS/wAAAAD////64f///9wpCP//9j1x/wAAIUj///bXCv8AAA9c///3eFL///+wpAj/AAAAAP///24UBf///9Hs/wAAAAD////mZv8AAAAA////z1z////mZgj/AAAAAP8AAKuFBf//3Drh///+mZr//+W4Uv//+R64///rXCn//+Q4Ugj//mrMzf/9mgo9Bf//+JR7///1x67///4KPf//86FI/wAERR////X64Qj/AARHrv//9gzN/wAJ2Zr///ncKf8AC8zN/wAAAAAI/wCoij3/AAAAAAX/AAxzM/8AAAAA/wAMo9f/AAbhSP8AB7Mz/wAKx64I/wAaTM3/ACUmZgX/AA2rhf8AFQKPBf8BUdR7/wAAAAAF/wAAAAD/AAAAAP8AEVHs///Hz1z/AACCj////lR7CP8ABiPX///qQo//AB+uFP8AAa4U/wAAAAD/AAAAAAj/ABzo9v8AABma/wAc64X////zM/8AHOj2/wAAAAAI/wAmqPb/AAAAAP8AJqj2/wAAAAD/ACauFP8AAAAACP8AKwKP/wAAAAD/ACsHrv8AAAAA/wArAo//AAAAAAj/ACXKPf8AAAAA/wAlzM3/AAAAAP8AJceu/wAAAAAI/wAW+FL/AAAAAP8AFvrh/wAAAAD/ABb64f8AAAAACP8AAvMz/wAAAAD/AAL4Uv8AAAAA/wAC8zP/AAAAAAj/AA0Zmv8AAAAA/wAMjM3/AAp9cf8AAlHs/wAM0ewI/wAYnrj/AIj1wwX/AAJPXP8ADOj2///3R67/AApo9v//8uZm/wAAAAAI//5wMKT/AAAAAAX///PCj/8AAAAA///1Jmb/AAfhSP///DMz/wALnrgI///yz1z/ACh64QX///5Cj/8ABVcK/wAA64X/AAXcKf8AA0o9/wAEjM0I/wADTM3/AASMzf8ABUeu/wACsKT/AAWeuP8AAAAACP8BZf1x/wAAAAAF/wANGZr/AAAAAP8ADIeu/wAKfXH/AAJUe/8ADNR7CP8AFeuF/wB5Qo8F/wACUez/AAzrhf//90Uf/wAKY9f///LmZv8AAAAACP/+QTrh/wAAAAAF///zwAD/AAAAAP//9Sj2/wAH3rj///wzM/8AC6PXCP//8ThS/wAtUewF///+Qo//AAVXCv8AAOuF/wAF3Cn/AANMzf8ABIo9CP8AA0o9/wAEjM3/AAVKPf8AArMz/wAFnrj/AAAAAAj/Aje64f8AAAAABf8ADRma/wAAAAD/AAyMzf8ACoAA/wACT1z/AAzo9gj/ABfj1/8AhAUfBf8AAlma/wAM1Hv///dCj/8ACoAA///y5mb/AAAAAAj//FpeuP/+N5wpFf8Ad5R7/wC2YUgF/wA5mZr//0meuAUO+UX/Aqo/nv8CvRHsFf/+fRwp/wAAAAAF//+ZszP/AAAAAP//nkKP//+umZr//+2cKf//m3XDCP//whwp//6vwo8F///tnCn//5sZmv8AREo9//+uDM3/AGarhf8AAAAACP8AVHXD/wAAAAAF///1MKT//9qFH///9aFI///cwo////zCj///91HsCP///UAA///4q4X/AAChSP//99Hs/wADz1z///krhQj/AAPPXP//+Sj2/wAGnCn///sj1/8AB64U///+fXEI/wAU8zP///vUe/8AGZwp///6eFL/AAnR7P///BHsCP8AHyPX///zfXH///tMzf//3EzN///pWZr///LzMwj//+r9cf//8+PX///cuuH/AAJhSP//5Gj2/wAPYUgI///49cP/AAPwpP//99cK/wAAwAD///jcKf///UzNCP//+P1x///9XCn///pUe///+jrh///8rhT///fwpAj///cuFP//6H1xBf//+u4U///yfXH/AAaUe///8OPX/wANXCn///qMzQj/AAOo9v///oKP/wADY9f///6uFP8AAnrh////MzMI/wBRzM3//+WAAP8AbN64/wAQ5mb/ACa4Uv8APGZmCP8AFEzN/wAfuuH/AALj1/8AM+PX///dYUj/ACG4Ugj///AUe/8AD4AA///mkez/AAxuFP//3Zma/wAJI9cI///9OFL/AAC9cf///aZm/wAB3rj///6mZv8AAoo9CP///qZm/wACh67////Cj/8AAwKP/wAA8zP/AAK4Ugj/AA8Ue/8AKz1xBf8AzEeu/wAAAAAF/wAV1wr/AAAAAP8AFM9c/wARXrj/AAPj1/8AFXhSCP8AEwzN/wBpoUgF/wAD49f/ABV4Uv//8WuF/wARYUj//+oo9v8AAAAACP/+r0eu/wAAAAAF///y5mb/AAAAAP//90Uf/wAKZmb/AAJUe/8ADOj2CP8ANK4U/wEiK4UF/wACVHv/AAzR7P8ADIeu/wAKgAD/AA0FH/8AAAAACP8BULhS/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARYUj/AAPo9v8AFXXDCP8AEq4U/wBnOuEF/wAD49f/ABV1w///8WuF/wARYUj//+oo9v8AAAAACA75ff8C7HeC/wK9B64V//2yeFL/AAAAAAX//+oo9v8AAAAA///rFwr//+6FH////Bwp///qjM0I//+PY9f//ZDUewX///wwpP//6oeu/wAOlHv//+6Hrv8AFfCk/wAAAAAI/wJNh67/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAp9cf8AAk9c/wAM0ewI/wAYnrj/AIj1wwX/AAJR7P8ADOuF///3RR//AApmZv//8uZm/wAAAAAI//5mQo//AAAAAAX///uj1/8AAAAA///9Hrj/AAOHrv8AALrh/wAER64I/wAMK4X/AENcKQX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wFJj1z/AAAAAAX/AA0Zmv8AAAAA/wAMij3/AAp9cf8AAlR7/wAM1HsI/wAV7hT/AHlAAAX/AAJR7P8ADOuF///3RR//AApj1///8uZm/wAAAAAI//62cKT/AAAAAAX///uj1/8AAAAA///9Hrj/AAOKPf8AALrh/wAER64I/wANBR//AEgwpAX/AAC9cf8ABEeu/wAELhT/AAOHrv8ABF64/wAAAAAI/wGZvXH/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqAAP8AAk9c/wAM64UI/wAX49f/AIQFHwX/AAJR7P8ADNR7///3Qo//AAqAAP//8uZm/wAAAAAI//6wgAD/AGyR7BX/AAnzM///9D1x/wAO2Zr///j4Uv8ADuZm/wAAAAAI/wAeuFL/AAAAAP8AKNcK/wAAAAD/ACNhSP8AAAAACP8ABkAA/wAAAAD/AAXKPf8AA0zN/wADK4X/AAVhSAj/AAMrhf8ABWZm/wAAFHv/AAamZv///PhS/wAFeFII//+rsKT/AJheuAX///brhf8AEGFI///uTM3/AAqUe///7auF/wAAAAAI///uAAD/AAAAAP//rcAA/wAAAAD//8vFH/8AAAAACP//+R64/wAAAAD///nAAP///AAA///9HCn///nHrgj///0cKf//+cKP/wAA/XH///io9v8ABHCk///6wo8IDvl9/wLsd4L/Ar0HrhX//bJ4Uv8AAAAABf//6ij2/wAAAAD//+sXCv//7oUf///8HCn//+qMzQj//49j1//9kNR7Bf///DCk///qh67/AA6Ue///7oeu/wAV8KT/AAAAAAj/Ak2Hrv8AAAAABf8ADRma/wAAAAD/AAyMzf8ACn1x/wACT1z/AAzR7Aj/ABieuP8AiPXDBf8AAlHs/wAM64X///dFH/8ACmZm///y5mb/AAAAAAj//mZCj/8AAAAABf//+6PX/wAAAAD///0euP8AA4eu/wAAuuH/AARHrgj/AAwrhf8AQ1wpBf8AAMAA/wAER67/AAQuFP8AA4eu/wAEXCn/AAAAAAj/AUmPXP8AAAAABf8ADRma/wAAAAD/AAyKPf8ACn1x/wACVHv/AAzUewj/ABXrhf8AeUAABf8AAlHs/wAM64X///dFH/8ACmPX///y5mb/AAAAAAj//rZwpP8AAAAABf//+6PX/wAAAAD///0euP8AA4o9/wAAuuH/AARHrgj/AA0Cj/8ASDCkBf8AAMAA/wAER67/AAQuFP8AA4eu/wAEXCn/AAAAAAj/AZnAAP8AAAAABf8ADRma/wAAAAD/AAyMzf8ACoAA/wACT1z/AAzrhQj/ABfj1/8AhAUfBf8AAlR7/wAM1Hv///dCj/8ACoAA///y5mb/AAAAAAj//nYXCv8AWceuFf8AImuF/wAAAAD/ACZeuP8AAAAA/wAeaPb/AAAAAAj/ABJXCv8AAAAA/wAP3rj///5j1/8AD5R7/wAQI9cI/wCbq4X/AKEXCgX/AATuFP8ABRcK/wABZmb/AAeKPf///Trh/wAGh64I///9OuH/AAaFH///+Zma/wAEPXH///jrhf8AAAAACP//v0eu/wAAAAD//7tFH/8AAAAA///gGZr/AAAAAAj///A1w/8AAAAA///xXCn///hCj///90AA///zBR8I//+V8KT//2K1wwX///xXCv//+pma////o9f///kCj/8AAw9c///6PXEI/wADD1z///o64f8ABgAA///8Y9f/AAaFH/8AAAAACA75ff8C7HeC/wK9B64V//2yeFL/AAAAAAX//+oo9v8AAAAA///rFwr//+6FH////Bwp///qjM0I//+PY9f//ZDUewX///wwpP//6oeu/wAOlHv//+6Hrv8AFfCk/wAAAAAI/wJNh67/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAp9cf8AAk9c/wAM0ewI/wAYnrj/AIj1wwX/AAJR7P8ADOuF///3RR//AApmZv//8uZm/wAAAAAI//5mQo//AAAAAAX///uj1/8AAAAA///9Hrj/AAOHrv8AALrh/wAER64I/wAMK4X/AENcKQX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wFJj1z/AAAAAAX/AA0Zmv8AAAAA/wAMij3/AAp9cf8AAlR7/wAM1HsI/wAV64X/AHlAAAX/AAJR7P8ADOuF///3RR//AApj1///8uZm/wAAAAAI//62cKT/AAAAAAX///uj1/8AAAAA///9Hrj/AAOKPf8AALrh/wAER64I/wANAo//AEgwpAX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wGZwAD/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqAAP8AAk9c/wAM64UI/wAX49f/AIQFHwX/AAJPXP8ADNR7///3R67/AAqAAP//8uZm/wAAAAAI//4l+FL/AFzzMxX/AC29cf8AAAAA/wBD+uH/AAAAAP8ADxR7/wAAAAAI/wANT1z/AAAAAP8ADMUf/wAFjM3/AAkAAP8ACa4UCP8AMYo9/wA1bhQF/wAnaPb//88cKQX/AAn4Uv//85wp/wAPI9f///ieuP8AD2FI/wAAAAAI/wAUEez/AAAAAP8AEGPX/wAAAAD/AA1j1/8AAAAACP8AAMAA/wAAAAD/AA1mZv8AAAAA/wAlwAD/AAAAAAj/AAR1w/8AAAAA/wAEyj3/AAAAAP8ABSZm/wAAAAAI/wAGxR//AAAAAP8ABiuF/wAD3rj/AALzM/8ABhcKCP8AAvXD/wAGFwr///8wpP8AB0AA///7zM3/AAVMzQj//4s64f8Ak7hSBf//9+Zm/wAKPXH///OhSP8ABgKP///y8zP/AAAAAAj//+VhSP8AAAAA///m7hT/AAAAAP//2hR7/wAAAAAI///g6Pb/AAAAAP//5cKP///1nCn//+6FH///7M9cCP//hlwp//96j1wF///7Sj3///rR7P///seu///4jM3/AALUe///+ZwpCP8AAtHs///5mZr/AAZUe///+964/wAG/XH/AAAAAAgO+X3/Aux3gv8CvQeuFf/9snhS/wAAAAAF///qKPb/AAAAAP//6xcK///uhR////wcKf//6ozNCP//j2PX//2Q1HsF///8MKT//+qHrv8ADpR7///uh67/ABXwpP8AAAAACP8CTYeu/wAAAAAF/wANFHv/AAAAAP8ADIzN/wAKfXH/AAJUe/8ADNHsCP8AGJ64/wCI9cMF/wACUez/AAzrhf//90Uf/wAKZmb///LmZv8AAAAACP/+ZkAA/wAAAAAF///7oUj/AAAAAP///Rwp/wADh67/AADAAP8ABEeuCP8ADC4U/wBDXCkF/wAAwAD/AARHrv8ABCj2/wADh67/AARhSP8AAAAACP8BSY9c/wAAAAAF/wANGZr/AAAAAP8ADIzN/wAKfXH/AAJR7P8ADNR7CP8AFe4U/wB5QAAF/wACUez/AAzrhf//90Uf/wAKY9f///Lj1/8AAAAACP/+tnCk/wAAAAAF///7o9f/AAAAAP///Rma/wADij3/AADAAP8ABEeuCP8ADQKP/wBIMKQF/wAAwAD/AARHrv8ABC4U/wADh67/AARhSP8AAAAACP8Bmb1x/wAAAAAF/wANGZr/AAAAAP8ADIzN/wAKgAD/AAJPXP8ADOuFCP8AF+FI/wCEBR8F/wACVwr/AAzUe///90KP/wAKgAD///Lj1/8AAAAACP//Pzrh/wBF49cV/wBrj1z/AAAAAAX/ABO9cf8AAAAA/wAS1wr/ABAj1/8AA4eu/wATpmYI/wATBR//AGuR7AX/AANuFP8AE8AA///y0ez/AA/Zmv//7EKP/wAAAAAI//+UcKT/AAAAAAX//+wo9v8AAAAA///tQAD//+/zM////H1x///sXCkI///tD1z//5RwpAX///x9cf//7CuF/wANK4X///AeuP8AE71x/wAAAAAI//7gDM3/AAAAABX/AGuMzf8AAAAABf8AE8AA/wAAAAD/ABLUe/8AECPX/wADh67/ABOmZgj/ABMFH/8Aa5HsBf8AA24U/wATwAD///LUe/8AD9ma///sQAD/AAAAAAj//5RzM/8AAAAABf//7Cj2/wAAAAD//+1AAP//7/Mz///8euH//+xcKQj//+0R7P//lHCkBf///Hrh///sK4X/AA0o9v//8B64/wATwo//AAAAAAgO99f/ASLPZ/8Cu7rhFf//e+FI/wAAAAAF///qLhT/AAAAAP//6zCk///unrj///wXCv//6ozNCP//j49c//2R8KQF///8HCn//+qHrv8ADpR7///unrj/ABXXCv8AAAAACP8AhAUf/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARYUj/AAPo9v8AFXhSCP8AcGuF/wJuD1wF/wAD6Pb/ABVzM///8YUf/wARYUj//+omZv8AAAAACP8AasKP/wBz/XEV//+rsKT/AJheuAX///brhf8AEGPX///uTM3/AAqR7P//7auF/wAAAAAI///uAAD/AAAAAP//rcAA/wAAAAD//8vFH/8AAAAACP//+R64/wAAAAD///nAAP///AKP///9HCn///nFHwj///0cKf//+cUf/wAA/XH///imZv8ABHCk///6wo8I/wCFSj3//2JPXAX/AAnzM///9Drh/wAO1wr///j4Uv8ADuZm/wAAAAAI/wAeuFL/AAAAAP8AKNma/wAAAAD/ACNhSP8AAAAACP8ABkAA/wAAAAD/AAXHrv8AA09c/wADLhT/AAVhSAj/AAMwpP8ABWPX/wAAFHv/AAamZv///PhS/wAFeFIIDvfY/wEiz2f/Aru64RX//3vhSP8AAAAABf//6i4U/wAAAAD//+swpP//7p64///8Fwr//+qMzQj//4+PXP/9kfCkBf///Bwp///qh67/AA6Ue///7p64/wAV1wr/AAAAAAj/AIQFH/8AAAAABf8AFdR7/wAAAAD/ABTPXP8AEWFI/wAD6Pb/ABV4Ugj/AHBrhf8Cbg9cBf8AA+j2/wAVczP///GCj/8AEWFI///qKPb/AAAAAAj/AJxXCv8BHI9cFf///Trh/wAGhR////mcKf8ABD1x///46Pb/AAAAAAj//79KPf8AAAAA//+7Qo//AAAAAP//4Bma/wAAAAAI///wOFL/AAAAAP//8Vma///4Qo////dAAP//8wUfCP//lfCk//9itcMF///8WZr///qZmv///6FI///5Ao//AAMR7P//+j1xCP8AAw9c///6PXH/AAX64f///GPX/wAGh67/AAAAAAj/ACJrhf8AAAAA/wAmXrj/AAAAAP8AHmuF/wAAAAAI/wASVHv/AAAAAP8AD964///+Y9f/AA+XCv8AECPXCP8Am6uF/wChFwoF/wAE7hT/AAUXCv8AAWPX/wAHij3///064f8ABoUfCA732f8BIs9n/wK7uuEV//974Uj/AAAAAAX//+ouFP8AAAAA///rMKT//+6euP///BcK///qjM0I//+Pj1z//ZHwpAX///wcKf//6oeu/wAOlHv//+6euP8AFdcK/wAAAAAI/wCEBR//AAAAAAX/ABXUe/8AAAAA/wAUz1z/ABFhSP8AA+j2/wAVeFII/wBwa4X/Am4PXAX/AAPo9v8AFXMz///xgo//ABFhSP//6ij2/wAAAAAI/wCxMzP/AHmMzRX//4s64f8Ak7hSBf//9+Zm/wAKPXH///OeuP8ABgKP///y8zP/AAAAAAj//+VhSP8AAAAA///m7hT/AAAAAP//2hR7/wAAAAAI///g6Pb/AAAAAP//5cUf///1nCn//+6Cj///7M9cCP//hl64//96j1wF///7TM3///rUe////sUf///4ij3/AALUe///+ZwpCP8AAtHs///5mZr/AAZXCv//+964/wAG+uH/AAAAAAj/AC3AAP8AAAAA/wBD+FL/AAAAAP8ADxcK/wAAAAAI/wANT1z/AAAAAP8ADMUf/wAFjM3/AAj9cf8ACa4UCP8AMYzN/wA1bhQF/wAnaPb//88cKQX/AAn1w///85wp/wAPJmb///ieuP8AD2FI/wAAAAAI/wAUEez/AAAAAP8AEGFI/wAAAAD/AA1mZv8AAAAACP8AAL1x/wAAAAD/AA1mZv8AAAAA/wAlwo//AAAAAAj/AAR1w/8AAAAA/wAEyj3/AAAAAP8ABSPX/wAAAAAI/wAGxR//AAAAAP8ABi4U/wAD3rj/AALzM/8ABhcKCP8AAvMz/wAGFwr///8uFP8AB0AA///7z1z/AAVMzQgO99r/ASLPZ/8Cu7rhFf//e+FI/wAAAAAF///qLhT/AAAAAP//6zCk///unrj///wXCv//6ozNCP//j49c//2R8KQF///8HCn//+qHrv8ADpR7///unrj/ABXXCv8AAAAACP8AhAUf/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARYUj/AAPo9v8AFXhSCP8AcGuF/wJuD1wF/wAD6Pb/ABVzM///8YKP/wARYUj//+oo9v8AAAAACP8Ark9c/wD42ZoV//+UcKT/AAAAAAX//+wo9v8AAAAA///tQAD//+/zM////Hrh///sXCkI///tEez//5RwpAX///x64f//7Cj2/wANKPb///AhSP8AE8AA/wAAAAAI/wBrjM3/AAAAAAX/ABPAAP8AAAAA/wAS1Hv/ABAj1/8AA4eu/wATpmYI/wATBR//AGuR7AX/AANuFP8AE8AA///y1wr/AA/Zmv//7EKP/wAAAAAI//5U1Hv//00MzRX/AGuPXP8AAAAABf8AE71x/wAAAAD/ABLUe/8AECPX/wADh67/ABOo9gj/ABMFH/8Aa5HsBf8AA24U/wATvXH///LUe/8AD9wp///sQo//AAAAAAj//5RwpP8AAAAABf//7Cj2/wAAAAD//+1AAP//7/Ck///8euH//+xcKQj//+0R7P//lHCkBf///Hrh///sKPb/AA0o9v//8CFI/wATwo//AAAAAAgO+dn/AyVz6f8Cu1wpFf//fOj2/wAAAAAF///qKPb/AAAAAP//6zCk///uoUj///wZmv//6oo9CP//xZHs//68YUgF///+a4X///d1w///9KZm///98zP///r9cf8AB24UCP//Ohma/wFfwo8F///6DM3/AAjXCv//9ceu/wAFAo////RhSP8AAAAACP//WNma/wAAAAAF///qKPb/AAAAAP//6zMz///uoUj///wXCv//6oo9CP//j6j2//2SUewF///8GZr//+qHrv8ADpcK///uoUj/ABXUe/8AAAAACP8AgxcK/wAAAAAF/wAV1wr/AAAAAP8AFM9c/wARXrj/AAPo9v8AFXhSCP8AP1wp/wFeeFIF/wABfXH/AAiKPf8AC24U/wACDM3/AAUFH///+JHsCP8A13XD//6FSj0F/wAF8zP///dFH/8ACiFI///649f/AAu1w/8AAAAACP8AkMAA/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARXrj/AAPo9v8AFXhSCP8AcFcK/wJtq4UF/wADz1z/ABWMzf//8Wj2/wARXrj//+oo9v8AAAAACP/+EVHs/wBwlwoV/wBQj1z/AAAAAAX/ABL9cf8AAAAA///9T1z/ABZCj/8ACij2/wAKQo8I/wAQXrj/ABCKPf8AGVma///4R67/AA/64f//849cCP8ACpma///3wo//AAyFH///+CPX/wAMczP///q64Qj/ABpAAP//9OZm/wAckez/AAI4Uv8AG8eu////HCkI/wBRBR////11w/8ALgo9/wBFFwr/AAR9cf8ASgo9CP8AADMz/wADa4UF/wAAnrj/AAomZv//9+4U/wAIj1z///XUe/8AAAAACP8AAAAA/wAAAAD//639cf8AAAAA/////XH/AAAAAAj//+7PXP8AAAAA/wAAx67//+1Zmv//90AA///1uuEI///03Cn///LwpP//7VcK////PXH///FwpP8ABxmaCP//9+FI/wAD9cP///lPXP8ABkAA///4LhT/AAQ64Qj///e64f8ABHhS///3+uH/AATXCv//94eu/wAEIUgI///gT1z/AA9wpP//n0zN/wAI1wr//8/wpP//ymj2CP//4/Mz///guFL///hHrv//3jrh///8ij3//9jXCgj///8Zmv//9aj2/wAIOFL///cj1/8ACkUf/wAAAAAIDvn3/wK7Q0n/Ar31wxX//mxMzf8AAAAABf//mW4U/wAAAAD//54R7P//rj1x///tx67//5swpAj//8Mj1//+rzMzBf//7co9//+bLhT/AERhSP//rkAA/wBmlwr/AAAAAAj/AZOzM/8AAAAABf8AZpHs/wAAAAD/AGHuFP8AUcKP/wASOFL/AGTPXAj/ADzcKf8BUMzNBf8AEjXD/wBkz1z//7ueuP8AUcKP//+ZaPb/AAAAAAj//8DUe///M/XDFf//y2uF//7cnrgF///9q4X///MXCv//83Mz///1lwr///Lo9v8AAAAACP/+z/rh/wAAAAAF///y6Pb/AAAAAP//90KP/wAKa4X/AAJR7P8ADOZmCP8ANK4U/wEjYUgF/wACUez/AAzrhf8ADIo9/wAKY9f/AA0Zmv8AAAAACP8BL+uF/wAAAAAF/wANGZr/AAACj/8ACL1x///1mZr///2uFP//8xR7CP//X3Mz/wE4oUgV/wAJ8zP///Q64f8ADtcK///4+FL/AA7o9v8AAAAACP8AHrhS/wAAAAD/ACjXCv8AAAAA/wAjYUj/AAAAAAj/AAZAAP8AAAAA/wAFx67/AANPXP8AAy4U/wAFYUgI/wADK4X/AAVj1/8AABR7/wAGpmb///z4Uv8ABXhSCP//q7Ck/wCYXrgF///264X/ABBj1///7kzN/wAKkez//+2rhf8AAAAACP//7gAA/wAAAAD//629cf8AAAAA///Lx67/AAAAAAj///keuP8AAAAA///5wAD///wCj////Rwp///5xR8I///9HCn///nFH/8AAP1x///4qPb/AARwpP//+sAACA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eEez//649cf//7ceu//+bMKQI///DI9f//q8zMwX//+3KPf//my4U/wBEYUj//65AAP8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh7hT/AFHCj/8AEjhS/wBkz1wI/wA83Cn/AVDMzQX/ABI1w/8AZM9c//+7nrj/AFHCj///mWj2/wAAAAAI///A1Hv//zP1wxX//8trhf/+3J64Bf///auF///zFwr///NzM///9ZcK///y6Pb/AAAAAAj//s/64f8AAAAABf//8uj2/wAAAAD///dCj/8ACmuF/wACUez/AAzmZgj/ADSuFP8BI2FIBf8AAlHs/wAM64X/AAyKPf8ACmPX/wANGZr/AAAAAAj/AS/rhf8AAAAABf8ADRma/wAAAo//AAi9cf//9Zma///9rhT///MUewj//zkj1/8BJdHsFf8AIm4U/wAAAAD/ACZeuP8AAAAA/wAeaPb/AAAAAAj/ABJXCv8AAAAA/wAP3rj///5j1/8AD5R7/wAQI9cI/wCbq4X/AKEXCgX/AATuFP8ABRma/wABZmb/AAeHrv///Trh/wAGh64I///9OuH/AAaFH///+Zma/wAEPXH///jrhf8AAAAACP//v0eu/wAAAAD//7tFH/8AAAAA///gGZr/AAAAAAj///A1w/8AAAAA///xXCn///hCj///90AA///zBR8I//+V8KT//2K1wwX///xXCv//+pma////o9f///kCj/8AAw9c///6PXEI/wADD1z///o64f8ABgAA///8Y9f/AAaCj/8AAAAACA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eEez//649cf//7ceu//+bMKQI///DI9f//q8zMwX//+3KPf//my4U/wBEYUj//65AAP8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh7hT/AFHCj/8AEjhS/wBkz1wI/wA83Cn/AVDMzQX/ABI1w/8AZM9c//+7nrj/AFHCj///mWj2/wAAAAAI///A0ez//zP1wxX//8to9v/+3J64Bf///auF///zFwr///N1w///9ZcK///y6Pb/AAAAAAj//s/4Uv8AAAAABf//8uuF/wAAAAD///dCj/8ACmuF/wACUez/AAzmZgj/ADSuFP8BI2FIBf8AAk9c/wAM64X/AAyMzf8ACmPX/wANGZr/AAAAAAj/AS/rhf8AAAAABf8ADRwp/wAAAo//AAi9cf//9Zma///9q4X///MUewj//ryKPf8BKP1xFf8ALb1x/wAAAAD/AEP64f8AAAAA/wAPFwr/AAAAAAj/AA1Mzf8AAAAA/wAMxR//AAWMzf8ACQAA/wAJrhQI/wAxij3/ADVuFAX/ACdo9v//zxwpBf8ACfhS///znCn/AA8j1///+J64/wAPYUj/AAAAAAj/ABQUe/8AAAAA/wAQYUj/AAAAAP8ADWZm/wAAAAAI/wAAvXH/AAAAAP8ADWZm/wAAAAD/ACXAAP8AAAAACP8ABHXD/wAAAAD/AATMzf8AAAAA/wAFI9f/AAAAAAj/AAbFH/8AAAAA/wAGK4X/AAPeuP8AAvXD/wAGFwoI/wAC8zP/AAYXCv///zCk/wAHQAD///vPXP8ABUzNCP//izrh/wCTuFIF///35mb/AApAAP//8564/wAGAAD///LzM/8AAAAACP//5WFI/wAAAAD//+buFP8AAAAA///aFHv/AAAAAAj//+Do9v8AAAAA///lxR////WcKf//7oKP///sz1wI//+GXCn//3qPXAX///tKPf//+tR7///+x67///iMzf8AAtR7///5mZoI/wAC0ez///mZmv8ABlHs///73rj/AAcAAP8AAAAACA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eEez//649cf//7ceu//+bMKQI///DI9f//q8zMwX//+3KPf//my4U/wBEYUj//65AAP8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh7hT/AFHCj/8AEjhS/wBkz1wI/wA83Cn/AVDMzQX/ABI1w/8AZM9c//+7nrj/AFHCj///mWj2/wAAAAAI///A0ez//zP1wxX//8to9v/+3J64Bf///auF///zFwr///N1w///9ZcK///y6Pb/AAAAAAj//s/4Uv8AAAAABf//8uuF/wAAAAD///dCj/8ACmuF/wACUez/AAzmZgj/ADSuFP8BI2FIBf8AAk9c/wAM64X/AAyMzf8ACmPX/wANGZr/AAAAAAj/AS/rhf8AAAAABf8ADRwp/wAAAo//AAi9cf//9Zma///9q4X///MUewj//stFH/8BPJ64Ff8AUI9c/wAAAAAF/wAS/XH/AAAAAP///U9c/wAWRR//AAoo9v8ACkKPCP8AEF64/wAQij3/ABlZmv//+Eeu/wAP+uH///OPXAj/AAqZmv//98AA/wAMhR////gmZv8ADHMz///6uuEI/wAaQAD///TmZv8AHJHs/wACOFL/ABvHrv///xwpCP8AUQUf///9czP/AC4KPf8ARRma/wAEfXH/AEoKPQj/AAAzM/8AA2uFBf8AAJ64/wAKI9f///fuFP8ACJHs///11Hv/AAAAAAj/AAAAAP8AAAAA//+t/XH/AAAAAP////1x/wAAAAAI///uz1z/AAAAAP8AAMeu///tWZr///dAAP//9brhCP//9Nwp///y8KT//+1XCv///z1x///xcKT/AAcZmgj///fhSP8AA/XD///5T1z/AAZAAP//+C4U/wAEOuEI///3uuH/AAR4Uv//9/rh/wAE1wr///eHrv8ABCFICP//4FR7/wAPcKT//59Hrv8ACNcK///P8KT//8po9gj//+PzM///4LXD///4R67//949cf///Io9///Y1woI////FHv///WmZv8ACD1x///3I9f/AApFH/8AAAAACA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eEez//649cf//7ceu//+bMKQI///DI9f//q8zMwX//+3KPf//my4U/wBEYUj//65AAP8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh7hT/AFHCj/8AEjhS/wBkz1wI/wA83Cn/AVDMzQX/ABI1w/8AZM9c//+7nrj/AFHCj///mWj2/wAAAAAI///A1Hv//zP1wxX//8trhf/+3J64Bf///auF///zFwr///NzM///9ZcK///y6Pb/AAAAAAj//s/64f8AAAAABf//8uj2/wAAAAD///dCj/8ACmuF/wACUez/AAzmZgj/ADSuFP8BI2FIBf8AAlHs/wAM64X/AAyKPf8ACmPX/wANGZr/AAAAAAj/AS/rhf8AAAAABf8ADRma/wAAAo//AAi9cf//9Zma///9rhT///MUewj//96j1/8BEe4UFf8Aa49c/wAAAAAF/wATvXH/AAAAAP8AEtcK/wAQI9f/AAOHrv8AE6ZmCP8AEwUf/wBrkewF/wADbhT/ABPAAP//8tHs/wAP2Zr//+xCj/8AAAAACP//lHCk/wAAAAAF///sKPb/AAAAAP//7UAA///v8zP///x9cf//7FwpCP//7Q9c//+UcKQF///8gAD//+wrhf8ADSj2///wHrj/ABO9cf8AAAAACP/+4Ao9/wAAAAAV/wBrj1z/AAAAAAX/ABPAAP8AAAAA/wAS1Hv/ABAj1/8AA4eu/wATpmYI/wATBR//AGuR7AX/AANuFP8AE8AA///y1Hv/AA/Zmv//7EAA/wAAAAAI//+UczP/AAAAAAX//+wo9v8AAAAA///tQAD//+/zM////Hrh///sXCkI///tEez//5RwpAX///x64f//7CuF/wANKPb///AeuP8AE8AA/wAAAAAIDvjc/wI1HDb/AgrcKRX//8ao9v8ARZ64Bf//8pma/wAQR67//+WXCv8AAAAA///s2Zr//++4Ugj//3lXCv//jYeuBf//obhS/wByeFIF///ylwr/ABBHrv//5ZcK/wAAAAD//+zZmv//77hSCP//rhma//+6YUgF///s1wr//++1w///+1ma///lnCn/AA1mZv//77XDCP8AXko9//+Nh64F//95WZr//42HrgX//+zXCv//77XD///7WZr//+WcKf8ADWZm///vtcMI/wA5Vwr//7phSAX/AA1o9v//77hS/wAaaPb/AAAAAP8AEyZm/wAQR64I/wCGqPb/AHJ4UgX/AF5Hrv//jYeuBf8ADWj2///vuFL/ABpo9v8AAAAA/wATJmb/ABBHrgj/AFHmZv8ARZ64Bf8AEyZm/wAQSj3/AASo9v8AGmPX///ylwr/ABBKPQj//6G4Uv8AcnhSBf8AhqZm/wByeFIF/wATJmb/ABBFH/8ABKj2/wAaaPb///KXCv8AEEo9CA759/8Cu0NJ/wK99cMV//5sTM3/AAAAAAX//5luFP8AAAAA//+eEez//649cf//7ceu//+bMKQI///DI9f//q8zMwX//+3KPf//my4U/wBEYUj//65AAP8AZpcK/wAAAAAI/wGTszP/AAAAAAX/AGaR7P8AAAAA/wBh7hT/AFHCj/8AEjhS/wBkz1wI/wA83Cn/AVDMzQX/ABI1w/8AZM9c//+7nrj/AFHCj///mWj2/wAAAAAI//5hbhT//zP1wxX/AAJR7P8ADOuF/wAMij3/AApj1/8ADRma/wAAAAAI/wD6jM3/AAAAAAX//riHrv/+2eFIBf8BW8KP///rbhQV///9q4X///MXCv//83XD///1lwr///Lo9v8AAAAACP//CJma/wAAAAAF/wFDnCn/ASKo9gUO+dj/Aas7iv8DKlHsFf8ACfMz///0OuH/AA7XCv//+PhS/wAO5mb/AAAAAAj/AB64Uv8AAAAA/wAo1wr/AAAAAP8AI2FI/wAAAAAI/wAGQAD/AAAAAP8ABco9/wADT1z/AAMrhf8ABWFICP8AAy4U/wAFY9f/AAAR7P8ABqZm///8+FL/AAV4Ugj//6uwpP8AmF64Bf//9uuF/wAQYUj//+5Mzf8ACpR7///tq4X/AAAAAAj//+4AAP8AAAAA//+twAD/AAAAAP//y8Uf/wAAAAAI///5Hrj/AAAAAP//+cAA///8Ao////0cKf//+cUfCP///Rwp///5wo//AAD9cf//+Kj2/wAEcKT///rCjwj/AgMCj//+9bhSFf//gCZm/wAAAAAF///qKPb/AAAAAP//6zCk///unrj///wXCv//6oo9CP//rcUf//445mYF///9sKT///MXCv//83Mz///1nCn///LmZv8AAAAACP/+7Ao9/wAAAAAF///y6Pb/AAAAAP//90KP/wAKZmb/AAJR7P8ADOZmCP8AUjrh/wHHGZoF/wAD49f/ABV1w///8YUf/wARYUj//+oo9v8AAAAACP//gpR7/wAAAAAF///qK4X/AAAAAP//6y4U///unrj///wXCv//6oo9CP//qVHs//4gSj0F///tyj3//5t1w/8ARBma//+ubhT/AGY1w////7XDCP8BVx64////LhQF/wAAMzP/AAAAAP8AACuF/wAAFHv/AAAzM/8AAAAACP8AE/hS////64UF/wBmkez///+4Uv8AYiFI/wBRwAD/ABI1w/8AZOj2CP8AVt64/wHgo9cF/wADzM3/ABVeuP//8Wj2/wARYUj//+ouFP8AAAAACA752P8DKOwu/wK9wo8V//+AJmb/AAAAAAX//+oo9v8AAAAA///rMKT//+6hSP///BcK///qij0I//+txR///jjmZgX///2wpP//8xcK///zczP///WZmv//8uZm/wAAAAAI//7sCj3/AAAAAAX///Lo9v8AAAAA///3Qo//AApo9v8AAlHs/wAM5mYI/wBSOuH/AccZmgX/AAPj1/8AFXXD///xhR//ABFeuP//6ij2/wAAAAAI//+ClHv/AAAAAAX//+orhf8AAAAA///rLhT//+6hSP///BcK///qij0I//+pUez//iBHrgX//+3KPf//m3hS/wBEGZr//65uFP8AZjXD////tcMI/wFXHrj///8rhQX/AAAzM/8AAAAA/wAAK4X/AAAXCv8AADMz/wAAAAAI/wAT+FL////o9gX/AGaR7P///7hS/wBiIUj/AFHAAP8AEjXD/wBk64UI/wBW3rj/AeCj1wX/AAPPXP8AFV64///xZmb/ABFeuP//6i4U/wAAAAAI//5gYUj/AFnKPRX/ACJuFP8AAAAA/wAmXrj/AAAAAP8AHmj2/wAAAAAI/wASVwr/AAAAAP8AD964///+Zmb/AA+Ue/8AECPXCP8Am6uF/wChFHsF/wAE7hT/AAUZmv8AAWZm/wAHij3///064f8ABoeuCP///Trh/wAGhR////mZmv8ABD1x///464X/AAAAAAj//79Hrv8AAAAA//+7Qo//AAAAAP//4Bwp/wAAAAAI///wNcP/AAAAAP//8Vwp///4QAD///dAAP//8weuCP//lfCk//9itcMF///8Vwr///qZmv///6PX///5Ao//AAMPXP//+j1xCP8AAw9c///6OuH/AAYAAP///GFI/wAGgo//AAAAAAgO+dj/ATMSlP8DGq4UFf8ALcAA/wAAAAD/AEP4Uv8AAAAA/wAPFwr/AAAAAAj/AA1PXP8AAAAA/wAMwo//AAWMzf8ACQAA/wAJrhQI/wAxjM3/ADVuFAX/ACdo9v//zxwpBf8ACfXD///znCn/AA8mZv//+J64/wAPXrj/AAAAAAj/ABQUe/8AAAAA/wAQYUj/AAAAAP8ADWZm/wAAAAAI/wAAvXH/AAAAAP8ADWZm/wAAAAD/ACXAAP8AAAAACP8ABHhS/wAAAAD/AATKPf8AAAAA/wAFI9f/AAAAAAj/AAbFH/8AAAAA/wAGK4X/AAPeuP8AAvXD/wAGFwoI/wAC8zP/AAYXCv///zCk/wAHPXH///vPXP8ABU9cCP//izrh/wCTuFIF///35mb/AAo9cf//8564/wAGAo////LzM/8AAAAACP//5WFI/wAAAAD//+buFP8AAAAA///aFHv/AAAAAAj//+Do9v8AAAAA///lxR////WcKf//7oKP///szM0I//+GXCn//3qPXAX///tKPf//+tR7///+x67///iMzf8AAtR7///5nCkI/wAC0ez///mZmv8ABlHs///73rj/AAcAAP8AAAAACP8B9dma//+jDM0V//+AJmb/AAAAAAX//+oo9v8AAAAA///rMKT//+6euP///BcK///qij0I//+txR///jjmZgX///2wpP//8xcK///zczP///WcKf//8uZm/wAAAAAI//7sCj3/AAAAAAX///Lo9v8AAAAA///3Qo//AApmZv8AAlHs/wAM5mYI/wBSOuH/AccZmgX/AAPj1/8AFXXD///xhR//ABFhSP//6ij2/wAAAAAI//+ClHv/AAAAAAX//+orhf8AAAAA///rLhT//+6euP///BcK///qij0I//+pUez//iBKPQX//+3KPf//m3XD/wBEGZr//65uFP8AZjXD////tcMI/wFXHrj///8uFAX/AAAzM/8AAAAA/wAAK4X/AAAUe/8AADMz/wAAAAAI/wAT+FL////rhQX/AGaR7P///7hS/wBiIUj/AFHAAP8AEjXD/wBk6PYI/wBW3rj/AeCj1wX/AAPMzf8AFV64///xaPb/ABFhSP//6i4U/wAAAAAIDvnY/wMo7C7/Ar3CjxX//4AmZv8AAAAABf//6ij2/wAAAAD//+swpP//7qFI///8Fwr//+qKPQj//63FH//+OOZmBf///bCk///zFwr///NzM///9Zma///y5mb/AAAAAAj//uwKPf8AAAAABf//8uj2/wAAAAD///dCj/8ACmj2/wACUez/AAzmZgj/AFI64f8BxxmaBf8AA+PX/wAVdcP///GFH/8AEV64///qKPb/AAAAAAj//4KUe/8AAAAABf//6iuF/wAAAAD//+suFP//7qFI///8Fwr//+qKPQj//6lR7P/+IEeuBf//7co9//+beFL/AEQZmv//rm4U/wBmNcP///+1wwj/AVceuP///yuFBf8AADMz/wAAAAD/AAArhf8AABcK/wAAMzP/AAAAAAj/ABP4Uv///+j2Bf8AZpHs////uFL/AGIhSP8AUcAA/wASNcP/AGTrhQj/AFbeuP8B4KPXBf8AA89c/wAVXrj///Frhf8AEV64///qKPb/AAAAAAj//xl64f8AReZmFf8Aa49c/wAAAAAF/wATvXH/AAAAAP8AEtma/wAQI9f/AAOCj/8AE6j2CP8AEwUf/wBrkewF/wADbhT/ABO9cf//8tR7/wAP3Cn//+xCj/8AAAAACP//lHCk/wAAAAAF///sKPb/AAAAAP//7UAA///v8zP///x64f//7FmaCP//7RHs//+UcKQF///8euH//+wo9v8ADSj2///wIUj/ABPCj/8AAAAACP/+4Aeu/wAAAAAV/wBrj1z/AAAAAAX/ABO9cf8AAAAA/wAS2Zr/ABAj1/8AA4KP/wATqPYI/wATBR//AGuR7AX/AANuFP8AE71x///y1Hv/AA/cKf//7EKP/wAAAAAI//+UcKT/AAAAAAX//+wo9v8AAAAA///tQAD//+/zM////Hrh///sWZoI///tEez//5RwpAX///x9cf//7Cj2/wANK4X///AhSP8AE71x/wAAAAAIDvlh/wFULA//AxWcKRX/ACJrhf8AAAAA/wAmXrj/AAAAAP8AHmuF/wAAAAAI/wASVHv/AAAAAP8AD964///+Y9f/AA+XCv8AECPXCP8Am6uF/wChFwoF/wAE7hT/AAUXCv8AAWPX/wAHij3///064f8ABoeuCP///Trh/wAGhR////mcKf8ABD1x///46Pb/AAAAAAj//79KPf8AAAAA//+7Qo//AAAAAP//4Bma/wAAAAAI///wOFL/AAAAAP//8Vwp///4Qo////dAAP//8wUfCP//leuF//9itcMF///8WZr///qZmv///6FI///5Ao//AAMPXP//+j1xCP8AAxHs///6OFL/AAX9cf///GZm/wAGh67/AAAAAAj/AaBUe///pjXDFf//WI9c/wAAAAAF///x+FL/AAAAAP//8co9///4vXH///a1w///9BwpCP//XMAA//8u8KQF///7cKT///oj1///9m4U/wABgAD///0Hrv8ABw9cCP//qWZm/wDOXCkF///7KPb/AAvj1///9GZm/wAHQo////IR7P8AAAAACP//WJHs/wAAAAAF///tszP/AAAAAP//8Qeu///sY9f/AAaCj///8HrhCP8AqkzN//5p+FIF/wAA1Hv///jwpP8AAMAA///5T1z/AAC9cf//+PMzCP//3Ao9//84+uEF///8Fwr//+qHrv8ADpcK///uo9f/ABXUe/8AAAAACP8AhAUf/wAAAAAF/wAV1wr/AAAAAP8AFM9c/wARXCn/AAPo9v8AFXhSCP8AI/hS/wDHBR8F/wAC3Cn/AAZmZv8AAszN/wAGOuH/AALhSP8ABmuFCP8BPlHs/wGXszMF/wAMGZr/AA+Zmv//+DCk/wATnCn//+2cKf8AAAAACA75vP8CculV/wGPwAAV///Kh67/AAAAAAX///f9cf8AAAAA///7FHv/AAX64f8AAWj2/wAHzM0I/wAT64X/AHJHrgX/AANeuP8AE1cK/wAC3rj/ABBuFP8AAseu/wAQAo8I/wALOFL/AEBeuP//znCk/wA66Pb//76o9v8AAAAACP//Ph64/wAAAAAF//+hTM3/AAAAAP//pRwp//+0TM3//+764f//ovMzCP//qnMz//4VJmYF///8D1z//+lo9v8AEWFI///rVHv/ABbuFP8AAAAACP8AdCPX/wAAAAAF/wAZVwr/AAAAAP8AFaj2/wASOuH/AARR7P8AGPrhCP8AUQAA/wHUoUgF/wABlHv/AAimZv8ACLrh/wAHT1z/AAjCj/8AAAAACP8AP6Zm/wAAAAAF/wAIQAD/AAAAAP8ABjhS///4ij3///6KPf//9+ZmCP//7Ueu//+YB64F///u7hT//6Fo9v8AQEKP//+zDM3/AGBPXP8AAAAACP8ANXMz/wAAAAAF/wAHszP/AAAAAP8ABS4U///5zM3///6o9v//+G4UCP//+qj2///iT1wF///+a4X///cuFP//92FI///4yj3///cKPf8AAAAACP//HAKP/wAAAAAF///pMzP/AAAAAP//6vMz///ua4X///vuFP//6ZR7CP//7tma//+hBR8F///7z1z//+jmZv8AD/1x///s64X/ABeCj/8AAAAACP8BB7Ck////7hQF/wBfAAD/AAAAAP8AWwKP/wBL+FL/ABDhSP8AXWFICP8ACpwp/wA63rgF/wAQ/XH/AF4XCv//wCuF/wBNa4X//59XCv8AAAAACA75ov8BeT/L/wLteFIV/wAI9cP///Vrhf8ADVwp///5qPb/AA1mZv8AAAAACP8AG6Zm/wAAAAD/ACTCj/8AAAAA/wAf1wr/AAAAAAj/AAWhSP8AAAAA/wAFNcP/AAL64f8AAtma/wAE1woI/wAC3Cn/AATZmv8AABHs/wAF+uH///1FH/8ABO4UCP//tB64/wCJI9cF///30ez/AA69cf//8BR7/wAJhR///++AAP8AAAAACP//78zN/wAAAAD//7X4Uv8AAAAA///RAAD/AAAAAAj///nPXP8AAAAA///6YUj///xo9v///WZm///6Y9cI///9Zmb///pj1/8AAOZm///5Y9f/AAP9cf//+0UfCP8B0uFI//y4czMV//9LvXH/Aii1wwX///XhSP8AHNma///myj3/AAd1w///83Mz/wAAAAAI///3NcP////o9v//wMzN/wAAszP///RXCv///8euCP8AAAAA/wAAFwoF///gOFL///7AAP//4aZm///9hR///+h4Uv//4Eo9CP/+k2j2//3Xij0F///uzM3//+g1w/8ADTCk///iXCn/ABvHrv8AAAAACP8Al7Ck/wAAAAAF/wANIUj/AAAAAP8ADTrh/wAHEez/AAgo9v8AC2PXCP8AF89c/wAhqPYF/wAKeFL/ABAcKQX/ASgwpP8AAAAABf8ADrhS///QPXEF/wADxR////OcKf8ACpwp///3/XH/AAyj1/8AAAAACP8Aj6j2/wAAAAAF/wAYMKT/AAACj/8AE8KP/wAb+uH///g9cf8AF8UfCP/+ZKj2/wCywo8V/wBeT1z/AI/euAX/AC1zM///cCFIBQ75ov8C1Cef/wAz1HsV//9LwAD/Aii1wwX///XeuP8AHNma///mzM3/AAd1w///83Mz/wAAAAAI///3MzP////o9v//wMzN/wAAszP///RZmv///8euCP8AAAAA/wAAFwoF///gNcP///7AAP//4aj2///9hR///+h4Uv//4Eo9CP/+k2Zm//3Xij0F///uz1z//+g1w/8ADS4U///iXCn/ABvHrv8AAAAACP8Al7Ck/wAAAAAF/wANI9f/AAAAAP8ADThS/wAHEez/AAgo9v8AC2PXCP8AF89c/wAhqPYF/wAKeFL/ABAcKQX/ASgwpP8AAAAABf8ADrhS///QPXEF/wADxR////OcKf8ACp64///3/XH/AAyhSP8AAAAACP8Aj6uF/wAAAAAF/wAYMKT/AAACj/8AE8Uf/wAb+uH///g4Uv8AF8UfCP/+ZKj2/wCywo8V/wBeT1z/AI/euAX/AC11w///cCFIBf//zEKP/wH19cMV/wAe+uH/AAAAAP8AIoeu/wAAAAD/ABthSP8AAAAACP8AEH1x/wAAAAD/AA5KPf///ozN/wAOBR//AA6Hrgj/AIwcKf8AkPrhBf8ABG4U/wAElHv/AAFAAP8ABso9///9go//AAXeuAj///2FH/8ABd64///6PXH/AAPPXP//+Z64/wAAAAAI///Fwo//AAAAAP//wiPX/wAAAAD//+NMzf8AAAAACP//8co9/wAAAAD///LR7P//+Qeu///4IUj///RR7Aj//6CKPf//cnCkBf///LXD///7IUj///+rhf//+bhS/wACwo////rPXAj/AAK9cf//+tHs/wAFZmb///zAAP8ABd64/wAAAAAIDvmi/wER46L/At8R7BX/ACkrhf8AAAAA/wA9LhT/AAAAAP8ADZHs/wAAAAAI/wAL+uH/AAAAAP8AC31x/wAFAAD/AAgZmv8ACLhSCP8ALJma/wAwFHsF/wAjdcP//9QAAAX/AAj4Uv//9Nma/wANoUj///lZmv8ADdma/wAAAAAI/wASD1z/AAAAAP8ADr1x/wAAAAD/AAwPXP8AAAAACP8AAKuF/wAAAAD/AAwPXP8AAAAA/wAh+uH/AAAAAAj/AAQCj/8AAAAA/wAEUez/AAAAAP8ABKFI/wAAAAAI/wAGFwr/AAAAAP8ABY9c/wADfXH/AAKmZv8ABX1xCP8AAqZm/wAFfXH///9FH/8ABoAA///8OuH/AATHrgj//5bmZv8AhPCkBf//+LXD/wAJNcP///TcKf8ABWj2///0QAD/AAAAAAj//+gKPf8AAAAA///pcKT/AAAAAP//3d64/wAAAAAI///kB67/AAAAAP//6GFI///2pmb///BFH///7rhSCP//koeu//+H5mYF///7wo////tcKf///uZm///5R67/AAKKPf//+kAACP8AAozN///6QAD/AAWzM////Eeu/wAGSj3/AAAAAAj/AcJFH//9VMKPFf//S71x/wIotcMF///14Uj/ABzZmv//5so9/wAHdcP///NzM/8AAAAACP//9zXD////6Pb//8DMzf8AALMz///0Vwr////Hrgj/AAAAAP8AABcKBf//4DhS///+wAD//+GmZv///YUf///oeuH//+BKPQj//pNmZv/914o9Bf//7szN///oNcP/AA0wpP//4lwp/wAbx67/AAAAAAj/AJewpP8AAAAABf8ADSFI/wAAAAD/AA064f8ABxHs/wAIKPb/AAtj1wj/ABfPXP8AIaj2Bf8ACnhS/wAQHCkF/wEoMKT/AAAAAAX/AA64Uv//0D1xBf8AA8Uf///znCn/AAqcKf//9/1x/wAMo9f/AAAAAAj/AI+o9v8AAAAABf8AGDCk/wAAAo//ABPHrv8AG/rh///4OFL/ABfFHwj//mSo9v8AssKPFf8AXk9c/wCP3rgF/wAtczP//3AhSAUO+aL/AtQowf8AM9R7Ff//S71x/wIotcMF///14Uj/ABzZmv//5so9/wAHdcP///NzM/8AAAAACP//9zXD////6Pb//8DPXP8AALMz///0VHv////Hrgj/AAAAAP8AABcKBf//4Drh///+wAD//+Gj1////YUf///oeuH//+BKPQj//pNmZv/914o9Bf//7szN///oNcP/AA0wpP//4lwp/wAbx67/AAAAAAj/AJewpP8AAAAABf8ADSFI/wAAAAD/AA064f8ABxHs/wAIKPb/AAtj1wj/ABfPXP8AIaj2Bf8ACnhS/wAQHCkF/wEoMKT/AAAAAAX/AA64Uv//0D1xBf8AA8Uf///znCn/AAqcKf//9/1x/wAMo9f/AAAAAAj/AI+o9v8AAAAABf8AGDMz/wAAAo//ABPFH/8AG/rh///4OFL/ABfFHwj//mSo9v8AssKPFf8AXk9c/wCP3rgF/wAtczP//3AhSAX//11Cj/8CCpmaFf8ASIKP/wAAAAAF/wARGZr/AAAAAP///ZHs/wAUB67/AAkj1/8ACT1xCP8ADr1x/wAO49f/ABbPXP//+QzN/wAOY9f///TMzQj/AAmHrv//+JR7/wALQo////juFP8ACzhS///7QAAI/wAXnrj///YFH/8AGbXD/wAB+uH/ABkCj////zhSCP8ASOuF///9tcP/AClwpP8APi4U/wAEBR//AEKeuAj/AAAwpP8AAxR7Bf8AAIzN/wAJIUj///i9cf8AB7hS///22Zr/AAAAAAj/AAAAAP8AAAAA//+2MKT/AAAAAP////1x/wAAAAAI///wh67/AAAAAP8AALMz///vNcP///geuP//9sKPCP//9frh///0QAD//+81w////09c///y49f/AAZj1wj///iuFP8AA49c///5+uH/AAWhSP//+PhS/wADzM0I///4j1z/AAQHrv//+Meu/wAEWZr///hhSP8AA7XDCP//43rh/wAN5mb//6j1w/8AB/Mz///UwAD//8/Hrgj//+bCj///49ma///5DM3//+GcKf///OPX///cwo8I////MKT///awpP8AB2Zm///4B67/AAk9cf8AAAAACA75ov8C1CjB/wAz1HsV//9LvXH/Aii1wwX///XhSP8AHNma///myj3/AAd1w///83Mz/wAAAAAI///3NcP////o9v//wM9c/wAAszP///RUe////8euCP8AAAAA/wAAFwoF///gOFL///7AAP//4aZm///9hR///+h64f//4Eo9CP/+k2Zm//3Xij0F///uzM3//+g1w/8ADTCk///iXCn/ABvHrv8AAAAACP8Al7Ck/wAAAAAF/wANIUj/AAAAAP8ADTrh/wAHEez/AAgo9v8AC2PXCP8AF89c/wAhqPYF/wAKeFL/ABAcKQX/ASgwpP8AAAAABf8ADrhS///QPXEF/wADxR////OcKf8ACpwp///3/XH/AAyj1/8AAAAACP8Aj6j2/wAAAAAF/wAYMzP/AAACj/8AE8Uf/wAb+uH///g4Uv8AF8UfCP/+ZKj2/wCywo8V/wBeT1z/AI/euAX/AC1zM///cCFIBf8AQSZm/wHf5mYV/wBk7hT/AAAAAAX/ABKFH/8AAAAA/wARrhT/AA8mZv8AA0zN/wAScKQI/wAR3Cn/AGTwpAX/AAM1w/8AEoeu///zpmb/AA7hSP//7Xrh/wAAAAAI//+bEez/AAAAAAX//+1j1/8AAAAA///uZmb///DwpP///LMz///tkewI///uOuH//5sR7AX///yzM///7V64/wAMWZr///EcKf8AEoeu/wAAAAAI//7xxR//AAAAABX/AGTuFP8AAAAABf8AEoeu/wAAAAD/ABGrhf8ADyZm/wADT1z/ABJwpAj/ABHZmv8AZPCkBf8AAzXD/wASh67///OmZv8ADuFI///tfXH/AAAAAAj//5sR7P8AAAAABf//7WFI/wAAAAD//+5mZv//8PCk///8tcP//+2R7Aj//+464f//mxHsBf///LCk///tXrj/AAxZmv//8Rwp/wASh67/AAAAAAgO+aL/AtQowf8AM9R7Ff//S71x/wIotcMF///14Uj/ABzZmv//5so9/wAHdcP///NzM/8AAAAACP//9zXD////6Pb//8DMzf8AALMz///0Vwr////Hrgj/AAAAAP8AABcKBf//4Drh///+wAD//+Gj1////YUf///oeuH//+BKPQj//pNmZv/914o9Bf//7szN///oNcP/AA0wpP//4lwp/wAbx67/AAAAAAj/AJewpP8AAAAABf8ADSFI/wAAAAD/AA064f8ABxHs/wAIKPb/AAtj1wj/ABfPXP8AIaj2Bf8ACnhS/wAQHCkF/wEoMKT/AAAAAAX/AA64Uv//0D1xBf8AA8Uf///znCn/AAqcKf//9/1x/wAMo9f/AAAAAAj/AI+o9v8AAAAABf8AGDCk/wAAAo//ABPHrv8AG/rh///4OFL/ABfFHwj//mSo9v8AssKPFf8AXk9c/wCP3rgF/wAtczP//3AhSAX///XzM/8B5NcKFf8AARHs////9cP/AAER7P///964/wABFwr/AAAAAAj/AAEHrv8AAAAA/wABAo//AAAhSP8AAQeu/wAACj0I/wABEez////1w/8AAQ9c////3rj/AAEXCv8AAAAACP8AAQeu/wAAAAD/AAEHrv8AACFI/wABBR//AAAKPQj/AAER7P////XD/wABD1z////euP8AARcK/wAAAAAI/wABB67/AAAAAP8AAQUf/wAAIUj/AAEFH/8AAAo9CP8AQuj2///9xR//AC+64f8AM/Mz/wADaPb/AD3Uewj/AAOZmv8AQSPX///PuuH/ADirhf//wbXD///9+uEI///+64X/AAAKPf///vXD/wAAIUj///7o9v8AAAAACP///vXD/wAAAAD///764f///964///++uH////1wwj///7o9v8AAAo9///+7hT/AAAhSP///vCk/wAAAAAI///+9cP/AAAAAP///vrh////3rj///764f////XDCP///uj2/wAACj3///7rhf8AACFI///+64X/AAAAAAj///71w/8AAAAA///+/XH////euP///vrh////9cMI///+6Pb/AAAKPf///vXD/wAAIUj///7o9v8AAAAACP///vMz/wAAAAD///79cf///964///++uH////1wwj//6GR7P8AAyPX///Hz1z//4CKPf8ARceu//+1XrgI/wASbhT//+xFH/8AGjMz///yUez/AB9wpP8AAQUfCP//5xwp/wCMx64V/wAMFwr/ACiCj/8APFma///9xR//AAmHrv//1tHsCP8AAAzN////wo//AAAMzf///8eu/wAAD1z////FHwj/AAN4Uv//8HXD////B67///APXP//+4eu///xK4UI///zlwr//9bo9v//wuZm/wAB1Hv///ccKf8AKf1xCP///NR7/wAO49f/AACzM/8AEH1x/wAEtcP/AA/KPQgO+vb/BFrHef8Cgy4UFf/9Wx64/wAAAAAF/wAAAAD///4KPQX///RUe/8AABHs///2Fwr/AAAHrv///AzN////7hQI/wAAAAD/AAAXCgX//+A64f///sAA///ho9f///2FH///6HhS///gSj0I//6TaPb//deKPQX//+7Mzf//6DXD/wANMKT//+JcKf8AG8eu/wAAAAAI/wCXsKT/AAAAAAX/AA0hSP8AAAAA/wANOuH/AAcR7P8ACCj2/wALZmYI/wAXz1z/ACGmZgX/AAp4Uv8AEBwpBf8BKDCk/wAAAAAF/wAOuFL//9BAAAX/AAPFH///85wp/wAKnCn///f64f8ADKPX/wAAAAAI/wAHuFL/AAAAAAX////9cf///+4UBf8BwN64/wAAAAAF/wAO2Zr/AAAAAP8ADbXD/wALbhT/AAKj1/8ADpwpCP8AFiZm/wB7Qo8F/wABVwr/AAdrhf///kKP/wAHD1z///uAAP8ABWFICP//+4KP/wAFYUj///lZmv8AAvhS///4czP/AAAAAAj//qSPXP///9cKBf//65ma/wA+j1wF/wE1Jmb/AAAAAAX/AA7Zmv8AAAAA/wANszP/AAtuFP8AAqZm/wAOmZoI/wATvXH/AG0euAX/AAFUe/8AB24U///+Qo//AAcPXP//+4KP/wAFYUgI///7gAD/AAVhSP//+Vwp/wAC9cP///hzM/8AAAAACP/+fAzN////0ewF////czP///xCjwX//+jzM/8ARrCkBf8B8e4U/wAAAAAF/wAO3Cn/AAAAAP8ADbXD/wALeFL/AAKhSP8ADqPXCP8AFX1x/wB20ewF/wACwAD/AA84Uv//9Vwp/wAM+uH///BKPf8AAAAACP/83go9//5jaPYV/wBeT1z/AI/euAX/AC1zM///cCFIBQ75Ff8CcEJf/wKDLhQV//6jzM3/AAAAAAX//6FMzf8AAAAA//+lHCn//7RMzf//7vrh//+i8zMI///ITM3//tFhSAX///emZv//0j1x/wAKXCn//9TmZv8AGx64///feFII/wAbHrj//999cf8AKI9c///uGZr/AC6Hrv8AAAAACP8AUAKP/wAAAAAF///2DM3//914Uv//9lcK///fGZr///0Cj///+AKPCP///Yo9///5Zmb/AACMzf//+Kj2/wADbhT///nZmgj/AANuFP//+dcK/wAF9cP///uj1/8ABuj2///+oUgI/wAS3Cn///xAAP8AFwzN///7BR//AAjXCv///HXDCP8AHAUf///0wAD///vHrv//3964///rmZr///RAAAj//+0Zmv//9Rwp///gQo//AAIhSP//5yuF/wAN2ZoI///5qPb/AAOMzf//+Kj2/wAAq4X///mR7P///ZR7CP//+bCk///9nrj///rmZv//+szN///9BR////jCjwj///gPXP//6tcKBf//+3Ck///z1wr/AAXrhf//8mj2/wAMBR////sXCgj/AANMzf///qZm/wADDM3///7R7P8AAjrh////R64I/wBJnCn//+gmZv8AYf1x/wAPOFL/ACLZmv8ANlmaCP8AEkUf/wAcjM3/AAKXCv8ALrXD///g2Zr/AB5Zmgj///Grhf8ADfXD///pHCn/AAswpP//4Qo9/wAINcMI///9gAD/AACo9v///eFI/wABrhT///7Hrv8AAko9CP///so9/wACSj3////Mzf8AArMz/wAA2Zr/AAJwpAj/AA5PXP8AKQzNBf8As7rh/wAAAAAF/wAWa4X/AAAAAP8AFYAA/wAR8KT/AAQAAP8AFg9cCP8AESPX/wBfEewF/wAEMzP/ABcMzf//8A9c/wATIUj//+hwpP8AAAAACP/+0PXD/wAAAAAF///8I9f/AAAAAP///LMz/wABZmb///3euP8AAoo9CP///eFI/wACjM3///8zM/8AA3rh/wAArhT/AAPKPQj/AC9mZv8BBSZmBf8AAZR7/wAIpmb/AAi64f8AB09c/wAIwo//AAAAAAj/AS8KPf8AAAAABf8AFso9/wAAAAD/ABUPXP8AEY9c/wAEFHv/ABZuFAj/ABDMzf8AXOPXBf8ABDCk/wAXCj3///APXP8AEyFI///ocKT/AAAAAAgO+Uf/AYSUoP8C7XhSFf8ACPXD///1a4X/AA1Zmv//+aj2/wANaPb/AAAAAAj/ABumZv8AAAAA/wAkwo//AAAAAP8AH9cK/wAAAAAI/wAFnrj/AAAAAP8ABTXD/wAC+uH/AALcKf8ABNcKCP8AAtma/wAE2Zr/AAAPXP8ABfrh///9R67/AATuFAj//7QhSP8AiSPXBf//99R7/wAOvXH///AUe/8ACYUf///vfXH/AAAAAAj//+/Mzf8AAAAA//+1+FL/AAAAAP//0QKP/wAAAAAI///5z1z/AAAAAP//+l64///8aPb///1o9v//+mPXCP///WZm///6Y9f/AADj1///+WPX/wAEAAD///tFHwj/AZ8cKf//B8zNFf/97W4U/wAAAAAF///ph67/AAAAAP//6nhS///uBR////v64f//6ej2CP//mqPX//3PI9cF/wAAAAD////9cQX///4FH///9NR7/wACnrj///VwpP8ABrrh///39cMI/wAGvXH///f1w/8ACf1x///7kez/AAteuP8AAAAACP8CEpHs/wAAAAAF/wAO3Cn/AAAAAP8ADbXD/wALbhT/AAKhSP8ADpwpCP8AFij2/wB7QAAF/wABVwr/AAduFP///kKP/wAHD1z///uAAP8ABWFICP//+4AA/wAFYUj///lcKf8AAvXD///4czP/AAAAAAj//o9o9v///89cBf8ACvMz/wA8q4UF/wAAKPb/AADuFP8AATXD/wABBR//AAD1w/8AAAAACP8BKJwp/wAAAAAF/wAO2Zr/AAAAAP8ADbMz/wALbhT/AAKmZv8ADpmaCP8AE71x/wBtHrgF/wABVwr/AAduFP///kKP/wAHD1z///uAAP8ABWFICP//+4AA/wAFYUj///lcKf8AAvXD///4czP/AAAAAAj//teUe////89cBf8AC7XD/wBBAo8F/wAAKPb/AADuFP8AATXD/wABBR//AADzM/8AAAAACP8BcMUf/wAAAAAF/wAO3rj/AAAAAP8ADbMz/wALeFL/AAKhSP8ADqPXCP8AFYAA/wB20ewF/wACwo//AA81w///9Vma/wAM+uH///BMzf8AAAAACA75R/8BX8pj/wLcjM0V/wAe+uH/AAAAAP8AIoeu/wAAAAD/ABthSP8AAAAACP8AEH1x/wAAAAD/AA5KPf///ozN/wAOBR//AA6Hrgj/AIwcKf8AkPrhBf8ABG4U/wAElHv/AAFAAP8ABso9///9hR//AAXeuAj///2Cj/8ABd64///6PXH/AAPPXP//+aFI/wAAAAAI///FwAD/AAAAAP//wiPX/wAAAAD//+NMzf8AAAAACP//8czN/wAAAAD///LPXP//+Qeu///4IUj///RR7Aj//6CKPf//cnCkBf///LhS///7IUj///+rhf//+bhS/wACwAD///rPXAj/AALAAP//+tHs/wAFY9f///zAAP8ABd64/wAAAAAI/wFL8KT//6ahSBX//e1uFP8AAAAABf//6Yeu/wAAAAD//+p4Uv//7gUf///7+uH//+no9gj//5qj1//9zyPXBf8AAAAA/////XEF///+BR////TUe/8AAp64///1cKT/AAa64f//9/XDCP8ABr1x///39cP/AAn9cf//+5Hs/wALXrj/AAAAAAj/AhKR7P8AAAAABf8ADtwp/wAAAAD/AA21w/8AC24U/wACoUj/AA6cKQj/ABYo9v8Ae0AABf8AAVcK/wAHbhT///5Cj/8ABw9c///7gAD/AAVhSAj///uAAP8ABWFI///5XCn/AAL1w///+HMz/wAAAAAI//6PaPb////PXAX/AArzM/8APKuFBf8AACj2/wAA7hT/AAE1w/8AAQUf/wAA9cP/AAAAAAj/ASicKf8AAAAABf8ADtma/wAAAAD/AA2zM/8AC24U/wACpmb/AA6Zmgj/ABO9cf8AbR64Bf8AAVcK/wAHbhT///5Cj/8ABw9c///7gAD/AAVhSAj///uAAP8ABWFI///5XCn/AAL1w///+HMz/wAAAAAI//7XlHv////PXAX/AAu1w/8AQQKPBf8AACj2/wAA7hT/AAE1w/8AAQUf/wAA8zP/AAAAAAj/AXDFH/8AAAAABf8ADt64/wAAAAD/AA2zM/8AC3hS/wACoUj/AA6j1wj/ABWAAP8AdtHsBf8AAsUf/wAPNcP///VZmv8ADPrh///wSj3/AAAAAAgO+Uf/AQGmjP8C3xHsFf8AKS4U/wAAAAD/AD0rhf8AAAAA/wANlHv/AAAAAAj/AAv4Uv8AAAAA/wALgAD/AAUAAP8ACBma/wAIuFII/wAslwr/ADAUewX/ACN4Uv//1AAABf8ACPhS///02Zr/AA2euP//+Vma/wAN2Zr/AAAAAAj/ABIPXP8AAAAA/wAOwAD/AAAAAP8ADAzN/wAAAAAI/wAArhT/AAAAAP8ADA9c/wAAAAD/ACH64f8AAAAACP8ABAKP/wAAAAD/AARPXP8AAAAA/wAEoUj/AAAAAAj/AAYXCv8AAAAA/wAFkez/AAN9cf8AAqPX/wAFfXEI/wACpmb/AAV9cf///0eu/wAGgAD///w4Uv8ABMeuCP//luj2/wCE8KQF///4tcP/AAk1w///9Nwp/wAFaPb///Q9cf8AAAAACP//6AzN/wAAAAD//+lwpP8AAAAA///d3rj/AAAAAAj//+QFH/8AAAAA///oY9f///amZv//8EKP///uuFII//+Sh67//4fmZgX///vCj///+1wp///+6Pb///lHrv8AAoo9///6QAAI/wACh67///o9cf8ABbXD///8Sj3/AAZKPf8AAAAACP8BqhR7//+kHCkV//3tbhT/AAAAAAX//+mHrv8AAAAA///qeFL//+4FH///+/rh///p6PYI//+ao9f//c8j1wX/AAAAAP////1xBf///gUf///01Hv/AAKeuP//9XCk/wAGuuH///f1wwj/AAa9cf//9/XD/wAJ/XH///uR7P8AC164/wAAAAAI/wISkez/AAAAAAX/AA7cKf8AAAAA/wANtcP/AAtuFP8AAqFI/wAOnCkI/wAWKPb/AHtAAAX/AAFXCv8AB24U///+Qo//AAcPXP//+4AA/wAFYUgI///7gAD/AAVhSP//+Vwp/wAC9cP///hzM/8AAAAACP/+j2j2////z1wF/wAK8zP/ADyrhQX/AAAo9v8AAO4U/wABNcP/AAEFH/8AAPXD/wAAAAAI/wEonCn/AAAAAAX/AA7Zmv8AAAAA/wANszP/AAtuFP8AAqZm/wAOmZoI/wATvXH/AG0euAX/AAFXCv8AB24U///+Qo//AAcPXP//+4AA/wAFYUgI///7gAD/AAVhSP//+Vwp/wAC9cP///hzM/8AAAAACP/+15R7////z1wF/wALtcP/AEECjwX/AAAo9v8AAO4U/wABNcP/AAEFH/8AAPMz/wAAAAAI/wFwxR//AAAAAAX/AA7euP8AAAAA/wANszP/AAt4Uv8AAqPX/wAOo9cI/wAVfXH/AHbR7AX/AALFH/8ADzXD///1WZr/AAz64f//8Eo9/wAAAAAIDvlH/wKruwf/AoMuFBX//e1uFP8AAAAABf//6Yeu/wAAAAD//+p4Uv//7gUf///7+uH//+no9gj//5qj1//9zyPXBf8AAAAA/////XEF///+BR////TUe/8AAp64///1cKT/AAa64f//9/XDCP8ABr1x///39cP/AAn9cf//+5Hs/wALXrj/AAAAAAj/AhKR7P8AAAAABf8ADtwp/wAAAAD/AA21w/8AC24U/wACoUj/AA6cKQj/ABYo9v8Ae0AABf8AAVcK/wAHbhT///5Cj/8ABw9c///7gAD/AAVhSAj///uAAP8ABWFI///5XCn/AAL1w///+HMz/wAAAAAI//6PaPb////PXAX/AArzM/8APKuFBf8AACj2/wAA7hT/AAE1w/8AAQUf/wAA9cP/AAAAAAj/ASicKf8AAAAABf8ADtma/wAAAAD/AA2zM/8AC24U/wACpmb/AA6Zmgj/ABPAAP8AbRwpBf8AAVcK/wAHbhT///5Cj/8ABw9c///7gAD/AAVhSAj///uCj/8ABWFI///5WZr/AAL1w///+HMz/wAAAAAI//7XlHv////PXAX/AAu1w/8AQQKPBf8AACj2/wAA7hT/AAE4Uv8AAQUf/wAA8KT/AAAAAAj/AXDHrv8AAAAABf8ADtwp/wAAAAD/AA2zM/8AC3hS/wACo9f/AA6j1wj/ABV9cf8AdtHsBf8AAsAA/wAPOFL///VcKf8ADPrh///wSj3/AAAAAAj//1PeuP8AQ09cFf8AZO4U/wAAAAAF/wASh67/AAAAAP8AEauF/wAPJmb/AANPXP8AEnCkCP8AEdma/wBk8KQF/wADNcP/ABKHrv//86Zm/wAO4Uj//+19cf8AAAAACP//mxHs/wAAAAAF///tYUj/AAAAAP//7mZm///w8KT///y1w///7ZHsCP//7jrh//+bEewF///8sKT//+1euP8ADFma///xHCn/ABKHrv8AAAAACP/+8co9/wAAAAAV/wBk7hT/AAAAAAX/ABKHrv8AAAAA/wARq4X/AA8mZv8AA09c/wAScKQI/wAR2Zr/AGTwpAX/AAM1w/8AEoeu///zpmb/AA7hSP//7Xrh/wAAAAAI//+bEez/AAAAAAX//+1j1/8AAAAA///uZmb///DwpP///LMz///tkewI///uPXH//5sR7AX///yrhf//7V64/wAMXCn///EcKf8AEoo9/wAAAAAIDvfN/wEQil7/AoIAABX//4kZmv8AAAAABf//6TCk/wAAAAD//+rzM///7m4U///77hT//+mR7Aj//5rUe//90Cj2Bf///fXD///03Cn/AAKUe///9XhS/wAGsKT///f64Qj/AAa1w///9/Mz/wAJ+FL///uUe/8AC2FI/wAAAAAI/wB20ez/AAAAAAX/ABbKPf8AAAAA/wAVD1z/ABGPXP8ABBR7/wAWa4UI/wBlLhT/Ai/XCgX/AAQuFP8AFyFI///wGZr/ABMMzf//6IAA/wAAAAAI/wBibhT/AHIj1xX//7Qj1/8AiSFIBf//99Hs/wAOvXH///AUe/8ACYUf///vgAD/AAAAAAj//+/Mzf8AAAAA//+1+FL/AAAAAP//0QAA/wAAAAAI///5z1z/AAAAAP//+mFI///8aPb///1mZv//+mPXCP///WZm///6Y9f/AADj1///+WPX/wAEAAD///tFHwj/AHf4Uv//chR7Bf8ACPXD///1aPb/AA1cKf//+auF/wANZmb/AAAAAAj/ABumZv8AAAAA/wAkwo//AAAAAP8AH9cK/wAAAAAI/wAFoUj/AAAAAP8ABTMz/wAC+uH/AALcKf8ABNcKCP8AAtcK/wAE3Cn/AAAPXP8ABf1x///9R67/AATuFAgO987/ARCKXv8CggAAFf//iRma/wAAAAAF///pMKT/AAAAAP//6vMz///ubhT///vuFP//6ZHsCP//mtR7//3QKPYF///99cP///TcKf8AApR7///1eFL/AAawpP//9/rhCP8ABrXD///38zP/AAn4Uv//+5R7/wALYUj/AAAAAAj/AHbR7P8AAAAABf8AFso9/wAAAAD/ABUPXP8AEY9c/wAEFHv/ABZrhQj/AGUuFP8CL9cKBf8ABC4U/wAXIUj///AZmv8AEwzN///ogAD/AAAAAAj/AJjPXP8BCdmaFf///YKP/wAF3rj///o9cf8AA89c///5oUj/AAAAAAj//8XAAP8AAAAA///CI9f/AAAAAP//40zN/wAAAAAI///xzM3/AAAAAP//8s9c///5B67///ghSP//9FHsCP//oIo9//9ycKQF///8uFL///shSP///6uF///5uFL/AALAAP//+s9cCP8AAsKP///60ez/AAVj1////MAA/wAF3rj/AAAAAAj/AB764f8AAAAA/wAih67/AAAAAP8AG2FI/wAAAAAI/wAQgAD/AAAAAP8ADkeu///+jM3/AA4FH/8ADoeuCP8AjBwp/wCQ+uEF/wAEaPb/AASUe/8AAUKP/wAGyj3///2FH/8ABd64CA73zv8BEIvl/wKCAAAV//+JFwr/AAAAAAX//+kzM/8AAAAA///q8KT//+5uFP//++4U///pkewI//+a1Hv//dAo9gX///34Uv//9Nwp/wACkez///V4Uv8ABrCk///3+uEI/wAGuFL///fzM/8ACfXD///7lHv/AAthSP8AAAAACP8AdtHs/wAAAAAF/wAWzM3/AAAAAP8AFQzN/wARj1z/AAQUe/8AFmuFCP8AZTCk/wIv1woF/wAELhT/ABchSP//8BcK/wATDM3//+iCj/8AAAAACP8AmHhS/wB20ewV//+W64X/AITwpAX///izM/8ACTXD///03Cn/AAVo9v//9EAA/wAAAAAI///oCj3/AAAAAP//6XCk/wAAAAD//93hSP8AAAAACP//5AUf/wAAAAD//+hhSP//9qZm///wRR///+64Ugj//5KHrv//h+ZmBf//+8KP///7XCn///7o9v//+Ueu/wACh67///pAAAj/AAKKPf//+j1x/wAFszP///xHrv8ABkzN/wAAAAAI/wApK4X/AAAAAP8APS4U/wAAAAD/AA2Ue/8AAAAACP8AC/hS/wAAAAD/AAt9cf8ABQAA/wAIGZr/AAi4Ugj/ACyZmv8AMBR7Bf8AI3XD///UAAAF/wAI+FL///TXCv8ADaFI///5XCn/AA3Zmv8AAAAACP8AEg9c/wAAAAD/AA69cf8AAAAA/wAMD1z/AAAAAAj/AACuFP8AAAAA/wAMD1z/AAAAAP8AIfrh/wAAAAAI/wAEAAD/AAAAAP8ABFHs/wAAAAD/AAShSP8AAAAACP8ABhcK/wAAAAD/AAWPXP8AA3rh/wACpmb/AAV9cQj/AAKmZv8ABX1x////R67/AAaFH////DXD/wAEx64IDvfO/wEQi+X/AoIAABX//4kXCv8AAAAABf//6TMz/wAAAAD//+rwpP//7m4U///77hT//+mR7Aj//5rUe//90Cj2Bf///fhS///03Cn/AAKR7P//9XhS/wAGsKT///f64Qj/AAa4Uv//9/Mz/wAJ9cP///uUe/8AC2FI/wAAAAAI/wB20ez/AAAAAAX/ABbMzf8AAAAA/wAVDM3/ABGPXP8ABBR7/wAWa4UI/wBlMKT/Ai/XCgX/AAQuFP8AFyFI///wFwr/ABMMzf//6IKP/wAAAAAI/wCvczP/AOxrhRX//5sR7P8AAAAABf//7WFI/wAAAAD//+5mZv//8PCk///8tcP//+2PXAj//+464f//mxR7Bf///LMz///tYUj/AAxcKf//8Rwp/wAShR//AAAAAAj/AGTuFP8AAAAABf8AEoeu/wAAAAD/ABGrhf8ADyZm/wADT1z/ABJwpAj/ABHcKf8AZPCkBf8AAzMz/wAShR////Oj1/8ADuFI///tfXH/AAAAAAj//m8mZv//WBHsFf8AZO4U/wAAAAAF/wASh67/AAAAAP8AEauF/wAPJmb/AANPXP8AEnCkCP8AEdma/wBk8KQF/wADNcP/ABKHrv//86Zm/wAO4Uj//+164f8AAAAACP//mxHs/wAAAAAF///tY9f/AAAAAP//7mZm///w8KT///y1w///7ZHsCP//7jrh//+bEewF///8sKT//+1euP8ADFma///xHCn/ABKHrv8AAAAACA75mv8BG7ry/wLxMKQV/wBIgo//AAAAAAX/ABEXCv8AAAAA///9lHv/ABQHrv8ACSPX/wAJPXEI/wAOvXH/AA7j1/8AFs9c///5DM3/AA5j1///9MzNCP8ACYeu///4lHv/AAtCj///+O4U/wALNcP///tAAAj/ABehSP//9gUf/wAZtcP/AAH64f8AGQKP////OFII/wBI64X///21w/8AKXCk/wA+LhT/AAQFH/8AQqPXCP8AADCk/wADEewF/wAAjM3/AAkhSP//+L1x/wAHuFL///bZmv8AAAAACP8AAAAA/wAAAAD//7YwpP8AAAAA/////XH/AAAAAAj///CHrv8AAAAA/wAAszP//+81w///+B64///2wo8I///1+uH///RAAP//7zXD////T1z///LhSP8ABmPXCP//+LCk/wADkez///n64f8ABZ64///4+FL/AAPMzQj///iPXP8ABAeu///4x67/AARZmv//+GFI/wADtcMI///jeuH/AA3mZv//qPXD/wAH8zP//9TAAP//z8euCP//5sKP///j2Zr///kMzf//4Zwp///849f//9zCjwj///8wpP//9q4U/wAHZmb///gHrv8ACT1x/wAAAAAI/wHDRR///5CR7BX//4oFH/8AAAAABf//6TMz/wAAAAD//+rzM///7nCk///764X//+mPXAj//8trhf/+3MUfBf///8AA///+uFL///8XCv///4zN////R67////Zmgj///+Hrv///+Zm///+aPb////R7P///yj2/wABNcMI//9Nnrj/AT0FHwX///mAAP8ACaPX///1DM3/AAWHrv//81wp/wAAAAAI//9plHv/AAAAAAX//+kzM/8AAAAA///q8zP//+5wpP//++uF///pj1wI//+a5mb//dB9cQX///vHrv//6OFI/wAQD1z//+zzM/8AF3hS/wAAAAAI/wB1+FL/AAAAAAX/ABbKPf8AAAAA/wAVD1z/ABGR7P8ABBR7/wAWa4UI/wA5B67/ATtrhQX/AAAAAP8AAAo9Bf8AACuF/wAA+uH/AACZmv8AAJma/wABB67/AAA4Ugj/AAB64f8AABcK/wABoUj/AAA4Uv8AAN64///+wAAI/wDCK4X//qq64QX/AAaPXP//9mFI/wAK9cP///p9cf8ADIo9/wAAAAAI/wCCR67/AAAAAAX/ABbMzf8AAAAA/wAVDM3/ABGPXP8ABBR7/wAWcKQI/wBlGZr/Ai+HrgX/AAQeuP8AFyFI///wCj3/ABMZmv//6HhS/wAAAAAIDvm1/wG5tWn/Au14UhX/AAj1w///9WuF/wANWZr///mo9v8ADWj2/wAAAAAI/wAbpmb/AAAAAP8AJMKP/wAAAAD/AB/XCv8AAAAACP8ABZ64/wAAAAD/AAU1w/8AAvrh/wAC3Cn/AATXCgj/AALZmv8ABNma/wAAFHv/AAX64f///UKP/wAE7hQI//+0Hrj/AIkj1wX///fUe/8ADr1x///wFHv/AAmFH///731x/wAAAAAI///vzM3/AAAAAP//tfhS/wAAAAD//9ECj/8AAAAACP//+c9c/wAAAAD///peuP///Gj2///9Zmb///pj1wj///1o9v//+mPX/wAA49f///lj1/8ABAAA///7RR8I/wE95mb//wij1xX//pSuFP8AAAAABf//oQAA/wAAAAD//6T9cf//tAUf///vHrj//6KhSAj//8k9cf/+0N64Bf//7w9c//+iSj3/AD9mZv//siuF/wBhDM3/AAAAAAj/AWtUe/8AAAAABf8AXv1x/wAAAAD/AFsFH/8AS/hS/wAQ3rj/AF1hSAj/ADbFH/8BLyFIBf8AEOj2/wBdq4X//8CuFP8ATd64//+e49f/AAAAAAj//5HMzf/+PRmaFf///m4U///3Vwr///c64f//+LMz///3MKT/AAAAAAj//u5j1/8AAAAABf///CPX/wAAAAD///ywpP8AAWZm///93rj/AAKMzQj///3hSP8AAozN////NcP/AAN64f8AAK4U/wADx64I/wAvaPb/AQZAAAX/AAGKPf8ACKZm/wAIx67/AAdKPf8ACNHs/wAAAAAI/wERgo//AAAAAAX/AAPcKf8AAAAA/wADT1z///6XCv8AAiFI///9dcMI/wACIUj///11w/8AAMo9///8go////9R7P///DXDCA75tf8BdwdV/wLcjM0V/wAe+uH/AAAAAP8AIoeu/wAAAAD/ABthSP8AAAAACP8AEIAA/wAAAAD/AA5Hrv///ozN/wAOBR//AA6Hrgj/AIwcKf8AkPrhBf8ABHCk/wAElHv/AAFAAP8ABso9///9go//AAXeuAj///2Cj/8ABd64///6PXH/AAPPXP//+aFI/wAAAAAI///FwAD/AAAAAP//wiPX/wAAAAD//+NMzf8AAAAACP//8czN/wAAAAD///LPXP//+Qeu///4I9f///RR7Aj//6CHrv//cnCkBf///LhS///7IUj///+rhf//+bhS/wACwAD///rPXAj/AALAAP//+tHs/wAFY9f///zAAP8ABd64/wAAAAAI/wEInCn//6d4UhX//pSuFP8AAAAABf//oQAA/wAAAAD//6T9cf//tAUf///vHrj//6KhSAj//8k9cf/+0N64Bf//7w9c//+iSj3/AD9mZv//siuF/wBhDM3/AAAAAAj/AWtUe/8AAAAABf8AXv1x/wAAAAD/AFsFH/8AS/hS/wAQ3rj/AF1hSAj/ADbFH/8BLyFIBf8AEOj2/wBdq4X//8CuFP8ATd64//+e49f/AAAAAAj//5HMzf/+PRmaFf///m4U///3Vwr///c64f//+LMz///3MKT/AAAAAAj//u5j1/8AAAAABf///CPX/wAAAAD///ywpP8AAWZm///93rj/AAKMzQj///3hSP8AAozN////NcP/AAN64f8AAK4U/wADx64I/wAvaPb/AQZAAAX/AAGKPf8ACKZm/wAIx67/AAdKPf8ACNHs/wAAAAAI/wERgo//AAAAAAX/AAPcKf8AAAAA/wADT1z///6XCv8AAiFI///9dcMI/wACIUj///11w/8AAMo9///8go////9R7P///DXDCA75tf8BHjf5/wLfEewV/wApLhT/AAAAAP8APSuF/wAAAAD/AA2Ue/8AAAAACP8AC/hS/wAAAAD/AAuAAP8ABQAA/wAIGZr/AAi4Ugj/ACyXCv8AMBR7Bf8AI3hS///UAAAF/wAI+FL///TZmv8ADaFI///5WZr/AA3XCv8AAAAACP8AEhHs/wAAAAD/AA69cf8AAAAA/wAMD1z/AAAAAAj/AACrhf8AAAAA/wAMD1z/AAAAAP8AIfrh/wAAAAAI/wAEAo//AAAAAP8ABE9c/wAAAAD/AAShSP8AAAAACP8ABhcK/wAAAAD/AAWR7P8AA31x/wACpmb/AAV9cQj/AAKmZv8ABX1x////RR//AAaAAP///Drh/wAEx64I//+W5mb/AITzMwX///i1w/8ACThS///03Cn/AAVmZv//9EAA/wAAAAAI///oCj3/AAAAAP//6XCk/wAAAAD//93euP8AAAAACP//5AUf/wAAAAD//+hj1///9qZm///wQo///+64Ugj//5KHrv//h+j2Bf//+8KP///7WZr///7o9v//+Uo9/wACij3///o9cQj/AAKMzf//+j1x/wAFszP///xHrv8ABkeu/wAAAAAI/wFha4X//6TzMxX//pSuFP8AAAAABf//oQAA/wAAAAD//6T9cf//tAUf///vHrj//6KhSAj//8k9cf/+0N64Bf//7w9c//+iSj3/AD9mZv//siuF/wBhDM3/AAAAAAj/AWtUe/8AAAAABf8AXv1x/wAAAAD/AFsFH/8AS/hS/wAQ3rj/AF1hSAj/ADbFH/8BLyFIBf8AEOj2/wBdq4X//8CuFP8ATd64//+e49f/AAAAAAj//5HMzf/+PRmaFf///m4U///3Vwr///c64f//+LMz///3MKT/AAAAAAj//u5j1/8AAAAABf///CPX/wAAAAD///ywpP8AAWZm///93rj/AAKMzQj///3hSP8AAozN////NcP/AAN64f8AAK4U/wADx64I/wAvaPb/AQZAAAX/AAGKPf8ACKZm/wAIx67/AAdKPf8ACNHs/wAAAAAI/wERgo//AAAAAAX/AAPcKf8AAAAA/wADT1z///6XCv8AAiFI///9dcMI/wACIUj///11w/8AAMo9///8go////9R7P///DXDCA75tf8Cf6N+/wKEBR8V//6UrhT/AAAAAAX//6EAAP8AAAAA//+k/XH//7QFH///7x64//+ioUgI///JPXH//tDeuAX//+8PXP//oko9/wA/Zmb//7Irhf8AYQzN/wAAAAAI/wFrVHv/AAAAAAX/AF79cf8AAAAA/wBbBR//AEv4Uv8AEN64/wBdYUgI/wA2xR//AS8hSAX/ABDo9v8AXauF///ArhT/AE3euP//nuPX/wAAAAAI//+RzM3//j0ZmhX///5uFP//91cK///3OuH///izM///9zCk/wAAAAAI//7uY9f/AAAAAAX///wj1/8AAAAA///8sKT/AAFmZv///d64/wACjM0I///94Uj/AAKMzf///zXD/wADeuH/AACuFP8AA8euCP8AL2j2/wEGQAAF/wABij3/AAimZv8ACMeu/wAHSj3/AAjR7P8AAAAACP8BEYKP/wAAAAAF/wAD3Cn/AAAAAP8AA09c///+lwr/AAIhSP///XXDCP8AAiFI///9dcP/AADKPf///IKP////Uez///w1wwj//vcFH/8BKdmaFf8ASIKP/wAAAAAF/wARGZr/AAAAAP///ZHs/wAUB67/AAkj1/8ACT1xCP8ADsAA/wAO49f/ABbMzf//+QzN/wAOY9f///TMzQj/AAmHrv//+JR7/wALRR////juFP8ACzXD///7QAAI/wAXoUj///YFH/8AGbXD/wAB+uH/ABkCj////zhSCP8ASOj2///9tcP/AClzM/8APi4U/wAEB67/AEKeuAj/AAAuFP8AAxR7Bf8AAIzN/wAJIUj///jAAP8AB7hS///21wr/AAAAAAj/AAAAAP8AAAAA//+2MzP/AAAAAP////rh/wAAAAAI///wij3/AAAAAP8AALMz///vNcP///geuP//9sKPCP//9fhS///0QAD//+81w////09c///y49f/AAZj1wj///iwpP8AA49c///5+uH/AAWhSP//+PXD/wADzM0I///4kez/AAQHrv//+Meu/wAEWZr///hhSP8AA7XDCP//43rh/wAN5mb//6jzM/8AB/Mz///Uwo///8/Hrgj//+bAAP//49ma///5D1z//+GcKf///OFI///cwo8I////K4X///awpP8AB2Zm///4B67/AAlAAP8AAAAACA75tf8Cf6N+/wKEBR8V//6UrhT/AAAAAAX//6EAAP8AAAAA//+k/XH//7QFH///7x64//+ioUgI///JPXH//tDeuAX//+8PXP//oko9/wA/Zmb//7Irhf8AYQzN/wAAAAAI/wFrVHv/AAAAAAX/AF79cf8AAAAA/wBbBR//AEv4Uv8AEN64/wBdYUgI/wA2xR//AS8hSAX/ABDo9v8AXauF///ArhT/AE3euP//nuPX/wAAAAAI//+Ryj3//j0ZmhX///5uFP//91cK///3OFL///izM///9zCk/wAAAAAI//7uZmb/AAAAAAX///whSP8AAAAA///8szP/AAFmZv///dwp/wACjM0I///94Uj/AAKMzf///zhS/wADeuH/AACrhf8AA8euCP8AL2uF/wEGQAAF/wABij3/AAimZv8ACMUf/wAHSj3/AAjUe/8AAAAACP8BEYKP/wAAAAAF/wAD3Cn/AAAAAP8AA09c///+lwr/AAIhSP///XXDCP8AAiFI///9dcP/AADKPf///IKP////Uez///w1wwj//+wUe/8A/yZmFf8AZOuF/wAAAAAF/wASh67/AAAAAP8AEauF/wAPJmb/AANPXP8AEnCkCP8AEdwp/wBk8KQF/wADNcP/ABKHrv//86Zm/wAO4Uj//+164f8AAAAACP//mxHs/wAAAAAF///tY9f/AAAAAP//7mZm///w8KT///yzM///7ZHsCP//7jrh//+bEewF///8sKT//+1euP8ADFwp///xHCn/ABKHrv8AAAAACP/+8ceu/wAAAAAV/wBk7hT/AAAAAAX/ABKHrv8AAAAA/wARq4X/AA8mZv8AA09c/wAScKQI/wAR2Zr/AGTwpAX/AAM4Uv8AEoeu///zo9f/AA7hSP//7X1x/wAAAAAI//+bEez/AAAAAAX//+1hSP8AAAAA///uaPb///DwpP///LMz///tkewI///uOuH//5sR7AX///ywpP//7V64/wAMWZr///EcKf8AEoeu/wAAAAAIDvm1/wJ/o37/AoQFHxX//pSuFP8AAAAABf//oQAA/wAAAAD//6T9cf//tAUf///vHrj//6KhSAj//8k9cf/+0N64Bf//7w9c//+iSj3/AD9mZv//siuF/wBhDM3/AAAAAAj/AWtUe/8AAAAABf8AXv1x/wAAAAD/AFsFH/8AS/hS/wAQ3rj/AF1hSAj/ADbFH/8BLyFIBf8AEOj2/wBdq4X//8CuFP8ATd64//+e49f/AAAAAAj//pDrhf//QSZmFf8AAYo9/wAIpmb/AAjHrv8AB0o9/wAI0ez/AAAAAAj/APmAAP8AAAAABf/+0YzN//81FwoF/wEirhT//7brhRX///5uFP//91cK///3OFL///izM///9zCk/wAAAAAI//7uZmb/AAAAAAX///xCj/8AAAAA///80ez/AAFcKf///d64/wACZmYI/wFU3Cn/AOSmZgUO+Zn/AbBui/8C7XhSFf8ACPXD///1a4X/AA1Zmv//+aj2/wANaPb/AAAAAAj/ABumZv8AAAAA/wAkwo//AAAAAP8AH9cK/wAAAAAI/wAFnrj/AAAAAP8ABTXD/wAC+uH/AALcKf8ABNcKCP8AAtma/wAE2Zr/AAAUe/8ABfrh///9Qo//AATuFAj//7QeuP8AiSPXBf//99R7/wAOvXH///AUe/8ACYUf///vfXH/AAAAAAj//+/Mzf8AAAAA//+1+FL/AAAAAP//0QKP/wAAAAAI///5z1z/AAAAAP//+l64///8aPb///1o9v//+mPXCP///WZm///6Y9f/AADj1///+WPX/wAEAAD///tFHwj/AapHrv//CHhSFf//jPMz/wAAAAAF///pMKT/AAAAAP//6vMz///ubhT///vuFP//6ZHsCP//tf1x//5mbhQF///+czP///dZmv//9zhS///4sKT///cuFP8AAAAACP//B6PX/wAAAAAF///8Jmb/AAAAAP///LMz/wABZmb///3euP8AAozNCP///d64/wACjM3///8zM/8AA31x/wAAq4X/AAPMzQj/AEoCj/8BmY9cBf8ABDMz/wAXDM3///AhSP8AEyFI///oczP/AAAAAAj//48cKf8AAAAABf//6ZcK/wAAAAD//+qAAP//7g9c///7+uH//+nwpAj//7IAAP/+UEUfBf//7xcK//+imZr/AD8Mzf//sko9/wBgwo/////AAAj/ATTUe////z1xBf8AATXD/wAAFHsF/wARQo/////rhQX/AAAo9v8AAAAA/wAAKPb/AAAAAP8AACj2/wAAAAAI/wBe5mb/AAAAAP8AWs9c/wBLzM3/ABDeuP8AXWFICP8ATi4U/wGwlHsF/wAAAAD/AAACjwX/AAQeuP8AFv1x///wCj3/ABMXCv//6HhS/wAAAAAIDvmZ/wFovef/AtycKRX/AB764f8AAAAA/wAih67/AAAAAP8AG2FI/wAAAAAI/wAQgo//AAAAAP8ADkUf///+j1z/AA4FH/8ADoUfCP8AjBwp/wCQ+uEF/wAEcKT/AASUe/8AAUAA/wAGyj3///2Cj/8ABd64CP///YKP/wAF3rj///o9cf8AA89c///5oUj/AAAAAAj//8XAAP8AAAAA///CI9f/AAAAAP//40zN/wAAAAAI///xzM3/AAAAAP//8s9c///5B67///ghSP//9FHsCP//oIo9//9ycKQF///8uFL///shSP///6uF///5uFL/AALAAP//+s9cCP8AAsAA///60ez/AAVj1////MAA/wAF3rj/AAAAAAj/AXoAAP//p0zNFf//jPMz/wAAAAAF///pMKT/AAAAAP//6vMz///ubhT///vuFP//6ZHsCP//tf1x//5mbhQF///+czP///dZmv//9zhS///4szP///cuFP8AAAAACP//B6PX/wAAAAAF///8Jmb/AAAAAP///LMz/wABY9f///3euP8AAozNCP///d64/wACjM3///8zM/8AA31x/wAAq4X/AAPMzQj/AEoCj/8BmY9cBf8ABDMz/wAXDM3///AhSP8AEyFI///oczP/AAAAAAj//48cKf8AAAAABf//6ZcK/wAAAAD//+qAAP//7g9c///7+uH//+nwpAj//7IAAP/+UEeuBf//7xcK//+ilwr/AD8Mzf//sko9/wBgwo/////AAAj/ATTUe////z1xBf8AATXD/wAAFHsF/wARQo/////rhQX/AAAo9v8AAAAA/wAAKPb/AAAAAP8AACj2/wAAAAAI/wBe5mb/AAAAAP8AWs9c/wBLzM3/ABDeuP8AXWFICP8ATi4U/wGwlHsF/wAAAAD/AAACjwX/AAQcKf8AFv1x///wDM3/ABMXCv//6HhS/wAAAAAIDvmZ/wEWs6r/At8R7BX/ACkrhf8AAAAA/wA9LhT/AAAAAP8ADZHs/wAAAAAI/wAL+uH/AAAAAP8AC31x/wAFAAD/AAgZmv8ACLhSCP8ALJma/wAwFHsF/wAjdcP//9QAAAX/AAj4Uv//9Nma/wANoUj///lZmv8ADdma/wAAAAAI/wASD1z/AAAAAP8ADr1x/wAAAAD/AAwPXP8AAAAACP8AAKuF/wAAAAD/AAwPXP8AAAAA/wAh+uH/AAAAAAj/AAQCj/8AAAAA/wAEUez/AAAAAP8ABKFI/wAAAAAI/wAGFwr/AAAAAP8ABY9c/wADfXH/AAKmZv8ABX1xCP8AAqj2/wAFfXH///9FH/8ABoAA///8OFL/AATHrgj//5bmZv8AhPCkBf//+LXD/wAJNcP///TcKf8ABWj2///0QAD/AAAAAAj//+gKPf8AAAAA///pcKT/AAAAAP//3d64/wAAAAAI///kB67/AAAAAP//6GFI///2pmb///BFH///7rhSCP//koeu//+H5mYF///7wo////tcKf///uj2///5R67/AAKHrv//+kAACP8AAozN///6QAD/AAWzM////Eeu/wAGSj3/AAAAAAj/AcwKPf//pMeuFf//jPMz/wAAAAAF///pMKT/AAAAAP//6vMz///ubhT///vuFP//6ZHsCP//tf1x//5mbhQF///+czP///dZmv//9zhS///4sKT///cuFP8AAAAACP//B6PX/wAAAAAF///8Jmb/AAAAAP///LMz/wABZmb///3euP8AAozNCP///d64/wACjM3///8zM/8AA31x/wAAq4X/AAPMzQj/AEoCj/8BmY9cBf8ABDMz/wAXDM3///AhSP8AEyFI///oczP/AAAAAAj//48cKf8AAAAABf//6ZcK/wAAAAD//+qAAP//7g9c///7+uH//+nwpAj//7IAAP/+UEUfBf//7xcK//+imZr/AD8Mzf//sko9/wBgwo/////AAAj/ATTUe////z1xBf8AATXD/wAAFHsF/wARQo/////rhQX/AAAo9v8AAAAA/wAAKPb/AAAAAP8AACj2/wAAAAAI/wBe5mb/AAAAAP8AWs9c/wBLzM3/ABDeuP8AXWFICP8ATi4U/wGwlHsF/wAAAAD/AAACjwX/AAQeuP8AFv1x///wCj3/ABMXCv//6HhS/wAAAAAIDvmZ/wLivef/AoPZmhX//4zzM/8AAAAABf//6TCk/wAAAAD//+rzM///7m4U///77hT//+mR7Aj//7X9cf/+Zm4UBf///nMz///3WZr///c4Uv//+LCk///3LhT/AAAAAAj//wej1/8AAAAABf///CZm/wAAAAD///yzM/8AAWZm///93rj/AAKMzQj///3euP8AAozN////MzP/AAN9cf8AAKuF/wADzM0I/wBKAo//AZmPXAX/AAQzM/8AFwzN///wIUj/ABMhSP//6HMz/wAAAAAI//+PHCn/AAAAAAX//+mXCv8AAAAA///qgAD//+4PXP//+/rh///p8KQI//+yAAD//lBFHwX//+8XCv//opma/wA/DM3//7JKPf8AYMKP////wAAI/wE01Hv///89cQX/AAE1w/8AABR7Bf8AEUKP////64UF/wAAKPb/AAAAAP8AACj2/wAAAAD/AAAo9v8AAAAACP8AXuZm/wAAAAD/AFrPXP8AS8zN/wAQ3rj/AF1hSAj/AE4uFP8BsJR7Bf8AAAAA/wAAAo8F/wAEHrj/ABb9cf//8Ao9/wATFwr//+h4Uv8AAAAACP//N9ma/wA3o9cV/wBk7hT/AAAAAAX/ABKHrv8AAAAA/wARq4X/AA8j1/8AA09c/wASczMI/wAR2Zr/AGTwpAX/AAM1w/8AEoeu///zpmb/AA7euP//7Xrh/wAAAAAI//+bFHv/AAAAAAX//+1hSP8AAAAA///uZmb///DwpP///LXD///tkewI///uOuH//5sR7AX///ywpP//7WPX/wAMWZr///EZmv8AEoeu/wAAAAAI//7xxR//AAAAABX/AGTuFP8AAAAABf8AEoeu/wAAAAD/ABGrhf8ADyPX/wADT1z/ABJzMwj/ABHcKf8AZPCkBf8AAzXD/wASh67///OmZv8ADt64///teuH/AAAAAAj//5sR7P8AAAAABf//7WPX/wAAAAD//+5mZv//8PCk///8szP//+2R7Aj//+464f//mxHsBf///LCk///tY9f/AAxcKf//8Rma/wAShR//AAAAAAgO+Sv/ATuH4f8C3IzNFf8AHvrh/wAAAAD/ACKHrv8AAAAA/wAbYUj/AAAAAAj/ABB9cf8AAAAA/wAOSj3///6Mzf8ADgUf/wAOh64I/wCMHCn/AJD64QX/AARuFP8ABJR7/wABQAD/AAbKPf///YKP/wAF3rgI///9hR//AAXeuP//+j1x/wADz1z///meuP8AAAAACP//xcKP/wAAAAD//8Ij1/8AAAAA///jTM3/AAAAAAj///HKPf8AAAAA///y0ez///kHrv//+CFI///0UewI//+gij3//3JwpAX///y1w///+yFI////q4X///m4Uv8AAsKP///6z1wI/wACwAD///rR7P8ABV64///8wAD/AAXj1/8AAAAACP8BdoAA//+lij0V//9pTM3/AAAAAAX///FmZv8AAAAA///xj1z///irhf//9nCk///zvXEI//9tFHv//0PcKQX///9AAP///w9c///+6Pb////64f///3rh/wAAFwoI////kez/AAAPXP///oo9/wAAT1z///9Zmv8AAYeuCP//shR7/wC5qPYF///6uuH/AAz9cf//81wp/wAID1z///DmZv8AAAAACP//aVHs/wAAAAAF///1q4X/AAAAAP//9dR7///6XCn///n4Uv//9uj2CP//+pma///349f///7XCv//9r1x/wADXCn///f9cQj/AJjwpP/+k2FIBf8AAKuF///6RR//AACZmv//+oeu/wAAmZr///pFHwj//9/PXP//TcKPBf//+8eu///o6Pb/AA/64f//7Oj2/wAXh67/AAAAAAj/AHbR7P8AAAAABf8AFseu/wAAAAD/ABUPXP8AEY9c/wAEFwr/ABZwpAj/ACA64f8AsmFIBf8ABxR7/wAPx64F/wEeCj3/AW5ZmgX/AAACj/8AAAeuBf8ADgzN/wASIUj///XwpP8AF2Zm///qczP/AAAAAAgO+Sv/ArIH4f8CghcKFf//aUzN/wAAAAAF///xY9f/AAAAAP//8ZHs///4q4X///ZwpP//871xCP//bRR7//9D3CkF////QAD///8PXP///uj2////+uH///94Uv8AABcKCP///5Hs/wAAD1z///6Mzf8AAE9c////WZr/AAGHrgj//7IUe/8Auaj2Bf//+rrh/wAM/XH///NcKf8ACA9c///w5mb/AAAAAAj//2lR7P8AAAAABf//9auF/wAAAAD///XR7P//+lwp///5+uH///bo9gj///qZmv//9+PX///+1wr///a9cf8AA1wp///3/XEI/wCY7hT//pNhSAX/AACuFP//+kUf/wAAmZr///qHrv8AAJma///6RR8I///fz1z//03CjwX///vHrv//6Oj2/wAP+uH//+zo9v8AF4eu/wAAAAAI/wB20ez/AAAAAAX/ABbHrv8AAAAA/wAVDM3/ABGPXP8ABBma/wAWcKQI/wAgOuH/ALJhSAX/AAcUe/8AD8euBf8BHgeu/wFuWZoF/wAABR//AAAHrgX/AA4Mzf8AEiFI///18KT/ABdmZv//6nMz/wAAAAAI//8s+FL/AERmZhX/AGTuFP8AAAAABf8AEoeu/wAAAAD/ABGrhf8ADyZm/wADT1z/ABJwpAj/ABHZmv8AZPCkBf8AAzXD/wASh67///OmZv8ADuFI///tfXH/AAAAAAj//5sR7P8AAAAABf//7WFI/wAAAAD//+5mZv//8PCk///8tcP//+2R7Aj//+464f//mxHsBf///LCk///tXrj/AAxZmv//8Rwp/wASh67/AAAAAAj//vHKPf8AAAAAFf8AZO4U/wAAAAAF/wASh67/AAAAAP8AEauF/wAPJmb/AANPXP8AEnCkCP8AEdma/wBk8KQF/wADNcP/ABKHrv//86Zm/wAO4Uj//+164f8AAAAACP//mxHs/wAAAAAF///tY9f/AAAAAP//7mZm///w8KT///yzM///7ZHsCP//7j1x//+bEewF///8sKT//+1euP8ADFma///xHCn/ABKHrv8AAAAACA73zP8BEIvl/wKCAAAV//+JFwr/AAAAAAX//+kzM/8AAAAA///q8KT//+5uFP//++4U///pkewI//+a1Hv//dAo9gX///34Uv//9Nwp/wACkez///V4Uv8ABrCk///3+uEI/wAGuFL///fzM/8ACfXD///7lHv/AAthSP8AAAAACP8AdtHs/wAAAAAF/wAWzM3/AAAAAP8AFQzN/wARj1z/AAQUe/8AFmuFCP8AZTCk/wIv1woF/wAELhT/ABchSP//8BcK/wATDM3//+iCj/8AAAAACA762v8ESg76/wK9B64V//zdTM3/AAAAAAX//5mzM/8AAAAA//+eQo///66Zmv//7Zwp//+beFII///CHCn//q/CjwX//+2cKf//mxcK/wBESj3//64PXP8AZquF/wAAAAAI/wMj6Pb/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAp9cf8AAlHs/wAMz1wI/wAYnrj/AIj1wwX/AAJPXP8ADOuF///3R67/AApmZv//8uZm/wAAAAAI//6ZVHv/AAAAAAX///uj1/8AAAAA///9Hrj/AAOHrv8AALrh/wAER64I/wAMK4X/AENcKQX/AADAAP8ABEeu/wAELhT/AAOHrv8ABFwp/wAAAAAI/wEWfXH/AAAAAAX/AA0Zmv8AAAAA/wAMh67/AAp9cf8AAlR7/wAM1HsI/wAV64X/AHlCjwX/AAJR7P8ADOj2///3R67/AApmZv//8uZm/wAAAAAI//7pgo//AAAAAAX///uj1/8AAAAA///9Hrj/AAOKPf8AALrh/wAERR8I/wANBR//AEgzMwX/AAC9cf8ABEUf/wAELhT/AAOHrv8ABF64/wAAAAAI/wFmqPb/AAAAAAX/AA0Zmv8AAAAA/wAMjM3/AAqAAP8AAlHs/wAM64UI/wAX4Uj/AIQFHwX/AAJR7P8ADNHs///3Qo//AAqAAP//8uj2/wAAAAAI//1gYUj//fpHrhX//1FUe/8AAAAABf//8uZm/wAAAAD///dFH/8ACmZm/wACVHv/AAzo9gj/ADSuFP8BIiuFBf8AAlR7/wAM0ez/AAyHrv8ACoAA/wANBR//AAAAAAj/AK59cf8AAAAABQ76tf8EGU8s/wKDLhQV//z6wAD/AAAAAAX//6FMzf8AAAAA//+lHCn//7RMzf//7vrh//+i8zMI///ITM3//tFhSAX///emZv//0j1x/wAKXCn//9TmZv8AGx64///feFII/wAbHrj//999cf8AKI9c///uGZr/AC6Hrv8AAAAACP8DBlR7/wAAAAAF/wAO2Zr/AAAAAP8ADbhS/wALbhT/AAKhSP8ADpwpCP8AFij2/wB7Qo8F/wABVHv/AAdrhf///kKP/wAHD1z///uAAP8ABWFICP//+4KP/wAFYUj///lZmv8AAvhS///4dcP/AAAAAAj//qnR7P///8zNBf8ACvXD/wA8q4UF/wAAKPb/AADuFP8AATXD/wABBR//AAD1w/8AAAAACP8BDjCk/wAAAAAF/wAO2Zr/AAAAAP8ADbMz/wALbhT/AAKmZv8ADpmaCP8AE71x/wBtIUgF/wABVHv/AAdrhf///kKP/wAHD1z///uCj/8ABWFICP//+4AA/wAFYUj///lcKf8AAvhS///4czP/AAAAAAj//vH9cf///8zNBf8AC7hS/wBBAo8F/wAAKPb/AADuFP8AATXD/wABBR//AADzM/8AAAAACP8BVlma/wAAAAAF/wAO3rj/AAAAAP8ADbMz/wALeFL/AAKhSP8ADqPXCP8AFYAA/wB20ewF/wACwAD/AA8zM///9Vma/wAM+uH///BKPf8AAAAACP/9iuPX//4uEewV//9IqPb/AAAAAAX///wj1/8AAAAA///8szP/AAFj1////d64/wACjM0I///94Uj/AAKMzf///zMz/wADeuH/AACuFP8AA8o9CP8AL2Zm/wEFI9cF/wABlHv/AAio9v8ACLrh/wAHT1z/AAjCj/8AAAAACP8AtPXD/wAAAAAFDvmw/wF58Vn/AynzMxX/AAgZmv//9cAA/wAMYUj///oAAP8ADQzN/wAAAAAI/wAanrj/AAAAAP8AGRHs/wAAAAD/ACXrhf8AAAAACP8AHxcK/wAAAAD/ABo9cf8ACmPX/wAReuH/ABMwpAj/AHmj1/8AhXCkBf8ABLXD/wAFK4X/AAE4Uv8AB3Mz///9K4X/AAZmZgj///0uFP8ABmZm///5q4X/AAQhSP//+QKP/wAAAAAI///SQo//AAAAAP//vAUf/wAAAAD///Do9v8AAAAACP//8rMz/wAAAAD///M64f//+nMz///3AAD///ZPXAj//851w///ypHsBf//2JcK/wAw5mYF///2B67/AAxj1///8Nwp/wAHYUj///CeuP8AAAAACP//6+uF/wAAAAD//++euP8AAAAA///ynCn/AAAAAAj///9AAP8AAAAA///ymZr/AAAAAP//2kAA/wAAAAAI///7ij3/AAAAAP//+zXD/wAAAAD///rZmv8AAAAACP//+Trh/wAAAAD///nUe////B64///9Cj3///no9gj///0Mzf//+ej2/wAAz1z///jCj/8ABDCk///6sKQI/wHqsKT//v3euBX//i0FH/8AAAAABf//mW4U/wAAAAD//54Ue///rj1x///txR///5szMwj///MXCv//uKPXBf//7co9//+bFwr/AERhSP//rlcK/wBmlHv/AAAAAAj/ATvPXP8AAAAABf8ADRma/wAAAAD/AAi64f//9ZcK///9rhT///MXCgj///oR7P//3uuFBf///auF///zFwr///NzM///9ZcK///y64X/AAAAAAj//kjj1/8AAAAABf//6ij2/wAAAAD//+swpP//7qFI///8GZr//+qKPQj//+zwpP//lnMzBf///Bma///qij3/AA6XCv//7p64/wAV1Hv/AAAAAAj/AcpXCv8AAAAABf8AAAAA////64UF/wAUcKT/AAAAAAX/AGaR7P8AAAAA/wBh64X/AFHCj/8AEjrh/wBkz1wI/wALzM3/AEFmZgX/ABI1w/8AZNHs//+7nCn/AFHAAP//mWuF/wAAAAAI//7EMKT/AAAAAAX///LmZv8AAAAA///3Qo//AApmZv8AAlHs/wAM64UI/wAH/XH/ACwKPQX/AAJR7P8ADOuF/wAMjM3/AApmZv8ADRma/wAAAAAI/wGrMzP/AAAAAAX/ABXXCv8AAAAA/wAUz1z/ABFhSP8AA+j2/wAVdcMI/wASNcP/AGSHrgX/AAPrhf8AFY9c///xZmb/ABFcKf//6iuF/wAAAAAIDvl0/wFqfIP/Au2o9hX/AAdMzf//9seu/wALI9f///qZmv8AC8AA/wAAAAAI/wAX9cP/AAAAAP8AFo9c/wAAAAD/ACIeuP8AAAAACP8AG/rh/wAAAAD/ABeeuP8ACVma/wAPuuH/ABFHrgj/AG14Uv8AeBcKBf8ABD1x/wAEpmb/AAEXCv8ABrXD///9eFL/AAXCjwj///11w/8ABcKP///6TM3/AAO1w///+bMz/wAAAAAI///W1Hv/AAAAAP//wtHs/wAAAAD///Jrhf8AAAAACP//9Aeu/wAAAAD///SCj///+wAA///35mb///dKPQj//9NmZv//z+j2Bf//3Io9/wAsAo8F///3B67/AAsmZv//8l64/wAGo9f///ImZv8AAAAACP//7fCk/wAAAAD///FCj/8AAAAA///z8KT/AAAAAAj///9R7P8AAAAA///z8KT/AAAAAP//3gUf/wAAAAAI///7+uH/AAAAAP//+7Mz/wAAAAD///teuP8AAAAACP//+ej2/wAAAAD///pzM////IUf///9Vwr///qCjwj///1Zmv//+oKP/wAAuFL///mAAP8AA8eu///7OFII/wGtrhT//w8zMxX//lu4Uv8AAAAABf//oQAA/wAAAAD//6T9cf//tAUf///vIUj//6KeuAj///Rj1///v8euBf//98AA///ST1z/AAphSP//1PXD/wAbHCn//9+R7Aj/ABsj1///34Uf/wAokez//+4euP8ALozN/wAAAAAI/wEcOFL/AAAAAAX/AAPcKf8AAAAA/wADT1z///6Zmv8AAiFI///9czMI/wACHrj///1zM/8AAMeu///8go////9Ue////DMzCP//+qj2///iOuEF///+bhT///dZmv//9zhS///4szP///cwpP8AAAAACP/+dNHs/wAAAAAF///pMKT/AAAAAP//6vMz///ua4X///vuFP//6ZR7CP//7twp//+hB64F///7zM3//+jmZv8AEAAA///s64X/ABeAAP8AAAAACP8BruZm////64UF/wBe/XH/AAAAAP8AWwUf/wBL+FL/ABDeuP8AXWFICP8ACp64/wA63rgF/wAIPXH/AC2rhf//9Zwp/wArBR///+Tj1/8AIHMzCP//5Nma/wAgfXH//9duFP8AEeZm///ReFL/AAAAAAj//uPFH/8AAAAABf///CPX/wAAAAD///ywpP8AAWPX///94Uj/AAKMzQj///3euP8AAozN////OFL/AAN64f8AAKuF/wADyj0I/wAHMKT/ACej1wX/AAGMzf8ACKZm/wAIxR//AAdKPf8ACNR7/wAAAAAI/wGAeuH/AAAAAAX/ABbPXP8AAAAA/wAVDM3/ABGUe/8ABBHs/wAWaPYI/wAQZmb/AFp64QX/AAQzM/8AFzrh///v+FL/ABMMzf//6IUf/wAAAAAIDvlh/wL0gIr/ArvR7BX//1iPXP8AAAAABf//8fhS/wAAAAD///HKPf//+L1x///2tcP///QcKQj//1zAAP//LvCkBf//+3Ck///6I9f///ZuFP8AAYAA///9B67/AAcPXAj//6lmZv8AzlwpBf//+yj2/wAL49f///RmZv8AB0KP///yEez/AAAAAAj//1iR7P8AAAAABf//7bMz/wAAAAD///EHrv//7GPX/wAGgo////B64Qj/AKpMzf/+afhSBf8AANR7///48KT/AADAAP//+U9c/wAAvXH///jzMwj//9wKPf//OPrhBf///BcK///qh67/AA6XCv//7qPX/wAV1Hv/AAAAAAj/AIQFH/8AAAAABf8AFdcK/wAAAAD/ABTPXP8AEVwp/wAD6Pb/ABV4Ugj/ACP4Uv8AxwUfBf8AAtwp/wAGZmb/AALMzf8ABjrh/wAC4Uj/AAZrhQj/AT5R7P8Bl7MzBf8ADBma/wAPmZr///gwpP8AE5wp///tnCn/AAAAAAj//xUHrv8AReZmFf8Aa49c/wAAAAAF/wATvXH/AAAAAP8AEtR7/wAQI9f/AAOHrv8AE6ZmCP8AEwUf/wBrkewF/wADbhT/ABO9cf//8tcK/wAP3Cn//+xAAP8AAAAACP//lHCk/wAAAAAF///sK4X/AAAAAP//7T1x///v8zP///x64f//7FmaCP//7RHs//+UczMF///8fXH//+wo9v8ADSuF///wIUj/ABO9cf8AAAAACP/+4Ao9/wAAAAAV/wBrj1z/AAAAAAX/ABO9cf8AAAAA/wAS2Zr/ABAj1/8AA4KP/wATpmYI/wATBR//AGuR7AX/AANuFP8AE71x///y1Hv/AA/cKf//7EKP/wAAAAAI//+UcKT/AAAAAAX//+wo9v8AAAAA///tQAD//+/zM////Hrh///sWZoI///tEez//5RzMwX///x64f//7Cj2/wANKPb///AhSP8AE8KP/wAAAAAIDvlQ/wE82RP/Au2wpBX/AAdKPf//9so9/wALI9f///qXCv8AC8AA/wAAAAAI/wAX9cP/AAAAAP8AFo9c/wAAAAD/ACIhSP8AAAAACP8AG/hS/wAAAAD/ABeeuP8ACVma/wAPuuH/ABFHrgj/AG14Uv8AeBmaBf8ABD1x/wAEo9f/AAEXCv8ABrhS///9eFL/AAXCjwj///11w/8ABcKP///6TM3/AAO1w///+bMz/wAAAAAI///W1Hv/AAAAAP//wtHs/wAAAAD///JwpP8AAAAACP//9Aeu/wAAAAD///SAAP//+wAA///35mb///dKPQj//9No9v//z+j2Bf//3Ieu/wAsAo8F///3B67/AAsmZv//8l64/wAGo9f///Io9v8AAAAACP//7e4U/wAAAAD///FCj/8AAAAA///z8KT/AAAAAAj///9Ue/8AAAAA///z8KT/AAAAAP//3gUf/wAAAAAI///7/XH/AAAAAP//+7Ck/wAAAAD///tcKf8AAAAACP//+ej2/wAAAAD///pwpP///IUf///9WZr///qCjwj///1XCv//+oKP/wAAuuH///l9cf8AA8eu///7OFII/wHUAo///w7KPRX//eC1w/8AAAAABf//6TMz/wAAAAD//+rwpP//7muF///78KT//+mXCgj//++Zmv//pYUfBf//+89c///o5mb/AA/9cf//7PCk/wAXgo//AAAAAAj/ARHMzf8AAF64Bf8AAAo9////3Cn////o9v///z1x///+uuH///8Uewj//rXHrv/++dwpBf//5H1x///sY9f//+0Hrv//4xHs///6bhT//+Ej1wj///DZmv//rGFIBf//+89c///o8zP/AA/zM///7N64/wAXj1z/AAAAAAj/AiQ4Uv8AAAAABf8AFseu/wAAAAD/ABUMzf8AEY9c/wAEFHv/ABZwpAj/ABEPXP8AXqPXBf8ABDXD/wAXHCn///AAAP8AExHs///ogAD/AAAAAAj//u164f///5wpBf////hS/wAAI9f/AAAR7P8AAMeu/wABR67/AADwpAj/AUaKPf8BBjXDBf8AGzMz/wATuFL/ABLFH/8AHM9c/wAFjM3/AB6Hrgj/AA5j1/8AT8KPBf8ABEAA/wAW7hT///AcKf8AEyuF///oaPb/AAAAAAgO+Lj/AfMRUP8BubCkFf/+XbhS/wAAAAAF///ro9f/AAAAAP//7JcK///vczP///x4Uv//671xCP//7GZm//+RD1wF///8jM3//+uo9v8ADXhS///vj1z/ABRcKf8AAAAACP8Boko9/wAAAAAF/wAUWZr/AAAAAP8AE2uF/wAQij3/AAOhSP8AFD1xCP8AE5ma/wBu3CkF/wADbhT/ABRXCv//8nCk/wAQjM3//+uj1/8AAAAACA75o/8C3n9k/wG5sKQV//1ySj3/AAAAAAX//+uj1/8AAAAA///slwr//+9zM////HhS///rvXEI///sZmb//5EPXAX///yMzf//66j2/wANeFL//++PXP8AFFwp/wAAAAAI/wKNszP/AAAAAAX/ABRZmv8AAAAA/wATa4X/ABCKPf8AA6FI/wAUPXEI/wATmZr/AG7cKQX/AANwpP8AFFcK///ybhT/ABCMzf//66j2/wAAAAAIDvd2/wD4DTj/AyHrhRX//8YHrv8AAAAABf//7PMz/wAAAAD//+064f//8uZm///4Sj3//+2Cjwj//7UCj///S49cBf//9VHs///l/XH/AA89cf//50eu/wAaq4X/AAAAAAj/AFs64f8AAAAABf8AFq4U/wAAAAD/ABW9cf8AEmPX/wAD/XH/ABarhQj/ACFwpP8Avko9Bf8AAxR7/wARdcP///Rj1/8ADfMz///utcP/AAAAAAgO92X/APCGf/8DIeuFFf//pMKP/wAAAAAF///pVHv/AAAAAP//6kKP///tnCn///wCj///6VR7CP//3o9c//9BtcMF///87hT//+6Hrv8AC564///yD1z/ABFHrv8AAAAACP8AOfhS/wAAAAAF/wATDM3/AAAAAP8AEsUf/wANGZr/AAe1w/8AEn1xCP8ASv1x/wC0cKQF/wAKq4X/ABoCj///8MKP/wAYuFL//+VUe/8AAAAACA73ef8Ag1BZ/wC4a4UV//+kxR//AAAAAAX//+lUe/8AAAAA///qQo///+2cKf///AAA///pVHsI///ej1z//0G1wwX///zwpP//7oo9/wALnCn///IMzf8AEUeu/wAAAAAI/wA5+uH/AAAAAAX/ABMKPf8AAAAA/wASx67/AA0Zmv8AB7Mz/wASfXEI/wBK/XH/ALRwpAX/AAqrhf8AGgeu///wxR//ABizM///5VHs/wAAAAAIDvhd/wDuDkb/AyHrhRX//8YFH/8AAAAABf//7PXD/wAAAAD//+04Uv//8uZm///4Sj3//+2Cjwj//7UFH///S49cBf//9U9c///l/XH/AA9AAP//50eu/wAaqPb/AAAAAAj/AFs9cf8AAAAABf8AFquF/wAAAAD/ABW9cf8AEmPX/wAD/XH/ABarhQj/ACFzM/8Avko9Bf8AAxHs/wARdcP///RhSP8ADfMz///uuuH/AAAAAAj/APl9cf8AAAAAFf//xgUf/wAAAAAF///s9cP/AAAAAP//7ThS///y5mb///hKPf//7YKPCP//tQUf//9Lj1wF///1T1z//+X9cf8AD0AA///nR67/ABqo9v8AAAAACP8AWz1x/wAAAAAF/wAWq4X/AAAAAP8AFb1x/wASY9f/AAP9cf8AFquFCP8AIXMz/wC+Sj0F/wADEez/ABF1w///9GPX/wAN8zP//+64Uv8AAAAACA74Sv8A6IZ//wMh64UV//+kwo//AAAAAAX//+lUe/8AAAAA///qQo///+2cKf///AKP///pVHsI///ej1z//0G1wwX///zuFP//7oeu/wALnrj///IPXP8AEUeu/wAAAAAI/wA5+FL/AAAAAAX/ABMMzf8AAAAA/wASxR//AA0Zmv8AB7XD/wASfXEI/wBK/XH/ALRwpAX/AAqrhf8AGgKP///wxR//ABi4Uv//5VHs/wAAAAAI/wD5fXH/AAAAABX//6TCj/8AAAAABf//6VR7/wAAAAD//+pCj///7Zwp///8Ao///+lUewj//96PXP//QbXDBf///O4U///uh67/AAueuP//8g9c/wARR67/AAAAAAj/ADn64f8AAAAABf8AEwo9/wAAAAD/ABLFH/8ADRma/wAHtcP/ABJ9cQj/AEr9cf8AtHCkBf8ACquF/wAaAo////DFH/8AGLhS///lUez/AAAAAAgO+HL/AINQWf8AuGuFFf//pMUf/wAAAAAF///pVHv/AAAAAP//6kKP///tnCn///wAAP//6VR7CP//3o9c//9BtcMF///88KT//+6KPf8AC5wp///yDM3/ABFHrv8AAAAACP8AOfrh/wAAAAAF/wATCj3/AAAAAP8AEseu/wANGZr/AAezM/8AEn1xCP8ASv1x/wC0cKQF/wAKqPb/ABoHrv//8MUf/wAYszP//+VUe/8AAAAACP8A+X1x/wAAAAAV//+kxR//AAAAAAX//+lUe/8AAAAA///qQo///+2cKf///AAA///pVHsI///ej1z//0G1wwX///zwpP//7oo9/wALnCn///IMzf8AEUeu/wAAAAAI/wA5+uH/AAAAAAX/ABMKPf8AAAAA/wASx67/AA0Zmv8AB7XD/wASfXEI/wBK+uH/ALRwpAX/AAqo9v8AGgeu///wxR//ABi1w///5VR7/wAAAAAIDvl+/wLSQC//AklhSBX//0BZmv8AAAAABf//+qj2/wAAAAD///vzM/8ABNma/wAA8zP/AAVCjwj/ACBzM/8As4zNBf8AA+FI/wAVXCn///GR7P8AEUzN///qQo//AAAAAAj//3x1w/8AAAAABf//6kUf/wAAAAD//+tHrv//7rMz///8HCn//+qj1wj//98AAP//SWZmBf///0KP///764X///xzM////QUf///72Zr/AAAAAAj//z4hSP8AAAAABf//6ij2/wAAAAD//+swpP//7qFI///8Fwr//+qKPQj//+3hSP//m3XDBf///Bma///qjM3/AA6XCv//7p64/wAV1Hv/AAAAAAj/AMER7P8AAAAABf8ABFma/wAAAAD/AAL4Uv///JR7////LhT///umZgj//9PwpP//DEeuBf8AAAAA/////XH/AAAAAP8AAAAA/wAAAAD////9cQj//9Y4Uv//GNR7Bf///Bma///qij3/AA6R7P//7p64/wAV1wr/AAAAAAj/AIQFH/8AAAAABf8AFdR7/wAAAAD/ABTPXP8AEV64/wAD6Pb/ABV4Ugj/AFXcKf8B2t64Bf8AAL1x/wAER67/AAQrhf8AA4eu/wAEYUj/AAAAAAj/AMEeuP8AAAAABf8AFbMz/wAAAAD/ABTuFP8AEXhS/wAD3rj/ABVcKQj/ABI1w/8AZIo9Bf8AA89c/wAVdcP///GCj/8AEV64///qK4X/AAAAAAgO97v/AO1PSv8B0KZmFf//dXrh/wAAAAAF///mdcP/AAAAAP//59ma///rVwr///t64f//5rCkCP//55wp//91gAAF///7eFL//+Z1w/8AEPMz///rj1z/ABlwpP8AAAAACP8AioKP/wAAAAAF/wAZa4X/AAAAAP8AGEKP/wAUyj3/AASHrv8AGUzNCP8AGIAA/wCKhR8F/wAEZmb/ABlo9v//7wzN/wAUbhT//+aXCv8AAAAACA76nv8Akmtc/wC4a4UV//+RJmb/AAAAAAX//+uPXP8AAAAA///srhT//+91w////F64///rwo8I///sfXH//5EmZgX///xeuP//649c/wANkez//++j1/8AFFwp/wAAAAAI/wBu1wr/AAAAAAX/ABRXCv8AAAAA/wATa4X/ABChSP8AA6FI/wAUQo8I/wATnCn/AG7ZmgX/AAOFH/8AFFma///ybhT/ABBXCv//66j2/wAAAAAI/wGL8zP/AAAAABX//5Eo9v8AAAAABf//649c/wAAAAD//+yuFP//73XD///8Xrj//+vCjwj//+x9cf//kSZmBf///F64///rj1z/AA2R7P//76PX/wAUWZr/AAAAAAj/AG7Zmv8AAAAABf8AFFcK/wAAAAD/ABNrhf8AEKFI/wADoUj/ABRCjwj/ABOcKf8AbtmaBf8AA4eu/wAUWZr///JuFP8AEFcK///ro9f/AAAAAAj/AYv4Uv8AAAAAFf//kSj2/wAAAAAF///rj1z/AAAAAP//7K4U///vdcP///xeuP//68KPCP//7H1x//+RJmYF///8Xrj//+uPXP8ADZHs///vo9f/ABRZmv8AAAAACP8Abtma/wAAAAAF/wAUVwr/AAAAAP8AE2uF/wAQoUj/AAOhSP8AFEKPCP8AE5wp/wBu2ZoF/wADgo//ABRZmv//8nCk/wAQVwr//+umZv8AAAAACA74Rf8BsK+w/wIeAo8V/wAO1Hv/AA+euP//+6Zm/wATmZr//+2Zmv8AAAAACP//WJR7/wAAAAAF///x+FL/AAAAAP//8IKP///4wAD///ScKf//9BwpCP//e89c//9149f//8qR7P//yEKP/wABVHv/AAFeuAj///RAAP//87rh///89cP//+7Hrv8AB2uF///zvXEI/wBFqPb//4zHrv8AAbCk///3z1z/ACQZmv//xEo9CP8ABzCk///0HCn/AAzzM///+MAA/wAOBR//AAAAAAj/AKduFP8AAAAABf8AEmPX/wAAAAD/AAtFH/8AE5ma///2q4X/AA+euAj//5kXCv8Ar6FIBf//+6Zm/wAHMKT/AAHFH/8AChcK/wAG49f/AAcwpAgO+Eb/AZhsQP8BdvhSFf//ulma/wBzOFL///5PXP8ACC4U///b5mb/ADu4Ugj///jMzf8AC+PX///zD1z/AAdAAP//8frh/wAAAAAI//9Ykez/AAAAAAX//+2Zmv8AAAAA///0vXH//+xmZv8ACVR7///wYUgI/wBm6Pb//1BeuAX/AARZmv//+M9c///+OuH///Xo9v//+Rwp///4z1wI//9O3Cn//0brhQX///Erhf//8GPX/wAEWZr//+xj1/8AEmZm/wAAAAAI/wCnbhT/AAAAAAX/AA4Hrv8AAAAA/wAPfXH/AAdAAP8AC2PX/wAL49cI/wCEMKT/AIocKf8ANW4U/wA3vXH///6rhf///qFICP8AC7rh/wAMQo//AAMKPf8AETXD///4lHv/AAxFHwgO+Y3/Audzzf8CvfCkFf/+fR64/wAAAAAF//+ZsKT/AAAAAP//nkKP//+umZr//+2cKf//m3rhCP//9KFI///CMKQF///Mgo//AAAPXAX///bzM/8AAAKP///3oUj///kHrv///l64///3FwoI///3fXH//9GFHwX///5R7P//9tHs/wAGUez///ho9v8ACVR7/////XEI/wAyhR/////wpAX///ZAAP//yw9cBf//yGPX/wAAD1wF///28zP/AAACj///96FI///5B67///5euP//9xcKCP//931x///RhR8F///+Uez///bR7P8ABk9c///4a4X/AAlXCv////rhCP8ANqZm////8KQF///0WZr//8DFHwX//+2cKf//mxcK/wBESj3//64PXP8AZquF/wAAAAAI/wGD0ez/AAAAAAX/ABXXCv8AAAAA/wAUz1z/ABFeuP8AA+Zm/wAVdcMI/wATCj3/AGmmZgX/AAPmZv8AFXXD///xaPb/ABFeuP//6iuF/wAAAAAI//6vR67/AAAAAAX///LmZv8AAAAA///3Qo//AApo9v8AAlR7/wAM6PYI/wAHHrj/ACc4UgX/ALeCj////8zNBf8ACQ9c/////XH/AAheuP8ABvhS/wABoUj/AAjo9gj/AAiAAP8ALnMzBf8AAM9c/wAEczP///764f8ABDXD///9Vwr/AAMzMwj///1XCv8AAzCk///8Eez/AAHCj///+4AA/wAAAAAI//9JQAD/AAAzMwX/AAmcKf8ANPCkBf8Au/hS////yj0F/wAJD1z////9cf8ACF64/wAG+FL/AAGhSP8ACOj2CP8ACIAA/wAucKQF/wAAz1z/AARzM////vrh/wAEOFL///1XCv8AAzCkCP///Vma/wADMKT///wPXP8AAcUf///7gAD/AAAAAAj//0TKPf8AADMzBf8ABzhS/wAnwAAF/wACVHv/AAzPXP8ADIeu/wAKgo//AA0FH/8AAAAACP8BULhS/wAAAAAF/wAV1Hv/AAAAAP8AFM9c/wARXCn/AAPo9v8AFXhSCP8AEq4U/wBnOFIF/wAD6Pb/ABV4Uv//8WZm/wARYUj//+oo9v8AAAAACA4AAAEAAAAKADAAPgACREZMVAAObGF0bgAaAAQAAAAA//8AAQAAAAQAAAAA//8AAQAAAAFrZXJuAAgAAAABAAAAAQAEAAIAAAACAAoEVAABAGIABAAAACwAvgDYAPoBHAE6AUQBZgGMAaoBsAHOAegB8gIYAi4CNAI+AmACfgKQAqoCvALGAugC8gMMAyYDQANKA1gDZgN4A4oDrAO2A8gD1gPgA+4D/AQKBBwEJgRAAAEALAAWABgAHAAqACsALwAwADQANgA4ADwAPgBDAEgASQBNAE4AUgBUAFUAVgBaAFsAXABsAG0AbwB5AH8AgACBAIIAkACXAJ0AoAChAKgAqQCqAKsArwCyALQABgAX//oAGP/uABn/+AAc//cAbf/5AG//4AAIABX/4gAX//YAGf/3ABv/4AAd/+sAbP/ZAG3/1wBv/7wACAAV//EAF//2ABn/9gAb//EAHf/0AGz/6gBt/+QAb//TAAcAE//RAC7/pQBM/54AXf/mAGH/8wBy/9AAvv/gAAIAXf/6AL3/+gAIAAz/9QAe/+oAVf/6AFf/5QBd/9gAsv/6AL3/3QC+/9MACQAO/5oAI//JADj/jgBA/8YAVv+UAFv/lQBd/9oAvf/GAL7/3wAHABP/1QAu/8wAPP/uAEH/7QBM/8EAX//sAHL/1gABAED/7gAHABP/zAAu/44ATP+PAF3/4wBh//QAcv/JAL7/zgAGAAz/9wAe//IAV//tAF3/2QC9/94Avv/VAAIAXf/eAL7/2wAJAA7/oQAj/9AAQP/NAFb/pwBX//QAW/+nAF3/2gC9/84Avv/aAAUAE//UAEz/sgBd//YAcv/TAL7/+wABAED/+AACAF3/4AC+/9YACAAO/5gAI//LAED/yABW/5cAW/+XAF3/3gC9/8gAvv/cAAcAE//YAED/7QBB/9oATP/VAFr/8QBf/9kAcv/ZAAQADv/0ACP/+ABA/98AW//xAAYADv/7AED/7QBB//cAXf/vAF//9wC9//kABAAT/88ATP+XAF3/9gBy/80AAgBd/94Avv/YAAgAE//PAEz/lwBV//sAXf/hAGH/4wBy/80Asv/7AL7/0gACAF3/8QC+//EABgAW/9oAF//7ABj/wgAZ/+QAHP/lAB3/9AAGABb/2gAX//sAGP+2ABn/6AAc/+kAHf/5AAYAFv/VABf/9AAY/8QAGf/jABz/4AAd//EAAgBd/98Avv/cAAMAXf/1AJD/+wCy//QAAwBd//UAkP/7ALL/9AAEAF3/9QCQ//oAsv/zALT/+wAEAF3/9QCQ//sAsv/tALT/9QAIAA7/qgAj/9MAQP/QAEH/+wBW/7IAW/+yAF3/8AC9/9IAAgBd/+sAvv/pAAQAQP/3AEH/+wBd//cAX//7AAMAQP/3AF3/+gCy//YAAgBA//cAXf/4AAMAE//yAEH/8gBf//IAAwAT//IAQf/yAF//8gADABP/8gBB//IAX//yAAQAE//yAEH/9QBf//UAsv/5AAIAXf/fAL7/3AAGAA7/+wBA//EAQf/0AF3/6gBf//QAvf/1AAIAXf/nAL7/8AACH64ABAAAINQiYABHADkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+//4//f/+gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/1//T/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/w//H/8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9//4AAD/9//qAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/W/+T/5QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+L/4j/9v+kAAD/2QAAAAAAAAAAAAAAAAAAAAAAAP/PAAAAAAAA//QAAP+g//D/rAAA/6D/zAAAAAAAAAAA//YAAP+n//H/sgAA/6b/1QAAAAD/1QAAAAAAAAAAAAAAAAAAAAD/8v/v/6YAAP/N/9oAAAAAAAAAAAAAAAD/1QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3AAAAAD/1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9cAAAAAAAAAAAAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3wAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAAAAAAAAAAAA/9H/4gAAAAAAAAAAAAAAAAAAAAAAAAAA/7IAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7AAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAD/2QAAAAAAAAAAAAAAAP+vAAAAAAAAAAAAAAAAAAAAAAAA//kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAD/+QAAAAAAAAAAAAAAAAAAAAD/+wAA//oAAAAAAAAAAAAAAAAAAAAA//oAAAAAAAAAAP/pAAAAAAAAAAAAAAAAAAAAAAAA//MAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+cAAAAAAAAAAAAAAAAAAP/5AAAAAAAAAAAAAAAAAAAAAAAA//kAAP/qAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+sAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+EAAAAAAAAAAAAAAAAAAAAAAAD/0wAAAAAAAP/iAAAAAAAAAAD/4P/uAAAAAAAAAAAAAP+I/4UAAAAAAAD/1wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/mgAA/44AAAAAAAAAAAAAAAAAAAAAAAD/oAAAAAAAAAAAAAD/0AAAAAAAAAAAAAAAAAAAAAAAAAAA/5QAAAAAAAAAAAAA//gAAAAAAAAAAP/tAAAAAAAAAAAAAAAAAAAAAAAA//cAAAAAAAAAAAAAAAD/+v/x//D/7v/r//IAAAAAAAAAAAAAAAAAAP/3AAAAAP/rAAAAAAAAAAAAAAAAAAAAAP/uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9cAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8QAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/78AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+8AAAAAAAAAAAAAAAAAAAAAAAA//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+gAA//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/x/+kAAP/zAAAAAP/4AAAAAAAAAAAAAAAAAAAAAP/7AAAAAAAAAAAAAAAAAAAAAAAAAAD/+v/2AAAAAAAAAAD/+f/6AAD/9//4AAD/7v/2AAAAAAAAAAAAAAAAAAAAAP/5AAAAAAAAAAD/9//pAAAAAAAAAAAAAAAA/83/ygAAAAAAAAAAAAAAAAAAAAAAAAAA/6EAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/zwAAAAAAAAAAAAAAAP+gAAAAAAAAAAAAAAAAAAAAAAAAAAD/+QAA/9P/1P/PAAAAAAAAAAAAAAAA//n/9wAA/60AAP+a//kAAAAAAAAAAAAAAAAAAAAA/63/8v+b/+T/5wAA//gAAAAAAAD/3QAA/97/1AAAAAAAAP/5/8//8v+s//f/5wAAAAD/7AAA/9YAAAAAAAAAAAAAAAD/1AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+oAAAAAAAAAAAAAAAAAAAAAAAD/1AAAAAAAAP/sAAAAAAAAAAD/6P/xAAAAAAAAAAAAAAAAAAD/+AAA/83/zP/LAAAAAAAAAAAAAAAA//P/8QAA/6EAAP+O/+//9wAAAAAAAAAAAAAAAAAA/6D/8P+P/9T/1wAA//YAAAAAAAD/2AAA/9L/zgAAAAAAAP/u/8r/6P+g//H/1//2AAD/3f/1/80AAAAAAAAAAAAAAAD/2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+G/4MAAAAAAAD/2gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//kAAAAAAAD/sgAAAAAAAAAAAAD/1gAAAAAAAAAAAAAAAAAAAAD/+P/0/6cAAAAAAAAAAAAAAAAAAAAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/6wAAAAD/2gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+gAAAAAAAAAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/6wAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+oAAAAAAAAAAAAA/9X/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/6gAAAAAAAAAAAAAAAP+4AAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+f/z//UAAAAAAAAAAAAAAAAAAAAAAAAAAP/zAAAAAAAAAAAAAAAAAAAAAP/1AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/1QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//MAAAAAAAAAAAAAAAAAAAAAAAD/1gAAAAAAAAAAAAAAAAAAAAD/8gAAAAAAAAAAAAAAAP+G/4IAAAAAAAD/1QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/oQAAAAAAAAAAAAD/0AAAAAAAAAAAAAAAAAAAAAAAAAAA/5cAAAAAAAAAAP/2/+4AAP/2AAAAAP/4AAAAAAAAAAAAAAAAAAAAAP/6AAAAAAAAAAAAAAAAAAAAAAAAAAD/4f/r//oAAAAAAAAAAAAAAAAAAP/1//MAAP/rAAAAAAAAAAAAAAAAAAAAAP/6AAAAAAAA//MAAAAAAAAAAAAAAAAAAAAA/98AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/MAAAAAAAAAAAAAAAAAAAAAP/0/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+gAAAAAAAAAAAAAAAAAAAAAAAP/2AAAAAAAAAAAAAAAA//EAAAAAAAAAAP/5//EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9D/8wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/6kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3wAAAAAAAAAAAAAAAP+pAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9b/6//TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7MAAP+hAAAAAAAAAAAAAAAAAAD/7QAA//X/4AAAAAAAAAAA/9IAAP+zAAAAAAAAAAAAAAAA/+0AAAAAAAAAAAAAAAD/1gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//UAAAAAAAAAAAAAAAAAAAAAAAD/1wAAAAAAAAAAAAAAAAAAAAD/9AAAAAAAAAAAAAAAAAAAAAAAAAAA/9D/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/6kAAAAA//UAAAAAAAAAAAAAAAAAAAAAAAD/0wAAAAAAAAAAAAAAAP+pAAD/9QAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/6QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//L/9v/2AAAAAAAAAAAAAAAA//UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//L/9v/2AAAAAAAAAAAAAAAA//QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//H/9f/1AAAAAAAAAAAAAAAA//QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+n/7v/rAAAAAAAAAAAAAP+M/4UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/xgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/68AAAAAAAAAAP+S/5H/9/+nAAD/2gAAAAAAAAAAAAAAAAAAAAAAAP/QAAAAAAAAAAAAAAAAAAAAAAAAAAD/zQAAAAAAAAAA//gAAP+n//T/sgAA/6f/1wAAAAD/1gAAAAAAAAAAAAAAAAAAAAD/8f/t/6MAAP/M/9oAAAAAAAAAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/4wAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+kAAAAA//oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/9//7AAAAAAAAAAAAAAAAAAAAAAAAAAD/9//7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//L/+P/4AAAAAAAAAAAAAAAA//sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/1/+0AAP/1AAAAAP/0AAAAAAAAAAAAAAAAAAAAAP/5AAAAAAAAAAAAAAAAAAAAAAAAAAD/4f/k//kAAAAAAAAAAAAAAAD/+//0//MAAP/kAAAAAAAAAAAAAAAAAAAAAP/xAAAAAAAA/+8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/r//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9D/0P/OAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/6kAAP+X//X/+wAAAAAAAAAAAAD/3wAA/+P/0wAAAAAAAAAA/80AAP+kAAD/8QAAAAD/9wAA/9IAAAAAAAAAAAAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/2wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/5//EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQCRAAYACwAQABEAEgATABQAFQAXABkAGgAbAB0AJQAmACcAKAApACoAKwAsAC0ALgAvADAAMQAyADMANAA1ADYANwA4ADkAOgA7ADwAPQA+AEEAQwBEAEUARgBHAEgASgBLAEwATQBOAE8AUABRAFIAUwBUAFUAVgBXAFgAWQBaAFsAXABoAGwAbQBuAG8AcQBzAHQAdQB2AHcAeAB5AHoAewB8AH0AfgB/AIAAgQCCAIMAhACFAIYAhwCIAIoAiwCMAI0AjgCPAJAAkQCSAJMAlACVAJYAlwCYAJkAmgCbAJwAnQCeAJ8AoAChAKIAowCkAKUApgCnAKgAqQCqAKsArACtAK4ArwCwALEAsgCzALQAtQC2ALgAuQC7ALwAvwDAAMEAAQAAAMMAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAIAAAAAAAAAAAADAAQAAwAFAAYABwAAAAYAAAAIAAgABQAAAAYAAAAAAAAAAAAAAAAAAAAJABIACgASAAsADAANAA4ADgAPABAAEQAOAA4AEgATABIAFAAVABYADwAXABcAGAAZABoAAAAAAAcAAAAbACMAHAAjAB0AHgAAAB8AHwAgACEAIgAfAB8AIwAkACMAJQAmACcAIAAoACgAKQAqACsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAAAAALQAuAAQALwAAADAAAAAJAAkACQAJAAkACQAxAAoACwALAAsACwAyADMANAA1AA4AEgASABIAEgASAAAAEgAPAA8ADwAPABkANgA3ADcANwA3ADcANwA4ABwAOQA5ADkAOQA6ADsAOwA8AD0APgA+AD4APgA+ACMAPwBAAEEAQgBDAEMAHwBEAB0AFQBFABkARgAEAAQAAAACAAMAAAABAAMAAAAAAAMALAAwAAAAAQAAAMMAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAIAAwAAAAQAAAAFAAYABQAHAAgACQAAAAoAAAALAAgADAAAAA0ADgAPAAAAAAAAABAAAAARABIAFAASABIAEgAUABIAEgATABIAEgASABIAFAASABQAEgAVABYAFwAYABgAGQAaAAAAAAAbABwAAAAdAB4AIAAeAB4AHgAgAB4AHgAfAB4AHgAeAB4AIAAeACAAHgAhACIAIwAkACQAJQAmAAAAJwAAACgAAAApAAAAAAAAAAAAAAAAACoAAAAAAAAAKwAsAAYALQAAAC4ALwARABEAEQARABEAEQARABQAEgASABIAEgASABIAEgASABIAFAAUABQAFAAUAAAAFAAXABcAFwAXABoAMAAxADEAMQAxADEAMQAdACAAMgAyADIAMgAyADIAMgAyADIAMwAzADMAMwAzACAANAA0ADQANAA1ADUAHgAUACAAFQA2ABoAAAAGAAYAAgACAAUAAQABAAUANwA4AAUAKgAuAAAAAAABAAAACgAsAC4AAkRGTFQADmxhdG4AGAAEAAAAAP//AAAABAAAAAD//wAAAAAAAAAAAAEAAAAAAAAAHAAAAAFmc2xmAAAAHAAAE157ImV4dFZlcnNpb24iOiIzLjUuNCIsInNjYWxpbmdGYWN0b3IiOjEyLjI1NDU3Mzg3Nzc5MjQ2Nywic3BhY2luZyI6eyJ1cHBlcmNhc2UiOnsibW9kZSI6InNtYXJ0IiwiYmVhcmluZyI6NTUsImZvbnRTbGFudCI6MC4xNzg4MDAxNzk2ODUyNTU3fSwibG93ZXJjYXNlIjp7Im1vZGUiOiJzbWFydCIsImJlYXJpbmciOjU0LCJmb250U2xhbnQiOjAuMTc4ODAwMTc5Njg1MjU1N30sImRpZ2l0cyI6eyJtb2RlIjoic21hcnQiLCJiZWFyaW5nIjo1NSwiZm9udFNsYW50IjowLjE3ODgwMDE3OTY4NTI1NTd9LCJwdW5jdHVhdGlvbiI6eyJtb2RlIjoic21hcnQiLCJiZWFyaW5nIjo1NSwiZm9udFNsYW50IjowLjE3ODgwMDE3OTY4NTI1NTd9LCJvdGhlcnMiOnsibW9kZSI6InNtYXJ0IiwiYmVhcmluZyI6NTUsImZvbnRTbGFudCI6MC4xNzg4MDAxNzk2ODUyNTU3fSwiZXhjZXB0aW9ucyI6e319LCJhcHBsaWNhdGlvbiI6IklMTFVTVFJBVE9SIiwiYnVpbGRSYW5kb20iOiI4YTM3MyIsImtlcm5pbmdHcm91cHMiOnsibGVmdCI6eyIzNCI6eyJnbHlwaHMiOls2LDE4N10sIklEIjoxfSwiMzkiOnsiZ2x5cGhzIjpbMTEsMTg0XSwiSUQiOjJ9LCI0NCI6eyJnbHlwaHMiOlsxNiwxOCwxODUsMTg4LDE5MV0sIklEIjozfSwiNDUiOnsiZ2x5cGhzIjpbMTcsMTEwLDE4MSwxODJdLCJJRCI6NH0sIjQ3Ijp7ImdseXBocyI6WzE5LDI3XSwiSUQiOjV9LCI0OCI6eyJnbHlwaHMiOlsyMCwyMywyOV0sIklEIjo2fSwiNDkiOnsiZ2x5cGhzIjpbMjEsNjVdLCJJRCI6N30sIjUzIjp7ImdseXBocyI6WzI1LDI2XSwiSUQiOjh9LCI2NSI6eyJnbHlwaHMiOlszNywxMTUsMTE2LDExNywxMTgsMTE5LDEyMF0sIklEIjo5fSwiNjciOnsiZ2x5cGhzIjpbMzksMTIyXSwiSUQiOjEwfSwiNjkiOnsiZ2x5cGhzIjpbNDEsMTIzLDEyNCwxMjUsMTI2XSwiSUQiOjExfSwiNzAiOnsiZ2x5cGhzIjpbNDJdLCJJRCI6MTJ9LCI3MSI6eyJnbHlwaHMiOls0M10sIklEIjoxM30sIjcyIjp7ImdseXBocyI6WzQ0LDQ1LDQ5LDUwLDEzMV0sIklEIjoxNH0sIjc0Ijp7ImdseXBocyI6WzQ2LDU3LDEzOSwxNDAsMTQxLDE0Ml0sIklEIjoxNX0sIjc1Ijp7ImdseXBocyI6WzQ3XSwiSUQiOjE2fSwiNzYiOnsiZ2x5cGhzIjpbNDhdLCJJRCI6MTd9LCI3OSI6eyJnbHlwaHMiOls1MSwzOCw0MCw1MywxMzIsMTMzLDEzNCwxMzUsMTM2LDEzOF0sIklEIjoxOH0sIjgwIjp7ImdseXBocyI6WzUyXSwiSUQiOjE5fSwiODIiOnsiZ2x5cGhzIjpbNTRdLCJJRCI6MjB9LCI4MyI6eyJnbHlwaHMiOls1NSwxNzddLCJJRCI6MjF9LCI4NCI6eyJnbHlwaHMiOls1Nl0sIklEIjoyMn0sIjg2Ijp7ImdseXBocyI6WzU4LDU5XSwiSUQiOjIzfSwiODgiOnsiZ2x5cGhzIjpbNjBdLCJJRCI6MjR9LCI4OSI6eyJnbHlwaHMiOls2MSwxNDMsMTc5XSwiSUQiOjI1fSwiOTAiOnsiZ2x5cGhzIjpbNjJdLCJJRCI6MjZ9LCI5NyI6eyJnbHlwaHMiOls2N10sIklEIjoyN30sIjk5Ijp7ImdseXBocyI6WzY5LDE1Ml0sIklEIjoyOH0sIjEwMSI6eyJnbHlwaHMiOls3MSwxNzZdLCJJRCI6Mjl9LCIxMDIiOnsiZ2x5cGhzIjpbNzJdLCJJRCI6MzB9LCIxMDQiOnsiZ2x5cGhzIjpbNzQsODAsNzUsNzksMTc0XSwiSUQiOjMxfSwiMTA2Ijp7ImdseXBocyI6Wzc2LDg3XSwiSUQiOjMyfSwiMTA3Ijp7ImdseXBocyI6Wzc3XSwiSUQiOjMzfSwiMTA4Ijp7ImdseXBocyI6Wzc4XSwiSUQiOjM0fSwiMTExIjp7ImdseXBocyI6WzgxLDY4LDcwLDgzLDE2N10sIklEIjozNX0sIjExMiI6eyJnbHlwaHMiOls4Ml0sIklEIjozNn0sIjExNCI6eyJnbHlwaHMiOls4NF0sIklEIjozN30sIjExNSI6eyJnbHlwaHMiOls4NV0sIklEIjozOH0sIjExNiI6eyJnbHlwaHMiOls4Nl0sIklEIjozOX0sIjExOCI6eyJnbHlwaHMiOls4OCw4OV0sIklEIjo0MH0sIjEyMCI6eyJnbHlwaHMiOls5MF0sIklEIjo0MX0sIjEyMSI6eyJnbHlwaHMiOls5MV0sIklEIjo0Mn0sIjEyMiI6eyJnbHlwaHMiOls5Ml0sIklEIjo0M30sIjE3MSI6eyJnbHlwaHMiOlsxMDQsMTkyXSwiSUQiOjQ0fSwiMTc4Ijp7ImdseXBocyI6WzEwOF0sIklEIjo0NX0sIjE3OSI6eyJnbHlwaHMiOlsxMDldLCJJRCI6NDZ9LCIxODUiOnsiZ2x5cGhzIjpbMTExXSwiSUQiOjQ3fSwiMTg3Ijp7ImdseXBocyI6WzExMywxOTNdLCJJRCI6NDh9LCIxOTgiOnsiZ2x5cGhzIjpbMTIxXSwiSUQiOjQ5fSwiMjA0Ijp7ImdseXBocyI6WzEyN10sIklEIjo1MH0sIjIwNSI6eyJnbHlwaHMiOlsxMjhdLCJJRCI6NTF9LCIyMDYiOnsiZ2x5cGhzIjpbMTI5XSwiSUQiOjUyfSwiMjA3Ijp7ImdseXBocyI6WzEzMF0sIklEIjo1M30sIjIyMyI6eyJnbHlwaHMiOlsxNDRdLCJJRCI6NTR9LCIyMjQiOnsiZ2x5cGhzIjpbMTQ1LDE0NiwxNDcsMTQ4LDE0OSwxNTBdLCJJRCI6NTV9LCIyMzAiOnsiZ2x5cGhzIjpbMTUxXSwiSUQiOjU2fSwiMjMyIjp7ImdseXBocyI6WzE1MywxNTQsMTU1LDE1Nl0sIklEIjo1N30sIjIzNiI6eyJnbHlwaHMiOlsxNTddLCJJRCI6NTh9LCIyMzciOnsiZ2x5cGhzIjpbMTU4LDE1OV0sIklEIjo1OX0sIjIzOSI6eyJnbHlwaHMiOlsxNjBdLCJJRCI6NjB9LCIyNDEiOnsiZ2x5cGhzIjpbMTYxXSwiSUQiOjYxfSwiMjQyIjp7ImdseXBocyI6WzE2MiwxNjMsMTY0LDE2NSwxNjZdLCJJRCI6NjJ9LCIyNDkiOnsiZ2x5cGhzIjpbMTY4XSwiSUQiOjYzfSwiMjUwIjp7ImdseXBocyI6WzE2OV0sIklEIjo2NH0sIjI1MSI6eyJnbHlwaHMiOlsxNzBdLCJJRCI6NjV9LCIyNTIiOnsiZ2x5cGhzIjpbMTcxXSwiSUQiOjY2fSwiMjUzIjp7ImdseXBocyI6WzE3MiwxNzNdLCJJRCI6Njd9LCIzMzgiOnsiZ2x5cGhzIjpbMTc1XSwiSUQiOjY4fSwiMzUzIjp7ImdseXBocyI6WzE3OF0sIklEIjo2OX0sIjM4MiI6eyJnbHlwaHMiOlsxODBdLCJJRCI6NzB9fSwicmlnaHQiOnsiMzQiOnsiZ2x5cGhzIjpbNiwxODYsMTg3XSwiSUQiOjF9LCIzOSI6eyJnbHlwaHMiOlsxMSwxODMsMTg0XSwiSUQiOjJ9LCI0MCI6eyJnbHlwaHMiOlsxMl0sIklEIjozfSwiNDIiOnsiZ2x5cGhzIjpbMTRdLCJJRCI6NH0sIjQ0Ijp7ImdseXBocyI6WzE2LDE4LDE4NSwxODgsMTkxXSwiSUQiOjV9LCI0NSI6eyJnbHlwaHMiOlsxNywxMTAsMTgxLDE4Ml0sIklEIjo2fSwiNDciOnsiZ2x5cGhzIjpbMTldLCJJRCI6N30sIjQ4Ijp7ImdseXBocyI6WzIwLDI2XSwiSUQiOjh9LCI0OSI6eyJnbHlwaHMiOlsyMV0sIklEIjo5fSwiNTEiOnsiZ2x5cGhzIjpbMjNdLCJJRCI6MTB9LCI1MyI6eyJnbHlwaHMiOlsyNV0sIklEIjoxMX0sIjU1Ijp7ImdseXBocyI6WzI3XSwiSUQiOjEyfSwiNTciOnsiZ2x5cGhzIjpbMjldLCJJRCI6MTN9LCI1OCI6eyJnbHlwaHMiOlszMF0sIklEIjoxNH0sIjU5Ijp7ImdseXBocyI6WzMxXSwiSUQiOjE1fSwiNjMiOnsiZ2x5cGhzIjpbMzVdLCJJRCI6MTZ9LCI2NSI6eyJnbHlwaHMiOlszNywxMTUsMTE2LDExNywxMTgsMTE5LDEyMCwxMjFdLCJJRCI6MTd9LCI3MiI6eyJnbHlwaHMiOls0NCwzOCw0MCw0MSw0Miw0NSw0Nyw0OCw0OSw1MCw1Miw1NCwxMjMsMTI0LDEyNSwxMjYsMTI3LDEyOCwxMjksMTMwLDEzMV0sIklEIjoxOH0sIjc0Ijp7ImdseXBocyI6WzQ2XSwiSUQiOjE5fSwiNzkiOnsiZ2x5cGhzIjpbNTEsMzksNDMsNTMsMTIyLDEzMiwxMzMsMTM0LDEzNSwxMzYsMTM4LDE3NV0sIklEIjoyMH0sIjgzIjp7ImdseXBocyI6WzU1LDE3N10sIklEIjoyMX0sIjg0Ijp7ImdseXBocyI6WzU2XSwiSUQiOjIyfSwiODUiOnsiZ2x5cGhzIjpbNTcsMTM5LDE0MCwxNDEsMTQyXSwiSUQiOjIzfSwiODYiOnsiZ2x5cGhzIjpbNTgsNTldLCJJRCI6MjR9LCI4OCI6eyJnbHlwaHMiOls2MF0sIklEIjoyNX0sIjg5Ijp7ImdseXBocyI6WzYxLDE0MywxNzldLCJJRCI6MjZ9LCI5MiI6eyJnbHlwaHMiOls2NF0sIklEIjoyN30sIjkzIjp7ImdseXBocyI6WzY1XSwiSUQiOjI4fSwiOTciOnsiZ2x5cGhzIjpbNjcsMTUxXSwiSUQiOjI5fSwiMTA0Ijp7ImdseXBocyI6Wzc0LDgwLDY4LDcwLDcxLDcyLDc1LDc3LDc4LDc5LDgyLDg0LDE3NF0sIklEIjozMH0sIjEwNiI6eyJnbHlwaHMiOls3Nl0sIklEIjozMX0sIjExMSI6eyJnbHlwaHMiOls4MSw2OSw3Myw4MywxNTIsMTY3LDE3Nl0sIklEIjozMn0sIjExNSI6eyJnbHlwaHMiOls4NV0sIklEIjozM30sIjExNiI6eyJnbHlwaHMiOls4Nl0sIklEIjozNH0sIjExNyI6eyJnbHlwaHMiOls4N10sIklEIjozNX0sIjExOCI6eyJnbHlwaHMiOls4OCw4OV0sIklEIjozNn0sIjEyMCI6eyJnbHlwaHMiOls5MF0sIklEIjozN30sIjEyMSI6eyJnbHlwaHMiOls5MV0sIklEIjozOH0sIjEyMyI6eyJnbHlwaHMiOls5M10sIklEIjozOX0sIjEyNSI6eyJnbHlwaHMiOls5NV0sIklEIjo0MH0sIjE2MSI6eyJnbHlwaHMiOls5N10sIklEIjo0MX0sIjE3MSI6eyJnbHlwaHMiOlsxMDQsMTkyXSwiSUQiOjQyfSwiMTc4Ijp7ImdseXBocyI6WzEwOF0sIklEIjo0M30sIjE3OSI6eyJnbHlwaHMiOlsxMDldLCJJRCI6NDR9LCIxODUiOnsiZ2x5cGhzIjpbMTExXSwiSUQiOjQ1fSwiMTg3Ijp7ImdseXBocyI6WzExMywxOTNdLCJJRCI6NDZ9LCIxOTEiOnsiZ2x5cGhzIjpbMTE0XSwiSUQiOjQ3fSwiMjIzIjp7ImdseXBocyI6WzE0NF0sIklEIjo0OH0sIjIyNCI6eyJnbHlwaHMiOlsxNDUsMTQ2LDE0NywxNDgsMTQ5LDE1MF0sIklEIjo0OX0sIjIzMiI6eyJnbHlwaHMiOlsxNTMsMTU0LDE1NSwxNTYsMTU3LDE1OCwxNTksMTYwLDE2MV0sIklEIjo1MH0sIjI0MiI6eyJnbHlwaHMiOlsxNjIsMTYzLDE2NCwxNjUsMTY2XSwiSUQiOjUxfSwiMjQ5Ijp7ImdseXBocyI6WzE2OCwxNjksMTcwLDE3MV0sIklEIjo1Mn0sIjI1MyI6eyJnbHlwaHMiOlsxNzIsMTczXSwiSUQiOjUzfSwiMzUzIjp7ImdseXBocyI6WzE3OF0sIklEIjo1NH0sIjgyMjQiOnsiZ2x5cGhzIjpbMTg5XSwiSUQiOjU1fSwiODIyNiI6eyJnbHlwaHMiOlsxOTBdLCJJRCI6NTZ9fX0sIm1pc3NpbmdDYXNlU3Vic3RpdHV0aW9uIjowfQAA';
  // Remove piloto anterior
  var oldPiloto = document.querySelector('.rel-piloto');
  if (oldPiloto) {
    extraItems = extraItems.filter(function(x){return x!==oldPiloto;});
    oldPiloto.remove();
  }
  var fontDataUrl = 'data:font/otf;base64,' + fontB64;
  var tryRender = function(fontFamily) {
    var cvs = document.createElement('canvas');
    var c2d = cvs.getContext('2d');
    var fSize = (S.tipo === 'mini') ? 17 : 13; // Mini: fonte do piloto +30%
    cvs.height = fSize + 16;
    c2d.font = 'bold ' + fSize + 'px "' + fontFamily + '", Arial, sans-serif';
    c2d.letterSpacing = '3px';
    var tw = c2d.measureText(nome).width;
    cvs.width = Math.max(60, Math.ceil(tw) + 20);
    c2d.font = 'bold ' + fSize + 'px "' + fontFamily + '", Arial, sans-serif';
    c2d.clearRect(0, 0, cvs.width, cvs.height);
    c2d.fillStyle = (typeof pilotColor !== 'undefined' ? pilotColor : null) || '#fff';
    c2d.textBaseline = 'top';
    c2d.fillText(nome, 10, 8);
    var imgUrl = cvs.toDataURL('image/png');
    var _pPos = (S.legoModel && (typeof MODEL_RELEVO_IMAGES !== 'undefined') && MODEL_RELEVO_IMAGES[S.legoModel] && MODEL_RELEVO_IMAGES[S.legoModel].piloto_pos) || 'bottom-left';
    // Remove elemento anterior do piloto (relExtras e legoRelExtras)
    ['relExtras','legoRelExtras'].forEach(function(id){
      var _w=document.getElementById(id);
      if(_w)_w.querySelectorAll('.rel-piloto').forEach(function(el){el.remove();});
    });
    var elP = addRelevo(imgUrl, nome, Math.round(cvs.width * 0.55), Math.round(cvs.height * 0.55), _pPos);
    if (elP) {
      elP.classList.add('rel-piloto');
      // Marcar clone em legoRelExtras tambÃÂ©m (addRelevo sempre appenda ao final)
      var _lr=document.getElementById('legoRelExtras');
      if(_lr&&_lr.lastElementChild)_lr.lastElementChild.classList.add('rel-piloto');
    }
    // Mini: sobe o nome do piloto 9px (ancorado por baixo, entao aumentamos o bottom)
    if(S.tipo==='mini'&&elP){ elP.style.bottom='calc(5% + 9px)'; }
  };
  try {
    var face = new FontFace('DesignerRegular', 'url(' + fontDataUrl + ')');
    face.load().then(function(f){ document.fonts.add(f); tryRender('DesignerRegular'); })
               .catch(function(){ tryRender('Arial'); });
  } catch(e) { tryRender('Arial'); }
}
var _mobStep=0;
// catalogo de produto pronto: fluxo curto (Tipo > Modelo > Produto > Pedido)
function _catModo(){
  return (typeof S!=='undefined'&&S.tipo==='mini'&&S.miniChoice==='incluso'&&!!S.incProduto);
}
function mobNext(){
  var secs=document.querySelectorAll('.cfg-sec');
  var cur=-1;
  secs.forEach(function(s,i){if(s.classList.contains('active'))cur=i;});
  if(cur<0)cur=_mobStep;
  // catalogo: sem modelo escolhido nao avanca
  if(typeof S!=='undefined'&&S.tipo==='mini'&&S.miniChoice==='incluso'&&!S.incProduto&&cur===1){
    var _lst=document.getElementById('inclusoModels');
    if(_lst&&_lst.children.length){
      _lst.scrollIntoView({behavior:'smooth',block:'center'});
      _lst.style.transition='box-shadow .25s';
      _lst.style.boxShadow='0 0 0 2px rgba(224,123,0,.75)';
      setTimeout(function(){_lst.style.boxShadow='';},1100);
    }
    return;
  }
  var nxt=cur+1;
  if(_catModo()&&cur===2)nxt=7; // produto -> pedido (pula as etapas ocultas)
  else if(nxt===2&&typeof S!=='undefined'&&S.tipo==='mini')nxt=3;
  if(nxt>=secs.length)return;
  goStep(nxt);
  _mobStep=nxt;
  _mobUpdateNav();
}
function mobBack(){
  var secs=document.querySelectorAll('.cfg-sec');
  var cur=-1;
  secs.forEach(function(s,i){if(s.classList.contains('active'))cur=i;});
  if(cur<0)cur=_mobStep;
  var prv=cur-1;
  if(_catModo()&&cur===7)prv=2; // pedido -> produto
  else if(prv===2&&typeof S!=='undefined'&&S.tipo==='mini')prv=1;
  if(prv<0)return;
  goStep(prv);
  _mobStep=prv;
  _mobUpdateNav();
}
function _mobUpdateNav(){
  if(_catModo()){
    var btnC=document.getElementById('mobBtnNext');
    var bckC=document.getElementById('mobBtnBack');
    if(btnC){
      if(_mobStep>=7){btnC.style.display='none';}
      else{btnC.style.display='';btnC.textContent='Ver Resumo Ã¢ÂÂ';}
    }
    if(bckC)bckC.style.display=_mobStep>0?'':'none';
    var passo={0:1,1:2,2:3,7:4}[_mobStep]||3;
    var bsC=document.getElementById('mobBarStep'); if(bsC)bsC.textContent='Passo '+passo+' de 4';
    var btC=document.getElementById('mobBarTitle');
    if(btC)btC.textContent=(_mobStep>=7)?'Pedido':(S.incProduto&&S.incProduto.n)||'Produto';
    return;
  }
  var isLego=(typeof S!=='undefined'&&S.tipo==='lego');
  var labels=['Modelo','DimensÃÂ£o','Detalhamento','Fundo','Moldura + LED','Alto-relevo','Ver Resumo',''];
  if(!isLego)labels[1]='Miniatura';
  var btn=document.getElementById('mobBtnNext');
  var bck=document.getElementById('mobBtnBack');
  var secs=document.querySelectorAll('.cfg-sec').length;
  if(btn){
    if(_mobStep>=secs-1){btn.style.display='none';}
    else{btn.style.display='';btn.textContent=(labels[_mobStep]||'PrÃÂ³ximo')+' Ã¢ÂÂ';}
  }
  if(bck){bck.style.display=_mobStep>0?'':'none';}
  var bs=document.getElementById('mobBarStep');
  if(bs){
    var _tot=secs-1-(isLego?0:1);              // mini pula uma etapa
    var _at=_mobStep+1-((!isLego&&_mobStep>2)?1:0);
    bs.textContent=(_mobStep>=secs-1)?'Resumo':('Passo '+_at+' de '+_tot);
  }
}

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
//  CARRINHO DE COMPRAS
//  Guarda a CONFIGURACAO de cada item, nunca a imagem cheia.
//  A miniatura visual e uma thumb de ~10KB gerada por canvas.
// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
var CART_KEY='funparts_cart_v1';
var CART=[];

function _cartLoad(){
  try{ CART=JSON.parse(localStorage.getItem(CART_KEY)||'[]'); }
  catch(e){ CART=[]; }
  if(!Array.isArray(CART))CART=[];
}
function _cartSave(){
  try{ localStorage.setItem(CART_KEY,JSON.stringify(CART)); }
  catch(e){ /* cota estourada: segue sem persistir */ }
}
function _cartTotal(){
  return CART.reduce(function(s,i){ return s+(Number(i.preco)||0); },0);
}
function _brlCart(v){var _r=(window.FP&&window.FP.region)||'BR';var _n=Number(v||0);if(_r==='US')return '$ '+_n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});if(_r==='EU')return '€'+_n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});return 'R$ '+_n.toLocaleString('pt-BR');}

// gera uma miniatura pequena a partir de uma imagem ja carregada
function _cartThumb(src,cb){
  if(!src){ cb(''); return; }
  try{
    var im=new Image();
    var pronto=false;
    var fim=function(v){ if(pronto)return; pronto=true; cb(v); };
    setTimeout(function(){ fim(''); },8000); // nunca pendurar para sempre
    im.onload=function(){
      try{
        var L=160, c=document.createElement('canvas');
        var r=Math.min(L/im.width,L/im.height,1);
        c.width=Math.max(1,Math.round(im.width*r));
        c.height=Math.max(1,Math.round(im.height*r));
        c.getContext('2d').drawImage(im,0,0,c.width,c.height);
        fim(c.toDataURL('image/jpeg',0.72));
      }catch(e){ fim(''); }
    };
    im.onerror=function(){ fim(''); };
    im.src=src;
  }catch(e){ cb(''); }
}

// monta o item a partir do estado atual S
// item de catalogo guardado no carrinho antes da correcao veio sem preview.
// como e sempre a foto do produto, da para remontar na hora de fechar.
function _pvCatalogo(){
  if(typeof INCLUSO_FOTOS==='undefined')return null;
  var _arr=_catFotos();
  var f=_arr[(typeof S!=='undefined'&&S.incFotoIdx)||0]||_arr[0];
  if(!f)return null;
  return {
    html:'<div style="width:520px;height:520px;display:flex;align-items:center;justify-content:center;background:#0d0d0d;">'
         +'<img src="'+_absUrl(f)+'" style="max-width:100%;max-height:100%;object-fit:contain;display:block;">'
         +'</div>',
    w:520, h:520
  };
}
function _pvDoItem(i){
  if(i.preview&&i.preview.html)return i.preview;
  if(i.via==='catalogo')return _pvCatalogo();
  return null;
}

function _cartMontaItem(){
  /* REDOMA: item proprio. Descrito como redoma (medida, envio desmontado,
     prazo) e -- o que mais importa -- carregando o ID. E' por esse id que o
     servidor vai buscar no banco a caixa do frete e o preco; nada disso pode
     depender do que o navegador manda. */
  if(_ehRedoma() && S.incProduto){
    var r=S.incProduto;
    var _med=_redomaMedida(r);
    return {
      id:'it'+Date.now()+Math.random().toString(36).slice(2,7),
      via:'catalogo', tipo:'redoma',
      titulo:r.n, sub:(S.incBrand||S.incBrandSel||''),
      linhas:r.ab?_abLinhas(r):r.fk?_fkLinhas(r):[_med, (r.sm&&r.sm.imp)?('Impress\u00e3o UV no fundo ('+r.sm.l+' \u00d7 '+r.sm.a+' cm) \u2014 '+((r.sm.img)?'imagem enviada':'imagem a enviar pelo cliente')):'',
              'Enviada desmontada \u2014 montagem por encaixe',
              'Produ\u00e7\u00e3o em 7 dias \u00fateis'].filter(function(x){return !!x;}),
      preco:r.p,
      imgSrc:(function(){var a=_catFotos();return a[(S.incFotoIdx)||0]||a[0]||'';})(),
      preview:null,
      resumo:(typeof _capturaResumo==='function'?_capturaResumo():[]),
      /* a imagem do cliente NAO entra no cfg (estouraria o localStorage): vai
         a parte, sobe para o servidor e so a chave fica no item (imgKey) */
      _imgFundo:(r.sm&&r.sm.imp&&r.sm.img)||null,
      cfg:{ redoma_id:r.id, redoma_sm:(r.sm?{l:r.sm.l,p:r.sm.p,a:r.sm.a,imp:(r.sm.imp?1:0)}:null), categoria:(S.incBrand||S.incBrandSel||''),
            produto:r.n, medida:_med, larg:r.larg, prof:r.prof, alt:r.alt,
            preco:r.p,
            /* miniatura abstrata: o veiculo do cliente e as chaves das fotos */
            redoma_ab:(r.ab?{nome:r.ab.nome,cor:r.ab.cor,ano:r.ab.ano,escala:r.ab.escala,fotos:Object.assign({},r.ab.fotos||{}),tok:r.ab.tok}:undefined),
            /* funko pop: o funko do cliente, o tamanho e a chave da imagem do fundo */
            redoma_fk:(r.fk?{nome:r.fk.nome,tam:r.fk.tam,img:r.fk.img||'',tok:r.fk.tok}:undefined) }
    };
  }
  var catalogo=(S.tipo==='mini'&&S.miniChoice==='incluso'&&S.incProduto);
  if(catalogo){
    var p=S.incProduto;
    return {
      id:'it'+Date.now()+Math.random().toString(36).slice(2,7),
      via:'catalogo', tipo:'mini',
      titulo:p.n, sub:(S.incBrand||S.incBrandSel||''),
      linhas:[p.esc+' \u00b7 '+p.dim, 'Moldura '+p.mol, _ehPronto()?'Miniatura n\u00e3o inclusa':'Miniatura inclusa'],
      preco:p.p,
      imgSrc:(function(){var a=_catFotos();return a[(S.incFotoIdx)||0]||a[0]||'';})(),
      preview:(typeof _capturaPreview==='function'?_capturaPreview():null),
      resumo:(typeof _capturaResumo==='function'?_capturaResumo():[]),
      /* produto_id: e' por ele que o servidor acha o preco no banco. Sem ele
         a busca e' por nome+medida, e uma renomeacao no painel faz o preco
         cair para o que o navegador mandou -- calado. O nome e a medida
         continuam indo, para os pedidos antigos e para o e-mail. */
      cfg:{ produto_id:p.id, sem_miniatura:(_ehPronto()?1:0), marca:(S.incBrand||S.incBrandSel||''), produto:p.n,
            escala:p.esc, dim:p.dim, moldura:p.mol, preco:p.p }
    };
  }
  var ehLego=(S.tipo==='lego');
  var titulo = ehLego
    ? (S.legoModel||S.legoBrand||'Quadro LEGO')
    : (function(){
        function _v(a,b){var x=((document.getElementById(a)||{}).value||'').trim();return x||((document.getElementById(b)||{}).value||'').trim();}
        var m=_v('aiCarBrand','apenaCarBrand'), mo=_v('aiCarModel','apenaCarModel');
        return (m||S.miniBrand||'')+(mo?' '+mo:'') || 'Quadro para Miniatura';
      })();
  var linhas=[];
  linhas.push(ehLego?S.legoDim:S.miniDim);
  linhas.push('Moldura '+(S.molduraLbl||'Ã¢ÂÂ'));
  linhas.push('Fundo '+(S.fundoLbl||'Ã¢ÂÂ'));
  if(S.led)linhas.push('Com LED');
  if(S.relOpts&&S.relOpts.length)linhas.push('Relevos: '+S.relOpts.join(', '));
  // imagem que melhor representa o item
  var el=document.getElementById('detPvCar');
  var src=(el&&el.getAttribute('src'))||'';
  if(!src){ var f=document.getElementById('iFundo'); src=(f&&f.getAttribute('src'))||''; }
  return {
    id:'it'+Date.now()+Math.random().toString(36).slice(2,7),
    via:'custom', tipo:S.tipo,
    titulo:titulo, sub:(ehLego?'Quadro para LEGO':'Quadro para Miniatura'),
    linhas:linhas, preco:S._total,
    imgSrc:src,
    preview:(typeof _capturaPreview==='function'?_capturaPreview():null),
    resumo:(typeof _capturaResumo==='function'?_capturaResumo():[]),
    cfg:{ tipo:S.tipo, legoBrand:S.legoBrand, legoModel:S.legoModel, legoDim:S.legoDim,
          miniBrand:S.miniBrand, miniModel:S.miniModel, miniSize:S.miniSize, miniDim:S.miniDim,
          miniOpt:S.miniOpt, disp:S.disp,
          moldura:S.moldura, molduraLbl:S.molduraLbl,
          fundo:S.fundo, fundoLbl:S.fundoLbl, uvLayoutType:S.uvLayoutType,
          uvColor:S.uvColor, uvStripeMain:S.uvStripeMain, uvStripeAccent:S.uvStripeAccent,
          led:S.led, ledTipo:S.ledTipo, ledFio:S.ledFio,
          relOpts:(S.relOpts||[]).slice(), relOptsExtra:S.relOptsExtra,
          customExtra:S.customExtra, total:S._total }
  };
}

function adicionarAoCarrinho(){
  var it=_cartMontaItem();
  var src=it.imgSrc; delete it.imgSrc;
  var _imgFundo=it._imgFundo||null; delete it._imgFundo;
  it.thumb='';
  // as imagens em base64 saem do item antes de ser guardado: elas sobem
  // para o servidor a parte, senao estouram o localStorage e o pedido
  var _lista=(it.preview&&it.preview.imgs)||[];
  if(it.preview)delete it.preview.imgs;
  // o item entra na hora; a miniatura chega depois, se chegar.
  // nunca deixar o cliente clicar e nada acontecer.
  CART.push(it);
  try{
    _fbEvento('AddToCart',{ content_ids:[_fbIdItem(it)], content_type:'product',
      content_name:String(it.titulo||'').slice(0,120),
      value:Number(it.preco)||0, currency:_fbMoeda() });
  }catch(e){}
  _cartSave();
  _cartRender();
  _cartPulse();
  _cartToast(it.titulo);
  if(typeof _botoesResumo==='function')_botoesResumo(true);
  if(it.cfg&&it.cfg.redoma_ab){ try{ _abNovo(); }catch(e){} }
  if(it.cfg&&it.cfg.redoma_fk){ try{ _fkNovo(); }catch(e){} }
  _cartThumb(src,function(thumb){
    if(!thumb)return;
    var alvo=CART.filter(function(x){return x.id===it.id;})[0];
    if(!alvo)return;
    alvo.thumb=thumb;
    _cartSave();
    _cartRender();
  });
  // redoma sob medida com impressao: a imagem do cliente sobe inteira (e' o
  // arquivo da producao) e a chave fica no item -- e-mail e painel mostram
  if(_imgFundo){
    _subirImagemItem(_imgFundo,function(chave){
      if(!chave)return;
      var alvo=CART.filter(function(x){return x.id===it.id;})[0];
      if(!alvo)return;
      alvo.imgKey=chave;
      if(alvo.cfg&&alvo.cfg.redoma_sm)alvo.cfg.redoma_sm.img=chave;
      _cartSave();
    });
  }
  // imagem gerada por IA: sobe para o servidor e guarda so a chave.
  // e isso que permite a imagem chegar ate voce no pedido.
  if(it.via!=='catalogo' && src && src.indexOf('data:')===0){
    _subirImagemItem(src,function(chave){
      if(!chave)return;
      var alvo=CART.filter(function(x){return x.id===it.id;})[0];
      if(!alvo)return;
      alvo.imgKey=chave;
      _cartSave();
    });
  }
  // cada imagem do preview (carro, logo da marca, logo do modelo) sobe com
  // chave propria, na mesma ordem em que foi marcada na captura
  if(_lista.length){
    it.imgKeys=new Array(_lista.length);
    _lista.forEach(function(d,idx){
      _subirImagemItem(d,function(chave){
        var alvo=CART.filter(function(x){return x.id===it.id;})[0];
        if(!alvo||!chave)return;
        if(!alvo.imgKeys)alvo.imgKeys=new Array(_lista.length);
        alvo.imgKeys[idx]=chave;
        _cartSave();
      });
    });
  }
}

var API_FUNPARTS='https://funparts-ai-proxy.rodox1209.workers.dev';

function _subirImagemItem(dataUrl,cb){
  try{
    var ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
    var to=setTimeout(function(){ if(ctrl)ctrl.abort(); },25000);
    fetch(API_FUNPARTS+'/img-item',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({b64:dataUrl}),
      signal:ctrl?ctrl.signal:undefined
    })
    .then(function(r){ return r.json(); })
    .then(function(d){ clearTimeout(to); cb(d&&d.chave?d.chave:''); })
    .catch(function(){ clearTimeout(to); cb(''); });
  }catch(e){ cb(''); }
}

function removerDoCarrinho(id){
  CART=CART.filter(function(i){return i.id!==id;});
  _cartSave(); _cartRender();
  if(!CART.length)fecharCarrinho();
}

function _cartPulse(){
  var b=document.getElementById('cartBtn'); if(!b)return;
  b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
}
function _cartToast(nome){
  var t=document.getElementById('cartToast'); if(!t)return;
  var tx=document.getElementById('cartToastTx');
  if(tx)tx.textContent=(nome?('"'+nome+'" adicionado'):'Item adicionado ao carrinho');
  t.classList.add('on');
  clearTimeout(window._cartToastT);
  window._cartToastT=setTimeout(function(){ t.classList.remove('on'); },4200);
}

/* ===== QUANTIDADE NO CARRINHO =========================================
   Cada unidade continua sendo um item proprio da lista, com id proprio --
   e' isso que faz o frete cotar uma caixa para cada uma, o servidor conferir
   o preco de cada uma no banco e a producao receber uma ficha para cada uma.
   A tela e' que passa a agrupar o que e' igual. */
function _cartAssina(i){
  try{
    var c=(i&&i.cfg)||{};
    /* o que define "e' o mesmo produto": o id do banco quando existe; a
       configuracao inteira quando e' quadro personalizado. A foto e o id da
       linha ficam de fora de proposito -- dois quadros montados exatamente
       iguais SAO o mesmo produto para quem esta comprando. */
    /* miniatura abstrata: cada carro e' um produto (o mesmo carro repetido, nao) */
    if(c.redoma_ab&&c.redoma_ab.tok)return 'rab|'+c.redoma_id+'|'+c.redoma_ab.tok;
    if(c.redoma_fk&&c.redoma_fk.tok)return 'rfk|'+c.redoma_id+'|'+c.redoma_fk.tok;
    if(c.redoma_sm&&c.redoma_sm.l)return 'rsm|'+c.redoma_sm.l+'x'+c.redoma_sm.p+'x'+c.redoma_sm.a+(c.redoma_sm.imp?'|imp':'');
    if(c.redoma_id!=null&&c.redoma_id!=='')return 'r'+c.redoma_id;
    if(c.produto_id!=null&&c.produto_id!=='')return 'p'+c.produto_id;
    return 'c|'+String((i&&i.titulo)||'')+'|'+String((i&&i.preco)||0)
          +'|'+JSON.stringify(c);
  }catch(e){ return 'x'+((i&&i.id)||''); }
}
function _cartGrupos(){
  var ordem=[], mapa={};
  CART.forEach(function(i){
    var k=_cartAssina(i);
    if(!mapa[k]){ mapa[k]={chave:k, item:i, itens:[]}; ordem.push(mapa[k]); }
    mapa[k].itens.push(i);
  });
  return ordem;
}
function _cartDoGrupo(gi){
  var g=_cartGrupos()[gi];
  return g?g.itens:[];
}
/* teto de seguranca: pedido de 30 unidades por engano no celular e' prejuizo
   de producao, nao venda */
var _CART_MAX=20;
function _cartMaisUm(gi){
  try{
    var iguais=_cartDoGrupo(gi);
    if(!iguais.length || iguais.length>=_CART_MAX) return;
    var base=iguais[iguais.length-1];
    /* copia rasa de proposito: a configuracao e' compartilhada (ninguem a
       altera depois de criada) e so o id precisa ser novo */
    var novo={}; for(var k in base){ if(Object.prototype.hasOwnProperty.call(base,k)) novo[k]=base[k]; }
    novo.id='it'+Date.now()+Math.random().toString(36).slice(2,7);
    CART.push(novo);
    try{
      _fbEvento('AddToCart',{ content_ids:[_fbIdItem(novo)], content_type:'product',
        content_name:String(novo.titulo||'').slice(0,120),
        value:Number(novo.preco)||0, currency:_fbMoeda() });
    }catch(e){}
    _cartSave(); _cartRender();
    if(typeof _cartPulse==='function')_cartPulse();
    if(typeof _fpFreteCalc==='function')_fpFreteCalc();
  }catch(e){}
}
function _cartMenosUm(gi){
  try{
    var iguais=_cartDoGrupo(gi);
    if(iguais.length<=1) return;               /* o ultimo sai pelo "remover" */
    var fora=iguais[iguais.length-1].id;
    CART=CART.filter(function(i){ return i.id!==fora; });
    _cartSave(); _cartRender();
    if(typeof _fpFreteCalc==='function')_fpFreteCalc();
  }catch(e){}
}
function _cartRemoverGrupo(gi){
  try{
    var fora={};
    _cartDoGrupo(gi).forEach(function(i){ fora[i.id]=1; });
    if(!Object.keys(fora).length)return;
    CART=CART.filter(function(i){ return !fora[i.id]; });
    _cartSave(); _cartRender();
    if(typeof _fpFreteCalc==='function')_fpFreteCalc();
    if(!CART.length && typeof fecharCarrinho==='function')fecharCarrinho();
  }catch(e){}
}
/* o estilo vive aqui, e nao no arquivo de CSS, para esta mudanca tocar UM
   arquivo so. Entra uma vez e nunca repete. */
function _cartQtdCss(){
  if(document.getElementById('fpQtdCss'))return;
  var st=document.createElement('style');
  st.id='fpQtdCss';
  st.textContent=
    '.cart-qtd{display:inline-flex;align-items:center;border:1px solid rgba(255,255,255,.14);'+
      'border-radius:7px;overflow:hidden;height:26px;}'+
    '.cart-qtd button{width:26px;height:100%;border:none;background:rgba(255,255,255,.04);'+
      'color:#ccc;font-family:inherit;font-size:14px;line-height:1;cursor:pointer;padding:0;}'+
    '.cart-qtd button:hover:not([disabled]){background:#e07b00;color:#111;}'+
    '.cart-qtd button[disabled]{opacity:.28;cursor:default;}'+
    '.cart-qtd b{min-width:30px;text-align:center;font-size:12.5px;font-weight:700;color:#fff;}'+
    '.cart-un{font-size:10px;color:#666;margin-top:3px;}';
  (document.head||document.documentElement).appendChild(st);
}

function _cartRender(){
  var n=CART.length;
  var c=document.getElementById('cartCount');
  if(c){ c.textContent=n; c.classList.toggle('on',n>0); }
  var body=document.getElementById('cartBody');
  var foot=document.getElementById('cartFoot');
  if(!body)return;
  if(!n){
    body.innerHTML='<div class="cart-empty">Seu carrinho estÃÂ¡ vazio.<br>Monte um quadro e adicione aqui.</div>';
    if(foot)foot.style.display='none';
    return;
  }
  _cartQtdCss();
  body.innerHTML=_cartGrupos().map(function(g,gi){
    var i=g.item, q=g.itens.length;
    var img=i.thumb
      ? '<img src="'+i.thumb+'" alt="">'
      : '<div class="ph">'+(i.tipo==='lego'?'\ud83e\uddf1':'\ud83c\udfce\ufe0f')+'</div>';
    /* os botoes levam a POSICAO do grupo, nao a assinatura dele: a assinatura
       de um quadro personalizado carrega a configuracao inteira, com aspas e
       acentos, e nao tem por que isso passear dentro de um atributo HTML */
    var unit=(q>1)?('<div class="cart-un">'+_brlCart(i.preco)+' cada</div>'):'';
    return '<div class="cart-item">'
      +'<div class="cart-thumb">'+img+'</div>'
      +'<div class="cart-info">'
        +'<div class="cart-nm">'+_esc(i.titulo)+'</div>'
        +'<div class="cart-dt">'+_esc(i.sub)+'<br>'+i.linhas.map(_esc).join(' \u00b7 ')+'</div>'
        +'<div class="cart-foot-row">'
          +'<div class="cart-qtd">'
            +'<button type="button" aria-label="tirar uma unidade"'+(q<=1?' disabled':'')
              +' onclick="_cartMenosUm('+gi+')">\u2212</button>'
            +'<b>'+q+'</b>'
            +'<button type="button" aria-label="somar uma unidade"'+(q>=_CART_MAX?' disabled':'')
              +' onclick="_cartMaisUm('+gi+')">+</button>'
          +'</div>'
          +'<div style="text-align:right">'
            +'<div class="cart-price">'+_brlCart((Number(i.preco)||0)*q)+'</div>'
            +unit
          +'</div>'
        +'</div>'
        +'<div class="cart-foot-row" style="margin-top:6px;justify-content:flex-end">'
          +'<button class="cart-rm" onclick="_cartRemoverGrupo('+gi+')">remover</button>'
        +'</div>'
      +'</div>'
    +'</div>';
  }).join('');
  if(foot)foot.style.display='';
  var t=document.getElementById('cartTotal');
  if(t)t.textContent=_brlCart(_cartTotal());
}

function _esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}

function abrirCarrinho(){
  _cartRender();
  if(typeof carrinhoPasso==='function')carrinhoPasso(1);
  var p=document.getElementById('cartPanel'), o=document.getElementById('cartOv');
  if(p)p.classList.add('open');
  if(o)o.classList.add('open');
  var t=document.getElementById('cartToast'); if(t)t.classList.remove('on');
}
function fecharCarrinho(){
  var p=document.getElementById('cartPanel'), o=document.getElementById('cartOv');
  if(p)p.classList.remove('open');
  if(o)o.classList.remove('open');
}

function fecharPedidoWpp(){
  if(!CART.length)return;
  var aviso=document.getElementById('frmAviso');
  var btn=document.getElementById('btnFecharPedido');
  if(!_frmValidaTudo(true)){
    /* Dizer QUAIS campos faltam. O campo Pais comeca em branco de proposito e
       fica abaixo da dobra: com a mensagem generica, o cliente clicava em
       fechar e parecia que o botao nao funcionava. */
    var _faltando=FRM_CAMPOS.map(function(c){return document.getElementById(c.id);})
      .filter(function(e){return e&&e.classList.contains('erro');})
      .map(function(e){
        var g=(e.closest?e.closest('.frm-g'):null);
        var l=g?g.querySelector('label'):null;
        return String((l&&l.textContent)||e.id).replace(/\s+/g,' ').trim();
      }).filter(Boolean);
    if(aviso){
      if(typeof window._fpAvisoCampos==='function')aviso.textContent=window._fpAvisoCampos(_faltando);
      else aviso.textContent=_faltando.length?('Falta preencher: '+_faltando.join(', '))
                                             :'Confira os campos destacados antes de continuar.';
    }
    var ruim=FRM_CAMPOS.map(function(c){return document.getElementById(c.id);})
                       .filter(function(e){return e&&e.classList.contains('erro');})[0];
    if(ruim){ ruim.focus(); ruim.scrollIntoView({behavior:'smooth',block:'center'}); }
    return;
  }
  if(aviso)aviso.textContent='';
  _cliSalva();
  var c=dadosCliente();

  /* Abre a aba JA, no clique, senao o navegador bloqueia como popup. Ela abre
     numa pagina de espera do proprio site em vez de em branco: o endereco do
     pagamento so chega ~7 segundos depois (gravar o pedido + a Stripe ou a
     Pagar.me criar a sessao), e tela branca depois de clicar em pagar parece
     erro -- o cliente fecha e a venda morre ali. */
  var aba=window.open('/aguarde.html','_blank');
  if(btn){ btn.disabled=true; btn.textContent='EnviandoÃ¢ÂÂ¦'; }

  function _abrirZap(txt){
    var url='https://wa.me/'+_fpZapNum()+'?text='+encodeURIComponent((window._fpZap||String)(txt));
    if(aba && !aba.closed){ aba.location.href=url; } else { window.open(url,'_blank'); }
    if(btn){ btn.disabled=false; btn.textContent='Fechar pedido via WhatsApp'; }
  }
  function _resumoLongo(){
    /* agrupado igual ao carrinho: a mensagem nao pode dizer uma coisa e a
       tela outra */
    var itens=(typeof _cartGrupos==='function'?_cartGrupos():CART.map(function(x){return {item:x,itens:[x]};}))
      .map(function(g,k){
        var i=g.item, q=g.itens.length;
        return (k+1)+') '+i.titulo+(i.sub?' ('+i.sub+')':'')
             +(q>1?'  ['+q+' unidades]':'')
             +'\n   '+i.linhas.join(' \u00b7 ')
             +'\n   '+_brlCart((Number(i.preco)||0)*q)
             +(q>1?'  ('+_brlCart(i.preco)+' cada)':'');
      }).join('\n');
    var _frv=_freteEscolhido?Number(_freteEscolhido.price||0):0;
    var _tot=_cartTotal()+_frv;
    return 'Ol\u00e1! Quero fechar meu pedido na Funparts.\n\n*ITENS*\n'+itens+
           (_freteEscolhido?'\n*Frete ('+_freteEscolhido.label+'):* '+_fpFreteBrl(_frv):'')+
           '\n\n*TOTAL:* '+_fpFreteBrl(_tot)+'\n\n*MEUS DADOS*\n'+
           _fpDadosTexto(c);
  }

  var corpo={
    rascunhoToken:(typeof _rascToken==='function'?_rascToken():'')||undefined,
    /* O idioma da tela vai junto com o pedido. Sem isso o servidor so tem o
       pais para adivinhar, e um belga que comprou em ingles receberia o
       e-mail em frances. */
    idioma:(function(){ try{ return (window.FP&&FP.lang)||'pt'; }catch(e){ return 'pt'; } })(),
    cliente:c,
    /* sem isto o Purchase do servidor nao sabe de qual anuncio veio a venda */
    fb:_fbIds(),
    frete:_freteEscolhido||undefined,
    itens:CART.map(function(i){
      return { titulo:i.titulo, sub:i.sub, linhas:i.linhas, via:i.via, tipo:i.tipo,
               preco:i.preco, imgKey:i.imgKey||null, imgKeys:i.imgKeys||null, cfg:i.cfg||null,
               preview:_pvDoItem(i),
               previewHtml:(_pvDoItem(i)||{}).html||'',   // compatibilidade com o Worker antigo
               resumo:i.resumo||[] };
    })
  };

  var ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
  var to=setTimeout(function(){ if(ctrl)ctrl.abort(); },15000);

  fetch(API_FUNPARTS+'/pedido',{
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify(corpo), signal:ctrl?ctrl.signal:undefined
  })
  .then(function(r){ return r.json(); })
  .then(function(d){
    clearTimeout(to);
    if(!d||!d.ok||!d.codigo){
      /* o motivo que o servidor mandou nao pode se perder no caminho:
         e' ele que vira a mensagem na tela. */
      var _e=new Error('resposta invalida'); _e._fp=(d&&d.erro)||''; throw _e;
    }
    // pedido gravado: agora busca o link de pagamento Pagar.me
    return fetch(API_FUNPARTS+'/pagamento',{
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({token:d.token, origin:window.location.origin})
    })
    .then(function(r2){ return r2.json(); })
    .then(function(pg){
      if(pg && pg.ok && pg.url){
        /* So esvazia o carrinho quando o pagamento REALMENTE abriu.
           Antes ele era esvaziado antes da conferencia, entao uma falha
           custava o carrinho do cliente junto. */
        if(typeof _rascLimpa==='function')_rascLimpa();
        CART=[]; _cartSave(); _cartRender(); carrinhoPasso(1); fecharCarrinho();
        // redireciona a aba jÃÂ¡ aberta para o checkout Pagar.me
        if(aba && !aba.closed){ aba.location.href=pg.url; }
        else { window.open(pg.url,'_blank'); }
        if(btn){ btn.disabled=false; btn.textContent='Finalizar e pagar Ã¢ÂÂ'; }
      } else if(typeof window._fpFalhaPgto==='function'){
        /* mostra o motivo na tela e deixa o WhatsApp como escolha */
        window._fpFalhaPgto((pg&&pg.erro)||'', d, c, aba, btn, _resumoLongo);
      } else {
        // reserva: se o bloco da mensagem nao carregou, vale o de antes
        _abrirZap(
          'OlÃÂ¡! Fechei meu pedido na Funparts.\n\n'+
          '*Pedido:* '+d.codigo+'\n'+
          '*Cliente:* '+c.nome+'\n'+
          '*Itens:* '+CART.length+'\n'+
          '*Total:* '+_brlCart(d.total||_cartTotal())+'\n\n'+
          'Detalhes e imagens:\n'+d.url
        );
      }
    });
  })
  .catch(function(_err){
    clearTimeout(to);
    var _motivo=(_err&&_err._fp)?_err._fp:'__rede__';
    if(typeof window._fpFalhaPgto==='function'){
      window._fpFalhaPgto(_motivo, null, c, aba, btn, _resumoLongo);
    }else{
      // reserva: servidor fora do ar nao pode impedir a venda
      _abrirZap(_resumoLongo());
    }
  });
}// Ã¢ÂÂÃ¢ÂÂ handler de retorno de pagamento (?pago=1) Ã¢ÂÂÃ¢ÂÂ
(function(){
  var sp=new URLSearchParams(window.location.search);
  if(sp.get('pago')==='1'){
    var cod=sp.get('pedido')||'';
    history.replaceState(null,'',window.location.pathname);
    _fpgtoMsgSucesso(cod);
  }
})();
function _fpgtoMsgSucesso(cod){
  var ov=document.createElement('div');
  ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;display:flex;align-items:center;justify-content:center;';
  var box=document.createElement('div');
  box.style.cssText='background:#1a1a1a;border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:40px 32px;max-width:420px;width:90%;text-align:center;color:#fff;font-family:inherit;';
  /* A caixa inteira estava em portugues: quem pagou em euro, na Belgica, via
     "Pagamento confirmado!" e "Fechar" em portugues logo depois de gastar 300
     euros. Agora segue o idioma da tela.

     O idioma vem do localStorage, nao de FP.lang: esta caixa abre no primeiro
     instante da pagina, quando a Stripe devolve o cliente, e nesse momento o
     tradutor ainda nao carregou. E' a mesma chave que o proprio tradutor grava. */
  var _pgT={
    pt:{ tit:'Pagamento confirmado!', ped:'Pedido',
         msg:'Voc\u00ea receber\u00e1 as atualiza\u00e7\u00f5es por email. Obrigado por comprar na Funparts',
         fec:'Fechar' },
    en:{ tit:'Payment confirmed!', ped:'Order',
         msg:'You will receive updates by email. Thank you for buying from Funparts',
         fec:'Close' },
    fr:{ tit:'Paiement confirm\u00e9 !', ped:'Commande',
         msg:'Vous recevrez les mises \u00e0 jour par e-mail. Merci d\u2019avoir achet\u00e9 chez Funparts',
         fec:'Fermer' },
    es:{ tit:'\u00a1Pago confirmado!', ped:'Pedido',
         msg:'Recibir\u00e1s las actualizaciones por email. Gracias por comprar en Funparts',
         fec:'Cerrar' }
  };
  var _pgL='pt';
  try{ _pgL=(window.FP&&FP.lang)||localStorage.getItem('fp_lang')||'pt'; }catch(e){}
  var _pg=_pgT[String(_pgL).slice(0,2)]||_pgT.pt;
  box.innerHTML=
    '<div style="font-size:48px;margin-bottom:16px">\u2705</div>'+
    '<div style="font-size:22px;font-weight:700;margin-bottom:8px">'+_pg.tit+'</div>'+
    (cod?'<div style="font-size:14px;color:#e07b00;margin-bottom:16px">'+_pg.ped+' '+cod+'</div>':'')+
    '<div style="font-size:14px;color:rgba(255,255,255,.6);margin-bottom:24px">'+_pg.msg+'</div>'+
    '<button onclick="this.closest(\'[data-pgto-ov]\').remove()" style="background:#e07b00;border:none;border-radius:8px;color:#fff;font-size:14px;font-weight:600;padding:12px 28px;cursor:pointer;">'+_pg.fec+'</button>';
  ov.setAttribute('data-pgto-ov','1');
  ov.appendChild(box);
  document.body.appendChild(ov);
  ov.addEventListener('click',function(e){ if(e.target===ov)ov.remove(); });
}

document.addEventListener('keydown',function(e){ if(e.key==='Escape')fecharCarrinho(); });
_cartLoad();
_cartRender();

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
//  DADOS DO CLIENTE Ã¢ÂÂ passo 2 do carrinho
// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
var CLI_KEY='funparts_cliente_v1';

function _so(v){ return String(v||'').replace(/\D/g,''); }

// Ã¢ÂÂÃ¢ÂÂ mascaras Ã¢ÂÂÃ¢ÂÂ
function _mascCpf(v){
  v=_so(v).slice(0,11);
  if(v.length>9) return v.replace(/(\d{3})(\d{3})(\d{3})(\d{1,2})/,'$1.$2.$3-$4');
  if(v.length>6) return v.replace(/(\d{3})(\d{3})(\d{1,3})/,'$1.$2.$3');
  if(v.length>3) return v.replace(/(\d{3})(\d{1,3})/,'$1.$2');
  return v;
}
function _mascCep(v){
  v=_so(v).slice(0,8);
  return v.length>5 ? v.replace(/(\d{5})(\d{1,3})/,'$1-$2') : v;
}
function _mascTel(v){
  v=_so(v).slice(0,11);
  if(v.length>10) return v.replace(/(\d{2})(\d{5})(\d{1,4})/,'($1) $2-$3');
  if(v.length>6)  return v.replace(/(\d{2})(\d{4})(\d{1,4})/,'($1) $2-$3');
  if(v.length>2)  return v.replace(/(\d{2})(\d{1,5})/,'($1) $2');
  if(v.length)    return '('+v;
  return v;
}

// Ã¢ÂÂÃ¢ÂÂ validacao de CPF (digitos verificadores) Ã¢ÂÂÃ¢ÂÂ
function _cpfValido(cpf){
  cpf=_so(cpf);
  if(cpf.length!==11)return false;
  if(/^(\d)\1{10}$/.test(cpf))return false; // 111.111.111-11 etc
  var s=0,i,r;
  for(i=0;i<9;i++) s+=parseInt(cpf.charAt(i),10)*(10-i);
  r=(s*10)%11; if(r===10||r===11)r=0;
  if(r!==parseInt(cpf.charAt(9),10))return false;
  s=0;
  for(i=0;i<10;i++) s+=parseInt(cpf.charAt(i),10)*(11-i);
  r=(s*10)%11; if(r===10||r===11)r=0;
  return r===parseInt(cpf.charAt(10),10);
}
function _emailValido(e){
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(e||'').trim());
}

// Ã¢ÂÂÃ¢ÂÂ regras de cada campo Ã¢ÂÂÃ¢ÂÂ
var FRM_CAMPOS=[
  {id:'fNome',  err:'eNome',   obrig:true,  chk:function(v){ return v.trim().split(/\s+/).length>=2 || 'Informe nome e sobrenome'; }},
  {id:'fCpf',   err:'eCpf',    obrig:true,  chk:function(v){ return _cpfValido(v) || 'CPF invÃÂ¡lido'; }},
  {id:'fZap',   err:'eZap',    obrig:true,  chk:function(v){ var d=_so(v); return (d.length===10||d.length===11) || 'Telefone incompleto'; }},
  {id:'fCep',   err:'eCep',    obrig:true,  chk:function(v){ return _so(v).length===8 || 'CEP incompleto'; }},
  {id:'fEmail', err:'eEmail',  obrig:true,  chk:function(v){ return _emailValido(v) || 'E-mail invÃÂ¡lido'; }},
  {id:'fRua',   err:'eRua',    obrig:true,  chk:function(v){ return v.trim().length>2 || 'Informe o endereÃÂ§o'; }},
  {id:'fNum',   err:'eNum',    obrig:true,  chk:function(v){ return v.trim().length>0 || 'Informe o nÃÂºmero'; }},
  {id:'fBairro',err:'eBairro', obrig:true,  chk:function(v){ return v.trim().length>1 || 'Informe o bairro'; }},
  {id:'fCidade',err:'eCidade', obrig:true,  chk:function(v){ return v.trim().length>1 || 'Informe a cidade'; }},
  {id:'fUf',    err:'eUf',     obrig:true,  chk:function(v){ return /^[A-Za-z]{2}$/.test(v.trim()) || 'UF'; }},
  {id:'fCompl', err:null,      obrig:false, chk:function(){ return true; }}
];

function _frmVal(id){ var e=document.getElementById(id); return e?e.value:''; }

function _frmValidaCampo(c,mostrar){
  var el=document.getElementById(c.id); if(!el)return true;
  /* campo desligado para a regiao atual (ex.: CPF fora do Brasil) nao e cobrado */
  if(el.getAttribute('data-off')==='1'){
    el.classList.remove('erro');el.classList.remove('ok');
    var e0=c.err&&document.getElementById(c.err); if(e0)e0.textContent='';
    return true;
  }
  var v=el.value||'';
  var vazio=!v.trim();
  var ok, msg='';
  if(vazio){ ok=!c.obrig; if(!ok)msg='Campo obrigatÃÂ³rio'; }
  else { var r=c.chk(v); ok=(r===true); if(!ok)msg=r; }
  if(mostrar){
    el.classList.toggle('erro',!ok);
    el.classList.toggle('ok',ok&&!vazio);
    var e=c.err&&document.getElementById(c.err);
    if(e)e.textContent=ok?'':msg;
  }
  return ok;
}

function _frmValidaTudo(mostrar){
  var ok=true;
  FRM_CAMPOS.forEach(function(c){ if(!_frmValidaCampo(c,mostrar))ok=false; });
  var btn=document.getElementById('btnFecharPedido');
  if(btn)btn.disabled=!ok;
  return ok;
}

// Ã¢ÂÂÃ¢ÂÂ cotaÃÂ§ÃÂ£o de frete (SuperFrete via Worker /frete) Ã¢ÂÂÃ¢ÂÂ
var _freteEscolhido=null;
var _freteCarrierAtual='superfrete';
var _freteCurrencyAtual='R$';
var _freteCalcEmCurso=false;
var _freteCepCalcado='';
/* A moeda da regiao, num lugar so. */
function _fpMoedaRegiao(){
  var r=(window.FP&&FP.region)||'BR';
  return (r==='EU')?'\u20ac':((r==='US')?'$':'R$');
}
/* Esta funcao nasceu so para o Brasil e escrevia 'R$' fixo. Na Europa ela
   pintava o TOTAL do pedido em real, com os fretes em euro logo acima --
   e era ela que rodava quando a lista de entrega terminava de carregar,
   por isso o real aparecia so 'as vezes'. O Brasil continua identico:
   mesmo simbolo, mesmo formato, mesmas duas casas. */
function _fpFreteBrl(v){
  var _r=(window.FP&&FP.region)||'BR', _n=Number(v||0);
  if(_r==='EU')return '\u20ac'+_n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2});
  if(_r==='US')return '$ '+_n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  return 'R$ '+_n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
}
function _fpFreteAtualizaTot(){
  var base=_cartTotal();
  var _rg=(window.FP&&FP.region)||'BR', fv=0;
  if(_rg==='BR'){
    /* caminho brasileiro, palavra por palavra como sempre foi */
    fv=(_freteEscolhido&&_freteCurrencyAtual==='R$')?Number(_freteEscolhido.price||0):0;
  }else{
    /* Fora do Brasil o frete ficava de fora do total da tela, mas o
       servidor cobra mercadoria + frete. Aqui o valor vem do MESMO lugar
       que vai no pedido, para a tela e a cobranca nunca discordarem. */
    var _f=_freteEscolhido;
    try{ if(window.FP&&FP.frete&&FP.frete.price!=null)_f=FP.frete; }catch(e){}
    var _m=_fpMoedaRegiao();
    var _c=_f?String(_f.currency||''):'';
    if(!_c)_c=_freteCurrencyAtual;
    fv=(_f&&_c===_m)?Number(_f.price||0):0;
  }
  var t2=document.getElementById('cartTotal2');
  if(t2)t2.textContent=_fpFreteBrl(base+fv);
}
function _fpFreteSel(label,price){
  _freteEscolhido={label:label,price:price,carrier:_freteCarrierAtual,currency:_freteCurrencyAtual};
  var opts=document.getElementById('fpFreteOpts');
  if(opts){
    Array.from(opts.querySelectorAll('.fp-frete-opt')).forEach(function(el){
      var nome=el.querySelector('.fp-frete-nome');
      el.classList.toggle('on',!!(nome&&nome.textContent===label));
    });
  }
  _fpFreteAtualizaTot();
}
function _fpFreteRender(options,carrier,currency){
  _freteCarrierAtual=carrier||'superfrete';
  _freteCurrencyAtual=currency||'R$';
  var opts=document.getElementById('fpFreteOpts');
  var msg=document.getElementById('fpFreteMsg');
  var bloco=document.getElementById('fpFreteBloco');
  if(!opts||!bloco)return;
  if(!options||!options.length){
    if(msg)msg.textContent='Nenhuma opÃÂ§ÃÂ£o disponÃÂ­vel para este CEP.';
    bloco.style.display='';
    return;
  }
  if(!_freteEscolhido){
    var mb=options.reduce(function(a,b){return b.price<a.price?b:a;},options[0]);
    _freteEscolhido={label:mb.label,price:mb.price,carrier:_freteCarrierAtual,currency:_freteCurrencyAtual};
  }
  opts.innerHTML=options.map(function(op){
    var sel=_freteEscolhido&&_freteEscolhido.label===op.label;
    var prazo=op.days?(op.days===1?'1 dia ÃÂºtil':op.days+' dias ÃÂºteis'):'';
    var precoFmt=(_freteCurrencyAtual==='Ã¢ÂÂ¬')?'Ã¢ÂÂ¬ '+Number(op.price).toFixed(2).replace('.',','):_brl(op.price);
    return '<div class="fp-frete-opt'+(sel?' on':'')
      +'" onclick="_fpFreteSel(\''+op.label.replace(/\\/g,'\\\\').replace(/'/g,"\\'")
      +'\','+op.price+')">'
      +'<div class="fp-frete-radio"></div>'
      +'<div class="fp-frete-info"><div class="fp-frete-nome">'+op.label+'</div>'
      +(prazo?'<div class="fp-frete-prazo">'+prazo+'</div>':'')+'</div>'
      +'<div class="fp-frete-preco">'+precoFmt+'</div>'
      +'</div>';
  }).join('');
  if(msg)msg.textContent='';
  bloco.style.display='';
  _fpFreteAtualizaTot();
}
function _fpFreteCalc(){
  /* Este calculo nasceu so para o Brasil: exigia 8 digitos e nao dizia ao
     servidor de que regiao era o pedido. Sem regiao, o servidor responde como
     Brasil -- e o cliente europeu via PAC e SEDEX com simbolo de euro. */
  var _fpReg=(window.FP&&FP.region)||'BR', _fpBRc=(_fpReg==='BR');
  var cep=_fpBRc?_so(_frmVal('fCep')):String(_frmVal('fCep')||'').trim();
  if(_fpBRc?(cep.length!==8):(cep.length<3))return;
  if(cep===_freteCepCalcado&&_freteEscolhido)return;
  if(_freteCalcEmCurso)return;
  _freteCepCalcado=cep; _freteCalcEmCurso=true; _freteEscolhido=null;
  var opts=document.getElementById('fpFreteOpts');
  var msg=document.getElementById('fpFreteMsg');
  var bloco=document.getElementById('fpFreteBloco');
  if(opts)opts.innerHTML='';
  if(msg)msg.textContent='Calculando freteÃ¢ÂÂ¦';
  if(bloco)bloco.style.display='';
  var items=CART.map(function(i){
    var dim=(i.cfg&&i.cfg.dim)||(i.linhas&&i.linhas.length?i.linhas[0]:'');
    /* redoma: o servidor busca a caixa no banco pelo id. A medida sozinha nao
       serve -- a tabela de caixas do servidor e' de quadro. */
    var rid=(i.cfg&&i.cfg.redoma_id)||null;
    var sm=(i.cfg&&i.cfg.redoma_sm)||null;
    if(sm&&sm.l)return {dim:dim,qty:1,redoma_sm:{l:sm.l,p:sm.p,a:sm.a}};
    return rid?{dim:dim,qty:1,redoma_id:rid}:{dim:dim,qty:1};
  });
  fetch(API_FUNPARTS+'/frete',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({postal_code:cep,items:items,region:_fpReg,
      country:_fpBRc?'BR':((((document.getElementById('fPais')||{}).value)||'').trim()
        ||(window.FP&&FP.geoCountry)||'BE')})
  })
  .then(function(r){return r.json();})
  .then(function(d){
    _freteCalcEmCurso=false;
    if(!d||!d.ok||!Array.isArray(d.options)||!d.options.length){
      if(msg)msg.textContent='NÃÂ£o foi possÃÂ­vel calcular o frete para este CEP.';
      if(bloco)bloco.style.display='';
      return;
    }
    _fpFreteRender(d.options,d.carrier,d.currency);
  })
  .catch(function(){
    _freteCalcEmCurso=false;
    if(msg)msg.textContent='Erro ao calcular frete. Tente novamente.';
    if(bloco)bloco.style.display='';
  });
}

// Ã¢ÂÂÃ¢ÂÂ busca de endereco pelo CEP (ViaCEP) Ã¢ÂÂÃ¢ÂÂ
var _cepUltimo='';
function _buscaCep(){
  var cep=_so(_frmVal('fCep'));
  if(cep.length!==8 || cep===_cepUltimo)return;
  _cepUltimo=cep;
  var e=document.getElementById('eCep');
  if(e){ e.textContent='Buscando endereÃÂ§oÃ¢ÂÂ¦'; e.style.color='#e07b00'; }
  var t=setTimeout(function(){ if(e){e.textContent='';e.style.color='';} },9000);
  fetch('https://viacep.com.br/ws/'+cep+'/json/')
    .then(function(r){ return r.json(); })
    .then(function(d){
      clearTimeout(t);
      if(e){ e.textContent=''; e.style.color=''; }
      if(!d || d.erro){ if(e)e.textContent='CEP nÃÂ£o encontrado'; return; }
      function _set(id,val){
        var el=document.getElementById(id);
        if(el && val && !el.value.trim()){ el.value=val; }
      }
      _set('fRua',d.logradouro); _set('fBairro',d.bairro);
      _set('fCidade',d.localidade); _set('fUf',d.uf);
      var n=document.getElementById('fNum');
      if(n && !n.value.trim())n.focus();
      _frmValidaTudo(false);
    })
    .catch(function(){
      clearTimeout(t);
      if(e){ e.textContent=''; e.style.color=''; }
      // sem internet ou servico fora: o cliente preenche na mao, sem travar
    });
}

// Ã¢ÂÂÃ¢ÂÂ liga mascaras e validacao aos campos Ã¢ÂÂÃ¢ÂÂ
var _frmLigado=false;
function _frmLiga(){
  if(_frmLigado)return; _frmLigado=true;
  /* as mascaras 000.000.000-00 e 00000-000 sao brasileiras: fora do Brasil, nenhuma */
  var mascBR={ fCpf:_mascCpf, fCep:_mascCep, fZap:_mascTel };
  var masc=new Proxy({},{get:function(_,k){
    return (typeof _fpBR==='function'&&!_fpBR())?undefined:mascBR[k];
  }});
  FRM_CAMPOS.forEach(function(c){
    var el=document.getElementById(c.id); if(!el)return;
    el.addEventListener('input',function(){
      if(masc[c.id]){
        var p=el.selectionStart, antes=el.value.length;
        el.value=masc[c.id](el.value);
        if(p!==null && p<antes) el.setSelectionRange(p,p);
      }
      if(c.id==='fUf')el.value=el.value.toUpperCase().replace(/[^A-Za-z]/g,'');
      if(el.classList.contains('erro'))_frmValidaCampo(c,true);
      _frmValidaTudo(false);
      _cliSalva();
      if(typeof _rascAgenda==='function')_rascAgenda();
    });
    el.addEventListener('blur',function(){
      _frmValidaCampo(c,true);
      _frmValidaTudo(false);
      if(c.id==='fCep')_buscaCep();
    });
  });
  var cep=document.getElementById('fCep');
  if(cep)cep.addEventListener('input',function(){
    if(typeof _fpBR==='function'&&!_fpBR())return;   /* busca de CEP e' so do Brasil */
    if(_so(cep.value).length===8){ _buscaCep(); _fpFreteCalc(); }
  });
}

// Ã¢ÂÂÃ¢ÂÂ guarda os dados para o cliente nao redigitar Ã¢ÂÂÃ¢ÂÂ
function _cliSalva(){
  try{
    var d={};
    FRM_CAMPOS.forEach(function(c){ d[c.id]=_frmVal(c.id); });
    localStorage.setItem(CLI_KEY,JSON.stringify(d));
  }catch(e){}
}
function _cliCarrega(){
  try{
    var d=JSON.parse(localStorage.getItem(CLI_KEY)||'{}');
    FRM_CAMPOS.forEach(function(c){
      var el=document.getElementById(c.id);
      if(el && d[c.id])el.value=d[c.id];
    });
  }catch(e){}
}
function dadosCliente(){
  return {
    nome:_frmVal('fNome').trim(), cpf:_so(_frmVal('fCpf')),
    whatsapp:_so(_frmVal('fZap')), email:_frmVal('fEmail').trim(),
    cep:_so(_frmVal('fCep')), rua:_frmVal('fRua').trim(),
    numero:_frmVal('fNum').trim(), complemento:_frmVal('fCompl').trim(),
    bairro:_frmVal('fBairro').trim(), cidade:_frmVal('fCidade').trim(),
    uf:_frmVal('fUf').trim().toUpperCase(),
    pais:_frmVal('fPais').trim()
  };
}

// Ã¢ÂÂÃ¢ÂÂ navegacao entre os dois passos do painel Ã¢ÂÂÃ¢ÂÂ
function carrinhoPasso(n){
  if(n===2 && !CART.length)return;
  var body=document.getElementById('cartBody'), form=document.getElementById('cartForm');
  var f1=document.getElementById('cartFoot'), f2=document.getElementById('cartFoot2');
  var tit=document.getElementById('cartTitulo'), volta=document.getElementById('cartVoltar');
  if(n===2){
    if(body)body.style.display='none';
    if(form)form.style.display='';
    if(f1)f1.style.display='none';
    if(f2)f2.style.display='';
    if(tit)tit.textContent='Seus dados';
    if(volta)volta.style.display='';
    var t2=document.getElementById('cartTotal2');
    if(t2)t2.textContent=_brlCart(_cartTotal());
    _frmLiga(); _cliCarrega(); _frmValidaTudo(false); _fpFreteCalc();
    var fm=document.getElementById('cartForm'); if(fm)fm.scrollTop=0;
  } else {
    if(body)body.style.display='';
    if(form)form.style.display='none';
    if(f1)f1.style.display=CART.length?'':'none';
    if(f2)f2.style.display='none';
    if(tit)tit.textContent='Seu carrinho';
    if(volta)volta.style.display='none';
  }
}

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂ botoes da etapa de resumo: adicionar -> finalizar (verde) + continuar Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂ
function _botoesResumo(adicionado){
  [['btnAddCart','btnContinuar'],['btnAddCartInc','btnContinuarInc']].forEach(function(par){
    var add=document.getElementById(par[0]);
    var cont=document.getElementById(par[1]);
    if(add){
      add.classList.toggle('finalizar',!!adicionado);
      add.textContent=adicionado?'Finalizar pedido Ã¢ÂÂ':'Adicionar ao carrinho Ã¢ÂÂ';
      add.onclick=adicionado?finalizarPeloResumo:adicionarAoCarrinho;
    }
    if(cont)cont.style.display=adicionado?'':'none';
  });
}
function finalizarPeloResumo(){
  abrirCarrinho();
  carrinhoPasso(2);
}
function continuarComprando(){
  _botoesResumo(false);
  goStep(0);
  // a home nao deve carregar resquicio do produto anterior
  var _hs=document.getElementById('headerSub');
  if(_hs)_hs.textContent='Visualizador';
  ['sumTotal','deskBarPrice','mobBarPrice'].forEach(function(id){
    var e=document.getElementById(id); if(e)e.textContent='Ã¢ÂÂ';
  });
}

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
//  CAPTURA DO PREVIEW Ã¢ÂÂ copia o HTML real da composicao
//  para reconstruir o quadro exatamente na pagina do pedido
// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
var SITE_BASE='https://funparts-v12.pages.dev/';

function _absUrl(u){
  if(!u)return u;
  if(/^(https?:|data:)/.test(u))return u;
  return SITE_BASE+String(u).replace(/^\.?\//,'');
}

function _capturaPreview(){
  try{
    // produto pronto do catalogo: nao existe quadro montado, o preview e a foto
    if(typeof S!=='undefined' && S.tipo==='mini' && S.miniChoice==='incluso' && S.incProduto
       && typeof INCLUSO_FOTOS!=='undefined'){
      var _fa=_catFotos();
      var _f=_fa[S.incFotoIdx||0]||_fa[0];
      return {
        html:'<div style="width:520px;height:520px;display:flex;align-items:center;justify-content:center;background:#0d0d0d;">'
             +'<img src="'+_absUrl(_f)+'" style="max-width:100%;max-height:100%;object-fit:contain;display:block;">'
             +'</div>',
        w:520, h:520, imgs:[]
      };
    }
    // pega SO a peca (o quadro), nunca o painel da interface.
    // LEGO usa #legoDetQuadro; Miniaturas usam #livePv .quadro.
    var alvo=null;
    var _ehLego=(typeof S!=='undefined' && S.tipo==='lego');
    var cands=_ehLego
      ? [document.getElementById('legoDetQuadro'), document.querySelector('#livePv .quadro')]
      : [document.querySelector('#livePv .quadro'), document.getElementById('legoDetQuadro')];
    for(var k=0;k<cands.length;k++){
      var c=cands[k];
      if(c && c.offsetWidth>40 && c.offsetHeight>40){ alvo=c; break; }
    }
    if(!alvo)return null;

    var W=alvo.offsetWidth, H=alvo.offsetHeight;
    var c2=alvo.cloneNode(true);
    c2.removeAttribute('id');

    // trava a peca no tamanho medido. sem isso o clone herda regras do
    // painel (width:280px, aspect-ratio, height:100%) que nao existem no
    // iframe do pedido -- era o que deformava o preview.
    c2.style.width=W+'px';
    c2.style.height=H+'px';
    c2.style.position='relative';
    c2.style.margin='0';
    c2.style.padding='0';
    c2.style.flex='0 0 auto';
    c2.style.minWidth='0';
    c2.style.minHeight='0';
    c2.style.maxWidth='none';
    c2.style.maxHeight='none';
    c2.style.aspectRatio='auto';
    c2.style.overflow='hidden';

    // .c-fundo define a altura do quadro por imagem em fluxo; como a altura
    // agora e fixa, ela passa a preencher a peca exatamente.
    var _cf=c2.querySelector('.c-fundo');
    if(_cf){
      _cf.style.position='absolute';
      _cf.style.top='0'; _cf.style.left='0';
      _cf.style.width='100%'; _cf.style.height='100%';
      var _cfi=_cf.querySelector('img');
      if(_cfi){ _cfi.style.width='100%'; _cfi.style.height='100%'; _cfi.style.objectFit='fill'; }
    }

    // cada imagem gerada por IA (carro, logo da marca, logo do modelo) ganha
    // um indice proprio. antes todas recebiam data-ai="1" e o servidor
    // trocava as tres pela mesma foto do carro.
    var _ai=[];
    c2.querySelectorAll('img').forEach(function(im){
      var sr=im.getAttribute('src')||'';
      if(sr.indexOf('data:')===0){
        im.removeAttribute('src');
        // indice comeca em 1: a primeira imagem e sempre a do carro, que e a
        // mesma que o Worker antigo espera em data-ai="1". assim o pedido nao
        // piora enquanto o servidor nao for atualizado.
        im.setAttribute('data-ai',String(_ai.length+1));
        _ai.push(sr);
      }
      else if(sr){ im.setAttribute('src',_absUrl(sr)); }
    });
    c2.querySelectorAll('*').forEach(function(el){
      var bi=el.style&&el.style.backgroundImage;
      if(!bi||bi.indexOf('url(')===-1)return;
      if(bi.indexOf('data:')>-1){
        // fundo enviado pelo cliente: sobe junto, senao o HTML estoura o limite
        var mm=bi.match(/url\((['"]?)(data:[^'")]+)\1\)/);
        if(mm){
          el.setAttribute('data-aibg',String(_ai.length+1));
          _ai.push(mm[2]);
          el.style.backgroundImage='';
        }
        return;
      }
      el.style.backgroundImage=bi.replace(/url\((['"]?)([^'")]+)\1\)/g,function(_,q,u){
        return 'url('+q+_absUrl(u)+q+')';
      });
      // os ids ficam: o preview roda num iframe isolado, nao ha colisao,
      // e o CSS do site depende deles (#ledDark, #relExtras, etc).
    });
    var h=c2.outerHTML;
    if(h.length>60000)return null;
    return { html:h, w:W, h:H, imgs:_ai };
  }catch(e){ return null; }
}

// copia fiel das linhas do resumo, como o cliente viu
function _capturaResumo(){
  var campos=[
    ['Categoria','sumCat'],['Modelo','sumMod'],['DimensÃÂ£o','sumDim'],
    ['Moldura','sumMold'],['Fundo','sumFund'],['LED','sumLed'],
    ['Miniatura','sumMini'],['Alto-relevo extra','sumRel'],['SKU','pvSku']
  ];
  var out=[];
  // o texto do resumo carrega botoes e selos; limpa para ficar legivel na producao
  function _limpa(t){
    return String(t||'')
      .replace(/[\u00d7\u2715\u2716\u274c]/g,' ')   // x de remover
      .replace(/\s*\+\s*(R\$|\u20ac)\s*/g,' (+$1 ')          // preco colado (real ou euro)
      .replace(/\(\+(R\$|\u20ac) ([\d.,]+)/g,'(+$1 $2)')
      .replace(/\s+/g,' ')
      .replace(/\s+\)/g,')')
      .trim();
  }
  campos.forEach(function(p){
    var e=document.getElementById(p[1]);
    var v=e?_limpa(e.textContent):'';
    if(v&&v!=='Ã¢ÂÂ')out.push({k:p[0],v:v});
  });
  // detalhes que nao aparecem no resumo mas a producao precisa
  try{
    if(S.tipo==='mini'&&S.miniChoice!=='incluso'){
      function _v(a,b){var x=((document.getElementById(a)||{}).value||'').trim();return x||((document.getElementById(b)||{}).value||'').trim();}
      var m=_v('aiCarBrand','apenaCarBrand'), mo=_v('aiCarModel','apenaCarModel');
      var an=_v('aiCarYear','apenaCarYear'), cor=_v('aiCarColor','apenaCarColor');
      if(m)out.push({k:'Marca do carro',v:m});
      if(mo)out.push({k:'Modelo do carro',v:mo});
      if(an)out.push({k:'Ano',v:an});
      if(cor)out.push({k:'Cor',v:cor});
    }
    if(S.fundo==='f-uv'){
      var lbl={deg:'DegradÃÂª Central',stripe:'Listra Central',diagonal:'Diagonal Sport',faixa:'Faixa Deslocada',meio:'Meio a Meio',img:'Sua Imagem'};
      if(S.uvLayoutType)out.push({k:'Layout do fundo',v:lbl[S.uvLayoutType]||S.uvLayoutType});
      if(S.uvStripeMain)out.push({k:'Cor principal',v:S.uvStripeMain});
      if(S.uvStripeAccent)out.push({k:'Cor de destaque',v:S.uvStripeAccent});
      if(S.uvColor&&S.uvLayoutType==='deg')out.push({k:'Cor do fundo',v:S.uvColor});
    }
    if(S.led)out.push({k:'LED',v:(S.ledTipo==='rgb'?'RGB':'Branco quente')+' \u00b7 '+(S.ledFio==='sem'?'sem fio':'com fio')});
    var pil=(document.getElementById('relPilotoNome')||{}).value;
    if(pil&&pil.trim())out.push({k:'Nome do piloto',v:pil.trim()});
    if(S.relTL)out.push({k:'Cor do relevo superior',v:S.relTL});
    if(S.relBR)out.push({k:'Cor do relevo inferior',v:S.relBR});
  }catch(e){}
  return out;
}

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
//  RASCUNHO Ã¢ÂÂ grava quem preencheu os dados e nao fechou.
//  Vira lista de recuperacao de venda no painel.
// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂÃ¢ÂÂ
var RASC_KEY='funparts_rascunho_v1';
var _rascTimer=null, _rascEnviando=false;

function _rascToken(){ try{ return localStorage.getItem(RASC_KEY)||''; }catch(e){ return ''; } }
function _rascGuarda(t){ try{ if(t)localStorage.setItem(RASC_KEY,t); }catch(e){} }
function _rascLimpa(){ try{ localStorage.removeItem(RASC_KEY); }catch(e){} }

function _rascAgenda(){
  if(!CART.length)return;
  var zap=_so(_frmVal('fZap'));
  if(zap.length<10)return;              // sem contato nao adianta gravar
  clearTimeout(_rascTimer);
  _rascTimer=setTimeout(_rascEnvia,4000);
}

function _rascEnvia(){
  if(_rascEnviando||!CART.length)return;
  var c=dadosCliente();
  if(_so(c.whatsapp).length<10)return;
  _rascEnviando=true;
  var corpo={
    rascunho:true,
    rascunhoToken:_rascToken()||undefined,
    cliente:c,
    /* o rascunho tambem leva: se o cliente voltar depois por link direto, o
       servidor ja guardou de qual anuncio ele veio na primeira visita */
    fb:_fbIds(),
    itens:CART.map(function(i){
      return { titulo:i.titulo, sub:i.sub, linhas:i.linhas, via:i.via, tipo:i.tipo,
               preco:i.preco, imgKey:i.imgKey||null, imgKeys:i.imgKeys||null, cfg:i.cfg||null,
               preview:_pvDoItem(i),
               previewHtml:(_pvDoItem(i)||{}).html||'',
               resumo:i.resumo||[] };
    })
  };
  fetch(API_FUNPARTS+'/pedido',{
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(corpo)
  })
  .then(function(r){ return r.json(); })
  .then(function(d){ if(d&&d.token)_rascGuarda(d.token); })
  .catch(function(){})
  .then(function(){ _rascEnviando=false; });
}

// Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂ FUNPARTS PATCH v1: nova etapa de frete + RETIRAR NA FÃÂBRICA Ã¢ÂÂÃ¢ÂÂÃ¢ÂÂ
;(function(){
  var _step=1;
  var RETIRADA='RETIRAR NA F\u00C1BRICA';

  /* marca a opcao pelo atributo data-retirada. Antes comparava o texto da
     tela com a constante do codigo, e os dois nunca batiam: a tela mostra
     "RETIRAR NA FABRICA" corrigido e a constante estava corrompida. Por isso
     o clique funcionava mas a bolinha nunca acendia. */
  function _marcaRetirada(ligado){
    var achou=false;
    document.querySelectorAll('#fpFreteOpts .fp-frete-opt').forEach(function(el){
      var eh=el.getAttribute('data-retirada')==='1';
      if(!eh){
        var n=el.querySelector('.fp-frete-nome');
        eh=!!(n&&n.textContent===RETIRADA);        /* reserva */
      }
      if(eh){ achou=true; el.classList.toggle('on',!!ligado); }
      else if(ligado){ el.classList.remove('on'); }
    });
    return achou;
  }
  window._selRetirada=function(){
    window._freteEscolhido={label:RETIRADA,price:0,carrier:null,currency:'BRL'};
    if(typeof _fpFreteAtualizaTot==='function')_fpFreteAtualizaTot();
    _marcaRetirada(true);
  };

  var RETIRADA_HTML='<div class="fp-frete-opt" data-retirada="1" onclick="_selRetirada()">'
    +'<div class="fp-frete-radio"></div>'
    +'<div class="fp-frete-info"><div class="fp-frete-nome">'+RETIRADA+'</div>'
    +'<div class="fp-frete-prazo">Combinar retirada</div>'
    +'</div><div class="fp-frete-preco">GrÃÂ¡tis</div>'
    +'</div>';

  function _ensureRetirada(){
    document.querySelectorAll('#fpFreteOpts').forEach(function(el){
      if(!el.querySelector('[data-retirada="1"]'))el.innerHTML+=RETIRADA_HTML;
    });
  }

  function _updateRetiradaState(){
    var sel=!!(window._freteEscolhido&&window._freteEscolhido.label===RETIRADA);
    if(sel)_marcaRetirada(true);
  }

  /* nao deixa passar da escolha do frete sem uma opcao de entrega marcada.
     So barra quando ha opcao para escolher: se a lista estiver vazia por
     algum motivo, o cliente nunca fica preso. */
  function _faltaFrete(){
    if(window._freteEscolhido)return false;
    var cx=document.querySelector('#cartFoot #fpFreteOpts')||
           document.getElementById('fpFreteOpts');
    if(!cx)return false;
    var n=cx.querySelectorAll('.fp-frete-opt').length;
    if(!n)return false;
    try{
      cx.scrollIntoView({behavior:'smooth',block:'center'});
      cx.style.transition='box-shadow .25s';
      cx.style.boxShadow='0 0 0 2px rgba(224,123,0,.75)';
      setTimeout(function(){cx.style.boxShadow='';},1200);
    }catch(e){}
    return true;
  }

  var _origRender=window._fpFreteRender;
  window._fpFreteRender=function(options,carrier,currency){
    var savedFrete=(window._freteEscolhido&&window._freteEscolhido.label===RETIRADA)?window._freteEscolhido:null;
    _origRender(options,carrier,currency);
    if(savedFrete)window._freteEscolhido=savedFrete;
    _ensureRetirada();
    _updateRetiradaState();
    var all=document.querySelectorAll('#fpFreteOpts');
    if(all.length>1)all[1].innerHTML=all[0].innerHTML;
  };

  var _origAbrirCarrinho=window.abrirCarrinho;
  if(_origAbrirCarrinho){
    window.abrirCarrinho=function(){
      _step=1;
      _origAbrirCarrinho.apply(this,arguments);
    };
  }

  var _orig=window.carrinhoPasso;
  window.carrinhoPasso=function(n){
    if((n===2&&_step===1)||n===1.5||(n===1&&_step===2)){
      if(!CART.length)return;
      _step=1.5;
      var body=document.getElementById('cartBody'),
          form=document.getElementById('cartForm'),
          f1=document.getElementById('cartFoot'),
          f2=document.getElementById('cartFoot2'),
          tit=document.getElementById('cartTitulo'),
          volta=document.getElementById('cartVoltar');
      if(body)body.style.display='none';
      if(form)form.style.display='none';
      if(f1)f1.style.display='';
      if(f2)f2.style.display='none';
      if(tit)tit.textContent='Escolha o frete';
      /* UMA vez por visita: daqui ate a tela de dados o cliente vai e volta
         varias vezes enquanto preenche, e cada ida nao e' um checkout novo */
      if(!_fbCheckoutFeito){
        _fbCheckoutFeito=true;
        try{
          _fbEvento('InitiateCheckout',{
            num_items:CART.length, value:Number(_cartTotal())||0, currency:_fbMoeda(),
            content_ids:CART.map(_fbIdItem)
          });
        }catch(e){}
      }
      if(volta)volta.style.display='';
      var bG=f1?f1.querySelector('.btn-cart-go'):null;
      if(bG)bG.textContent='Continuar Ã¢ÂÂ';
      var bM=f1?f1.querySelector('.btn-cart-more'):null;
      if(bM)bM.style.display='none';
      _fpFreteCalc();
      _ensureRetirada();
    }else{
      if(n===2&&_step===1.5&&_faltaFrete())return;   /* falta escolher a entrega */
      if(n!==2){
        var f1r=document.getElementById('cartFoot');
        var bGr=f1r?f1r.querySelector('.btn-cart-go'):null;
        if(bGr)bGr.textContent='Fechar pedido Ã¢ÂÂ';
        var bMr=f1r?f1r.querySelector('.btn-cart-more'):null;
        if(bMr)bMr.style.display='';
      }
      _orig(n);
      _step=n===2?2:1;
      if(n===2){
        var allOpts=document.querySelectorAll('#fpFreteOpts');
        if(allOpts.length>1)allOpts[1].innerHTML=allOpts[0].innerHTML;
        _ensureRetirada();
      }
    }
  };
})();


/* ===================== CHECKOUT POR REGIAO =====================
   O formulario de dados do pedido era fixo em campos brasileiros: CPF com
   digito verificador obrigatorio, CEP de 8 digitos com busca de endereco,
   Bairro e UF de 2 letras. Um cliente europeu nao tinha o que preencher em
   quatro dos onze campos -- e nao conseguia concluir o pedido de jeito nenhum,
   mesmo com a etapa de frete ja funcionando em euro pela SendCloud.

   Agora:
   . No BRASIL nada muda. Mesmos campos, mesmas regras, mesmas mascaras e o
     mesmo texto de pedido no WhatsApp, letra por letra.
   . FORA do Brasil: CPF, Bairro e UF saem da tela e da validacao; o CEP vira
     "codigo postal" sem formato fixo e sem busca; o telefone aceita formato
     internacional; e entra o campo Pais, com a mesma lista de paises que a
     etapa de frete ja usa.
   Os rotulos novos ja nascem traduzidos nos quatro idiomas.
   Se algum elemento faltar, sai sem fazer nada (nunca quebra a pagina). */
(function(){
  function regiao(){
    try{ if(window.FP&&FP.region)return FP.region; }catch(e){}
    try{ var r=localStorage.getItem('fp_region'); if(r)return r; }catch(e){}
    return 'BR';
  }
  window._fpBR=function(){ return regiao()==='BR'; };

  function idioma(){
    try{ if(window.FP&&FP.lang)return FP.lang; }catch(e){}
    try{ return localStorage.getItem('fp_lang')||'pt'; }catch(e){}
    return 'pt';
  }
  var TXT={
    pt:{cep:'C\u00f3digo postal',zap:'Telefone',pais:'Pa\u00eds',end:'Endere\u00e7o',
        num:'N\u00famero',phCep:'0000 AB',phZap:'+32 000 00 00 00',phRua:'Rua, avenida\u2026',
        phPais:'Selecione o pa\u00eds',
        intro:'Precisamos desses dados para emitir a fatura e combinar a entrega.',
        lgpd:'Seus dados s\u00e3o usados apenas para emitir a fatura e realizar a entrega.',
        eCep:'Informe o c\u00f3digo postal',eZap:'Telefone incompleto',ePais:'Selecione o pa\u00eds'},
    en:{cep:'Postal code',zap:'Phone',pais:'Country',end:'Address',
        num:'Number',phCep:'0000 AB',phZap:'+32 000 00 00 00',phRua:'Street',
        phPais:'Select your country',
        intro:'We need these details to issue the invoice and arrange delivery.',
        lgpd:'Your details are used only to issue the invoice and deliver your order.',
        eCep:'Enter your postal code',eZap:'Phone number incomplete',ePais:'Select your country'},
    es:{cep:'C\u00f3digo postal',zap:'Tel\u00e9fono',pais:'Pa\u00eds',end:'Direcci\u00f3n',
        num:'N\u00famero',phCep:'0000 AB',phZap:'+32 000 00 00 00',phRua:'Calle, avenida\u2026',
        phPais:'Selecciona el pa\u00eds',
        intro:'Necesitamos estos datos para emitir la factura y coordinar la entrega.',
        lgpd:'Tus datos se usan solo para emitir la factura y entregar tu pedido.',
        eCep:'Indica el c\u00f3digo postal',eZap:'Tel\u00e9fono incompleto',ePais:'Selecciona el pa\u00eds'},
    fr:{cep:'Code postal',zap:'T\u00e9l\u00e9phone',pais:'Pays',end:'Adresse',
        num:'Num\u00e9ro',phCep:'0000 AB',phZap:'+32 000 00 00 00',phRua:'Rue, avenue\u2026',
        phPais:'S\u00e9lectionnez le pays',
        intro:'Nous avons besoin de ces informations pour \u00e9tablir la facture et organiser la livraison.',
        lgpd:'Vos donn\u00e9es servent uniquement \u00e0 \u00e9tablir la facture et \u00e0 livrer votre commande.',
        eCep:'Indiquez le code postal',eZap:'Num\u00e9ro de t\u00e9l\u00e9phone incomplet',ePais:'S\u00e9lectionnez le pays'}
  };
  function T(){ return TXT[idioma()]||TXT.pt; }

  function grupo(id){
    var el=document.getElementById(id);
    if(!el)return null;
    var g=el.parentNode;
    while(g&&g!==document.body&&!(g.className||'').split(' ').indexOf&&false){}
    while(g&&g!==document.body&&(' '+(g.className||'')+' ').indexOf(' frm-g ')<0)g=g.parentNode;
    return (g&&g!==document.body)?g:null;
  }
  function guarda(el,attr,valor){
    if(el.getAttribute('data-orig-'+attr)===null||el.getAttribute('data-orig-'+attr)===undefined){
      el.setAttribute('data-orig-'+attr, valor==null?'':valor);
    }
  }
  function rotulo(id){
    var g=grupo(id); return g?g.querySelector('label'):null;
  }
  /* O tradutor guarda o placeholder original em el.__ptph e o restaura a cada
     mudanca no DOM. Trocar so o atributo dura menos de um segundo. Entao a
     troca avisa o tradutor qual e' o novo "original" desta regiao. */
  function poePlaceholder(el,txt){
    if(!el)return;
    el.setAttribute('placeholder',txt);
    try{ el.__ptph=txt; }catch(e){}
  }
  function ligaDesliga(id,ligado){
    var el=document.getElementById(id), g=grupo(id);
    if(!el)return;
    if(ligado){ el.removeAttribute('data-off'); if(g)g.style.display=''; }
    else{ el.setAttribute('data-off','1'); if(g)g.style.display='none'; }
  }

  /* lista de paises: a mesma que a etapa de frete ja usa */
  function opcoesPais(){
    var sel=document.getElementById('fpFretePaisSel');
    var lista=[];
    if(sel&&sel.options&&sel.options.length){
      for(var i=0;i<sel.options.length;i++)
        lista.push({v:sel.options[i].value,t:sel.options[i].textContent});
    }
    if(!lista.length){
      lista=[['BE','B\u00e9lgica / Belgium'],['NL','Pa\u00edses Baixos / Netherlands'],
             ['DE','Alemanha / Germany'],['FR','Fran\u00e7a / France'],
             ['LU','Luxemburgo / Luxembourg'],['ES','Espanha / Spain'],
             ['IT','It\u00e1lia / Italy'],['PT','Portugal']]
        .map(function(p){return {v:p[0],t:p[1]};});
    }
    if(regiao()==='US'&&!lista.some(function(o){return o.v==='US';}))
      lista.unshift({v:'US',t:'United States'});
    return lista;
  }

  function criaPais(){
    if(document.getElementById('fPais'))return;
    var gCid=grupo('fCidade'); if(!gCid)return;
    var g=document.createElement('div');
    g.className='frm-g';
    g.id='gPais';
    var lb=document.createElement('label');
    lb.setAttribute('for','fPais');
    lb.id='lbPais';
    var sel=document.createElement('select');
    sel.id='fPais';
    sel.className='inp';
    sel.setAttribute('autocomplete','country');
    sel.style.cssText='width:100%;background:#101010;border:1px solid #2c2c2c;color:#eee;'+
      'border-radius:8px;padding:9px 11px;font-family:inherit;font-size:13px;';
    var err=document.createElement('div');
    err.className='frm-err'; err.id='ePais';
    g.appendChild(lb); g.appendChild(sel); g.appendChild(err);
    gCid.parentNode.insertBefore(g,gCid.nextSibling);
    sel.addEventListener('change',function(){
      try{_frmValidaCampo({id:'fPais',err:'ePais',obrig:true,chk:function(v){return v.trim().length>0||T().ePais;}},true);}catch(e){}
      try{_frmValidaTudo(false);}catch(e){}
      try{if(typeof _cliSalva==='function')_cliSalva();}catch(e){}
    });
    if(typeof FRM_CAMPOS!=='undefined'&&!FRM_CAMPOS.some(function(c){return c.id==='fPais';})){
      FRM_CAMPOS.push({id:'fPais',err:'ePais',obrig:true,
        chk:function(v){ return v.trim().length>0 || T().ePais; }});
    }
  }

  function pintaPais(){
    var sel=document.getElementById('fPais'); if(!sel)return;
    var atual=sel.value;
    var ops=opcoesPais();
    sel.innerHTML='<option value="">'+T().phPais+'</option>'+
      ops.map(function(o){return '<option value="'+o.v+'">'+o.t+'</option>';}).join('');
    /* so pre-seleciona se a geolocalizacao souber onde o cliente esta.
       Herdar o primeiro item da lista de frete faria um cliente holandes
       fechar o pedido com a Belgica marcada sem perceber. */
    var pref=atual;
    if(!pref){ try{ if(window.FP&&FP.geoCountry)pref=FP.geoCountry; }catch(e){} }
    if(pref&&[].some.call(sel.options,function(o){return o.value===pref;}))sel.value=pref;
    var lb=document.getElementById('lbPais'); if(lb)lb.textContent=T().pais;
  }

  /* regras de CEP e telefone passam a depender da regiao */
  var _regrasTrocadas=false;
  function trocaRegras(){
    if(_regrasTrocadas||typeof FRM_CAMPOS==='undefined')return;
    _regrasTrocadas=true;
    FRM_CAMPOS.forEach(function(c){
      if(c.id==='fCep'){
        var o=c.chk;
        c.chk=function(v){ return _fpBR()?o(v):(v.trim().length>=3||T().eCep); };
      }
      if(c.id==='fZap'){
        var o2=c.chk;
        c.chk=function(v){
          if(_fpBR())return o2(v);
          var d=_so(v);
          return (d.length>=6&&d.length<=15)||T().eZap;
        };
      }
    });
  }

  function aplica(){
    var form=document.getElementById('cartForm');
    if(!form||typeof FRM_CAMPOS==='undefined')return;
    trocaRegras();
    var br=_fpBR(), t=T();
    var cep=document.getElementById('fCep'), zap=document.getElementById('fZap'),
        rua=document.getElementById('fRua');
    [['fCep',cep],['fZap',zap],['fRua',rua]].forEach(function(p){
      if(p[1]){ guarda(p[1],'ph',p[1].getAttribute('placeholder')); guarda(p[1],'ml',p[1].getAttribute('maxlength')); }
    });
    ['fCep','fZap','fRua','fNum'].forEach(function(id){
      var l=rotulo(id); if(l)guarda(l,'txt',l.textContent);
    });
    var intro=form.querySelector('.frm-intro'), lgpd=form.querySelector('.frm-lgpd');
    if(intro)guarda(intro,'txt',intro.textContent);
    if(lgpd)guarda(lgpd,'txt',lgpd.textContent);

    if(br){
      ligaDesliga('fCpf',true); ligaDesliga('fBairro',true); ligaDesliga('fUf',true);
      ligaDesliga('fPais',false);
      [['fCep',cep],['fZap',zap],['fRua',rua]].forEach(function(p){
        if(!p[1])return;
        var ph=p[1].getAttribute('data-orig-ph'), ml=p[1].getAttribute('data-orig-ml');
        if(ph!==null)poePlaceholder(p[1],ph);
        if(ml)p[1].setAttribute('maxlength',ml);
      });
      ['fCep','fZap','fRua','fNum'].forEach(function(id){
        var l=rotulo(id), o=l&&l.getAttribute('data-orig-txt');
        if(l&&o)l.textContent=o;
      });
      ['fCompl','fCidade'].forEach(function(id){
        var el=document.getElementById(id), o=el&&el.getAttribute('data-orig-ph');
        if(el&&o!==null&&o!==undefined)poePlaceholder(el,o);
      });
      if(intro&&intro.getAttribute('data-orig-txt'))intro.textContent=intro.getAttribute('data-orig-txt');
      if(lgpd&&lgpd.getAttribute('data-orig-txt'))lgpd.textContent=lgpd.getAttribute('data-orig-txt');
    }else{
      criaPais();
      ligaDesliga('fCpf',false); ligaDesliga('fBairro',false); ligaDesliga('fUf',false);
      ligaDesliga('fPais',true);
      pintaPais();
      if(cep){ poePlaceholder(cep,t.phCep); cep.setAttribute('maxlength','12');
               cep.setAttribute('inputmode','text'); }
      if(zap){ poePlaceholder(zap,t.phZap); zap.setAttribute('maxlength','20');
               zap.setAttribute('inputmode','tel'); }
      if(rua)poePlaceholder(rua,t.phRua);
      var compl=document.getElementById('fCompl');
      if(compl){ guarda(compl,'ph',compl.getAttribute('placeholder')); poePlaceholder(compl,''); }
      var cid=document.getElementById('fCidade');
      if(cid){ guarda(cid,'ph',cid.getAttribute('placeholder')); poePlaceholder(cid,''); }
      var lc=rotulo('fCep'); if(lc)lc.textContent=t.cep;
      var lz=rotulo('fZap'); if(lz)lz.textContent=t.zap;
      var lr=rotulo('fRua'); if(lr)lr.textContent=t.end;
      var ln=rotulo('fNum'); if(ln)ln.textContent=t.num;
      if(intro)intro.textContent=t.intro;
      if(lgpd)lgpd.textContent=t.lgpd;
    }
    try{_frmValidaTudo(false);}catch(e){}
  }
  window._fpFormRegiao=aplica;

  /* texto do pedido no WhatsApp: no Brasil, identico ao de sempre */
  window._fpDadosTexto=function(c){
    if(_fpBR()){
      return 'Nome: '+c.nome+'\nCPF: '+_mascCpf(c.cpf)+'\nWhatsApp: '+_mascTel(c.whatsapp)+
             '\nE-mail: '+c.email+'\nEndere\u00e7o: '+c.rua+', '+c.numero+
             (c.complemento?' - '+c.complemento:'')+'\n'+c.bairro+' - '+c.cidade+'/'+c.uf+
             '\nCEP: '+_mascCep(c.cep);
    }
    var t=T(), sel=document.getElementById('fPais');
    var nomePais=(sel&&sel.selectedIndex>0)?sel.options[sel.selectedIndex].textContent:(c.pais||'');
    var telInt=(document.getElementById('fZap')||{}).value||c.whatsapp;
    return 'Nome: '+c.nome+'\n'+t.zap+': '+telInt+
           '\nE-mail: '+c.email+'\n'+t.end+': '+c.rua+', '+c.numero+
           (c.complemento?' - '+c.complemento:'')+'\n'+c.cidade+
           '\n'+t.cep+': '+c.cep+'\n'+t.pais+': '+nomePais;
  };

  function liga(){
    if(typeof window.carrinhoPasso==='function'){
      var o=window.carrinhoPasso;
      window.carrinhoPasso=function(n){
        var r=o.apply(this,arguments);
        if(n===2){ try{aplica();}catch(e){} }
        return r;
      };
    }
    try{
      if(window.FP&&typeof FP.setRegion==='function'){
        var oR=FP.setRegion;
        FP.setRegion=function(){ var r=oR.apply(this,arguments); try{aplica();}catch(e){} return r; };
      }
      if(window.FP&&typeof FP.setLang==='function'){
        var oL=FP.setLang;
        FP.setLang=function(){ var r=oL.apply(this,arguments); try{aplica();}catch(e){} return r; };
      }
    }catch(e){}
    try{aplica();}catch(e){}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(liga,60);});
  else setTimeout(liga,60);
})();


/* =============== REDOMA COM MINIATURA ABSTRATA (02/12/2026) ===============
   Terceiro cartao na tela das redomas, abaixo de "Redoma pronta" e
   "Personalize". O cliente escolhe o tamanho (os produtos da categoria
   marcada como "miniatura abstrata" no painel: 1:43 e 1:24), escreve nome,
   cor e ano do veiculo e pode mandar tres fotos (frente, lateral, traseira).
   De onde vem o que aparece:
     . tamanhos, medidas, precos (R$ e euro) e fotos do produto: do /catalogo
       (redoma_ab), que o painel controla -- e' cadastro de redoma comum, numa
       categoria marcada como "miniatura abstrata"
     . o preco cobrado: o servidor busca pelo id da redoma, como em qualquer
       redoma pronta; o navegador so mostra
   As fotos sao opcionais (escolha do Rodolfo): sobem para o servidor assim
   que o cliente escolhe, e so a chave vai no pedido. Sem foto a compra segue;
   a producao pede depois pelo WhatsApp. Fonte so em ASCII (\u) de proposito. */
var REDOMA_AB=null;
var _AB={sel:null,nome:'',cor:'',ano:'',fotos:{},tok:''};
var _AB_LADOS=['frente','lateral','traseira'];
var _AB_PRAZO=10;
function _abLang(){ var l='pt'; try{ l=(window.FP&&FP.lang)||'pt'; }catch(e){} return ({pt:1,en:1,es:1,fr:1})[l]?l:'pt'; }
var _AB_T={
  pt:{tt:'Redoma com miniatura abstrata',sb:'Seu carro ou moto em miniatura exclusiva',de:'a partir de',tam:'Escolha o tamanho',esc:'Escala',red:'Redoma',
      vei:'Qual o seu ve\u00edculo?',nome:'Nome do ve\u00edculo',cor:'Cor',ano:'Ano',fotos:'Fotos do ve\u00edculo',opc:'(opcional)',
      frente:'Frente',lateral:'Lateral',traseira:'Traseira',dica:'Toque para enviar. Se preferir, mande depois da compra pelo WhatsApp.',
      sobe:'Enviando\u2026',erro:'N\u00e3o consegui enviar esta foto. Toque para tentar de novo.',sua:'Sua redoma',
      s1:'Miniatura exclusiva, modelada a partir das fotos do seu ve\u00edculo',s2:'Pintada na cor do seu carro',s3:'Redoma de acr\u00edlico cristal com base',s4:'Produzida sob encomenda \u00b7 {d} dias \u00fateis',
      falta:'Preencha nome, cor e ano do ve\u00edculo para continuar.',cont:'Continuar \u2192',
      fVei:'Ve\u00edculo',fCor:'Cor',fAno:'Ano',fFotos:'Fotos do ve\u00edculo',fEnv:'enviadas',fAenv:'a enviar pelo WhatsApp',fPrazo:'Prazo de produ\u00e7\u00e3o',fDias:'{d} dias \u00fateis',fMed:'Medida da redoma',fCat:'Categoria'},
  en:{tt:'Display case with abstract miniature',sb:'Your car or motorbike as an exclusive miniature',de:'from',tam:'Choose the size',esc:'Scale',red:'Case',
      vei:'What is your vehicle?',nome:'Vehicle name',cor:'Colour',ano:'Year',fotos:'Vehicle photos',opc:'(optional)',
      frente:'Front',lateral:'Side',traseira:'Rear',dica:'Tap to upload. If you prefer, send them after checkout on WhatsApp.',
      sobe:'Uploading\u2026',erro:'This photo could not be sent. Tap to try again.',sua:'Your display case',
      s1:'Exclusive miniature, modelled from photos of your vehicle',s2:'Painted in your car\u2019s colour',s3:'Crystal acrylic case with base',s4:'Made to order \u00b7 {d} business days',
      falta:'Fill in the vehicle name, colour and year to continue.',cont:'Continue \u2192',
      fVei:'Vehicle',fCor:'Colour',fAno:'Year',fFotos:'Vehicle photos',fEnv:'sent',fAenv:'to be sent on WhatsApp',fPrazo:'Production time',fDias:'{d} business days',fMed:'Case size',fCat:'Category'},
  es:{tt:'Vitrina con miniatura abstracta',sb:'Tu coche o moto en miniatura exclusiva',de:'desde',tam:'Elige el tama\u00f1o',esc:'Escala',red:'Vitrina',
      vei:'\u00bfCu\u00e1l es tu veh\u00edculo?',nome:'Nombre del veh\u00edculo',cor:'Color',ano:'A\u00f1o',fotos:'Fotos del veh\u00edculo',opc:'(opcional)',
      frente:'Frente',lateral:'Lateral',traseira:'Trasera',dica:'Toca para enviar. Si prefieres, env\u00edalas despu\u00e9s de la compra por WhatsApp.',
      sobe:'Enviando\u2026',erro:'No se pudo enviar esta foto. Toca para intentarlo de nuevo.',sua:'Tu vitrina',
      s1:'Miniatura exclusiva, modelada a partir de las fotos de tu veh\u00edculo',s2:'Pintada en el color de tu coche',s3:'Vitrina de acr\u00edlico cristal con base',s4:'Hecha por encargo \u00b7 {d} d\u00edas h\u00e1biles',
      falta:'Completa nombre, color y a\u00f1o del veh\u00edculo para continuar.',cont:'Continuar \u2192',
      fVei:'Veh\u00edculo',fCor:'Color',fAno:'A\u00f1o',fFotos:'Fotos del veh\u00edculo',fEnv:'enviadas',fAenv:'a enviar por WhatsApp',fPrazo:'Plazo de producci\u00f3n',fDias:'{d} d\u00edas h\u00e1biles',fMed:'Medida de la vitrina',fCat:'Categor\u00eda'},
  fr:{tt:'Vitrine avec miniature abstraite',sb:'Votre voiture ou moto en miniature exclusive',de:'\u00e0 partir de',tam:'Choisissez la taille',esc:'\u00c9chelle',red:'Vitrine',
      vei:'Quel est votre v\u00e9hicule\u00a0?',nome:'Nom du v\u00e9hicule',cor:'Couleur',ano:'Ann\u00e9e',fotos:'Photos du v\u00e9hicule',opc:'(facultatif)',
      frente:'Avant',lateral:'Profil',traseira:'Arri\u00e8re',dica:'Touchez pour envoyer. Si vous pr\u00e9f\u00e9rez, envoyez-les apr\u00e8s l\u2019achat sur WhatsApp.',
      sobe:'Envoi\u2026',erro:'Cette photo n\u2019a pas pu \u00eatre envoy\u00e9e. Touchez pour r\u00e9essayer.',sua:'Votre vitrine',
      s1:'Miniature exclusive, mod\u00e9lis\u00e9e \u00e0 partir des photos de votre v\u00e9hicule',s2:'Peinte dans la couleur de votre voiture',s3:'Vitrine en acrylique cristal avec socle',s4:'Fabriqu\u00e9e sur commande \u00b7 {d} jours ouvr\u00e9s',
      falta:'Indiquez le nom, la couleur et l\u2019ann\u00e9e du v\u00e9hicule pour continuer.',cont:'Continuer \u2192',
      fVei:'V\u00e9hicule',fCor:'Couleur',fAno:'Ann\u00e9e',fFotos:'Photos du v\u00e9hicule',fEnv:'envoy\u00e9es',fAenv:'\u00e0 envoyer sur WhatsApp',fPrazo:'D\u00e9lai de fabrication',fDias:'{d} jours ouvr\u00e9s',fMed:'Taille de la vitrine',fCat:'Cat\u00e9gorie'}
};
function _abT(k){ var L=_AB_T[_abLang()]||_AB_T.pt; var v=(L[k]!=null)?L[k]:_AB_T.pt[k]; return String(v).replace('{d}',_AB_PRAZO); }
/* os tamanhos a venda nesta regiao (o fp_addons ja trocou o preco pelo euro
   na Europa e tirou o que nao tem euro) */
function _abItens(){
  var out=[];
  try{
    var c=REDOMA_AB||{};
    Object.keys(c).forEach(function(cat){
      ((c[cat]||{}).itens||[]).forEach(function(it){ if(it&&Number(it.p)>0) out.push(Object.assign({},it,{_cat:cat})); });
    });
  }catch(e){}
  out.sort(function(a,b){ return Number(a.p)-Number(b.p); });
  return out;
}
function _abDisponivel(){ try{ return _abItens().length>0; }catch(e){ return false; } }
/* 06/12/2026: o botao do tamanho diz se e' miniatura de carro ou de moto
   (pelo nome do produto no painel: tendo "moto" no nome, e' moto) */
var _AB_ROT='C';
var _AB_TIPO_T={pt:{carro:'Miniatura Carro',moto:'Miniatura Moto'},en:{carro:'Car miniature',moto:'Motorcycle miniature'},
  es:{carro:'Miniatura de coche',moto:'Miniatura de moto'},fr:{carro:'Miniature voiture',moto:'Miniature moto'}};
function _abTipoMini(it){ var t=/(^|[^a-z])motos?([^a-z]|$)|motocicleta|motorcycle/i.test(String((it&&it.n)||''))?'moto':'carro'; var L=_AB_TIPO_T[_abLang()]||_AB_TIPO_T.pt; return L[t]; }
function _abEscala(it){ var m=String((it&&it.n)||'').match(/1\s*:\s*\d+/); return m?m[0].replace(/\s+/g,''):String((it&&it.n)||''); }
function _abEsc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function _abMedida(it){ var m=_redomaMedida(it); return m?m.replace(/ x /g,' \u00d7 '):''; }

function _abCss(){
  if(document.getElementById('abCss')) return;
  var st=document.createElement('style'); st.id='abCss';
  st.textContent=
   '.ab-card{grid-column:1/-1;border:1px solid rgba(232,96,10,.55);border-radius:8px;padding:16px 14px;background:linear-gradient(120deg,rgba(232,96,10,.14),rgba(232,96,10,.02) 60%),var(--s2);cursor:pointer;display:flex;gap:12px;align-items:center;position:relative;transition:all .2s}'
  +'.ab-card:hover{border-color:var(--orange)}'
  +'.ab-card.sel{border-color:var(--orange);box-shadow:0 0 0 1px var(--orange) inset}'
  +'.ab-card .ic{font-size:26px;line-height:1;flex:none}'
  +'.ab-card:has(.ph){padding-left:0;overflow:hidden}'
  +'.ab-card .ph{flex:none;align-self:stretch;width:96px;margin:-16px 0;position:relative;background:#0b0b0b}'
  +'.ab-card .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}'
  +'.ab-card .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,0) 55%,rgba(30,18,10,.85))}'
  +'.ab-card .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}'
  +".ab-card .tt{font-family:'Barlow Condensed',sans-serif;font-size:16.5px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#fff;line-height:1.15}"
  +'.ab-card.sel .tt{color:var(--orange)}'
  +'.ab-card .sb{font-size:11.5px;color:var(--t2);line-height:1.4}'
  +".ab-card .pr{flex:none;text-align:right;font-family:'Barlow Condensed',sans-serif;color:var(--t2);font-size:10.5px;letter-spacing:1px;text-transform:uppercase;line-height:1.2}"
  +'.ab-card .pr b{display:block;color:#fff;font-size:19px;letter-spacing:.5px}'
  +'.ab-card .ar{color:var(--orange);font-size:20px;flex:none}'
  +'.ab-form{border:1px solid var(--border);border-radius:10px;background:var(--s1);padding:16px 14px;margin-top:4px}'
  +".ab-form .h{font-family:'Barlow Condensed',sans-serif;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange);font-weight:700;margin:22px 0 10px}"
  +'.ab-form .h:first-child{margin-top:2px}'
  +'.ab-form .h small{color:var(--t3);letter-spacing:1px;font-size:11px}'
  +'.ab-sz{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
  +'.ab-sz .o{border:1px solid #333;border-radius:8px;background:#0d0d0d;padding:11px 12px;cursor:pointer;min-width:0}'
  +'.ab-sz .o.sel{border-color:var(--orange);background:rgba(232,96,10,.07)}'
  +".ab-sz .o .e{font-family:'Barlow Condensed',sans-serif;font-size:20px;font-weight:700;color:#fff;letter-spacing:.5px}"
  +'.ab-sz .o.sel .e{color:var(--orange)}'
  +'.ab-sz .o .k{font-size:9.5px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--t2);margin-bottom:3px;line-height:1.3}'
  +'.ab-sz .o.sel .k{color:#f0873a}'
  +'.ab-sz .o .m{font-size:11px;color:var(--t2);margin-top:2px}'
  +".ab-sz .o .p{font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:700;color:#fff;margin-top:6px}"
  +'.ab-fl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:4px}'
  +'.ab-fl .full{grid-column:1/-1}'
  +".ab-fl label{display:block;font-family:'Barlow Condensed',sans-serif;font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--t2);margin-bottom:4px}"
  +'.ab-fl input{width:100%;box-sizing:border-box;border:1px solid #3a3a3a;border-radius:6px;background:#0d0d0d;color:#fff;font-size:16px;padding:10px 11px;font-family:inherit;outline:none}'
  +'.ab-fl input:focus{border-color:var(--orange)}'
  +'.ab-ph{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
  +".ab-ph .t{position:relative;aspect-ratio:1/1;border:1px dashed #4a4a4a;border-radius:8px;background:#0d0d0d center/cover no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--t2);font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;cursor:pointer;text-align:center;overflow:hidden}"
  +'.ab-ph .t svg{width:30px;height:auto;opacity:.85}'
  +'.ab-ph .t.ok{border-style:solid;border-color:var(--orange);color:#fff;justify-content:flex-end;padding-bottom:6px;text-shadow:0 1px 3px #000}'
  +'.ab-ph .t.sobe{border-style:solid;border-color:#666}'
  +'.ab-ph .t.erro{border-color:#a5442a}'
  +'.ab-ph .t .st{position:absolute;left:0;right:0;bottom:0;padding:4px 2px;background:rgba(0,0,0,.65);font-size:10.5px;letter-spacing:.5px}'
  +'.ab-hint{font-size:11.5px;color:var(--t3);margin-top:8px;line-height:1.45}'
  +'.ab-price{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;padding-top:12px;border-top:1px solid #242424}'
  +".ab-price .l{font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--t2)}"
  +".ab-price .v{font-family:'Barlow Condensed',sans-serif;font-size:28px;font-weight:700;color:var(--orange)}"
  +'.ab-specs{display:grid;gap:4px;font-size:12px;color:var(--t2);margin:10px 0 14px}'
  +'.ab-specs div:before{content:"\\2713\\00a0\\00a0";color:var(--orange)}'
  +'.ab-msg{font-size:12px;color:#e8c37a;margin:-4px 0 10px;line-height:1.45}'
  +".ab-btn{width:100%;border:none;border-radius:8px;background:var(--orange);color:#fff;font-family:'Barlow Condensed',sans-serif;font-weight:700;letter-spacing:2px;font-size:17px;text-transform:uppercase;padding:14px;cursor:pointer}"
  +'.ab-btn[disabled]{opacity:.45;cursor:default}';
  (document.head||document.documentElement).appendChild(st);
}

/* o cartao, dentro da grade dos outros dois */
function _abCard(box){
  var cards=box?box.querySelector('.sm-cards'):null; if(!cards) return;
  var c=document.getElementById('smCardAb');
  if(!_abDisponivel()){ if(c)c.style.display='none'; return; }
  _abCss();
  var its=_abItens(), min=its.length?Number(its[0].p):0;
  /* foto da propria redoma no lugar do icone (03/12/2026): a 1a foto do tamanho
     mais barato, a mesma que abre a galeria; sem foto, fica o icone */
  var _fi=null; for(var _q=0;_q<its.length&&!_fi;_q++){ if(its[_q].fotos&&its[_q].fotos.length) _fi=its[_q].fotos[0]; }
  var h=(_fi?'<div class="ph"><img src="'+_abEsc(_fotoUrl(_fi))+'" alt="" loading="lazy" decoding="async"></div>':'<div class="ic">\ud83c\udfce\ufe0f</div>')
    +'<div class="tx"><div class="tt">'+_abEsc(_abT('tt'))+'</div><div class="sb">'+_abEsc(_abT('sb'))+'</div></div>'
    +'<div class="pr">'+_abEsc(_abT('de'))+'<b>'+_abEsc(_brl(min).replace(/[,.]00$/,''))+'</b></div><div class="ar">\u203a</div>';
  if(!c){
    c=document.createElement('div'); c.id='smCardAb'; c.className='ab-card';
    c.setAttribute('onclick',"_smModo('ab')");
    cards.appendChild(c);
  }
  if(c.getAttribute('data-h')!==h){ c.innerHTML=h; c.setAttribute('data-h',h); }
  c.style.display='';
}

/* ---- o formulario ---- */
var _AB_CARRO='<svg viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 24h4m44 0h4M10 24c0-5 4-7 9-8l7-6c2-1 4-2 7-2h8c4 0 7 2 9 5l3 3c4 1 7 3 7 8M14 24a4 4 0 108 0 4 4 0 10-8 0M42 24a4 4 0 108 0 4 4 0 10-8 0M22 24h20"/></svg>';
function _abMostra(on){
  var f=document.getElementById('abForm');
  if(!on){ if(f)f.style.display='none'; _abPalco(); return; }
  var sec=document.getElementById('miniInclusoAISection');
  var grid=document.getElementById('inclusoBrands');
  if(!f){
    if(!sec||!grid) return;
    _abCss();
    f=document.createElement('div'); f.id='abForm'; f.className='ab-form';
    sec.insertBefore(f,grid.nextSibling);
  }
  _abDesenha();
  f.style.display='';
  _abPalco();
}
function _abDesenha(){
  var f=document.getElementById('abForm'); if(!f) return;
  var its=_abItens();
  if(_AB.sel==null||!its.some(function(x){ return String(x.id)===String(_AB.sel); })) _AB.sel=its.length?its[0].id:null;
  var sz=its.map(function(it){
    var on=String(it.id)===String(_AB.sel), md=_abMedida(it);
    return '<div class="o'+(on?' sel':'')+'" data-ab-sz="'+_abEsc(it.id)+'" onclick="_abTamanho(this.getAttribute(\'data-ab-sz\'))">'
      +(_AB_ROT==='A'?('<div class="e">'+_abEsc(_abTipoMini(it))+' - '+_abEsc(_abT('esc'))+' '+_abEsc(_abEscala(it))+'</div>'+(md?'<div class="m">'+_abEsc(_abT('red'))+' '+_abEsc(md)+'</div>':''))
       :_AB_ROT==='C'?('<div class="e">'+_abEsc(_abTipoMini(it))+'</div><div class="m">'+_abEsc(_abT('esc'))+' '+_abEsc(_abEscala(it))+(md?' \u00b7 '+_abEsc(_abT('red'))+' '+_abEsc(md):'')+'</div>')
       :('<div class="k">'+_abEsc(_abTipoMini(it))+'</div><div class="e">'+_abEsc(_abT('esc'))+' '+_abEsc(_abEscala(it))+'</div>'+(md?'<div class="m">'+_abEsc(_abT('red'))+' '+_abEsc(md)+'</div>':'')))
      +'<div class="p">'+_abEsc(_brl(it.p))+'</div></div>';
  }).join('');
  var ph=_AB_LADOS.map(function(l){
    return '<div class="t" id="abF_'+l+'" onclick="_abFoto(\''+l+'\')">'+_AB_CARRO+'<span>'+_abEsc(_abT(l))+'</span></div>';
  }).join('');
  f.innerHTML=
     '<div class="h">'+_abEsc(_abT('tam'))+'</div><div class="ab-sz">'+sz+'</div>'
    +'<div class="h">'+_abEsc(_abT('vei'))+'</div>'
    +'<div class="ab-fl">'
      +'<div class="full"><label for="abNome">'+_abEsc(_abT('nome'))+'</label><input id="abNome" maxlength="80" autocomplete="off" placeholder="Porsche 911 GT3 RS"></div>'
      +'<div><label for="abCor">'+_abEsc(_abT('cor'))+'</label><input id="abCor" maxlength="40" autocomplete="off"></div>'
      +'<div><label for="abAno">'+_abEsc(_abT('ano'))+'</label><input id="abAno" maxlength="9" inputmode="numeric" autocomplete="off"></div>'
    +'</div>'
    +'<div class="h">'+_abEsc(_abT('fotos'))+' <small>'+_abEsc(_abT('opc'))+'</small></div>'
    +'<div class="ab-ph">'+ph+'</div>'
    +'<input type="file" id="abArq" accept="image/*" style="display:none" onchange="_abArquivo(this)">'
    +'<div class="ab-hint">'+_abEsc(_abT('dica'))+'</div>'
    +'<div class="ab-price"><div class="l">'+_abEsc(_abT('sua'))+'</div><div class="v" id="abPreco"></div></div>'
    +'<div class="ab-specs"><div>'+_abEsc(_abT('s1'))+'</div><div>'+_abEsc(_abT('s2'))+'</div><div>'+_abEsc(_abT('s3'))+'</div><div>'+_abEsc(_abT('s4'))+'</div></div>'
    +'<div class="ab-msg" id="abMsg" style="display:none"></div>'
    +'<button type="button" class="ab-btn" id="abBtn" onclick="_abConfirma()">'+_abEsc(_abT('cont'))+'</button>';
  [['abNome','nome'],['abCor','cor'],['abAno','ano']].forEach(function(p){
    var el=document.getElementById(p[0]); if(!el) return;
    el.value=_AB[p[1]]||'';
    el.addEventListener('input',function(){ _AB[p[1]]=el.value; _abEstado(); });
  });
  _AB_LADOS.forEach(_abPintaFoto);
  _abEstado();
}
/* fotos do tamanho escolhido na caixa da esquerda (o mesmo carrossel das
   redomas); sem foto no painel, a caixa continua com a galeria de sempre */
function _abFotosPalco(){
  var it=_abItemSel()||_abItens()[0];
  if(!it||!it.fotos||!it.fotos.length) return [];
  return it.fotos.map(function(f){ return {url:_fotoUrl(f), legenda:String(it.n||''), ab:true}; });
}
/* a mesma galeria da ficha do produto (foto grande + miniaturas clicaveis),
   montada na caixa da esquerda enquanto o cliente preenche o formulario */
var _AB_GI=0;
function _abGaleria(caixa,fotos){
  var urls=fotos.map(function(f){ return f.url; }), assin='ab~'+urls.join('~');
  if(caixa.getAttribute('data-gal')===assin && document.getElementById('abMainPhoto')) return;
  if(caixa.getAttribute('data-gal')!==assin) _AB_GI=0;
  if(_AB_GI>=urls.length) _AB_GI=0;
  caixa.setAttribute('data-gal',assin);
  var mob=window.innerWidth<=720;
  caixa.style.padding=mob?'10px 16px':'10px 40px'; caixa.style.boxSizing='border-box'; caixa.style.background='transparent';
  var wrap=mob?'width:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;'
              :'width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;';
  var box=mob?'width:100%;display:flex;align-items:flex-start;justify-content:center;'
             :'flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;';
  var img=mob?'width:100%;max-height:46vh;object-fit:contain;border-radius:10px;display:block;'
             :'max-width:100%;max-height:682px;object-fit:contain;border-radius:10px;display:block;';
  var th=urls.length<2?'':urls.map(function(u,k){
    return '<img src="'+_abEsc(u)+'" data-th="'+k+'" alt="" onclick="_abGaleriaIr('+k+')" style="width:74px;height:58px;object-fit:cover;border-radius:6px;cursor:pointer;flex-shrink:0;border:2px solid '+(k===_AB_GI?'#e07b00':'transparent')+';">';
  }).join('');
  caixa.innerHTML='<div style="'+wrap+'"><div style="'+box+'"><img id="abMainPhoto" src="'+_abEsc(urls[_AB_GI])+'" alt="'+_abEsc(fotos[0].legenda)+'" style="'+img+'"></div>'
    +'<div id="abThumbs" style="display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:8px;flex-shrink:0;width:100%;">'+th+'</div></div>';
}
function _abGaleriaIr(k){
  k=parseInt(k,10)||0; var ts=document.querySelectorAll('#abThumbs img'); if(!ts[k]) return;
  _AB_GI=k; var m=document.getElementById('abMainPhoto'); if(m) m.src=ts[k].getAttribute('src');
  for(var i=0;i<ts.length;i++) ts[i].style.borderColor=(i===k)?'#e07b00':'transparent';
}
function _abPalco(){ try{ if(typeof _galMiniAplica==='function') _galMiniAplica(); }catch(e){}
  /* a barra so muda quando o formulario abre, ou quando fecha depois de eu ter posto o link nela */
  try{ if(typeof _fpUrlSync==='function' && (_abNaTela()||_AB_URL_POS)) _fpUrlSync(); }catch(e){} }
var _AB_URL_POS=false;
var _AB_SLUG='redoma-com-miniatura-abstrata';
function _abNaTela(){
  try{ var f=document.getElementById('abForm'); return !!(S&&S.smModo==='ab'&&_ehRedoma()&&f&&f.style.display!=='none'&&f.getClientRects().length); }catch(e){ return false; }
}
function _abItemSel(){ var its=_abItens(); for(var i=0;i<its.length;i++){ if(String(its[i].id)===String(_AB.sel)) return its[i]; } return null; }
function _abTamanho(id){
  _AB.sel=id;
  document.querySelectorAll('#abForm [data-ab-sz]').forEach(function(o){ o.classList.toggle('sel',String(o.getAttribute('data-ab-sz'))===String(id)); });
  _abEstado();
  _abPalco();
}
function _abCompleto(){ return !!(String(_AB.nome||'').trim()&&String(_AB.cor||'').trim()&&String(_AB.ano||'').trim()&&_abItemSel()); }
function _abEstado(){
  var it=_abItemSel(), pv=document.getElementById('abPreco');
  if(pv) pv.textContent=it?_brl(it.p):'';
  var b=document.getElementById('abBtn'); if(b) b.disabled=!_abCompleto();
  var m=document.getElementById('abMsg'); if(m&&_abCompleto()) m.style.display='none';
}
function _abConfirma(){
  var it=_abItemSel();
  if(!_abCompleto()){
    var m=document.getElementById('abMsg'); if(m){ m.textContent=_abT('falta'); m.style.display=''; }
    return;
  }
  if(!_AB.tok) _AB.tok='ab'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  var fotos={}, prevs=[];
  _AB_LADOS.forEach(function(l){ var x=_AB.fotos[l]; if(x){ x.tok=_AB.tok; } if(x&&x.chave) fotos[l]=x.chave; if(x&&x.prev) prevs.push(x.prev); });
  var prod=Object.assign({},it);
  delete prod._cat;
  prod.ab={nome:String(_AB.nome).trim().slice(0,80),cor:String(_AB.cor).trim().slice(0,40),ano:String(_AB.ano).trim().slice(0,9),
           fotos:fotos,tok:_AB.tok,escala:_abEscala(it)};
  /* a galeria da ficha: as fotos do produto (painel); sem nenhuma, as do cliente */
  if(!(prod.fotos&&prod.fotos.length)&&prevs.length) prod.fotos=prevs;
  S.incBrandSel=it._cat;
  _abreProdutoIncluso(prod,it._cat,-1);
}
/* ---- as fotos: cada uma sobe assim que o cliente escolhe ---- */
var _abLadoAtual=null;
function _abFoto(l){ _abLadoAtual=l; var a=document.getElementById('abArq'); if(a){ a.value=''; a.click(); } }
function _abPintaFoto(l){
  var el=document.getElementById('abF_'+l); if(!el) return;
  var x=_AB.fotos[l]||null;
  el.classList.remove('ok','sobe','erro');
  if(!x){ el.style.backgroundImage=''; el.innerHTML=_AB_CARRO+'<span>'+_abEsc(_abT(l))+'</span>'; return; }
  el.style.backgroundImage='url("'+x.prev+'")';
  if(x.erro){ el.classList.add('erro'); el.innerHTML='<span class="st">'+_abEsc(_abT('erro'))+'</span>'; return; }
  if(!x.chave){ el.classList.add('sobe'); el.innerHTML='<span class="st">'+_abEsc(_abT('sobe'))+'</span>'; return; }
  el.classList.add('ok'); el.innerHTML='<span>'+_abEsc(_abT(l))+' \u2713</span>';
}
function _abArquivo(inp){
  var f=inp&&inp.files&&inp.files[0], l=_abLadoAtual; if(!f||!l) return;
  if(String(f.type||'').indexOf('image/')!==0) return;
  var rd=new FileReader();
  rd.onload=function(ev){
    var src=ev.target.result;
    /* a foto do celular pode ter 10 MB: vai reduzida a 2000 px, que ainda
       mostra todos os detalhes do carro para a modelagem */
    _smImgReduz(src,2000,0.88,function(orig){
      _smImgReduz(src,420,0.8,function(prev){
        var x={prev:prev,chave:'',erro:false,n:(Date.now())};
        _AB.fotos[l]=x; _abPintaFoto(l);
        _subirImagemItem(orig,function(chave){
          if(_AB.fotos[l]&&_AB.fotos[l]!==x) return;   /* o cliente ja trocou esta foto (zerada pelo carrinho nao conta) */
          if(!chave){ x.erro=true; _abPintaFoto(l); return; }
          x.chave=chave; _abPintaFoto(l);
          _abChaveChegou(l,chave,x.tok||_AB.tok);
        });
      });
    });
  };
  rd.readAsDataURL(f);
}
/* a foto terminou de subir depois que o cliente ja seguiu: a chave entra no
   produto aberto e no item do carrinho (o mesmo pedido, pelo tok) */
function _abChaveChegou(l,chave,tok){
  try{
    if(!tok) return;
    var p=S.incProduto;
    if(p&&p.ab&&p.ab.tok===tok){ p.ab.fotos=p.ab.fotos||{}; p.ab.fotos[l]=chave; }
    var mudou=false;
    (window.CART||[]).forEach(function(i){
      var a=i&&i.cfg&&i.cfg.redoma_ab;
      if(a&&a.tok===tok){ a.fotos=a.fotos||{}; a.fotos[l]=chave; mudou=true; }
    });
    if(mudou&&typeof _cartSave==='function') _cartSave();
  }catch(e){}
}
/* depois que um item entra no carrinho, o proximo comeca do zero (outro carro) */
function _abNovo(){ _AB={sel:_AB.sel,nome:'',cor:'',ano:'',fotos:{},tok:''}; var f=document.getElementById('abForm'); if(f&&f.style.display!=='none') _abDesenha(); }

/* ---- a ficha e o item do carrinho ---- */
function _abFicha(it,b){
  var a=it.ab||{}, n=0;
  _AB_LADOS.forEach(function(l){ if(a.fotos&&a.fotos[l]) n++; });
  var fts=(n===3)?('3 '+_abT('fEnv')):(n?(n+'/3 '+_abT('fEnv')+' \u00b7 '+_abT('fAenv')):_abT('fAenv'));
  return '<div style="display:flex;flex-direction:column;gap:7px;">'
    +_linProd(_abEsc(_abT('fCat')),_abEsc(b))
    +_linProd(_abEsc(_abT('esc')),_abEsc(a.escala||_abEscala(it)))
    +(_abMedida(it)?_linProd(_abEsc(_abT('fMed')),_abEsc(_abMedida(it))):'')
    +_linProd(_abEsc(_abT('fVei')),'<span style="color:#fff;">'+_abEsc(a.nome)+'</span>')
    +_linProd(_abEsc(_abT('fCor')),_abEsc(a.cor))
    +_linProd(_abEsc(_abT('fAno')),_abEsc(a.ano))
    +_linProd(_abEsc(_abT('fFotos')),'<span style="color:'+(n?'#7bd67b':'rgba(255,255,255,.6)')+';">'+_abEsc(fts)+'</span>')
    +_linProd(_abEsc(_abT('fPrazo')),_abEsc(_abT('fDias')))
    +'</div>'
    +(it.desc?('<div style="margin-top:14px;color:rgba(255,255,255,.62);font-size:12.5px;line-height:1.75;white-space:pre-line;">'+_escTxt(it.desc)+'</div>'):'');
}
/* o pedido chega em portugues para a producao, como o resto */
function _abLinhas(r){
  var a=r.ab||{}, env=[], fal=[];
  _AB_LADOS.forEach(function(l){ ((a.fotos&&a.fotos[l])?env:fal).push(l); });
  return [
    'Miniatura abstrata escala '+(a.escala||_abEscala(r))+(_abMedida(r)?(' \u00b7 redoma '+_abMedida(r)):''),
    'Ve\u00edculo: '+a.nome+' \u00b7 Cor: '+a.cor+' \u00b7 Ano: '+a.ano,
    env.length?('Fotos enviadas: '+env.join(', ')+(fal.length?(' \u00b7 a enviar: '+fal.join(', ')):'')):'Fotos do ve\u00edculo: a enviar pelo cliente (WhatsApp)',
    'Produ\u00e7\u00e3o em '+_AB_PRAZO+' dias \u00fateis'
  ];
}

/* =============== REDOMA PARA FUNKO POP (personalizado) (12/12/2026) ===============
   Quarto cartao na tela das redomas, abaixo da miniatura abstrata. O cliente
   escolhe o tamanho (os produtos da categoria marcada como "Funko Pop" no
   painel: Padrao, Super, Jumbo e Mega), diz qual e' o Funko dele e pode mandar
   a imagem que vai impressa no fundo da redoma.
   De onde vem o que aparece:
     . tamanhos, medidas, precos (R$ e euro) e fotos do produto: do /catalogo
       (redoma_fk), que o painel controla -- e' cadastro de redoma comum, numa
       categoria marcada como "Funko Pop"
     . o preco cobrado: o servidor busca pelo id da redoma, como em qualquer
       redoma pronta; o navegador so mostra
   A imagem e' opcional (escolha do Rodolfo): sobe para o servidor assim que o
   cliente escolhe, e so a chave vai no pedido. Sem imagem a compra segue; a
   producao pede depois pelo WhatsApp. Reaproveita o estilo (.ab-*) e a galeria
   da miniatura abstrata. Fonte so em ASCII (\u) de proposito. */
var REDOMA_FK=null;
var _FK={sel:null,nome:'',img:null,tok:''};
var _FK_PRAZO=10;
var _FK_ROT='B';
var _FK_T={
  pt:{tt:'Redoma para Funko Pop',tg:'Personalizado',sb:'Escolha o tamanho do seu Funko e a imagem do fundo',de:'a partir de',tam:'Escolha o tamanho',red:'Redoma',
      maior:'O mais comum',qual:'Qual \u00e9 o seu Funko?',nome:'Nome do Funko',ph:'Ex.: Batman #01',img:'Imagem do fundo',opc:'(opcional)',envie:'Toque para enviar a imagem',
      dica:'Ela \u00e9 impressa na parede de tr\u00e1s da redoma. Se preferir, mande depois da compra pelo WhatsApp.',
      sobe:'Enviando\u2026',erro:'N\u00e3o consegui enviar esta imagem. Toque para tentar de novo.',troca:'Toque para trocar',sua:'Sua redoma',
      s1:'Redoma de acr\u00edlico cristal com base',s2:'Fundo impresso em UV com a imagem que voc\u00ea escolher',s3:'Medida interna {m}',s4:'Produzida sob encomenda \u00b7 {d} dias \u00fateis',
      falta:'Diga qual \u00e9 o seu Funko para continuar.',cont:'Continuar \u2192',
      fCat:'Categoria',fTam:'Tamanho',fMed:'Medida da redoma',fFunko:'Funko',fImg:'Imagem do fundo',fEnv:'enviada',fAenv:'a enviar pelo WhatsApp',fPrazo:'Prazo de produ\u00e7\u00e3o',fDias:'{d} dias \u00fateis',
      padrao:'Funko Padr\u00e3o',super:'Funko Super',jumbo:'Funko Jumbo',mega:'Funko Mega',
      hPadrao:'Funko de 10 cm (3,75")',hSuper:'Funko de 15 cm (6")',hJumbo:'Funko de 25 cm (10")',hMega:'Funko de 46 cm (18")'},
  en:{tt:'Display case for Funko Pop',tg:'Custom',sb:'Choose your Funko size and the background image',de:'from',tam:'Choose the size',red:'Case',
      maior:'Most common',qual:'Which Funko is yours?',nome:'Funko name',ph:'E.g. Batman #01',img:'Background image',opc:'(optional)',envie:'Tap to upload the image',
      dica:'It is printed on the back wall of the case. If you prefer, send it after checkout on WhatsApp.',
      sobe:'Uploading\u2026',erro:'This image could not be sent. Tap to try again.',troca:'Tap to change',sua:'Your display case',
      s1:'Crystal acrylic case with base',s2:'UV-printed background with the image you choose',s3:'Inner size {m}',s4:'Made to order \u00b7 {d} business days',
      falta:'Tell us which Funko is yours to continue.',cont:'Continue \u2192',
      fCat:'Category',fTam:'Size',fMed:'Case size',fFunko:'Funko',fImg:'Background image',fEnv:'sent',fAenv:'to be sent on WhatsApp',fPrazo:'Production time',fDias:'{d} business days',
      padrao:'Standard Funko',super:'Super Funko',jumbo:'Jumbo Funko',mega:'Mega Funko',
      hPadrao:'10 cm Funko (3.75")',hSuper:'15 cm Funko (6")',hJumbo:'25 cm Funko (10")',hMega:'46 cm Funko (18")'},
  es:{tt:'Vitrina para Funko Pop',tg:'Personalizado',sb:'Elige el tama\u00f1o de tu Funko y la imagen del fondo',de:'desde',tam:'Elige el tama\u00f1o',red:'Vitrina',
      maior:'El m\u00e1s com\u00fan',qual:'\u00bfCu\u00e1l es tu Funko?',nome:'Nombre del Funko',ph:'Ej.: Batman #01',img:'Imagen del fondo',opc:'(opcional)',envie:'Toca para enviar la imagen',
      dica:'Se imprime en la pared trasera de la vitrina. Si prefieres, env\u00edala despu\u00e9s de la compra por WhatsApp.',
      sobe:'Enviando\u2026',erro:'No se pudo enviar esta imagen. Toca para intentarlo de nuevo.',troca:'Toca para cambiar',sua:'Tu vitrina',
      s1:'Vitrina de acr\u00edlico cristal con base',s2:'Fondo impreso en UV con la imagen que elijas',s3:'Medida interna {m}',s4:'Hecha por encargo \u00b7 {d} d\u00edas h\u00e1biles',
      falta:'Dinos cu\u00e1l es tu Funko para continuar.',cont:'Continuar \u2192',
      fCat:'Categor\u00eda',fTam:'Tama\u00f1o',fMed:'Medida de la vitrina',fFunko:'Funko',fImg:'Imagen del fondo',fEnv:'enviada',fAenv:'a enviar por WhatsApp',fPrazo:'Plazo de producci\u00f3n',fDias:'{d} d\u00edas h\u00e1biles',
      padrao:'Funko Est\u00e1ndar',super:'Funko Super',jumbo:'Funko Jumbo',mega:'Funko Mega',
      hPadrao:'Funko de 10 cm (3,75")',hSuper:'Funko de 15 cm (6")',hJumbo:'Funko de 25 cm (10")',hMega:'Funko de 46 cm (18")'},
  fr:{tt:'Vitrine pour Funko Pop',tg:'Personnalis\u00e9',sb:'Choisissez la taille de votre Funko et l\u2019image de fond',de:'\u00e0 partir de',tam:'Choisissez la taille',red:'Vitrine',
      maior:'Le plus courant',qual:'Quel est votre Funko\u00a0?',nome:'Nom du Funko',ph:'Ex.\u00a0: Batman #01',img:'Image de fond',opc:'(facultatif)',envie:'Touchez pour envoyer l\u2019image',
      dica:'Elle est imprim\u00e9e sur la paroi arri\u00e8re de la vitrine. Si vous pr\u00e9f\u00e9rez, envoyez-la apr\u00e8s l\u2019achat sur WhatsApp.',
      sobe:'Envoi\u2026',erro:'Cette image n\u2019a pas pu \u00eatre envoy\u00e9e. Touchez pour r\u00e9essayer.',troca:'Touchez pour changer',sua:'Votre vitrine',
      s1:'Vitrine en acrylique cristal avec socle',s2:'Fond imprim\u00e9 UV avec l\u2019image de votre choix',s3:'Dimensions int\u00e9rieures {m}',s4:'Fabriqu\u00e9e sur commande \u00b7 {d} jours ouvr\u00e9s',
      falta:'Indiquez quel est votre Funko pour continuer.',cont:'Continuer \u2192',
      fCat:'Cat\u00e9gorie',fTam:'Taille',fMed:'Taille de la vitrine',fFunko:'Funko',fImg:'Image de fond',fEnv:'envoy\u00e9e',fAenv:'\u00e0 envoyer sur WhatsApp',fPrazo:'D\u00e9lai de fabrication',fDias:'{d} jours ouvr\u00e9s',
      padrao:'Funko Standard',super:'Funko Super',jumbo:'Funko Jumbo',mega:'Funko Mega',
      hPadrao:'Funko de 10 cm (3,75")',hSuper:'Funko de 15 cm (6")',hJumbo:'Funko de 25 cm (10")',hMega:'Funko de 46 cm (18")'}
};
function _fkT(k,m){ var L=_FK_T[_abLang()]||_FK_T.pt; var v=(L[k]!=null)?L[k]:_FK_T.pt[k]; return String(v==null?'':v).replace('{d}',_FK_PRAZO).replace('{m}',m||''); }
/* os tamanhos a venda nesta regiao, do menor preco ao maior (o fp_addons ja
   trocou o preco pelo euro na Europa e tirou o que nao tem euro) */
function _fkItens(){
  var out=[];
  try{
    var c=REDOMA_FK||{};
    Object.keys(c).forEach(function(cat){
      ((c[cat]||{}).itens||[]).forEach(function(it){ if(it&&Number(it.p)>0) out.push(Object.assign({},it,{_cat:cat})); });
    });
  }catch(e){}
  out.sort(function(a,b){ return Number(a.p)-Number(b.p); });
  return out;
}
function _fkDisponivel(){ try{ return _fkItens().length>0; }catch(e){ return false; } }
/* o tamanho sai do nome do produto no painel: "...Padrao", "...Super", "...Jumbo", "...Mega" */
function _fkTam(it){ var n=String((it&&it.n)||''); if(/padr|standard|est[a\u00e1]ndar/i.test(n)) return 'padrao'; if(/super/i.test(n)) return 'super'; if(/jumbo/i.test(n)) return 'jumbo'; if(/mega/i.test(n)) return 'mega'; return ''; }
function _fkNomeTam(it){ var t=_fkTam(it); return t?_fkT(t):String((it&&it.n)||''); }
function _fkAjuda(it){ var t=_fkTam(it); return t?_fkT('h'+t.charAt(0).toUpperCase()+t.slice(1)):''; }
function _fkCss(){
  if(document.getElementById('fkCss')) return;
  _abCss();
  var st=document.createElement('style'); st.id='fkCss';
  st.textContent=
   '.fk-sz{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}'
  +'.fk-sz .o{border:1px solid #333;border-radius:8px;background:#0d0d0d;padding:11px 12px;cursor:pointer;min-width:0;position:relative}'
  +'.fk-sz .o.sel{border-color:var(--orange);background:rgba(232,96,10,.07)}'
  +".fk-sz .o .e{font-family:'Barlow Condensed',sans-serif;font-size:17px;font-weight:700;color:#fff;letter-spacing:.5px;line-height:1.1}"
  +'.fk-sz .o.sel .e{color:var(--orange)}'
  +'.fk-sz .o .a{font-size:10.5px;color:var(--t3);margin-top:3px;line-height:1.3}'
  +'.fk-sz .o .m{font-size:10.5px;color:var(--t2);margin-top:3px;line-height:1.3}'
  +".fk-sz .o .p{font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;color:#fff;margin-top:6px}"
  +'.fk-sz .o.g{grid-column:1/-1;padding:16px 14px;display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:12px;border-color:rgba(232,96,10,.55);background:linear-gradient(120deg,rgba(232,96,10,.12),rgba(232,96,10,.02) 60%),#0d0d0d}'
  +'.fk-sz .o.g.sel{background:linear-gradient(120deg,rgba(232,96,10,.2),rgba(232,96,10,.05) 60%),#0d0d0d}'
  +'.fk-sz .o.g .e{font-size:26px;letter-spacing:.8px}'
  +'.fk-sz .o.g .a{font-size:12px}'
  +'.fk-sz .o.g .m{font-size:12px}'
  +'.fk-sz .o.g .p{grid-column:2;grid-row:1/span 3;font-size:26px;margin:0;color:var(--orange);text-align:right}'
  +".fk-sz .o.g .tg{position:absolute;top:-9px;left:12px;background:var(--orange);color:#fff;font-family:'Barlow Condensed',sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:2px 8px;border-radius:4px}"
  +'.fk-sz.lista{grid-template-columns:1fr}'
  +'.fk-sz.lista .o:not(.g){display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:10px;padding:10px 12px}'
  +'.fk-sz.lista .o:not(.g) .p{grid-column:2;grid-row:1/span 3;margin:0;font-size:17px}'
  +'@media (max-width:420px){.fk-sz:not(.lista) .o:not(.g) .m{display:none}}'
  +".fk-img{position:relative;aspect-ratio:16/9;border:1px dashed #4a4a4a;border-radius:8px;background:#0d0d0d center/cover no-repeat;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--t2);font-family:'Barlow Condensed',sans-serif;font-size:12.5px;letter-spacing:1px;text-transform:uppercase;cursor:pointer;text-align:center;overflow:hidden}"
  +'.fk-img svg{width:34px;height:auto;opacity:.85}'
  +'.fk-img.ok{border-style:solid;border-color:var(--orange);color:#fff;justify-content:flex-end;padding-bottom:0;text-shadow:0 1px 3px #000}'
  +'.fk-img.sobe{border-style:solid;border-color:#666}'
  +'.fk-img.erro{border-color:#a5442a}'
  +'.fk-img .st{position:absolute;left:0;right:0;bottom:0;padding:6px 4px;background:rgba(0,0,0,.65);font-size:11px;letter-spacing:.5px}';
  (document.head||document.documentElement).appendChild(st);
}
/* o cartao, dentro da grade dos outros (abaixo da miniatura abstrata) */
function _fkCard(box){
  var cards=box?box.querySelector('.sm-cards'):null; if(!cards) return;
  var c=document.getElementById('smCardFk');
  if(!_fkDisponivel()){ if(c)c.style.display='none'; return; }
  _fkCss();
  var its=_fkItens(), min=its.length?Number(its[0].p):0;
  var _fi=null; for(var _q=0;_q<its.length&&!_fi;_q++){ if(its[_q].fotos&&its[_q].fotos.length) _fi=its[_q].fotos[0]; }
  var h=(_fi?'<div class="ph"><img src="'+_abEsc(_fotoUrl(_fi))+'" alt="" loading="lazy" decoding="async"></div>':'<div class="ic">\ud83c\udf81</div>')
    +'<div class="tx"><div class="tt">'+_abEsc(_fkT('tt'))+' <span style="color:var(--orange);font-size:11px;letter-spacing:1.5px;">('+_abEsc(_fkT('tg'))+')</span></div><div class="sb">'+_abEsc(_fkT('sb'))+'</div></div>'
    +'<div class="pr">'+_abEsc(_fkT('de'))+'<b>'+_abEsc(_brl(min))+'</b></div><div class="ar">\u203a</div>';
  if(!c){
    c=document.createElement('div'); c.id='smCardFk'; c.className='ab-card';
    c.setAttribute('onclick',"_smModo('fk')");
    cards.appendChild(c);
  }
  if(c.getAttribute('data-h')!==h){ c.innerHTML=h; c.setAttribute('data-h',h); }
  c.style.display='';
}
/* ---- o formulario ---- */
var _FK_IMG='<svg viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="42" height="30" rx="3"/><path d="M3 29l12-11 9 8 7-6 14 12"/><circle cx="33" cy="14" r="3"/></svg>';
function _fkMostra(on){
  var f=document.getElementById('fkForm');
  if(!on){ if(f)f.style.display='none'; _fkPalco(); return; }
  var sec=document.getElementById('miniInclusoAISection');
  var grid=document.getElementById('inclusoBrands');
  if(!f){
    if(!sec||!grid) return;
    _fkCss();
    f=document.createElement('div'); f.id='fkForm'; f.className='ab-form';
    sec.insertBefore(f,grid.nextSibling);
  }
  _fkDesenha();
  f.style.display='';
  _fkPalco();
}
function _fkDesenha(){
  var f=document.getElementById('fkForm'); if(!f) return;
  var its=_fkItens();
  if(_FK.sel==null||!its.some(function(x){ return String(x.id)===String(_FK.sel); })) _FK.sel=its.length?its[0].id:null;
  /* o Padrao (o mais barato) e' o botao grande, de ponta a ponta; os outros vem menores */
  var sz=its.map(function(it,k){
    var on=String(it.id)===String(_FK.sel), md=_abMedida(it), g=(k===0&&its.length>1), aj=_fkAjuda(it);
    return '<div class="o'+(g?' g':'')+(on?' sel':'')+'" data-fk-sz="'+_abEsc(it.id)+'" onclick="_fkTamanho(this.getAttribute(\'data-fk-sz\'))">'
      +(g?'<span class="tg">'+_abEsc(_fkT('maior'))+'</span>':'')
      +'<div class="e">'+_abEsc(_fkNomeTam(it))+'</div>'
      +(aj?'<div class="a">'+_abEsc(aj)+'</div>':'')
      +(md?'<div class="m">'+_abEsc(_fkT('red'))+' '+_abEsc(md)+'</div>':'')
      +'<div class="p">'+_abEsc(_brl(it.p))+'</div></div>';
  }).join('');
  f.innerHTML=
     '<div class="h">'+_abEsc(_fkT('tam'))+'</div><div class="fk-sz'+(_FK_ROT==='B'?' lista':'')+'">'+sz+'</div>'
    +'<div class="h">'+_abEsc(_fkT('qual'))+'</div>'
    +'<div class="ab-fl"><div class="full"><label for="fkNome">'+_abEsc(_fkT('nome'))+'</label><input id="fkNome" maxlength="80" autocomplete="off" placeholder="'+_abEsc(_fkT('ph'))+'"></div></div>'
    +'<div class="h">'+_abEsc(_fkT('img'))+' <small>'+_abEsc(_fkT('opc'))+'</small></div>'
    +'<div class="fk-img" id="fkImg" onclick="_fkFoto()"></div>'
    +'<input type="file" id="fkArq" accept="image/*" style="display:none" onchange="_fkArquivo(this)">'
    +'<div class="ab-hint">'+_abEsc(_fkT('dica'))+'</div>'
    +'<div class="ab-price"><div class="l">'+_abEsc(_fkT('sua'))+'</div><div class="v" id="fkPreco"></div></div>'
    +'<div class="ab-specs"><div>'+_abEsc(_fkT('s1'))+'</div><div>'+_abEsc(_fkT('s2'))+'</div><div id="fkS3"></div><div>'+_abEsc(_fkT('s4'))+'</div></div>'
    +'<div class="ab-msg" id="fkMsg" style="display:none"></div>'
    +'<button type="button" class="ab-btn" id="fkBtn" onclick="_fkConfirma()">'+_abEsc(_fkT('cont'))+'</button>';
  var el=document.getElementById('fkNome');
  if(el){ el.value=_FK.nome||''; el.addEventListener('input',function(){ _FK.nome=el.value; _fkEstado(); }); }
  _fkPintaImg();
  _fkEstado();
}
/* fotos do tamanho escolhido na caixa da esquerda (a galeria da abstrata) */
function _fkFotosPalco(){
  var it=_fkItemSel()||_fkItens()[0];
  if(!it||!it.fotos||!it.fotos.length) return [];
  return it.fotos.map(function(f){ return {url:_fotoUrl(f), legenda:String(it.n||''), ab:true}; });
}
function _fkPalco(){ try{ if(typeof _galMiniAplica==='function') _galMiniAplica(); }catch(e){}
  try{ if(typeof _fpUrlSync==='function' && (_fkNaTela()||_FK_URL_POS)) _fpUrlSync(); }catch(e){} }
var _FK_URL_POS=false;
var _FK_SLUG='redoma-para-funko-pop';
function _fkNaTela(){
  try{ var f=document.getElementById('fkForm'); return !!(S&&S.smModo==='fk'&&_ehRedoma()&&f&&f.style.display!=='none'&&f.getClientRects().length); }catch(e){ return false; }
}
function _fkItemSel(){ var its=_fkItens(); for(var i=0;i<its.length;i++){ if(String(its[i].id)===String(_FK.sel)) return its[i]; } return null; }
function _fkTamanho(id){
  _FK.sel=id;
  document.querySelectorAll('#fkForm [data-fk-sz]').forEach(function(o){ o.classList.toggle('sel',String(o.getAttribute('data-fk-sz'))===String(id)); });
  _fkEstado();
  _fkPalco();
}
function _fkCompleto(){ return !!(String(_FK.nome||'').trim()&&_fkItemSel()); }
function _fkEstado(){
  var it=_fkItemSel(), pv=document.getElementById('fkPreco');
  if(pv) pv.textContent=it?_brl(it.p):'';
  var s3=document.getElementById('fkS3'); if(s3){ var md=it?_abMedida(it):''; s3.textContent=md?_fkT('s3',md):''; s3.style.display=md?'':'none'; }
  var b=document.getElementById('fkBtn'); if(b) b.disabled=!_fkCompleto();
  var m=document.getElementById('fkMsg'); if(m&&_fkCompleto()) m.style.display='none';
}
function _fkConfirma(){
  var it=_fkItemSel();
  if(!_fkCompleto()){
    var m=document.getElementById('fkMsg'); if(m){ m.textContent=_fkT('falta'); m.style.display=''; }
    return;
  }
  if(!_FK.tok) _FK.tok='fk'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  var x=_FK.img; if(x) x.tok=_FK.tok;
  var prod=Object.assign({},it);
  delete prod._cat;
  prod.fk={nome:String(_FK.nome).trim().slice(0,80),img:(x&&x.chave)?x.chave:'',tok:_FK.tok,tam:_fkNomeTam(it)};
  if(!(prod.fotos&&prod.fotos.length)&&x&&x.prev) prod.fotos=[x.prev];
  S.incBrandSel=it._cat;
  _abreProdutoIncluso(prod,it._cat,-1);
}
/* ---- a imagem do fundo: sobe assim que o cliente escolhe ---- */
function _fkFoto(){ var a=document.getElementById('fkArq'); if(a){ a.value=''; a.click(); } }
function _fkPintaImg(){
  var el=document.getElementById('fkImg'); if(!el) return;
  var x=_FK.img||null;
  el.classList.remove('ok','sobe','erro');
  if(!x){ el.style.backgroundImage=''; el.innerHTML=_FK_IMG+'<span>'+_abEsc(_fkT('envie'))+'</span>'; return; }
  el.style.backgroundImage='url("'+x.prev+'")';
  if(x.erro){ el.classList.add('erro'); el.innerHTML='<span class="st">'+_abEsc(_fkT('erro'))+'</span>'; return; }
  if(!x.chave){ el.classList.add('sobe'); el.innerHTML='<span class="st">'+_abEsc(_fkT('sobe'))+'</span>'; return; }
  el.classList.add('ok'); el.innerHTML='<span class="st">'+_abEsc(_fkT('img'))+' \u2713 \u00b7 '+_abEsc(_fkT('troca'))+'</span>';
}
function _fkArquivo(inp){
  var f=inp&&inp.files&&inp.files[0]; if(!f) return;
  if(String(f.type||'').indexOf('image/')!==0) return;
  var rd=new FileReader();
  rd.onload=function(ev){
    var src=ev.target.result;
    /* a imagem vai impressa: sobe em ate 2400 px, que da para a parede de tras
       de qualquer tamanho; a previa da tela e' menor */
    _smImgReduz(src,2400,0.9,function(orig){
      _smImgReduz(src,480,0.8,function(prev){
        var x={prev:prev,chave:'',erro:false,n:(Date.now())};
        _FK.img=x; _fkPintaImg();
        _subirImagemItem(orig,function(chave){
          if(_FK.img&&_FK.img!==x) return;   /* o cliente ja trocou esta imagem (zerada pelo carrinho nao conta: a chave ainda vai para o item) */
          if(!chave){ x.erro=true; _fkPintaImg(); return; }
          x.chave=chave; _fkPintaImg();
          _fkChaveChegou(chave,x.tok||_FK.tok);
        });
      });
    });
  };
  rd.readAsDataURL(f);
}
/* a imagem terminou de subir depois que o cliente ja seguiu: a chave entra no
   produto aberto e no item do carrinho (o mesmo pedido, pelo tok -- o tok vem
   guardado na propria imagem, porque o formulario ja pode ter sido zerado) */
function _fkChaveChegou(chave,tok){
  try{
    if(!tok) return;
    var p=S.incProduto;
    if(p&&p.fk&&p.fk.tok===tok) p.fk.img=chave;
    var mudou=false;
    (window.CART||[]).forEach(function(i){
      var a=i&&i.cfg&&i.cfg.redoma_fk;
      if(a&&a.tok===tok){ a.img=chave; mudou=true; }
    });
    if(mudou&&typeof _cartSave==='function') _cartSave();
  }catch(e){}
}
/* depois que um item entra no carrinho, o proximo comeca do zero (outro Funko) */
function _fkNovo(){ _FK={sel:_FK.sel,nome:'',img:null,tok:''}; var f=document.getElementById('fkForm'); if(f&&f.style.display!=='none') _fkDesenha(); }
/* ---- a ficha e o item do carrinho ---- */
function _fkFicha(it,b){
  var a=it.fk||{};
  return '<div style="display:flex;flex-direction:column;gap:7px;">'
    +_linProd(_abEsc(_fkT('fCat')),_abEsc(b))
    +_linProd(_abEsc(_fkT('fTam')),_abEsc(a.tam||_fkNomeTam(it)))
    +(_abMedida(it)?_linProd(_abEsc(_fkT('fMed')),_abEsc(_abMedida(it))):'')
    +_linProd(_abEsc(_fkT('fFunko')),'<span style="color:#fff;">'+_abEsc(a.nome)+'</span>')
    +_linProd(_abEsc(_fkT('fImg')),'<span style="color:'+(a.img?'#7bd67b':'rgba(255,255,255,.6)')+';">'+_abEsc(a.img?_fkT('fEnv'):_fkT('fAenv'))+'</span>')
    +_linProd(_abEsc(_fkT('fPrazo')),_abEsc(_fkT('fDias')))
    +'</div>'
    +(it.desc?('<div style="margin-top:14px;color:rgba(255,255,255,.62);font-size:12.5px;line-height:1.75;white-space:pre-line;">'+_escTxt(it.desc)+'</div>'):'');
}
/* o pedido chega em portugues para a producao, como o resto */
function _fkLinhas(r){
  var a=r.fk||{};
  return [
    'Redoma para Funko Pop \u00b7 '+(a.tam||_fkNomeTam(r))+(_abMedida(r)?(' \u00b7 redoma '+_abMedida(r)):''),
    'Funko: '+a.nome,
    a.img?'Imagem do fundo: enviada pelo cliente (impress\u00e3o UV)':'Imagem do fundo: a enviar pelo cliente (WhatsApp)',
    'Produ\u00e7\u00e3o em '+_FK_PRAZO+' dias \u00fateis'
  ];
}

/* =============== VER FOTOS DO PRODUTO (celular, 12/12/2026) ===============
   No celular as fotos ficam ACIMA dos menus das redomas; quando o cliente toca
   num menu (Redoma pronta, Personalize, Miniatura abstrata, Funko Pop) o
   formulario abre abaixo e as fotos saem da tela sem ele perceber. Este botao
   estreito, na largura dos menus, aparece so depois do toque (ou do link
   direto) e rola a tela ate a galeria. No computador nao existe (CSS). */
var _VF_T={pt:'Ver fotos do produto',en:'See product photos',es:'Ver fotos del producto',fr:'Voir les photos du produit'};
function _vfCss(){
  if(document.getElementById('vfCss')) return;
  var st=document.createElement('style'); st.id='vfCss';
  st.textContent=
   ".vf-btn{display:none;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin:10px 0 2px;padding:9px 12px;border-radius:8px;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:12.5px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border:1px solid var(--orange);background:var(--orange);color:#fff;-webkit-tap-highlight-color:transparent}"
  +'.vf-btn svg{width:14px;height:14px;flex:none}'
  +'.vf-btn:active{filter:brightness(.92)}'
  +'@media (max-width:720px){.vf-btn.on{display:flex}}';
  (document.head||document.documentElement).appendChild(st);
}
function _vfBotao(box){
  var cards=box?box.querySelector('.sm-cards'):null; if(!cards) return;
  _vfCss();
  var b=document.getElementById('vfBtn');
  if(!b){
    b=document.createElement('div'); b.id='vfBtn'; b.className='vf-btn'; b.setAttribute('role','button');
    b.setAttribute('onclick','_vfIr()');
    cards.parentNode.insertBefore(b,cards.nextSibling);
  }
  var l='pt'; try{ l=_abLang(); }catch(e){}
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span>'+_abEsc(_VF_T[l]||_VF_T.pt)+'</span>';
}
/* aparece quando o cliente escolhe um menu (toque ou link direto); a montagem
   silenciosa da tela nao mexe nele */
function _vfMostra(on){ var b=document.getElementById('vfBtn'); if(b) b.classList.toggle('on',!!on); }
function _vfIr(){
  try{
    var alvo=document.getElementById('miniStep1HeroImg'); if(!alvo) return;
    var h=document.querySelector('header'); var off=(h?h.getBoundingClientRect().height:0)+8;
    var y=alvo.getBoundingClientRect().top+(window.pageYOffset||0)-off;
    window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
  }catch(e){}
}

/* =============== REDOMA SOB MEDIDA ===============
   O cliente escolhe "Personalize" na tela das redomas, digita largura x
   profundidade x altura (medida interna do vao, em cm), e o preco aparece na
   hora. QUEM CALCULA E' O SERVIDOR: a cada medida valida o site pergunta ao
   /redoma-preco e mostra o que ele responder. Nenhum preco de chapa, nenhuma
   margem, nenhuma formula mora aqui -- e o numero mostrado e' exatamente o
   que o servidor vai cobrar no pedido (ele recalcula la, pela medida).

   De onde vem o que aparece:
     . se o Personalize existe, e os limites (8 a 60 cm): do /catalogo
       (redoma_sm), que o painel controla
     . o preco e a caixa de envio: do /redoma-preco, a cada medida
     . as fotos do carrossel: as mesmas do carrossel "Redomas" do painel
       (chaves galred_N), que ja vestem a tela das redomas
     . o desenho em escala: feito aqui, em SVG, a partir da medida

   A redoma sob medida depois segue a MESMA estrada da redoma pronta: vira
   S.incProduto, abre a ficha do produto, entra no carrinho com cfg.redoma_sm,
   e o frete e o servidor a reconhecem por esse campo. */
var REDOMA_SM=null;
var _SM={ultimo:null,timer:null,pedido:0,imp:false,img:null,imgPrev:null,imgNome:''};

function _smRegiao(){ try{ return (window.FP&&FP.region)||'BR'; }catch(e){ return 'BR'; } }
function _smMoeda(){ return _smRegiao()==='EU'?'EUR':'BRL'; }
/* existe Personalize para esta regiao? (Europa so com os numeros em euro) */
function _smDisponivel(){
  try{
    if(!REDOMA_SM||!REDOMA_SM.ativo) return false;
    return _smRegiao()==='EU' ? !!REDOMA_SM.eur : !!REDOMA_SM.brl;
  }catch(e){ return false; }
}
function _smSubtitulo(){
  return _smDisponivel()
    ? 'Prontas ou sob medida \u2014 escolha e veja o pre\u00e7o na hora'
    : 'Produtos prontos \u2014 escolha a linha e depois o modelo';
}
function _smLim(){
  var mn=(REDOMA_SM&&Number(REDOMA_SM.min)>0)?Number(REDOMA_SM.min):8;
  var mx=(REDOMA_SM&&Number(REDOMA_SM.max)>0)?Number(REDOMA_SM.max):60;
  return {min:mn,max:mx};
}

/* ---- os dois cartoes, acima da grade de linhas ---- */
function _smEscolha(grid){
  var sec=document.getElementById('miniInclusoAISection'); if(!sec||!grid) return;
  var box=document.getElementById('smEscolha');
  var ehR=false; try{ ehR=_ehRedoma(); }catch(e){}
  if(!ehR||(!_smDisponivel()&&!_abDisponivel()&&!_fkDisponivel())){
    /* sem Personalize nesta regiao: a tela volta a ser exatamente a de hoje,
       inclusive se o cliente estava no formulario quando trocou de regiao */
    if(box)box.style.display='none';
    _smMostra(false);
    try{ _abMostra(false); }catch(e){}
    if(S.incProduto&&S.incProduto.sm){ S.incProduto=null; try{ calcPrice(); }catch(e){} }
    S.smModo='pronta';
    var rot0=sec.querySelector(':scope > .sec-sub'); if(rot0)rot0.style.display='';
    grid.style.display='';
    /* sem Personalize (Europa): a linha unica tambem abre direto */
    if(ehR || (typeof _ehPronto==='function' && _ehPronto())) _smLinhaUnica();
    return;
  }
  if(!box){
    _smCss();
    box=document.createElement('div'); box.id='smEscolha';
    box.innerHTML=
      '<div class="sec-sub" style="margin-bottom:8px;">Como voc\u00ea quer sua redoma?</div>'
      +'<div class="sm-cards">'
        +'<div class="sm-card" id="smCardPronta" onclick="_smModo(\'pronta\')">'
          +'<div class="ic">\ud83c\udfc1</div><div class="tt">Redoma pronta</div>'
          +'<div class="sb">Modelos da linha, prontos para o seu item</div></div>'
        +'<div class="sm-card" id="smCardSm" onclick="_smModo(\'sm\')">'
          +'<span class="tag">Sob medida</span>'
          +'<div class="ic">\ud83d\udcd0</div><div class="tt">Personalize</div>'
          +'<div class="sb">Voc\u00ea informa a medida, o pre\u00e7o sai na hora</div></div>'
      +'</div>';
    sec.insertBefore(box,grid);
  }
  box.style.display='';
  /* miniatura abstrata (02/12/2026): o terceiro cartao, e o Personalize so
     onde ele existe -- sem ele, a Redoma pronta ocupa a linha inteira */
  var _smOk=_smDisponivel(), _cS=document.getElementById('smCardSm'), _cP=document.getElementById('smCardPronta');
  if(_cS)_cS.style.display=_smOk?'':'none';
  if(_cP)_cP.style.gridColumn=_smOk?'':'1/-1';
  _abCard(box);
  _fkCard(box);
  _vfBotao(box);
  if(S.smModo==='sm'&&!_smOk) S.smModo='pronta';
  if(S.smModo==='ab'&&!_abDisponivel()) S.smModo='pronta';
  if(S.smModo==='fk'&&!_fkDisponivel()) S.smModo='pronta';
  if(!S.smModo) S.smModo='pronta';
  _smModo(S.smModo,true);
}
/* UMA linha so: escolher a linha e' um clique sem escolha. Ela entra sozinha
   e os produtos aparecem logo abaixo. Vale com o Personalize (Brasil) e sem
   ele (Europa enquanto o euro nao estiver no painel). Com duas ou mais linhas
   a grade volta, porque ai a escolha existe. */
function _smLinhaUnica(){
  try{
    var sec=document.getElementById('miniInclusoAISection');
    var rot=sec?sec.querySelector(':scope > .sec-sub'):null;
    var grid=document.getElementById('inclusoBrands');
    var wrap=document.getElementById('inclusoModelsWrap');
    var _ls=Object.keys(_catFonte()||{});
    if(_ls.length!==1) return false;
    if(rot)rot.style.display='none';
    if(grid)grid.style.display='none';
    if(S.incBrandSel!==_ls[0]||!(wrap&&wrap.style.display!=='none')) selInclusoBrand(_ls[0]);
    /* o index.html leva a lista de modelos para DENTRO da grade, logo abaixo
       do cartao escolhido -- e a grade esta escondida. Tiro a lista de la e
       desmarco o cartao, senao o mesmo script a devolve no redimensionamento */
    if(grid&&wrap&&grid.contains(wrap)) grid.parentNode.insertBefore(wrap,grid.nextSibling);
    if(grid) grid.querySelectorAll('.bcard.sel').forEach(function(c){ c.classList.remove('sel'); });
    if(wrap) wrap.style.gridColumn='';
    return true;
  }catch(e){ return false; }
}
/* o texto escrito dentro do desenho (e da foto da ficha) no idioma da tela */
function _smTxtImg(){
  var l='pt'; try{ l=(window.FP&&FP.lang)||'pt'; }catch(e){}
  return ({pt:'SUA IMAGEM',en:'YOUR IMAGE',es:'TU IMAGEN',fr:'VOTRE IMAGE'})[l]||'SUA IMAGEM';
}
function _smModo(m,silencioso){
  S.smModo=(m==='sm'||m==='ab'||m==='fk')?m:'pronta';
  if(!silencioso) _vfMostra(true);   /* celular: botao "ver fotos do produto" */
  /* 14/12/2026 (pedido do Rodolfo): com o PERSONALIZE escolhido, os cartoes da
     Miniatura abstrata e do Funko Pop somem; em qualquer outro modo voltam
     (cada um conforme tiver produto no catalogo) */
  try{
    var _bx=document.getElementById('smEscolha');
    if(S.smModo==='sm'){ ['smCardAb','smCardFk'].forEach(function(id){ var c=document.getElementById(id); if(c) c.style.display='none'; }); }
    else if(_bx){ _abCard(_bx); _fkCard(_bx); }
  }catch(e){}
  var a=document.getElementById('smCardPronta'), b=document.getElementById('smCardSm');
  if(a)a.classList.toggle('sel',S.smModo==='pronta');
  if(b)b.classList.toggle('sel',S.smModo==='sm');
  var _cA=document.getElementById('smCardAb'); if(_cA)_cA.classList.toggle('sel',S.smModo==='ab');
  var _cF=document.getElementById('smCardFk'); if(_cF)_cF.classList.toggle('sel',S.smModo==='fk');
  var sec=document.getElementById('miniInclusoAISection');
  var rot=sec?sec.querySelector(':scope > .sec-sub'):null;   /* "Escolha a linha" */
  var grid=document.getElementById('inclusoBrands');
  var wrap=document.getElementById('inclusoModelsWrap');
  if(S.smModo==='ab'){
    if(rot)rot.style.display='none';
    if(grid)grid.style.display='none';
    if(wrap)wrap.style.display='none';
    _smMostra(false);
    _fkMostra(false);
    _abMostra(true);
    if(S.incProduto&&(S.incProduto.sm||S.incProduto.fk)){ S.incProduto=null; try{ calcPrice(); }catch(e){} }
    return;
  }
  if(S.smModo==='fk'){
    if(rot)rot.style.display='none';
    if(grid)grid.style.display='none';
    if(wrap)wrap.style.display='none';
    _smMostra(false);
    _abMostra(false);
    _fkMostra(true);
    if(S.incProduto&&(S.incProduto.sm||S.incProduto.ab)){ S.incProduto=null; try{ calcPrice(); }catch(e){} }
    return;
  }
  if(S.smModo==='sm'){
    if(rot)rot.style.display='none';
    if(grid)grid.style.display='none';
    if(wrap)wrap.style.display='none';
    _abMostra(false);
    _fkMostra(false);
    if(S.incProduto&&(S.incProduto.ab||S.incProduto.fk)){ S.incProduto=null; try{ calcPrice(); }catch(e){} }
    _smMostra(true);
    if(!silencioso){
      var l=document.getElementById('smL');
      if(l){ try{ l.focus({preventScroll:true}); }catch(e){} }
    }
  }else{
    if(rot)rot.style.display='';
    if(grid)grid.style.display='';
    _smMostra(false);
    /* UMA linha so: escolher a linha e' um clique sem escolha. Ela entra
       sozinha e os produtos aparecem logo abaixo dos cartoes. Com duas ou
       mais linhas a grade volta, porque ai a escolha existe. */
    _smLinhaUnica();
    _abMostra(false);
    _fkMostra(false);
    /* saiu do sob medida com uma redoma sob medida escolhida: solta */
    if(S.incProduto&&(S.incProduto.sm||S.incProduto.ab||S.incProduto.fk)){ S.incProduto=null; try{ calcPrice(); }catch(e){} }
  }
}

/* ---- o formulario ---- */
function _smMostra(on){
  var f=document.getElementById('smForm');
  if(!on){ if(f)f.style.display='none'; return; }
  if(!f){
    var sec=document.getElementById('miniInclusoAISection');
    var grid=document.getElementById('inclusoBrands');
    if(!sec||!grid) return;
    f=document.createElement('div'); f.id='smForm'; f.className='sm-form';
    var L=_smLim();
    f.innerHTML=
      '<div class="h">Qual a medida da sua redoma?</div>'
      +'<div class="sm-fields">'
        +_smCampo('smL','Largura')+_smCampo('smP','Profundidade')+_smCampo('smA','Altura')
      +'</div>'
      +'<div class="sm-hint"><span>Medidas internas do v\u00e3o.</span> <span>De</span> <b id="smMin">'+L.min+'</b> <span>a</span> <b id="smMax">'+L.max+'</b> <span>cm por lado.</span></div>'
      +'<div class="sm-msg" id="smMsg" style="display:none"></div>'
      +'<div class="sm-preview" id="smPrev" style="display:none"></div>'
      +'<div class="sm-opt" id="smOpt" style="display:none">'
        +'<label class="sm-opt-row" for="smImpChk">'
          +'<input type="checkbox" id="smImpChk" onchange="_smImpToggle(this.checked)">'
          +'<span class="sw"></span>'
          +'<span class="tx"><b>Imagem impressa no fundo</b>'
            +'<small><span>Sua foto, logo ou arte em impress\u00e3o UV na parede de tr\u00e1s</span> (<span id="smImpArea"></span>)</small></span>'
          +'<span class="pr" id="smImpPreco"></span>'
        +'</label>'
        +_smImpEnvioHtml()
      +'</div>'
      +'<div class="sm-price" id="smPrecoBox" style="display:none">'
        +'<div class="l">Sua redoma</div><div class="v" id="smPreco"></div></div>'
      +'<div class="sm-specs" id="smSpecs" style="display:none">'
        +'<div>Acr\u00edlico cristal 3 mm</div>'
        +'<div>Base em dois n\u00edveis (black piano + 5 mm)</div>'
        +'<div><span><span>Caixa de envio</span> <span id="smCaixa"></span></span></div>'
        +'<div>Produzida sob medida \u00b7 7 dias \u00fateis</div>'
      +'</div>'
      +'<button type="button" class="sm-btn" id="smBtn" onclick="_smConfirma()" disabled>Continuar \u2192</button>';
    sec.insertBefore(f,grid.nextSibling);
    ['smL','smP','smA'].forEach(function(id){
      var el=document.getElementById(id);
      if(el){ el.addEventListener('input',_smInput); el.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); _smConfirma(); } }); }
    });
  }
  f.style.display='';
  _smInput();
}
function _smCampo(id,rot){
  var L=_smLim();
  return '<div class="sm-f"><label for="'+id+'">'+rot+'</label>'
    +'<div class="in"><input id="'+id+'" type="number" inputmode="numeric" min="'+L.min+'" max="'+L.max+'" step="1" placeholder="\u2013"><span>cm</span></div></div>';
}
function _smLe(){
  var g=function(id){ var e=document.getElementById(id); var v=e?String(e.value||'').trim():''; return v===''?null:Number(v); };
  return {l:g('smL'),p:g('smP'),a:g('smA')};
}
/* valido = tres inteiros dentro do limite. Devolve null se ainda nao da */
function _smValida(m){
  var L=_smLim();
  var v=[m.l,m.p,m.a];
  if(v.some(function(x){ return x==null||!isFinite(x); })) return {ok:false,vazio:true};
  if(v.some(function(x){ return x<L.min||x>L.max; })) return {ok:false,motivo:'limite'};
  if(v.some(function(x){ return Math.round(x)!==x; })) return {ok:false,motivo:'inteiro'};
  return {ok:true};
}
function _smInput(){
  var m=_smLe(), v=_smValida(m);
  var prev=document.getElementById('smPrev'), msg=document.getElementById('smMsg');
  var box=document.getElementById('smPrecoBox'), specs=document.getElementById('smSpecs'), btn=document.getElementById('smBtn');
  _SM.ultimo=null;
  if(btn)btn.disabled=true;
  clearTimeout(_SM.timer);
  if(!v.ok){
    if(prev)prev.style.display='none';
    if(box)box.style.display='none';
    if(specs)specs.style.display='none';
    var _o=document.getElementById('smOpt'); if(_o)_o.style.display='none';
    if(msg){
      if(v.vazio){ msg.style.display='none'; }
      else{ msg.style.display=''; msg.innerHTML=_smMsgTexto(v.motivo); }
    }
    return;
  }
  if(msg)msg.style.display='none';
  if(prev){ prev.style.display=''; prev.innerHTML=_smIso(m.l,m.p,m.a,340,255,_smIsoOp()); }
  if(box){ box.style.display=''; var p=document.getElementById('smPreco'); if(p)p.innerHTML='<span class="calc">Calculando\u2026</span>'; }
  _SM.timer=setTimeout(_smConsulta,350);
}
function _smMsgTexto(motivo){
  var L=_smLim();
  if(motivo==='limite') return '<span>Fora do limite:</span> <span>de</span> '+L.min+' <span>a</span> '+L.max+' <span>cm por lado.</span>';
  if(motivo==='inteiro') return '<span>Use cent\u00edmetros inteiros.</span>';
  if(motivo==='sem_parametros') return '<span>Sob medida ainda n\u00e3o dispon\u00edvel nesta regi\u00e3o.</span>';
  return '<span>N\u00e3o consegui calcular agora. Tente de novo.</span>';
}
function _smConsulta(){
  var m=_smLe(), v=_smValida(m);
  if(!v.ok) return;
  var meu=++_SM.pedido, moeda=_smMoeda();
  var u=API_FUNPARTS+'/redoma-preco?l='+m.l+'&p='+m.p+'&a='+m.a+'&moeda='+moeda;
  fetch(u,{cache:'no-store'}).then(function(r){ return r.json(); }).then(function(d){
    if(meu!==_SM.pedido) return;                 /* o cliente ja digitou outra medida */
    var box=document.getElementById('smPrecoBox'), specs=document.getElementById('smSpecs');
    var btn=document.getElementById('smBtn'), msg=document.getElementById('smMsg'), p=document.getElementById('smPreco');
    if(!d||!d.ok){
      _SM.ultimo=null;
      if(box)box.style.display='none';
      if(specs)specs.style.display='none';
      if(msg){ msg.style.display=''; msg.innerHTML=_smMsgTexto(d&&d.motivo); }
      return;
    }
    _SM.ultimo={l:m.l,p:m.p,a:m.a,preco:Number(d.preco),caixa:d.caixa||null,moeda:d.moeda||moeda,
      impressao:(d.impressao&&Number(d.impressao.preco)>0)?{preco:Number(d.impressao.preco),area_cm2:Number(d.impressao.area_cm2)||0}:null};
    _smPrecoMostra();
    if(box)box.style.display='';
    var cx=document.getElementById('smCaixa');
    if(cx&&d.caixa)cx.textContent=_smFmt(d.caixa.w)+' \u00d7 '+_smFmt(d.caixa.l)+' \u00d7 '+_smFmt(d.caixa.h)+' cm';
    if(specs)specs.style.display='';
    if(btn)btn.disabled=false;
  }).catch(function(){
    if(meu!==_SM.pedido) return;
    var msg=document.getElementById('smMsg');
    if(msg){ msg.style.display=''; msg.innerHTML=_smMsgTexto('erro'); }
  });
}
function _smFmt(n){ n=Number(n)||0; return (Math.round(n*10)/10).toString().replace('.',','); }
function _smMedidaTxt(m){ return m.l+' \u00d7 '+m.p+' \u00d7 '+m.a+' cm'; }

/* ---- a redoma sob medida vira produto e segue a estrada da pronta ---- */
function _smConfirma(){
  var m=_smLe(), u=_SM.ultimo;
  if(!u||u.l!==m.l||u.p!==m.p||u.a!==m.a){ _smInput(); return; }
  var imp=!!(_SM.imp&&u.impressao);
  var fotos=[_smIsoUrl(u.l,u.p,u.a,imp?_smIsoOp():null)];
  try{ _galMiniLista(_GAL_RED_PREFIXO).forEach(function(f){ fotos.push(f.url); }); }catch(e){}
  var total=_smPrecoTotal(u);
  var it={
    id:null, sm:{l:u.l,p:u.p,a:u.a,imp:imp?1:0,imp_preco:imp?u.impressao.preco:0,img:imp?_SM.img:null,imgPrev:imp?_SM.imgPrev:null,imgNome:imp?_SM.imgNome:''},
    n:'Redoma sob medida '+_smMedidaTxt(u)+(imp?' + impress\u00e3o no fundo':''), desc:'',
    larg:u.l, prof:u.p, alt:u.a,
    p:total, p_eur:(u.moeda==='EUR'?total:null),
    cx:u.caixa, fotos:fotos
  };
  S.incBrandSel='Sob medida';
  _abreProdutoIncluso(it,'Sob medida',-1);
}
/* mudou a regiao com o formulario aberto ou com uma sob medida escolhida:
   o preco tem de ser perguntado de novo, na moeda nova */
function _smRegiaoMudou(){
  try{
    var f=document.getElementById('smForm');
    if(f&&f.style.display!=='none'){ _smInput(); }
    var box=document.getElementById('smEscolha');
    if(box){ var grid=document.getElementById('inclusoBrands'); if(grid)_smEscolha(grid); }
    var it=S.incProduto;
    /* miniatura abstrata: o formulario e o preco na moeda nova */
    var _af=document.getElementById('abForm'); if(_af&&_af.style.display!=='none') _abDesenha();
    if(it&&it.ab){ var _n=null; _abItens().forEach(function(x){ if(String(x.id)===String(it.id)) _n=x; });
      if(_n){ it.p=_n.p; it.p_eur=_n.p_eur; } else { S.incProduto=null; S.smModo='ab'; } try{ calcPrice(); }catch(e){} }
    var _ff=document.getElementById('fkForm'); if(_ff&&_ff.style.display!=='none') _fkDesenha();
    if(it&&it.fk){ var _nf=null; _fkItens().forEach(function(x){ if(String(x.id)===String(it.id)) _nf=x; });
      if(_nf){ it.p=_nf.p; it.p_eur=_nf.p_eur; } else { S.incProduto=null; S.smModo='fk'; } try{ calcPrice(); }catch(e){} }
    if(it&&it.sm){
      var moeda=_smMoeda();
      fetch(API_FUNPARTS+'/redoma-preco?l='+it.sm.l+'&p='+it.sm.p+'&a='+it.sm.a+'&moeda='+moeda,{cache:'no-store'})
        .then(function(r){ return r.json(); }).then(function(d){
          if(!S.incProduto||S.incProduto!==it) return;
          var _imp=(it.sm.imp&&d&&d.ok&&d.impressao&&Number(d.impressao.preco)>0)?Number(d.impressao.preco):0;
          if(d&&d.ok&&(!it.sm.imp||_imp>0)){ it.sm.imp_preco=_imp; it.p=Number(d.preco)+_imp; it.p_eur=(d.moeda==='EUR'?it.p:null); }
          else { S.incProduto=null; S.smModo='sm'; }
          try{ calcPrice(); }catch(e){}
        }).catch(function(){});
    }
  }catch(e){}
}

/* (o carrossel que ficava aqui saiu em 23/09/2026 a pedido do Rodolfo: o
   lado esquerdo da tela ja mostra o carrossel "Redomas" do painel) */
/* ---- o desenho em escala ---- */
function _smIso(L,P,A,w,h,op){
  L=Number(L)||1; P=Number(P)||1; A=Number(A)||1;
  /* A ESCALA SAI DA CAIXA QUE O DESENHO OCUPA, nao de um chute.
     Na projecao, um ponto (x,y,z) vai para
        X = cx + (x - y) * 0.866 * s      Y = cy - (x + y) * 0.5 * s - z * s
     O ponto mais alto e' o canto do fundo do topo (x+y = L+P, z = A). O mais
     baixo e' o canto da frente do pedestal (x+y = -2b, z = -2t), e ainda ha a
     cota escrita embaixo dele. Nas laterais, as cotas com o texto. Com isso a
     escala e' a maior que faz tudo caber com folga, e o centro e' o centro
     dessa caixa. Numa 17x17x22 o topo saia pelo alto e a cota pelo pe. */
  var b=1.5, t=0.9;
  var padX=56, padTopo=14, padPe=30;                     /* px: textos das cotas */
  var alturaU=0.5*(L+P+2*b)+A+2*t;                       /* em unidades de s */
  var esqU=-(b+4+P), dirU=(L+b+4)+(b+2);                 /* extremos em (x - y) */
  var largU=0.866*(dirU-esqU);
  var s=Math.min((w-2*padX)/largU, (h-padTopo-padPe)/alturaU);
  var cx=w/2-0.866*s*(dirU+esqU)/2;
  var topoU=0.5*(L+P)+A, peU=b+2*t;                      /* acima e abaixo de cy */
  var cy=(h+padTopo-padPe)/2+(topoU-peU)*s/2;
  function p(x,y,z){ return [cx+(x-y)*0.866*s, cy-(x+y)*0.5*s-z*s]; }
  function poly(pts,fill,stroke){ return '<polygon points="'+pts.map(function(q){ return q[0].toFixed(1)+','+q[1].toFixed(1); }).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.2"/>'; }
  var out='';
  out+=poly([p(-b,-b,-t*2),p(L+b,-b,-t*2),p(L+b,P+b,-t*2),p(-b,P+b,-t*2)],'#0e0e0e','#3a3a3a');
  out+=poly([p(-b,-b,-t*2),p(L+b,-b,-t*2),p(L+b,-b,-t),p(-b,-b,-t)],'#161616','#3a3a3a');
  out+=poly([p(L+b,-b,-t*2),p(L+b,P+b,-t*2),p(L+b,P+b,-t),p(L+b,-b,-t)],'#111','#3a3a3a');
  out+=poly([p(-b,-b,-t),p(L+b,-b,-t),p(L+b,P+b,-t),p(-b,P+b,-t)],'#1a1a1a','#3a3a3a');
  out+=poly([p(0,0,-t),p(L,0,-t),p(L,P,-t),p(0,P,-t)],'#0a0a0a','#444');
  out+=poly([p(0,0,0),p(L,0,0),p(L,P,0),p(0,P,0)],'#050505','#555');
  var g='rgba(120,190,230,';
  out+=poly([p(0,P,0),p(L,P,0),p(L,P,A),p(0,P,A)],g+'0.06)',g+'0.35)');
  /* IMPRESSAO NO FUNDO: a parede de tras (x de 0 a L, y = P, z de 0 a A) e'
     um paralelogramo na projecao. A imagem e' desenhada em "cm" (largura L,
     altura A) e a matriz leva cada cm para o lugar certo:
        X = X0 + u*0.866*s        Y = Y0 - u*0.5*s + v*s
     com (X0,Y0) = canto de cima-esquerda da parede, u para a direita e v
     para baixo. Sem imagem ainda, um painel discreto marca o lugar. */
  if(op&&op.imp){
    var o0=p(0,P,A);
    var mt='matrix('+(0.866*s).toFixed(4)+','+(-0.5*s).toFixed(4)+',0,'+s.toFixed(4)+','+o0[0].toFixed(1)+','+o0[1].toFixed(1)+')';
    var gid='smImpG'+w;
    if(op.img){
      out+='<g transform="'+mt+'"><image href="'+op.img+'" x="0" y="0" width="'+L+'" height="'+A+'" preserveAspectRatio="xMidYMid slice"/></g>';
    }else{
      var fs=Math.max(1.2,Math.min(Math.min(L,A)*0.22,L/7));
      out+='<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#141414"/></linearGradient></defs>'
        +'<g transform="'+mt+'"><rect x="0" y="0" width="'+L+'" height="'+A+'" fill="url(#'+gid+')" stroke="#E8600A" stroke-width="'+(0.35).toFixed(2)+'" stroke-dasharray="'+(1.2).toFixed(1)+' '+(0.8).toFixed(1)+'"/>'
        +'<text x="'+(L/2).toFixed(2)+'" y="'+(A/2).toFixed(2)+'" fill="#E8600A" font-size="'+fs.toFixed(2)+'" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" text-anchor="middle" dominant-baseline="middle" letter-spacing="'+(fs*0.12).toFixed(2)+'">'+_smTxtImg()+'</text></g>';
    }
  }
  out+=poly([p(L,0,0),p(L,P,0),p(L,P,A),p(L,0,A)],g+'0.06)',g+'0.35)');
  out+=poly([p(0,0,A),p(L,0,A),p(L,P,A),p(0,P,A)],g+'0.22)',g+'0.85)');
  out+=poly([p(0,0,0),p(0,P,0),p(0,P,A),p(0,0,A)],g+'0.12)',g+'0.85)');
  out+=poly([p(0,0,0),p(L,0,0),p(L,0,A),p(0,0,A)],g+'0.16)',g+'0.85)');
  var r1=p(L*0.06,0,A*0.9), r2=p(L*0.06,0,A*0.25);
  out+='<line x1="'+r1[0].toFixed(1)+'" y1="'+r1[1].toFixed(1)+'" x2="'+r2[0].toFixed(1)+'" y2="'+r2[1].toFixed(1)+'" stroke="rgba(255,255,255,.28)" stroke-width="1.6" stroke-linecap="round"/>';
  var c='#E8600A';
  function cota(a1,b1,txt,dx,dy){
    return '<line x1="'+a1[0].toFixed(1)+'" y1="'+a1[1].toFixed(1)+'" x2="'+b1[0].toFixed(1)+'" y2="'+b1[1].toFixed(1)+'" stroke="'+c+'" stroke-width="1" stroke-dasharray="3 3"/>'
      +'<text x="'+(((a1[0]+b1[0])/2)+dx).toFixed(1)+'" y="'+(((a1[1]+b1[1])/2)+dy).toFixed(1)+'" fill="'+c+'" font-size="11" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" text-anchor="middle">'+txt+'</text>';
  }
  out+=cota(p(0,-b-4,-t*2),p(L,-b-4,-t*2),L+' cm',8,16);
  out+=cota(p(-b-4,0,-t*2),p(-b-4,P,-t*2),P+' cm',-26,6);
  out+=cota(p(L+b+4,-b-2,0),p(L+b+4,-b-2,A),A+' cm',24,4);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="100%" style="display:block;max-height:'+h+'px">'+out+'</svg>';
}
/* o mesmo desenho como "foto" da ficha do produto e do carrinho */
function _smIsoUrl(L,P,A,op){
  /* 4:3, a proporcao das fotos das redomas: na ficha o desenho ocupa o mesmo
     lugar que elas, e as miniaturas ficam do mesmo tamanho */
  var w=800,h=600;
  /* na foto grande as cotas ganham corpo: o desenho e' 800 px de largura */
  var svg=_smIso(L,P,A,w,h,op)
    .split('font-size="11"').join('font-size="18"')
    .split('stroke-width="1.2"').join('stroke-width="1.6"')
    .replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="100%" style="display:block;max-height:'+h+'px">',
             '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="#0b0b0b"/>');
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}

/* ---- impressao UV no fundo (opcional, 23/09/2026) ----
   O preco do opcional vem do servidor junto com o da redoma (`impressao`),
   calculado pela parede de tras (L x A) com a taxa de arte; o site so soma e
   mostra. A imagem e' OPCIONAL: sem ela a compra segue e a producao pede
   depois. Com ela: aparece no desenho, na ficha e vai junto do pedido. */
function _smIsoOp(){ return {imp:!!_SM.imp, img:_SM.imgPrev||null}; }
function _smPrecoTotal(u){ u=u||_SM.ultimo; if(!u)return 0; return Number(u.preco)+((_SM.imp&&u.impressao)?Number(u.impressao.preco):0); }
function _smImpEnvioHtml(){
  return '<div class="sm-opt-img" id="smImpImg" style="display:none">'
    +'<img id="smImpThumb" alt="" style="display:none">'
    +'<div class="sm-opt-img-t">'
      +'<button type="button" class="sm-up" onclick="document.getElementById(\'smImpFile\').click()"><span id="smImpUpTxt">Enviar imagem (opcional)</span></button>'
      +'<input type="file" id="smImpFile" accept="image/*" style="display:none" onchange="_smImpArquivo(this)">'
      +'<div class="sm-up-hint" id="smImpHint"><span>Pode enviar agora ou depois da compra, pelo WhatsApp.</span></div>'
    +'</div>'
  +'</div>';
}
function _smPrecoMostra(){
  var u=_SM.ultimo, p=document.getElementById('smPreco'), opt=document.getElementById('smOpt');
  if(!u){ if(opt)opt.style.display='none'; return; }
  var disp=!!(u.impressao&&u.impressao.preco>0);
  if(!disp&&_SM.imp){ _SM.imp=false; }
  if(p)p.textContent=_brl(_smPrecoTotal(u));
  if(opt)opt.style.display=disp?'':'none';
  if(!disp)return;
  var pr=document.getElementById('smImpPreco'); if(pr)pr.textContent='+ '+_brl(u.impressao.preco);
  var ar=document.getElementById('smImpArea'); if(ar)ar.textContent=u.l+' \u00d7 '+u.a+' cm';
  var chk=document.getElementById('smImpChk'); if(chk)chk.checked=!!_SM.imp;
  var on=document.getElementById('smImpOn'), off=document.getElementById('smImpOff');
  if(on)on.classList.toggle('sel',!!_SM.imp);
  if(off)off.classList.toggle('sel',!_SM.imp);
  var box=document.getElementById('smImpImg'); if(box)box.style.display=_SM.imp?'':'none';
}
function _smImpToggle(on){
  _SM.imp=!!on;
  _smPrecoMostra();
  var m=_smLe(), prev=document.getElementById('smPrev');
  if(prev&&_SM.ultimo&&_smValida(m).ok)prev.innerHTML=_smIso(m.l,m.p,m.a,340,255,_smIsoOp());
}
/* o arquivo do cliente: o ORIGINAL sobe para a producao (ate 8 MB; acima
   disso vai reduzido a 3000 px, que ainda imprime bem uma parede de 60 cm);
   uma copia pequena serve para o desenho e a ficha */
function _smImpArquivo(inp){
  var f=inp&&inp.files&&inp.files[0]; if(!f)return;
  if(String(f.type||'').indexOf('image/')!==0){ var h0=document.getElementById('smImpHint'); if(h0)h0.innerHTML='<span>Envie um arquivo de imagem (JPG ou PNG).</span>'; return; }
  var rd=new FileReader();
  rd.onload=function(ev){
    var src=ev.target.result;
    var grande=f.size>8*1024*1024;
    _smImgReduz(src,grande?3000:0,0.92,function(orig){
      _smImgReduz(src,900,0.85,function(prev){
        _SM.img=orig; _SM.imgPrev=prev; _SM.imgNome=f.name||'';
        var t=document.getElementById('smImpUpTxt'); if(t)t.textContent='Trocar imagem';
        var th=document.getElementById('smImpThumb'); if(th){ th.src=prev; th.style.display=''; }
        var h=document.getElementById('smImpHint'); if(h)h.innerHTML='<span>Imagem recebida:</span> '+_smEsc(f.name||'')+'<span>. Ela aparece no desenho e vai junto do pedido.</span>';
        _smImpToggle(true);
      });
    });
  };
  rd.readAsDataURL(f);
}
function _smImgReduz(src,maxPx,q,cb){
  if(!maxPx){ cb(src); return; }
  var im=new Image();
  im.onload=function(){
    try{
      var w0=im.naturalWidth||im.width, h0=im.naturalHeight||im.height, k=Math.min(1,maxPx/Math.max(w0,h0));
      if(k>=1&&src.length<1.5e6){ cb(src); return; }
      var c=document.createElement('canvas'); c.width=Math.max(1,Math.round(w0*k)); c.height=Math.max(1,Math.round(h0*k));
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      cb(c.toDataURL('image/jpeg',q));
    }catch(e){ cb(src); }
  };
  im.onerror=function(){ cb(src); };
  im.src=src;
}
function _smEsc(s){ return String(s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

/* ---- estilo, injetado uma vez, no vocabulario visual das outras telas ---- */
function _smCss(){
  if(document.getElementById('smCss')) return;
  var st=document.createElement('style'); st.id='smCss';
  st.textContent=
   '.sm-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}'
  +'.sm-card{border:1px solid var(--border);border-radius:8px;padding:14px 12px;background:var(--s2);cursor:pointer;display:flex;flex-direction:column;gap:6px;position:relative;min-height:92px;transition:all .2s}'
  +'.sm-card:hover{border-color:rgba(58,156,200,.35)}'
  +'.sm-card.sel{border-color:var(--orange);background:rgba(232,96,10,.06)}'
  +'.sm-card .ic{font-size:22px;line-height:1}'
  +".sm-card .tt{font-family:'Barlow Condensed',sans-serif;font-size:15px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#fff}"
  +'.sm-card.sel .tt{color:var(--orange)}'
  +'.sm-card .sb{font-size:11.5px;color:var(--t2);line-height:1.4}'
  +".sm-card .tag{position:absolute;top:8px;right:8px;font-family:'Barlow Condensed',sans-serif;font-size:9.5px;letter-spacing:1px;padding:2px 6px;border-radius:3px;background:var(--orange);color:#fff;font-weight:700;text-transform:uppercase}"
  +'.sm-form{border:1px solid var(--border);border-radius:10px;background:var(--s1);padding:16px 14px;margin-top:4px}'
  +".sm-form .h{font-family:'Barlow Condensed',sans-serif;font-size:13px;letter-spacing:2px;text-transform:uppercase;color:var(--orange);font-weight:700;margin-bottom:10px}"
  +'.sm-fields{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}'
  +".sm-f label{display:block;font-family:'Barlow Condensed',sans-serif;font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--t2);margin-bottom:4px}"
  +'.sm-f .in{display:flex;align-items:baseline;border:1px solid #3a3a3a;border-radius:6px;background:#0d0d0d;padding:6px 10px}'
  +'.sm-f .in:focus-within{border-color:var(--orange)}'
  +".sm-f input{width:100%;min-width:0;border:none;background:transparent;color:#fff;font-size:20px;font-weight:600;font-family:'Barlow Condensed',sans-serif;letter-spacing:.5px;outline:none;padding:3px 0;-moz-appearance:textfield}"
  +'.sm-f input::-webkit-outer-spin-button,.sm-f input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}'
  +'.sm-f .in span{font-size:11px;color:var(--t2);margin-left:4px}'
  +'.sm-hint{font-size:11px;color:var(--t3);margin-top:8px}'
  +'.sm-msg{margin-top:10px;padding:9px 11px;border:1px solid #6a4a12;background:#241a06;color:#e8c37a;border-radius:8px;font-size:12.5px;line-height:1.5}'
  +'.sm-preview{margin:14px 0 6px;border:1px solid #232323;border-radius:8px;background:radial-gradient(ellipse at 50% 90%,#1c1c1c,#0b0b0b 70%);padding:6px}'
  +'.sm-opt{margin-top:12px;border:1px solid #262626;border-radius:8px;background:#0f0f0f;padding:10px 12px}'
  +'.sm-opt-row{display:flex;align-items:center;gap:10px;cursor:pointer}'
  +'.sm-opt-row input{position:absolute;opacity:0;width:0;height:0}'
  +'.sm-opt-row .sw{flex:none;width:38px;height:22px;border-radius:11px;background:#2c2c2c;border:1px solid #3a3a3a;position:relative;transition:background .2s}'
  +'.sm-opt-row .sw:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#bbb;transition:transform .2s,background .2s}'
  +'.sm-opt-row input:checked+.sw{background:var(--orange);border-color:var(--orange)}'
  +'.sm-opt-row input:checked+.sw:after{transform:translateX(16px);background:#fff}'
  +'.sm-opt-row .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}'
  +".sm-opt-row .tx b{font-family:'Barlow Condensed',sans-serif;font-size:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#fff}"
  +'.sm-opt-row .tx small{font-size:11px;color:var(--t2);line-height:1.35}'
  +".sm-opt-row .pr{flex:none;font-family:'Barlow Condensed',sans-serif;font-size:16px;font-weight:700;color:var(--orange);white-space:nowrap}"
  +'.sm-opt-img{display:flex;gap:10px;align-items:center;margin-top:10px;padding-top:10px;border-top:1px solid #222}'
  +'.sm-opt-img img{flex:none;width:64px;height:48px;object-fit:cover;border-radius:6px;border:1px solid #333}'
  +'.sm-opt-img-t{flex:1;min-width:0}'
  +".sm-up{width:100%;padding:9px 10px;border:1px dashed #555;border-radius:6px;background:transparent;color:#eee;font-family:'Barlow Condensed',sans-serif;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;cursor:pointer}"
  +'.sm-up:hover{border-color:var(--orange);color:var(--orange)}'
  +'.sm-up-hint{font-size:10.5px;color:var(--t3);margin-top:5px;line-height:1.35}'
  +'.sm-price{display:flex;align-items:flex-end;justify-content:space-between;margin-top:10px;padding-top:12px;border-top:1px solid #262626}'
  +".sm-price .l{font-family:'Barlow Condensed',sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--t2)}"
  +".sm-price .v{font-family:'Barlow Condensed',sans-serif;font-size:30px;font-weight:700;color:#fff;line-height:1}"
  +'.sm-price .v .calc{font-size:14px;color:var(--t2);font-weight:600}'
  +'.sm-specs{margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:6px 12px}'
  +'.sm-specs div{font-size:11.5px;color:#bbb;display:flex;gap:6px;align-items:center}'
  +".sm-specs div:before{content:'';width:5px;height:5px;border-radius:50%;background:var(--green);flex:none}"
  +'.sm-btn{margin-top:14px;width:100%;padding:13px;background:#e07b00;color:#fff;border:none;border-radius:8px;font-size:13.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:background .2s}'
  +'.sm-btn:hover{background:#c96a00}'
  +'.sm-btn:disabled{opacity:.45;cursor:default}';
  document.head.appendChild(st);
}

/* BUSCA DE QUADROS PRONTOS (10/10/2026)
   Procura SO nos produtos prontos: quadros com miniatura (INCLUSO_CATALOG) e
   quadros prontos sem miniatura (PRONTO_VISTA) -- os dois ja chegam pelo
   /catalogo, entao nada muda no Worker nem no banco.
   REDOMAS PRONTAS entram na busca desde 12/10/2026 (REDOMA_CATALOG, etiqueta
   verde "Redoma", medida no lugar da escala, abre pelo link ?p=r<id>).
   ONDE: faixa de busca logo abaixo do cabecalho, em TODAS as etapas, no celular
   e no computador (opcao B da busca no cabecalho, escolhida pelo Rodolfo em
   10/10). Substitui a barra que ficava so na tela inicial (commit 0a61a85).
   - sem acento e sem maiuscula; "le mans" acha "Lemans" (compara tambem sem espaco)
   - procura no nome, na categoria, na escala, na medida e no texto do produto
   - resultados abrem logo abaixo da faixa (celular: ate o fim da tela;
     computador: painel centralizado com fundo escurecido)
   - tocar no resultado abre a ficha pelo MESMO caminho do link ?p=p<id>
     (_fpAtalhoAnuncio), que ja trata quadro com miniatura e quadro pronto
   - no celular a faixa some ao rolar para baixo e volta ao rolar para cima
   - no computador os paineis do configurador usam --hdr-offset (padrao 108px)
     para a altura do topo; a faixa soma a altura dela ali
   - textos proprios nos 4 idiomas; o placeholder avisa o tradutor (__ptph)
   - evento Search da Meta, uma vez por termo, depois que o cliente para de digitar */
(function(){
  var TX={
    pt:{ph:'Buscar quadro ou redoma',um:'%n resultado para \u201c%q\u201d',v:'%n resultados para \u201c%q\u201d',lp:'limpar',
        nada:'Nada encontrado para \u201c%q\u201d',m:'Com miniatura',p:'S\u00f3 o quadro',r:'Redoma',
        iaA:'N\u00e3o encontrou o seu carro?',iaB:'Fazemos o quadro para a sua miniatura \u2014 veja como fica com IA.',iaG:'Personalizar',
        phD:'Buscar quadro ou redoma: marca, carro, cole\u00e7\u00e3o ou escala',phM:'Buscar: '},
    en:{ph:'Search frames and display cases',um:'%n result for \u201c%q\u201d',v:'%n results for \u201c%q\u201d',lp:'clear',
        nada:'Nothing found for \u201c%q\u201d',m:'With model car',p:'Frame only',r:'Display case',
        iaA:'Can\u2019t find your car?',iaB:'We make the frame for your model car \u2014 preview it with AI.',iaG:'Customize',
        phD:'Search frames and display cases: brand, car, collection or scale',phM:'Search: '},
    es:{ph:'Buscar cuadro o vitrina',um:'%n resultado para \u201c%q\u201d',v:'%n resultados para \u201c%q\u201d',lp:'borrar',
        nada:'Nada encontrado para \u201c%q\u201d',m:'Con miniatura',p:'Solo el cuadro',r:'Vitrina',
        iaA:'\u00bfNo encuentras tu coche?',iaB:'Hacemos el cuadro para tu miniatura \u2014 m\u00edralo con IA.',iaG:'Personalizar',
        phD:'Buscar cuadro o vitrina: marca, coche, colecci\u00f3n o escala',phM:'Buscar: '},
    fr:{ph:'Rechercher un cadre ou une vitrine',um:'%n r\u00e9sultat pour \u00ab\u00a0%q\u00a0\u00bb',v:'%n r\u00e9sultats pour \u00ab\u00a0%q\u00a0\u00bb',lp:'effacer',
        nada:'Aucun r\u00e9sultat pour \u00ab\u00a0%q\u00a0\u00bb',m:'Avec miniature',p:'Cadre seul',r:'Vitrine',
        iaA:'Vous ne trouvez pas votre voiture\u00a0?',iaB:'Nous cr\u00e9ons le cadre pour votre miniature \u2014 visualisez-le avec l\u2019IA.',iaG:'Personnaliser',
        phD:'Rechercher un cadre ou une vitrine\u00a0: marque, voiture, collection ou \u00e9chelle',phM:'Rechercher\u00a0: '}
  };
  /* atalhos: so aparece o que tem resultado no catalogo do momento */
  var CHIPS=['Ferrari','Senna','Shell','Le Mans','1:43'];
  function lg(){ try{ return (window.FP&&FP.lang)||localStorage.getItem('fp_lang')||'pt'; }catch(e){ return 'pt'; } }
  function T(){ return TX[lg()]||TX.pt; }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function sem(s){ return String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }
  function semEsp(s){ return sem(s).replace(/\s+/g,''); }
  function preco(v){ try{ return _brl(v); }catch(e){ return String(v); } }
  function foto(it){ try{ return (it.fotos&&it.fotos.length)?_fotoUrl(it.fotos[0]):''; }catch(e){ return ''; } }
  function celular(){ return (window.innerWidth||1024)<=720; }

  function todos(){
    var a=[];
    function poe(cat,t){
      try{
        Object.keys(cat||{}).forEach(function(b){
          (((cat[b]||{}).itens)||[]).forEach(function(it){
            if(!it||it.id==null||it.id==='') return;
            var tx=''; try{ if(it.tx&&typeof it.tx==='object'){ for(var k in it.tx) tx+=' '+it.tx[k]; } }catch(e){}
            /* redoma: a medida no lugar da escala, e as palavras que o cliente usa para ela */
            var md=''; if(t==='r'){ try{ md=_redomaMedida(it); }catch(e){} }
            var h=[it.n,it._cat||b,it.esc,it.dim,md,(t==='r'?'redoma redomas display vitrine acrilico case':''),tx,(typeof window._fpNomesTodos==='function'?window._fpNomesTodos(it):'')].join(' ');
            a.push({it:it,t:t,h:sem(h),hs:semEsp(h),n:sem(it.n),md:md,k:(t==='r'?'r':'p')+it.id});
          });
        });
      }catch(e){}
    }
    poe(typeof INCLUSO_CATALOG!=='undefined'?INCLUSO_CATALOG:null,'m');
    poe(typeof PRONTO_VISTA!=='undefined'?PRONTO_VISTA:null,'p');
    /* REDOMAS PRONTAS (12/10/2026): pedido do Rodolfo. Mesma tabela do link ?p=r<id> */
    poe(typeof REDOMA_CATALOG!=='undefined'?REDOMA_CATALOG:null,'r');
    return a;
  }
  function busca(q,lista){
    var s=sem(q).trim(); if(!s) return [];
    var tk=s.split(/\s+/), ss=semEsp(q);
    var r=(lista||todos()).filter(function(o){
      if(ss&&o.hs.indexOf(ss)>=0) return true;
      for(var i=0;i<tk.length;i++){ if(o.h.indexOf(tk[i])<0) return false; }
      return true;
    });
    /* o que tem o termo no NOME vem primeiro; dentro de cada grupo, a ordem do painel */
    var a=[],b=[]; r.forEach(function(o){ (o.n.indexOf(s)>=0?a:b).push(o); });
    return a.concat(b).slice(0,40);
  }
  /* destaca o termo no nome (o nome normalizado tem o mesmo tamanho do original) */
  function marca(nome,q){
    var n=String(nome||''), a=sem(n), s=sem(q).trim();
    if(!s||a.length!==n.length) return esc(n);
    var i=a.indexOf(s); if(i<0) return esc(n);
    return esc(n.slice(0,i))+'<b>'+esc(n.slice(i,i+s.length))+'</b>'+esc(n.slice(i+s.length));
  }
  function chipsHtml(lista){
    var h=''; CHIPS.forEach(function(c){ if(busca(c,lista).length) h+='<button type="button" class="fb-chip" data-q="'+esc(c)+'">'+esc(c)+'</button>'; });
    return h;
  }
  /* lista de resultados (igual nos dois lugares) */
  function resultadosHtml(s,lista,limpar){
    var t=T(), rs=busca(s,lista);
    var fr=(rs.length?(rs.length===1?t.um:t.v):t.nada).replace('%n','<b>'+rs.length+'</b>').replace('%q',esc(s));
    var h='<div class="fb-meta">'+fr+(limpar?(' \u00b7 <span class="fb-lp">'+esc(t.lp)+'</span>'):'')+'</div>';
    rs.forEach(function(o){
      var it=o.it, f=foto(it);
      var tg=(o.t==='m'?t.m:(o.t==='r'?t.r:t.p)), sub=(o.t==='r'?o.md:it.esc);
      h+='<button type="button" class="fb-r" data-p="'+esc(o.k)+'">'
        +'<span class="fb-im">'+(f?'<img src="'+esc(f)+'" alt="" loading="lazy" decoding="async">':'<i>\ud83c\udfc1</i>')+'</span>'
        +'<span class="fb-tx"><span class="fb-n">'+marca((typeof window._fpNomeTrad==='function'?window._fpNomeTrad(it):it.n),s)+'</span>'
        +'<span class="fb-g"><span class="fb-tag '+o.t+'">'+esc(tg)+'</span>'
        +'<span class="fb-pv">'+(sub?('<span>'+esc(sub)+'</span>\u00b7'):'')+'<strong>'+esc(preco(it.p))+'</strong></span></span></span>'
        +'<span class="fb-ch">\u203a</span></button>';
    });
    h+='<button type="button" class="fb-ia"><span class="ic">\u2728</span><span><span class="a" style="display:block">'+esc(t.iaA)+'</span>'
      +'<span class="b" style="display:block">'+esc(t.iaB)+'</span></span><span class="go">'+esc(t.iaG)+' \u203a</span></button>';
    return {html:h,n:rs.length};
  }

  /* CSS: tudo debaixo de #fbFaixa e #fbDrop */
  function R(sel,body){ return sel.split(',').map(function(x){ x=x.trim(); return '#fbFaixa '+x+',#fbDrop '+x; }).join(',')+'{'+body+'}'; }
  var CSS=
   '#fbFaixa{position:sticky;top:60px;z-index:99;background:#0e0e0e;border-bottom:1px solid #1f1f1f;padding:9px 16px;transition:transform .22s ease}'
  +'#fbFaixa .fbf-w{max-width:640px;margin:0 auto}'
  +'#fbFaixa.fb-esconde{transform:translateY(-100%)}'
  +'#fbFaixa[hidden]{display:none!important}'
  +R('.fb-in','display:flex;align-items:center;gap:10px;height:40px;background:#141414;border:1px solid #2e2e2e;border-radius:999px;padding:0 4px 0 14px;transition:border-color .15s,box-shadow .15s;color:#8a8a8a')
  +R('.fb-in.on','border-color:#E8600A;box-shadow:0 0 0 3px rgba(232,96,10,.12);color:#E8600A')
  +R('.fb-in svg','flex:none')
  +R('input','flex:1;min-width:0;height:100%;background:transparent;border:0;outline:0;color:#fff;font-family:Barlow,sans-serif;font-size:16px;font-weight:500;padding:0;margin:0;-webkit-appearance:none;appearance:none;box-shadow:none;text-overflow:ellipsis')
  +R('input::placeholder','color:#6b6b6b;font-weight:400')
  +R('input::-webkit-search-cancel-button','display:none')
  +R('.fb-x','flex:none;width:34px;height:34px;border:0;background:transparent;color:#888;font-size:20px;line-height:1;cursor:pointer;border-radius:50%;padding:0')
  +R('.fb-x:hover','color:#fff')
  +R('.fb-chips','display:flex;gap:7px;flex-wrap:wrap;margin:12px 0 2px')
  +R('.fb-chip','font-family:Barlow,sans-serif;font-size:11px;font-weight:600;letter-spacing:.6px;color:#bbb;border:1px solid #2e2e2e;background:#161616;border-radius:999px;padding:6px 11px;white-space:nowrap;cursor:pointer')
  +R('.fb-chip:hover','border-color:#E8600A;color:#fff')
  +R('.fb-meta','font-family:"Barlow Condensed",sans-serif;font-size:10.5px;font-weight:700;letter-spacing:1.8px;color:#8a8a8a;text-transform:uppercase;margin:12px 2px 10px')
  +R('.fb-meta b','color:#fff')
  +R('.fb-r','display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:8px;border-radius:8px;border:1px solid transparent;margin:0 0 4px;background:#121212;cursor:pointer;font:inherit;color:inherit')
  +R('.fb-r:hover,.fb-r:focus-visible','border-color:#3a2a1a;background:#17130f;outline:0')
  +R('.fb-im','flex:none;width:66px;height:66px;border-radius:6px;overflow:hidden;background:#0b0b0b;display:flex;align-items:center;justify-content:center')
  +R('.fb-im img','width:100%;height:100%;object-fit:cover;display:block')
  +R('.fb-im i','font-style:normal;font-size:20px;opacity:.5')
  +R('.fb-tx','flex:1;min-width:0;display:flex;flex-direction:column;gap:5px')
  +R('.fb-n','color:#eee;font-family:Barlow,sans-serif;font-size:13.5px;font-weight:600;line-height:1.25')
  +R('.fb-n b','color:#FF8A3D;font-weight:700')
  +R('.fb-g','font-family:Barlow,sans-serif;font-size:10.5px;font-weight:600;letter-spacing:.6px;color:#9a9a9a;display:flex;align-items:center;gap:6px;flex-wrap:wrap')
  +R('.fb-g .fb-pv','display:inline-flex;align-items:center;gap:5px;white-space:nowrap')
  +R('.fb-g strong','color:#fff;font-weight:700;letter-spacing:.3px;font-size:11.5px')
  +R('.fb-tag','font-family:"Barlow Condensed",sans-serif;font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-radius:3px;padding:3px 5px;white-space:nowrap')
  +R('.fb-tag.m','color:#FF8A3D;background:rgba(232,96,10,.13)')
  +R('.fb-tag.p','color:#56b4e0;background:rgba(58,156,200,.13)')
  +R('.fb-tag.r','color:#5fd4a0;background:rgba(95,212,160,.12)')
  +R('.fb-ch','flex:none;color:#555;font-size:20px;padding-right:2px')
  +R('.fb-r:hover .fb-ch','color:#E8600A')
  +R('.fb-ia','margin-top:12px;border:1px dashed #3a3a3a;border-radius:10px;padding:14px;display:flex;gap:12px;align-items:center;background:linear-gradient(135deg,rgba(58,156,200,.06),rgba(232,96,10,.05));cursor:pointer;width:100%;text-align:left;font:inherit;color:inherit')
  +R('.fb-ia:hover','border-color:#E8600A')
  +R('.fb-ia .ic','flex:none;width:38px;height:38px;border-radius:50%;background:rgba(232,96,10,.12);display:flex;align-items:center;justify-content:center;font-size:17px')
  +R('.fb-ia .a','color:#fff;font-family:Barlow,sans-serif;font-size:13px;font-weight:700')
  +R('.fb-ia .b','color:#9a9a9a;font-family:Barlow,sans-serif;font-size:11.5px;line-height:1.4;margin-top:2px')
  +R('.fb-ia .go','margin-left:auto;flex:none;color:#E8600A;font-family:"Barlow Condensed",sans-serif;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;white-space:nowrap')
  +R('[hidden]','display:none!important')
  /* resultados: abrem logo abaixo da faixa */
  +'#fbDrop{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:rgba(0,0,0,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}'
  +'#fbDrop[hidden]{display:none!important}'
  +'#fbDrop .fbd-pn{max-width:640px;margin:8px auto 0;background:#0f0f0f;border:1px solid #2a2a2a;border-radius:14px;padding:4px 16px 16px;box-shadow:0 30px 60px -20px #000;overflow:auto;overscroll-behavior:contain}'
  +'#fbDrop .fbd-pn::-webkit-scrollbar{width:6px}#fbDrop .fbd-pn::-webkit-scrollbar-thumb{background:#333;border-radius:6px}'
  +'@media(max-width:720px){#fbFaixa{padding:8px 14px}'
  +'#fbDrop{-webkit-backdrop-filter:none;backdrop-filter:none}'
  +'#fbDrop .fbd-pn{margin:0;max-width:none;height:100%;max-height:none!important;border:0;border-radius:0;box-shadow:none;background:#0e0e0e;padding:2px 14px calc(18px + env(safe-area-inset-bottom,0px))}}'
  +'html.fb-trava,html.fb-trava body{overflow:hidden!important}';

  var LUPA='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var f={}, ultimoQ='', fbTmr=null, fbJa={}, ultY=0;

  function monta(){
    var hd=document.querySelector('header');
    if(!hd||document.getElementById('fbFaixa')) return !!document.getElementById('fbFaixa');
    var s=document.createElement('style'); s.id='fbBuscaCss'; s.textContent=CSS; document.head.appendChild(s);
    var fx=document.createElement('div'); fx.id='fbFaixa'; fx.setAttribute('role','search');
    fx.innerHTML='<div class="fbf-w"><div class="fb-in">'+LUPA
      +'<input id="fbQ" type="search" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search">'
      +'<button type="button" class="fb-x" id="fbX" hidden aria-label="Limpar">\u00d7</button></div></div>';
    hd.parentNode.insertBefore(fx,hd.nextSibling);
    var dp=document.createElement('div'); dp.id='fbDrop'; dp.hidden=true;
    dp.innerHTML='<div class="fbd-pn"><div class="fb-chips" id="fbChips"></div><div id="fbRes"></div></div>';
    document.body.appendChild(dp);
    f={fx:fx,dp:dp,pn:dp.querySelector('.fbd-pn'),inp:fx.querySelector('#fbQ'),x:fx.querySelector('#fbX'),cx:fx.querySelector('.fb-in'),
       ch:dp.querySelector('#fbChips'),res:dp.querySelector('#fbRes')};
    f.inp.addEventListener('focus',function(){ f.cx.classList.add('on'); mostraFaixa(); abre(); });
    f.inp.addEventListener('input',function(){ abre(); });
    f.inp.addEventListener('keydown',function(e){
      if(e.key==='Enter'){ e.preventDefault(); if(celular()){ try{ f.inp.blur(); }catch(x){} } }
      else if(e.key==='Escape'){ fecha(true); }
    });
    /* com texto, o X limpa; com o campo vazio, fecha os resultados */
    f.x.addEventListener('click',function(){ if(f.inp.value){ f.inp.value=''; desenha(); try{ f.inp.focus(); }catch(e){} } else fecha(false); });
    /* tocar no fundo escuro (fora do painel) fecha */
    dp.addEventListener('click',function(e){
      if(e.target===dp){ fecha(true); return; }
      var c=e.target.closest('.fb-chip'); if(c){ f.inp.value=c.getAttribute('data-q'); desenha(); return; }
      var r=e.target.closest('.fb-r'); if(r){ abreProduto(r.getAttribute('data-p')); return; }
      if(e.target.closest('.fb-ia')){ vai('ia'); }
    });
    window.addEventListener('scroll',rolou,{passive:true});
    window.addEventListener('resize',function(){ textos(); ajusta(); if(!f.dp.hidden) posicionaDrop(); });
    return true;
  }
  function aberto(){ return f.dp&&!f.dp.hidden; }
  function abre(){
    if(!f.dp) return;
    if(f.dp.hidden){
      f.dp.hidden=false;
      if(celular()) document.documentElement.classList.add('fb-trava');
    }
    posicionaDrop(); desenha();
  }
  function fecha(limpar){
    if(!f.dp) return;
    f.dp.hidden=true; document.documentElement.classList.remove('fb-trava');
    if(limpar) f.inp.value='';
    f.x.hidden=!f.inp.value;
    try{ f.inp.blur(); }catch(e){}
    if(!f.inp.value.trim()) f.cx.classList.remove('on');
  }
  function posicionaDrop(){
    var b=f.fx.getBoundingClientRect().bottom;
    f.dp.style.top=Math.max(0,Math.round(b))+'px';
    if(!celular()) f.pn.style.maxHeight=Math.max(200,window.innerHeight-b-24)+'px'; else f.pn.style.maxHeight='';
  }
  function desenha(){
    if(!f.inp) return;
    var lista=todos(), s=f.inp.value.trim();
    f.x.hidden=!(s||aberto());
    if(!s){ f.res.innerHTML=''; var h=chipsHtml(lista); f.ch.innerHTML=h; f.ch.hidden=!h;
      /* campo vazio e sem atalhos: nao ha o que mostrar */
      if(!h&&aberto()){ f.dp.hidden=true; document.documentElement.classList.remove('fb-trava'); }
      ultimoQ=''; return; }
    f.ch.hidden=true;
    var r=resultadosHtml(s,lista,false);
    f.res.innerHTML=r.html;
    if(s!==ultimoQ){ ultimoQ=s; evento(s,r.n); }
  }
  /* no celular a faixa some ao rolar para baixo e volta ao rolar para cima */
  function mostraFaixa(){ if(f.fx) f.fx.classList.remove('fb-esconde'); }
  function rolou(){
    if(!f.fx) return;
    var y=window.pageYOffset||document.documentElement.scrollTop||0, dy=y-ultY; ultY=y;
    if(!celular()||aberto()||document.activeElement===f.inp){ mostraFaixa(); return; }
    if(y<120||dy<-6) mostraFaixa();
    else if(dy>6) f.fx.classList.add('fb-esconde');
  }
  /* a faixa so existe quando ha produto pronto publicado; no computador os
     paineis do configurador descem a altura dela */
  function ajusta(){
    if(!f.fx) return;
    var tem=todos().length>0;
    f.fx.hidden=!tem;
    var hd=document.querySelector('header');
    if(hd) f.fx.style.top=Math.round(hd.getBoundingClientRect().height||60)+'px';
    var root=document.documentElement;
    if(tem&&!celular()) root.style.setProperty('--hdr-offset',(108+f.fx.offsetHeight)+'px');
    else root.style.removeProperty('--hdr-offset');
    if(!tem&&aberto()) fecha(true);
  }
  function textos(){
    if(!f.inp) return;
    var t=T(), ph=t.ph;
    if(celular()){
      var ex=[]; var lista=todos(); CHIPS.forEach(function(c){ if(ex.length<3&&busca(c,lista).length) ex.push(c); });
      if(ex.length) ph=t.phM+ex.join(', ')+'\u2026';
    } else ph=t.phD;
    f.inp.setAttribute('placeholder',ph); f.inp.setAttribute('aria-label',t.ph);
    try{ f.inp.__ptph=ph; }catch(e){}
  }
  function evento(s,n){
    clearTimeout(fbTmr);
    if(s.length<3) return;
    fbTmr=setTimeout(function(){
      var k=sem(s); if(fbJa[k]) return; fbJa[k]=1;
      try{ if(typeof _fbEvento==='function') _fbEvento('Search',{search_string:s,content_category:'produtos prontos',num_items:n}); }catch(e){}
    },1500);
  }
  /* mesmo caminho do link de anuncio ?p=p<id>: abre a categoria certa e a ficha */
  function vai(p){
    try{
      var u=new URL(location.href); u.searchParams.set('p',p);
      history.replaceState(history.state,'',u.pathname+u.search+u.hash);
    }catch(e){ return; }
    fecha(true);
    try{ _fpAtalhoAnuncio(); }catch(e){}
    /* o atalho tira o p sozinho quando abre produto; o de "personalize" nao.
       Se ele ficou esperando o catalogo (produto novo), o p tem de ficar. */
    try{ if(!_FP_ATALHO_ESPERA) _fpTiraP(); }catch(e){}
  }
  /* k = p<id> (quadro) ou r<id> (redoma), o mesmo do link de anuncio */
  function abreProduto(k){ if(!/^[pr]\d+$/.test(String(k||''))) return; vai(k); }

  function tudo(){ ajusta(); textos(); if(aberto()) desenha(); }
  /* catalogo do banco chegou / mudou: os atalhos e o resultado acompanham */
  function gancho(nome){
    try{
      var o=window[nome]; if(typeof o!=='function'||o.__fb) return;
      var g=function(){ var r=o.apply(this,arguments); try{ tudo(); }catch(e){} return r; };
      g.__fb=1; window[nome]=g;
    }catch(e){}
  }
  function ganchoLang(){
    try{
      if(window.FP && typeof FP.setLang==='function' && !FP.__fbGancho){
        var o=FP.setLang; FP.__fbGancho=1;
        FP.setLang=function(){ var r=o.apply(this,arguments); try{ tudo(); }catch(e){} return r; };
      }
    }catch(e){}
  }
  function inicia(){ if(monta()){ gancho('renderInclusoBrands'); gancho('_montaProntoVista'); ganchoLang(); tudo(); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',inicia); else inicia();
  /* o tradutor (fp_addons) e o catalogo chegam depois deste arquivo */
  window.addEventListener('load',function(){ ganchoLang(); tudo(); });
  window._fbBuscaRedesenha=tudo;
})();

/* === ZOOM DAS FOTOS DOS PRODUTOS (03/12/2026) ===
   Vale para a foto grande de toda ficha (#catMainPhoto: redomas, quadros
   prontos, quadros com miniatura) e para a galeria da miniatura abstrata
   (#abMainPhoto).
   - Celular: tocar na foto abre a tela cheia. Pinca ou toque duplo amplia,
     um dedo arrasta a foto ampliada, deslizar para o lado troca a foto,
     deslizar para baixo (ou o Voltar do celular) fecha.
   - Computador: passar o mouse amplia dentro da propria foto; clicar abre a
     mesma tela cheia (roda do mouse amplia, setas trocam, Esc fecha).
   Nada aqui pode quebrar a ficha: tudo em try, e sem foto nao abre nada. */
var _FZ={on:false,urls:[],i:0,s:1,x:0,y:0,orig:'',pts:{},n:0,p0:null,s0:1,x0:0,y0:0,dx:0,dy:0,t0:0,mov:false,ult:0,hist:false,dica:false};
var _FZ_MAX=3, _FZ_LUPA=2.5, _FZ_IDS={catMainPhoto:1,abMainPhoto:1};
var _FZ_T={
  pt:{dica:'Toque duas vezes ou use dois dedos para ampliar',fechar:'Fechar',ant:'Foto anterior',prox:'Pr\u00f3xima foto',amp:'Ampliar foto'},
  en:{dica:'Double-tap or pinch to zoom',fechar:'Close',ant:'Previous photo',prox:'Next photo',amp:'Zoom photo'},
  es:{dica:'Toca dos veces o usa dos dedos para ampliar',fechar:'Cerrar',ant:'Foto anterior',prox:'Foto siguiente',amp:'Ampliar foto'},
  fr:{dica:'Touchez deux fois ou pincez pour zoomer',fechar:'Fermer',ant:'Photo pr\u00e9c\u00e9dente',prox:'Photo suivante',amp:'Agrandir la photo'}
};
function _fzT(k){ var l='pt'; try{ l=(window.FP&&FP.lang)||'pt'; }catch(e){} var L=_FZ_T[l]||_FZ_T.pt; return L[k]||_FZ_T.pt[k]; }
function _fzMouse(){ try{ return window.matchMedia('(hover: hover) and (pointer: fine)').matches; }catch(e){ return false; } }
function _fzCss(){
  if(document.getElementById('fzCss')) return;
  var st=document.createElement('style'); st.id='fzCss';
  st.textContent=
   '#catMainPhoto,#abMainPhoto{cursor:zoom-in;-webkit-tap-highlight-color:transparent}'
  +'.fz-bdg{position:absolute;width:34px;height:34px;border-radius:50%;background:rgba(10,10,10,.62);border:1px solid rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;pointer-events:none;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);z-index:2}'
  +'.fz-bdg svg{width:17px;height:17px}'
  +'#fzLens{position:fixed;pointer-events:none;z-index:50;background-repeat:no-repeat;opacity:0;transition:opacity .18s;border-radius:10px;box-shadow:0 0 0 1px rgba(255,255,255,.08)}'
  +'#fzLens.on{opacity:1}'
  +'#fzBox{position:fixed;inset:0;z-index:2147483000;background:#070707;display:flex;flex-direction:column;opacity:0;transition:opacity .22s;touch-action:none;-webkit-user-select:none;user-select:none;overscroll-behavior:contain}'
  +'#fzBox.on{opacity:1}'
  +'#fzBox .fz-top{flex:none;display:flex;align-items:center;justify-content:space-between;padding:12px 14px;padding-top:max(12px,env(safe-area-inset-top))}'
  +"#fzBox .fz-ct{color:#cfcfcf;font:600 13px/1 'Barlow Condensed',sans-serif;letter-spacing:2.5px}"
  +'#fzBox .fz-x{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);color:#fff;font-size:24px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}'
  +'#fzBox .fz-x:hover{border-color:var(--orange,#e8600a)}'
  +'#fzBox .fz-st{flex:1;min-height:0;position:relative;overflow:hidden}'
  +'#fzBox .fz-st img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;transform-origin:50% 50%;will-change:transform;-webkit-user-drag:none;user-select:none}'
  +'#fzBox .fz-st img.fz-an{transition:transform .25s ease}'
  +'#fzBox .fz-nv{position:absolute;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(20,20,20,.55);color:#fff;font-size:26px;cursor:pointer;display:none;align-items:center;justify-content:center;z-index:2}'
  +'#fzBox .fz-nv:hover{border-color:var(--orange,#e8600a)}'
  +'#fzBox .fz-nv.a{left:18px}#fzBox .fz-nv.b{right:18px}'
  +'#fzBox.fz-m .fz-nv{display:flex}'
  +'#fzBox .fz-th{flex:none;display:flex;gap:8px;justify-content:center;padding:10px 12px;padding-bottom:max(14px,env(safe-area-inset-bottom));overflow-x:auto}'
  +'#fzBox .fz-th img{width:54px;height:54px;object-fit:cover;border-radius:6px;border:2px solid transparent;opacity:.55;cursor:pointer;flex:none;transition:opacity .15s}'
  +'#fzBox .fz-th img.on{border-color:var(--orange,#e8600a);opacity:1}'
  +'#fzBox .fz-dc{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:rgba(20,20,20,.78);color:#e8e8e8;font-size:12.5px;padding:9px 14px;border-radius:20px;white-space:nowrap;pointer-events:none;transition:opacity .5s;z-index:2}';
  document.head.appendChild(st);
}
/* fotos e posicao da galeria de onde o clique veio */
function _fzLista(img){
  if(img&&img.__fr) return {u:img.__fr.slice(),i:0};   /* fotos reais do quadro LEGO */
  var u=[], i=0;
  try{
    if(img.id==='catMainPhoto'){ u=_catFotos().slice(); i=S.incFotoIdx||0; }
    else{
      var ts=document.querySelectorAll('#abThumbs img');
      for(var k=0;k<ts.length;k++) u.push(ts[k].getAttribute('src'));
      i=(typeof _AB_GI!=='undefined')?_AB_GI:0;
    }
  }catch(e){}
  if(!u.length) u=[img.getAttribute('src')];
  if(i<0||i>=u.length) i=0;
  return {u:u,i:i};
}
/* --- tela cheia --- */
function _fzAbre(img){
  try{
    _fzCss(); _fzLupaSai();
    var L=_fzLista(img); _FZ.urls=L.u; _FZ.i=L.i; _FZ.orig=img.id; _FZ.on=true;
    var b=document.getElementById('fzBox'); if(b) b.parentNode.removeChild(b);
    b=document.createElement('div'); b.id='fzBox'; b.setAttribute('role','dialog'); b.setAttribute('aria-modal','true');
    if(_fzMouse()) b.className='fz-m';
    var th=_FZ.urls.length>1?_FZ.urls.map(function(u,k){ return '<img src="'+_fzEsc(u)+'" data-k="'+k+'" alt="">'; }).join(''):'';
    b.innerHTML='<div class="fz-top"><span class="fz-ct" id="fzCt"></span><button type="button" class="fz-x" id="fzX" aria-label="'+_fzEsc(_fzT('fechar'))+'">\u00d7</button></div>'
      +'<div class="fz-st" id="fzSt"><img id="fzImg" alt="" draggable="false">'
      +(_FZ.urls.length>1?'<button type="button" class="fz-nv a" id="fzA" aria-label="'+_fzEsc(_fzT('ant'))+'">\u2039</button><button type="button" class="fz-nv b" id="fzB" aria-label="'+_fzEsc(_fzT('prox'))+'">\u203a</button>':'')
      +(!_fzMouse()&&!_FZ.dica?'<div class="fz-dc" id="fzDc">'+_fzEsc(_fzT('dica'))+'</div>':'')
      +'</div>'+(th?'<div class="fz-th" id="fzTh">'+th+'</div>':'');
    document.body.appendChild(b);
    _FZ.htmlOv=document.documentElement.style.overflow; _FZ.bodyOv=document.body.style.overflow;
    document.documentElement.style.overflow='hidden'; document.body.style.overflow='hidden';
    _fzMostra(_FZ.i);
    document.getElementById('fzX').onclick=function(){ _fzFecha(); };
    var a=document.getElementById('fzA'), z=document.getElementById('fzB');
    if(a) a.onclick=function(e){ e.stopPropagation(); _fzVai(-1); };
    if(z) z.onclick=function(e){ e.stopPropagation(); _fzVai(1); };
    var t=document.getElementById('fzTh');
    if(t) t.onclick=function(e){ var k=e.target&&e.target.getAttribute('data-k'); if(k!=null) _fzMostra(parseInt(k,10)); };
    var st=document.getElementById('fzSt');
    st.addEventListener('pointerdown',_fzPd); st.addEventListener('pointermove',_fzPm);
    st.addEventListener('pointerup',_fzPu); st.addEventListener('pointercancel',_fzPu);
    st.addEventListener('wheel',_fzRoda,{passive:false});
    st.addEventListener('dblclick',function(e){ if(_fzMouse()) _fzDuplo(e.clientX,e.clientY); });
    if(!_FZ.dica){ _FZ.dica=true; setTimeout(function(){ var d=document.getElementById('fzDc'); if(d) d.style.opacity='0'; },2600); }
    /* o Voltar do celular fecha a foto em vez de sair do site */
    try{ history.pushState({fz:1},'',location.href); _FZ.hist=true; }catch(e){ _FZ.hist=false; }
    requestAnimationFrame(function(){ b.classList.add('on'); });
  }catch(e){ _FZ.on=false; }
}
function _fzEsc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function _fzFecha(doVoltar){
  if(!_FZ.on) return;
  _FZ.on=false;
  var b=document.getElementById('fzBox');
  document.documentElement.style.overflow=_FZ.htmlOv||''; document.body.style.overflow=_FZ.bodyOv||'';
  /* a ficha fica na ultima foto que o cliente viu */
  try{
    if(_FZ.orig==='catMainPhoto'&&typeof trocarFotoIncluso==='function') trocarFotoIncluso(_FZ.i);
    else if(_FZ.orig==='abMainPhoto'&&typeof _abGaleriaIr==='function') _abGaleriaIr(_FZ.i);
  }catch(e){}
  if(b){ b.classList.remove('on'); setTimeout(function(){ if(b.parentNode) b.parentNode.removeChild(b); },230); }
  if(_FZ.hist&&!doVoltar){ _FZ.hist=false; try{ if(history.state&&history.state.fz) history.back(); }catch(e){} }
  _FZ.hist=false;
}
window.addEventListener('popstate',function(){ if(_FZ.on){ _FZ.hist=false; _fzFecha(true); } });
document.addEventListener('keydown',function(e){
  if(!_FZ.on) return;
  if(e.key==='Escape') _fzFecha();
  else if(e.key==='ArrowRight') _fzVai(1);
  else if(e.key==='ArrowLeft') _fzVai(-1);
});
function _fzMostra(k){
  var n=_FZ.urls.length; if(!n) return;
  _FZ.i=((k%n)+n)%n; _FZ.s=1; _FZ.x=0; _FZ.y=0;
  var im=document.getElementById('fzImg'); if(!im) return;
  im.classList.remove('fz-an'); im.style.transform=''; im.style.opacity='';
  im.src=_FZ.urls[_FZ.i];
  var c=document.getElementById('fzCt'); if(c) c.textContent=n>1?((_FZ.i+1)+' / '+n):'';
  var ts=document.querySelectorAll('#fzTh img');
  for(var q=0;q<ts.length;q++) ts[q].classList.toggle('on',q===_FZ.i);
  if(ts[_FZ.i]&&ts[_FZ.i].scrollIntoView) try{ ts[_FZ.i].scrollIntoView({block:'nearest',inline:'center'}); }catch(e){}
}
function _fzVai(d){ if(_FZ.urls.length>1) _fzMostra(_FZ.i+d); }
/* tamanho da foto na tela (object-fit: contain) */
function _fzCaixa(){
  var st=document.getElementById('fzSt'), im=document.getElementById('fzImg');
  var W=st?st.clientWidth:0, H=st?st.clientHeight:0, nw=(im&&im.naturalWidth)||W, nh=(im&&im.naturalHeight)||H;
  var r=Math.min(W/nw,H/nh)||1;
  return {W:W,H:H,w:nw*r,h:nh*r};
}
function _fzLimita(){
  var c=_fzCaixa();
  var mx=Math.max(0,(c.w*_FZ.s-c.W)/2), my=Math.max(0,(c.h*_FZ.s-c.H)/2);
  _FZ.x=Math.max(-mx,Math.min(mx,_FZ.x)); _FZ.y=Math.max(-my,Math.min(my,_FZ.y));
}
function _fzAplica(anima,extraX,extraY,op){
  var im=document.getElementById('fzImg'); if(!im) return;
  im.classList.toggle('fz-an',!!anima);
  im.style.transform='translate('+(_FZ.x+(extraX||0))+'px,'+(_FZ.y+(extraY||0))+'px) scale('+_FZ.s+')';
  im.style.opacity=(op==null?'':String(op));
  var b=document.getElementById('fzBox'); if(b) b.style.background=(op==null?'':'rgba(7,7,7,'+op.toFixed(3)+')');
}
/* amplia mantendo parado o ponto (px,py) da tela */
function _fzZoomEm(s,px,py){
  var st=document.getElementById('fzSt'); if(!st) return;
  var r=st.getBoundingClientRect(), cx=px-r.left-r.width/2, cy=py-r.top-r.height/2;
  s=Math.max(1,Math.min(_FZ_MAX,s));
  var qx=(cx-_FZ.x)/_FZ.s, qy=(cy-_FZ.y)/_FZ.s;
  _FZ.s=s; _FZ.x=cx-s*qx; _FZ.y=cy-s*qy;
  if(s===1){ _FZ.x=0; _FZ.y=0; }
  _fzLimita();
}
function _fzDuplo(px,py){
  if(_FZ.s>1.05) _fzZoomEm(1,px,py); else _fzZoomEm(2.5,px,py);
  _fzAplica(true);
}
function _fzRoda(e){
  e.preventDefault();
  _fzZoomEm(_FZ.s*(e.deltaY<0?1.18:1/1.18),e.clientX,e.clientY); _fzAplica(false);
}
function _fzDist(){ var k=Object.keys(_FZ.pts); if(k.length<2) return 0; var a=_FZ.pts[k[0]], b=_FZ.pts[k[1]]; return Math.hypot(a.x-b.x,a.y-b.y); }
function _fzMeio(){ var k=Object.keys(_FZ.pts), a=_FZ.pts[k[0]], b=_FZ.pts[k[1]]||a; return {x:(a.x+b.x)/2,y:(a.y+b.y)/2}; }
function _fzPd(e){
  if(e.target&&e.target.classList&&e.target.classList.contains('fz-nv')) return;
  try{ e.currentTarget.setPointerCapture(e.pointerId); }catch(x){}
  _FZ.pts[e.pointerId]={x:e.clientX,y:e.clientY};
  var n=Object.keys(_FZ.pts).length;
  if(n===1){ _FZ.p0={x:e.clientX,y:e.clientY}; _FZ.x0=_FZ.x; _FZ.y0=_FZ.y; _FZ.t0=Date.now(); _FZ.mov=false; _FZ.dx=0; _FZ.dy=0; _FZ.modo=''; }
  if(n===2){ _FZ.d0=_fzDist(); _FZ.s0=_FZ.s; var m=_fzMeio(); _FZ.m0=m; _FZ.mov=true; _FZ.modo='pinca';
    var st=document.getElementById('fzSt'), r=st.getBoundingClientRect();
    _FZ.q={x:(m.x-r.left-r.width/2-_FZ.x)/_FZ.s, y:(m.y-r.top-r.height/2-_FZ.y)/_FZ.s}; }
}
function _fzPm(e){
  if(!_FZ.pts[e.pointerId]) return;
  _FZ.pts[e.pointerId]={x:e.clientX,y:e.clientY};
  var n=Object.keys(_FZ.pts).length;
  if(n>=2&&_FZ.d0){
    var st=document.getElementById('fzSt'), r=st.getBoundingClientRect(), m=_fzMeio();
    var s=Math.max(1,Math.min(_FZ_MAX,_FZ.s0*_fzDist()/_FZ.d0));
    _FZ.s=s; _FZ.x=(m.x-r.left-r.width/2)-s*_FZ.q.x; _FZ.y=(m.y-r.top-r.height/2)-s*_FZ.q.y;
    if(s===1){ _FZ.x=0; _FZ.y=0; }
    _fzLimita(); _fzAplica(false); return;
  }
  if(!_FZ.p0) return;
  var dx=e.clientX-_FZ.p0.x, dy=e.clientY-_FZ.p0.y;
  if(!_FZ.mov&&Math.hypot(dx,dy)>8) _FZ.mov=true;
  if(!_FZ.mov) return;
  if(_FZ.s>1.02){ _FZ.x=_FZ.x0+dx; _FZ.y=_FZ.y0+dy; _fzLimita(); _fzAplica(false); return; }
  if(!_FZ.modo) _FZ.modo=(Math.abs(dy)>Math.abs(dx)&&dy>0)?'fecha':'lado';
  _FZ.dx=dx; _FZ.dy=dy;
  if(_FZ.modo==='fecha') _fzAplica(false,0,Math.max(0,dy),Math.max(0.25,1-Math.max(0,dy)/450));
  else _fzAplica(false,dx,0);
}
function _fzPu(e){
  var tinha=!!_FZ.pts[e.pointerId];
  delete _FZ.pts[e.pointerId];
  var n=Object.keys(_FZ.pts).length;
  if(n===1){ var k=Object.keys(_FZ.pts)[0]; _FZ.p0={x:_FZ.pts[k].x,y:_FZ.pts[k].y}; _FZ.x0=_FZ.x; _FZ.y0=_FZ.y; _FZ.d0=0; _FZ.modo='pan'; return; }
  if(n>0||!tinha) return;
  _FZ.d0=0;
  if(!_FZ.mov&&e.pointerType==='mouse'&&_FZ.s<=1.02){
    /* computador: clique fora da foto fecha */
    var c=_fzCaixa(), st=document.getElementById('fzSt'), r=st.getBoundingClientRect();
    var ix=e.clientX-r.left-r.width/2, iy=e.clientY-r.top-r.height/2;
    if(Math.abs(ix)>c.w/2||Math.abs(iy)>c.h/2) _fzFecha();
    return;
  }
  if(!_FZ.mov&&e.pointerType!=='mouse'){
    var ag=Date.now();
    if(ag-_FZ.ult<300){ _FZ.ult=0; _fzDuplo(e.clientX,e.clientY); } else _FZ.ult=ag;
    return;
  }
  if(_FZ.s<=1.02){
    if(_FZ.modo==='fecha'&&_FZ.dy>110){ _fzFecha(); return; }
    if(_FZ.modo==='lado'&&Math.abs(_FZ.dx)>60&&_FZ.urls.length>1){ _fzVai(_FZ.dx<0?1:-1); return; }
    _FZ.s=1; _FZ.x=0; _FZ.y=0; _fzAplica(true);
  }
  _FZ.modo='';
}
/* --- computador: lupa dentro da propria foto --- */
function _fzLupa(img,cx,cy){
  var r0=img.getBoundingClientRect(), nw=img.naturalWidth, nh=img.naturalHeight;
  if(!r0.width||!r0.height||!img.complete||!nw||!nh){ _fzLupaSai(); return; }
  /* 29/12/2026: a caixa da foto pode ser mais larga que a imagem (object-fit:contain,
     layout de janela estreita). A lupa usa so a area pintada, na proporcao da foto;
     antes ela esticava a imagem para o tamanho da caixa inteira. */
  var k=Math.min(r0.width/nw,r0.height/nh), r={width:nw*k,height:nh*k};
  r.left=r0.left+(r0.width-r.width)/2; r.top=r0.top+(r0.height-r.height)/2;
  if(cx<r.left||cx>r.left+r.width||cy<r.top||cy>r.top+r.height){ _fzLupaSai(); return; }
  var l=document.getElementById('fzLens');
  if(!l){ _fzCss(); l=document.createElement('div'); l.id='fzLens'; document.body.appendChild(l); }
  var src=img.currentSrc||img.src;
  if(l.getAttribute('data-src')!==src){ l.style.backgroundImage='url("'+String(src).replace(/"/g,'%22')+'")'; l.setAttribute('data-src',src); }
  var Z=_FZ_LUPA;
  l.style.left=r.left+'px'; l.style.top=r.top+'px'; l.style.width=r.width+'px'; l.style.height=r.height+'px';
  l.style.backgroundSize=(r.width*Z)+'px '+(r.height*Z)+'px';
  var px=Math.max(0,Math.min(r.width,cx-r.left)), py=Math.max(0,Math.min(r.height,cy-r.top));
  l.style.backgroundPosition=(-px*(Z-1))+'px '+(-py*(Z-1))+'px';
  l.classList.add('on');
}
function _fzLupaSai(){ var l=document.getElementById('fzLens'); if(l) l.classList.remove('on'); }
document.addEventListener('mousemove',function(e){
  if(_FZ.on||!_fzMouse()) return;
  var t=e.target;
  if(t&&_FZ_IDS[t.id]&&t.tagName==='IMG') _fzLupa(t,e.clientX,e.clientY); else _fzLupaSai();
},true);
window.addEventListener('scroll',_fzLupaSai,true);
window.addEventListener('resize',_fzLupaSai);
document.addEventListener('click',function(e){
  var t=e.target;
  if(t&&_FZ_IDS[t.id]&&t.tagName==='IMG'){ e.preventDefault(); _fzAbre(t); }
},true);
/* selo de lupa no canto da foto (celular), em cima da parte que tem imagem */
function _fzSelo(img){
  try{
    if(!img||!img.parentNode||_fzMouse()) return;
    var p=img.parentNode;
    if(getComputedStyle(p).position==='static') p.style.position='relative';
    var b=p.querySelector(':scope > .fz-bdg');
    if(!b){ _fzCss(); b=document.createElement('span'); b.className='fz-bdg'; b.setAttribute('aria-hidden','true');
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg>';
      p.appendChild(b); }
    var nw=img.naturalWidth, nh=img.naturalHeight, w=img.clientWidth, h=img.clientHeight;
    if(!nw||!w) return;
    var r=Math.min(w/nw,h/nh), cw=nw*r, ch=nh*r;
    var left=img.offsetLeft+(w-cw)/2+cw-34-10, top=img.offsetTop+(h-ch)/2+ch-34-10;
    b.style.left=Math.round(left)+'px'; b.style.top=Math.round(top)+'px';
  }catch(e){}
}
document.addEventListener('load',function(e){
  var t=e.target; if(t&&_FZ_IDS[t.id]&&t.tagName==='IMG') _fzSelo(t);
},true);
window.addEventListener('resize',function(){ for(var k in _FZ_IDS){ var im=document.getElementById(k); if(im&&im.complete) _fzSelo(im); } });

/* === FOTOS REAIS DO PRODUTO -- quadros para LEGO (03/12/2026) ===
   O preview e' uma amostra de layout. Este botao mostra as fotos de verdade do
   quadro pronto, que o Rodolfo sobe no /painel (aba LEGO > Fundos do modelo >
   "Fotos reais do produto"). Elas chegam no /catalogo em fundos[modelo].real.
   O botao fica na coluna ao lado do preview, embaixo do exemplo de proporcao,
   e so aparece quando o modelo tem pelo menos uma foto. Abre a mesma tela cheia
   do zoom (pinca, toque duplo, deslizar). */
var _FR_ESTILO='B';
var _FR_T={
  pt:{b:'FOTOS REAIS DO PRODUTO',s:'{n} fotos do quadro pronto'},
  en:{b:'REAL PRODUCT PHOTOS',s:'{n} photos of the finished frame'},
  es:{b:'FOTOS REALES DEL PRODUCTO',s:'{n} fotos del cuadro terminado'},
  fr:{b:'PHOTOS R\u00c9ELLES DU PRODUIT',s:'{n} photos du cadre fini'}
};
function _frLang(){ var l='pt'; try{ l=(window.FP&&FP.lang)||'pt'; }catch(e){} return _FR_T[l]?l:'pt'; }
function _frFotos(){
  try{
    var m=(typeof S!=='undefined'&&S)?S.legoModel:null;
    var f=(m&&typeof LEGO_FUNDOS_DB!=='undefined'&&LEGO_FUNDOS_DB)?LEGO_FUNDOS_DB[m]:null;
    var a=(f&&Array.isArray(f.real))?f.real:[];
    return a.filter(function(x){ return x&&x.img; }).map(function(x){ return _fotoUrl(x.img); });
  }catch(e){ return []; }
}
function _frCss(){
  if(document.getElementById('frCss')) return;
  var st=document.createElement('style'); st.id='frCss';
  st.textContent=
   '.fr-a{display:flex;align-items:center;justify-content:center;gap:7px;width:100%;margin:12px 0 0;padding:9px 6px;background:rgba(232,96,10,.08);border:1.5px solid rgba(232,96,10,.75);border-radius:8px;color:#f0873a;font-size:9px;letter-spacing:.8px;font-weight:700;text-transform:uppercase;cursor:pointer;font-family:inherit;line-height:1.3}'
  +'.fr-a:hover{background:rgba(232,96,10,.16)}.fr-a svg{width:15px;height:15px;flex:none}.fr-a i{font-style:normal;opacity:.7;font-weight:600}'
  +'.fr-b{display:block;width:100%;margin:12px 0 0;padding:9px;text-align:left;background:linear-gradient(125deg,rgba(232,96,10,.16),rgba(232,96,10,.03) 70%),#151515;border:1px solid rgba(232,96,10,.65);border-radius:10px;cursor:pointer;font-family:inherit;color:#fff;transition:border-color .2s}'
  +'.fr-b:hover{border-color:#e8600a}'
  +'.fr-b .fr-th{display:flex;gap:5px;margin-bottom:8px}.fr-b .fr-th span{flex:1;min-width:0;aspect-ratio:1;border-radius:6px;background:#0b0b0b center/cover no-repeat;position:relative}'
  +'.fr-b .fr-th span.mais::after{content:attr(data-mais);position:absolute;inset:0;border-radius:6px;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:#fff}'
  +".fr-b .fr-t{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:9.5px;letter-spacing:1px;font-weight:700;color:#f0873a;text-transform:uppercase;line-height:1.3}"
  +'.fr-b .fr-t b{font-size:15px;line-height:1;color:#e8600a}.fr-b .fr-s{font-size:10px;color:rgba(255,255,255,.55);margin-top:3px}';
  document.head.appendChild(st);
}
var _FR_CAM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function _frPinta(){
  try{
    var img=document.getElementById('legoScaleImg'); if(!img||!img.parentNode) return;
    var col=img.parentNode, b=document.getElementById('frBtn');
    var wrap=document.getElementById('legoPreviewWrap');
    if(wrap&&wrap.style.display==='none'&&!b) return;
    var u=_frFotos(), lg=_frLang();
    if(!u.length){ if(b) b.parentNode.removeChild(b); return; }
    var assin=_FR_ESTILO+'|'+lg+'|'+u.join('|');
    if(b&&b.getAttribute('data-fr')===assin&&b.parentNode===col) return;
    _frCss();
    var T=_FR_T[lg], h;
    if(_FR_ESTILO==='A'){
      h=_FR_CAM+'<span>'+T.b+' <i>('+u.length+')</i></span>';
    } else {
      var th=u.slice(0,3).map(function(x,k){
        var mais=(k===2&&u.length>3)?(' class="mais" data-mais="+'+(u.length-3)+'"'):'';
        return '<span'+mais+' style="background-image:url(\''+String(x).replace(/'/g,'%27')+'\')"></span>';
      }).join('');
      h='<div class="fr-th">'+th+'</div><div class="fr-t"><span>'+T.b+'</span><b>\u203a</b></div><div class="fr-s">'+T.s.replace('{n}',u.length)+'</div>';
    }
    if(!b){ b=document.createElement('button'); b.type='button'; b.id='frBtn'; b.onclick=function(){ _frAbre(); }; }
    b.className=(_FR_ESTILO==='A')?'fr-a':'fr-b';
    b.innerHTML=h; b.setAttribute('data-fr',assin); b.setAttribute('aria-label',T.b);
    if(b.parentNode!==col) col.appendChild(b);
  }catch(e){}
}
function _frAbre(){
  var u=_frFotos(); if(!u.length) return;
  try{ if(typeof _fzAbre==='function'){ _fzAbre({id:'frReal',__fr:u,getAttribute:function(){ return u[0]; }}); return; } }catch(e){}
  try{ window.open(u[0],'_blank'); }catch(e){}
}
setInterval(_frPinta,700);
