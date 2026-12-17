import re
src=open('orig/f-fulfillment.html',encoding='utf-8').read()
s=src
def sub1(old,new,count=1):
    global s
    assert s.count(old)>=1,old[:60]
    s=s.replace(old,new,count)

# ---- 1. quitar Sorting de sacas (markup)
s=re.sub(r'<main class="wrap view" id="vSort" hidden>.*?</main>\s*','',s,flags=re.S)
s=re.sub(r'<div class="cmodal" id="cm" hidden>.*?</div>\s*</div>\s*</div>\s*','',s,count=1,flags=re.S)
s=re.sub(r'\s*<a class="pcta pcta--go" id="navSort"[^>]*>.*?</a>','',s,flags=re.S)
s=re.sub(r'\s*<div class="grp" id="sSamples".*?</div>','',s,count=1,flags=re.S)
s=s.replace('<button class="ma-btn ma-btn--secondary" type="button" id="goSort">Ir a sorting</button>','')
# ---- 1b. quitar Sorting de sacas (JS)
a=s.index('/* ================= SORTING DE SACAS')
b=s.index('I.print2=')
s=s[:a]+s[b:]
s=s.replace('document.title','document.title')  # noop
s=s.replace('render();setView(curView());','render();refreshMesa();setTimeout(()=>$("code").focus(),0);')

# ---- 2. chip de mesa + banner
m=re.search(r'<span class="dchip">(<svg.*?</svg>)Mesa recepción Miami</span>',s,flags=re.S)
sub1(m.group(0),'<span class="dchip" id="mesaChip">'+m.group(1)+'<span id="mesaTxt">Mesa recepción Miami</span></span>')
sub1('<div class="top2">','''<div class="mbanner" id="mBanner" role="alert" hidden>
    <div><b id="mbT"></b><span id="mbD"></span></div>
    <button class="ma-btn ma-btn--secondary" type="button" id="mbPick">Elegir mesa de Recepción</button>
  </div>

  <div class="top2">''')

# ---- 3. modales nuevos (bloqueo + elegir mesa)
modals='''
<div class="cmodal" id="blk" hidden>
  <div class="ma-modal ma-confirm" role="alertdialog" aria-modal="true" aria-labelledby="bT" aria-describedby="bW">
    <div class="ma-confirm__art"><span data-art="crate"></span><button class="ma-modal__close" type="button" id="bX" aria-label="Cerrar"><span data-icon="x"></span></button></div>
    <div class="ma-confirm__body">
      <h3 class="ma-confirm__title" id="bT"><span id="bTt"></span><span class="ma-confirm__title-code" id="bC"></span></h3>
      <p class="ma-confirm__text" id="bW"></p>
      <div class="ma-info"><span>Qué pasa con la saca</span><b>Queda sin procesar · HB-1 no registrado</b></div>
      <div class="ma-info-grid">
        <div class="ma-info"><span>Tu mesa</span><b id="bMesa"></b></div>
        <div class="ma-info"><span>Plantilla</span><b id="bTpl"></b></div>
      </div>
      <div class="ma-confirm__actions">
        <button class="ma-btn ma-btn--primary ma-btn--lg ma-btn--block" type="button" id="bPick">Elegir mesa de Recepción</button>
        <button class="ma-btn ma-btn--soft ma-btn--lg ma-btn--block" type="button" id="bSup">Avisar al supervisor</button>
        <button class="ma-btn ma-btn--ghost ma-btn--lg ma-btn--block" type="button" id="bClose">Cancelar</button>
      </div>
    </div>
  </div>
</div>
<div class="cmodal" id="mm" hidden>
  <div class="ma-modal" role="dialog" aria-modal="true" aria-labelledby="mmT">
    <div class="ma-modal__head"><h3 class="ma-modal__title" id="mmT">Elegir mesa de Recepción</h3><button class="ma-modal__close" type="button" id="mmX" aria-label="Cerrar"><span data-icon="x"></span></button></div>
    <div class="ma-modal__body">
      <p style="margin:0 0 14px;color:var(--ma-color-neutral-slate)">Solo puedes recibir sacas en una mesa con plantilla de Recepción de sacas.</p>
      <div class="mlist" id="mmList"></div>
    </div>
    <div class="ma-modal__foot"><button class="ma-btn ma-btn--ghost ma-btn--lg" type="button" id="mmNo">Cancelar</button></div>
  </div>
</div>
'''
sub1('<footer class="pfoot"',modals+'<footer class="pfoot"')

# ---- 4. selector de escenario en el pie del prototipo
sub1('<div class="grp pfoot__opts">','''<div class="grp" id="mesaSim" aria-label="Simular la mesa del usuario">
      <span class="pfoot__k">Mesa del usuario</span>
      <select class="psel" id="mesaSel" aria-label="Escenario de mesa">
        <option value="ok">Con mesa y plantilla de Recepción</option>
        <option value="none">Sin mesa asignada</option>
        <option value="notpl">Mesa sin plantilla</option>
        <option value="nonrec">Mesa con plantilla que no es de Recepción</option>
        <option value="norules">Plantilla de Recepción sin reglas</option>
      </select>
    </div>
    <div class="grp pfoot__opts">''')

# ---- 5. CSS
css='''
.mbanner{display:flex;align-items:center;justify-content:space-between;gap:var(--ma-space-4);flex-wrap:wrap;margin:0 0 var(--ma-space-4);padding:var(--ma-space-3) var(--ma-space-4);border-radius:var(--ma-radius-lg);background:var(--ma-color-brand-orange-soft);border:1px solid var(--ma-color-status-warning);color:var(--ma-color-neutral-ink);font:var(--text-body)}
.mbanner[hidden]{display:none}
.mbanner b{display:block;font-weight:var(--ma-font-weight-semibold);margin-bottom:2px}
.mbanner span{color:var(--ma-color-neutral-ink-2)}
#mesaChip.dchip--warn{background:var(--ma-color-brand-orange-soft);border-color:var(--ma-color-status-warning);color:var(--ma-color-neutral-ink)}
.mlist{display:flex;flex-direction:column;gap:var(--ma-space-2)}
.mitem{display:flex;align-items:center;justify-content:space-between;gap:var(--ma-space-3);width:100%;text-align:left;border:1px solid var(--ma-color-neutral-line);background:var(--ma-color-neutral-surface);border-radius:var(--ma-radius-md);padding:var(--ma-space-3) var(--ma-space-4);font:var(--text-body);color:var(--ma-color-neutral-ink);cursor:pointer}
.mitem:hover:not(:disabled){border-color:var(--ma-color-brand-green);background:var(--ma-color-brand-green-soft)}
.mitem:disabled{background:var(--ma-color-neutral-surface-2);color:var(--ma-color-neutral-muted);cursor:not-allowed}
.mitem b{display:block;font-weight:var(--ma-font-weight-semibold)}
.mitem small{display:block;font:var(--text-cell);color:var(--ma-color-neutral-slate);margin-top:2px}
.mitem .tag{font:var(--text-cell);font-weight:var(--ma-font-weight-semibold);white-space:nowrap}
.is-pending td{background:var(--ma-color-neutral-surface-2)}
.psel{font:500 13px var(--font-base);border-radius:999px;border:1px solid rgba(255,255,255,.28);background:#0f1528;color:#fff;padding:6px 10px;max-width:280px}
'''
sub1('</style>',css+'</style>')

# ---- 6. JS
sub1('function renderRows(flash){','function renderRows0(flash){')
sub1('function receive(rec){','function receive0(rec){')
sub1('const focusScan=keep=>setTimeout(()=>{if(!$("vRec")||$("vRec").hidden)return;','const focusScan=keep=>setTimeout(()=>{if(!$("vRec")||$("vRec").hidden)return;if(!$("blk").hidden||!$("mm").hidden)return;')
sub1('else{const r=make(s);known.set(r.code,r);receive(r)}','else{const r=make(s);known.set(r.code,r);receive(r)}')
sub1('if(s==="reset"){S.rows=[];'.replace('"','\\"') if False else 'if(s===\\"reset\\"){S.rows=[];','if(s===\\"reset\\"){S.pending=[];S.rows=[];') if False else None
js_new=r'''
/* ================= MESA DEL USUARIO / BLOQUEO SIN PLANTILLA DE RECEPCIÓN ================= */
const MESAS=[
  {id:1,name:"Mesa recepción Miami",tpl:"Recepción HUB Miami",type:"rec",rules:1},
  {id:2,name:"Mesa recepción Miami 2",tpl:"Recepción HUB Miami",type:"rec",rules:1},
  {id:3,name:"Mesa auxiliar Miami",tpl:null,type:null,rules:0}
];
const SIM={
  ok:()=>MESAS[0],
  none:()=>null,
  notpl:()=>MESAS[2],
  nonrec:()=>({id:9,name:"Mesa clasificación Miami",tpl:"Sorter Miami · turno día",type:"sorter",rules:2}),
  norules:()=>({id:8,name:"Mesa recepción Miami",tpl:"Recepción HUB Miami",type:"rec",rules:0})
};
let UMESA=SIM.ok();S.pending=[];
const mesaOk=m=>!!(m&&m.tpl&&m.type==="rec"&&m.rules>0);
function blockInfo(){
  const m=UMESA;
  if(!m)return{c:"A",t:"Sin mesa asignada",w:"No tienes una mesa asignada.",d:"Elige una mesa de Recepción o pide a tu supervisor que te asigne una."};
  if(!m.tpl)return{c:"B",t:"Mesa sin plantilla",w:`${m.name} no tiene plantilla asignada.`,d:"Elige otra mesa o pide a tu supervisor que le asigne una plantilla de Recepción de sacas."};
  if(m.type!=="rec")return{c:"C",t:"Mesa sin Recepción",w:`${m.name} usa la plantilla ${m.tpl}, que no es de Recepción de sacas.`,d:"Elige una mesa de Recepción para continuar."};
  if(!m.rules)return{c:"D",t:"Plantilla sin reglas",w:`La plantilla ${m.tpl} no tiene reglas de caja.`,d:"Avisa a tu supervisor: sin reglas no se puede decidir el destino de la saca."};
  return null;
}
const _ICO_UNUSED='<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="10" width="18" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/></svg>';
function refreshMesa(){
  const b=blockInfo();
  $("mesaTxt").textContent=UMESA?UMESA.name+(UMESA.tpl?"":" · sin plantilla"):"Sin mesa asignada";
  $("mesaChip").classList.toggle("dchip--warn",!!b);
  $("mBanner").hidden=!b;
  if(b){$("mbT").textContent="No puedes recibir sacas todavía";$("mbD").textContent=b.w+" "+b.d}
  $("mesaSel").value=Object.keys(SIM).find(k=>{const x=SIM[k]();return(x&&UMESA&&x.name===UMESA.name&&x.tpl===UMESA.tpl&&x.rules===UMESA.rules)||(!x&&!UMESA)})||"ok";
}
function receive(rec){
  const b=blockInfo();
  if(!b){receive0(rec);return}
  holdScan(rec.code,b);
}
function holdScan(code,b){
  if(EV){cancelAnimationFrame(EV.raf);finish(EV.r)}
  S.pending=S.pending.filter(p=>p.code!==code);
  S.pending.unshift({code,at:new Date(),why:b.t,notified:false});
  if($("sound").checked&&!say("Sin mesa"))beep("err",true);
  showBlk(code,b);renderRows();
}
function showBlk(code,b){
  b=b||blockInfo();if(!b)return;
  $("blk").dataset.code=code;
  $("bTt").textContent="No puedes recibir la saca";$("bC").textContent=code;
  $("bW").textContent=b.w+" "+b.d;
  $("bMesa").textContent=UMESA?UMESA.name:"Sin mesa";$("bTpl").textContent=UMESA&&UMESA.tpl?UMESA.tpl:"Sin plantilla";
  const any=MESAS.some(mesaOk);$("bPick").hidden=!any||b.c==="D";
  $("blk").hidden=false;($("bPick").hidden?$("bSup"):$("bPick")).focus();
}
function closeBlk(){$("blk").hidden=true;focusScan()}
$("bClose").addEventListener("click",closeBlk);$("bX").addEventListener("click",closeBlk);$("mmX").addEventListener("click",()=>closeMesas());
$("bSup").addEventListener("click",()=>{
  const code=$("blk").dataset.code,p=S.pending.find(x=>x.code===code);if(p)p.notified=true;
  toast("Supervisor avisado",`${code} · ${UMESA?UMESA.name:"sin mesa"} · ${hhmm(new Date())}`);
  $("blk").hidden=true;renderRows();focusScan();
});
$("bPick").addEventListener("click",()=>{$("blk").hidden=true;openMesas()});
$("mbPick").addEventListener("click",openMesas);
function openMesas(){
  $("mmList").innerHTML=MESAS.map(m=>{const ok=mesaOk(m);
    return `<button type="button" class="mitem" data-mesa="${m.id}" ${ok?"":"disabled"}><span><b>${esc(m.name)}</b><small>${esc(m.tpl?("Plantilla: "+m.tpl):"Sin plantilla")}</small></span><span class="tag">${ok?"Disponible":"No es de Recepción"}</span></button>`}).join("");
  $("mm").hidden=false;const f=$("mmList").querySelector("button:not(:disabled)");(f||$("mmNo")).focus();
}
function closeMesas(){$("mm").hidden=true;focusScan()}
$("mmNo").addEventListener("click",closeMesas);
$("mm").addEventListener("keydown",e=>{if(e.key==="Escape")closeMesas()});
$("mmList").addEventListener("click",e=>{
  const b=e.target.closest("[data-mesa]");if(!b)return;
  UMESA=MESAS.find(m=>m.id===+b.dataset.mesa);$("mm").hidden=true;refreshMesa();
  const q=S.pending.slice().reverse();S.pending=[];
  toast("Mesa asignada",`${UMESA.name} · ${UMESA.tpl}`);
  q.forEach(p=>receive0(lookup(p.code)));
  render();focusScan();
});
$("mesaSel").addEventListener("change",e=>{UMESA=SIM[e.target.value]();refreshMesa();if(!blockInfo())S.pending.length&&toast("Ya tienes mesa",`${S.pending.length} saca(s) esperan: reintenta desde la lista.`,true);renderRows();focusScan()});
$("blk").addEventListener("keydown",e=>{
  if(e.key==="Escape"){e.preventDefault();closeBlk();return}
  if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$("blk").hidden=true;const i=$("code");i.value=e.key;i.focus()}
});
function renderRows(flash){
  renderRows0(flash);
  if(!S.pending.length)return;
  const tb=$("rows");
  if(!S.rows.length)tb.innerHTML="";
  const html=S.pending.map(p=>`<tr class="is-pending"><td class="is-strong">${esc(p.code)}</td><td><span class="rdot" style="background:#94a3b8"></span>${esc(p.why)}</td><td>Sin procesar${p.notified?" · supervisor avisado":""}</td><td class="nowrap">${hhmm(p.at)}</td><td class="is-right"><button class="ma-btn ma-btn--secondary ma-btn--sm" type="button" data-retry="${esc(p.code)}">Reintentar</button></td></tr>`).join("");
  tb.insertAdjacentHTML("afterbegin",html);
  $("pg").textContent=`1-${S.rows.length+S.pending.length} / ${S.rows.length+S.pending.length}`;
}
document.addEventListener("click",e=>{
  const r=e.target.closest("[data-retry]");if(!r)return;
  const code=r.dataset.retry,b=blockInfo();
  if(b){showBlk(code,b);return}
  S.pending=S.pending.filter(p=>p.code!==code);receive0(lookup(code));render();
});
'''
sub1('I.print2=',js_new+'\nI.print2=')
# reset del turno limpia pendientes
s=s.replace('if(s==="reset"){S.rows=[];','if(s==="reset"){S.pending=[];S.rows=[];')
open('f-fulfillment.html','w',encoding='utf-8').write(s)
print(len(src),len(s))
