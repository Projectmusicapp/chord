// ===== PANTALLA: REPERTORIO (misa y evento, vista previa y PDF) =====
import {$,esc,guardar,crear,eliminar,eliminarVarios,vistas,ic,modal,aviso,sesion,nivelActivo} from "./base.js";
import {MOM,MES,fechaLarga,cancion,textosDespues,esPeticiones,lineasTx,lineasTxHtml,fcss,OKC} from "./hoja.js";
import {FIJAS,PROPOR,colorOk,CT,svgI as ico} from "./formato.js";
import {elegirEscala,textoEquipo,equipoDe,alCambiarEquipos} from "./equipos.js";
import {E,alCambiar} from "./estado.js";
import {infoLiturgica,aYmd} from "./liturgico.js";   // TIEMPOS: tiempo lit\u00fargico seg\u00fan la fecha del repertorio

const st=document.createElement('style');
st.textContent=`[data-vista=repertorio] .rcols{display:grid;grid-template-columns:400px minmax(0,1fr);gap:24px;align-items:start}
[data-vista=repertorio] .mrow{display:flex;align-items:center;gap:6px;padding:9px 0;border-bottom:1px solid var(--linea)}
[data-vista=repertorio] .mrow:last-child{border-bottom:0}
.mn{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.mn b{font-size:14.5px}.mn span{color:var(--azul-tx);font-weight:600;font-size:14.5px}.mn small,.fila small{color:var(--gris);font-weight:500;font-size:12.5px}
[data-vista=repertorio] .mrow .ic{width:34px;height:34px}
.sec2{background:var(--capa);border-radius:var(--r-m);padding:12px;margin-top:12px;display:grid;gap:8px}[data-vista=repertorio] .dh{display:flex;align-items:center;gap:6px}
.seg{display:flex;background:var(--suave);border-radius:var(--r-m);padding:3px;gap:2px}.seg button{background:transparent;color:var(--azul-tx);flex:1;min-height:34px;border-radius:9px}.seg button.on{background:var(--azul);color:#fff}
.rhead{display:grid;gap:12px;margin-bottom:6px}
.rtabs{display:flex;align-items:center;gap:8px}
.rtabs .seg{min-width:200px}
.rtabs .seg button{padding:6px 16px}
.rtabs [data-nuevo]{width:40px;padding:0}
.tipochip{display:inline-block;background:var(--suave);color:var(--azul-tx);border-radius:999px;padding:3px 12px;font-size:13px;font-weight:700}
.azesc{display:grid;grid-template-columns:1fr auto;gap:8px;margin-top:8px}.azesc button{min-width:0}
.escmisa{margin-top:8px}
.besc{min-width:0}.besc span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.besc.elegida{background:var(--oro-claro);color:var(--azul-tx);border:1px solid var(--oro-borde)}
.escsec{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--azul-tx);background:var(--oro-claro);border:1px solid var(--oro-borde);border-radius:999px;padding:3px 6px 3px 10px;justify-self:start;max-width:100%}
.escsec span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.escsec button{width:24px;height:24px;min-height:0;padding:0;background:transparent;color:var(--azul-tx)}.rhead .dos{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.momentos{margin-top:8px}
.escsec button.escver{display:flex;align-items:center;gap:6px;min-width:0;width:auto;height:auto;min-height:24px;padding:0;background:transparent;color:inherit;font:inherit;border:0;text-align:left;cursor:pointer}
.escsec button.escver:hover{filter:none;text-decoration:underline}
.eqpop{position:fixed;z-index:70;width:min(280px,calc(100vw - 16px));max-height:60vh;overflow:auto;background:var(--blanco);border:1px solid var(--linea);border-radius:var(--r-l);box-shadow:var(--sombra-2);padding:12px 14px;font-size:14px;color:var(--tx)}
.eqpop h3{font-size:14px;font-weight:800;color:var(--azul-tx);margin:0 0 8px}
.eqpop ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.eqpop li{display:flex;justify-content:space-between;gap:10px}.eqpop li small{color:var(--gris);font-weight:600;font-size:12.5px}
.eqpop p{margin:0;color:var(--gris);font-size:13px}
[data-vista=repertorio] .mrow .ic:disabled{opacity:.35;cursor:default!important}
.rcard{text-align:left;padding:16px 50px 16px 16px;display:flex;gap:14px;align-items:center}
.rcard .cf{flex:none;min-width:54px;padding:6px 6px!important;border-radius:var(--r-m);background:var(--capa);text-align:center;padding:6px 0;line-height:1.1}
.rcard .cf b{margin:0;font-size:20px;font-family:var(--fuente-titulo);color:var(--azul-tx)}.rcard .cf span{font-size:11.5px;font-weight:700;color:var(--gris);text-transform:capitalize}
.rcard .ri{min-width:0}.rcard .ri b{margin:0;font-size:15px}
.rcard small{display:block;color:var(--gris);margin-top:2px;font-weight:500}.rcard .ic{position:absolute;top:50%;right:10px;transform:translateY(-50%)}
.rcard .tipo{display:inline-block;background:var(--suave);color:var(--azul-tx);border-radius:999px;padding:1px 9px;font-size:12px;font-weight:700;margin-top:4px}
.fila{display:flex;flex-direction:column;align-items:flex-start;width:100%;background:var(--capa);color:var(--tx);margin-bottom:6px;text-align:left;font-weight:600}.fila:hover{background:var(--suave);filter:none}
.lista2{max-height:50vh;overflow:auto;margin-top:10px}
.txl{display:flex;align-items:center;justify-content:space-between;gap:8px}.txl [data-tt]{flex:1;min-width:0}
.txc{display:flex;gap:2px;opacity:.55}.txed:hover .txc,.txed:focus-within .txc{opacity:1}.txc .ic{width:26px;height:26px;min-height:0;padding:0}
.txed [contenteditable]{outline:none;border-radius:4px}.txed [contenteditable]:hover{background:var(--capa)}.txed [contenteditable]:focus{background:var(--oro-claro)}
.txed .txn{min-height:1.4em;margin-bottom:14px;padding:2px 0}
[data-ph]:empty::before{content:attr(data-ph);color:var(--gris);opacity:.7;text-transform:none;letter-spacing:0;font-weight:500}
.txed .tbx{display:none;gap:6px;align-items:center;overflow-x:auto;white-space:nowrap;margin:-8px 0 12px;padding:6px 2px;scrollbar-width:thin;-webkit-overflow-scrolling:touch;border-top:1px solid var(--linea)}
.txed:focus-within .tbx{display:flex}
.tbx select{flex:none;height:32px;min-height:0;padding:3px 6px;max-width:150px}
.tbx button{flex:none;min-width:32px;height:32px;min-height:0;padding:3px 7px}
.tbx button.on{background:var(--azul);color:#fff}
.tbx button.sw{width:22px;min-width:22px;height:22px;padding:0;border-radius:50%;border:2px solid var(--blanco);box-shadow:0 0 0 1px var(--linea-2)}
.tbx .sp{flex:none;width:1px;height:22px;background:var(--linea)}
.tbx .cs{display:none;flex:none;gap:6px;align-items:center}.tbx.col .cs{display:flex}
/* CARPETAS */
.rtabs [data-ncar]{width:40px;padding:0}
.carpi{flex:none;display:grid;place-items:center;color:var(--azul-tx);min-height:44px}.ml-card .carpi{width:44px;height:44px;border-radius:var(--r-m);background:var(--capa)}
.rcard details{top:50%;transform:translateY(-50%)}
.mig{display:flex;flex-wrap:wrap;align-items:center;gap:2px;margin:2px 0 12px;font-size:14px;font-weight:700}
.mig button{display:inline-flex;align-items:center;gap:5px;background:transparent;color:var(--azul-tx);min-height:32px;padding:2px 9px;border-radius:8px}.mig button:hover{background:var(--capa);filter:none}
.mig .sep{color:var(--gris);font-weight:500}.mig b{padding:2px 9px;color:var(--tx)}
[data-vista=repertorio] [data-dnd]{cursor:grab}.arrastrando{opacity:.45}
[data-vista=repertorio] .dentro{outline:2px dashed var(--oro-borde);outline-offset:-2px;background:var(--oro-claro)}
.fila:disabled{opacity:.45;cursor:default}
@media(max-width:960px){[data-vista=repertorio] .rcols{grid-template-columns:minmax(0,1fr)}.hojap{padding:24px 20px;min-height:300px}}
@media print{header,#aviso,#izq,.eqpop,.noprint,.mo,.falta,.blk:has(.falta){display:none!important}main{padding:0;max-width:none}.rcols{display:block!important}.hojap{box-shadow:none;padding:0}.txed[data-vacio]{display:none!important}.txed [data-ph]:empty{display:none}.txed [contenteditable]:hover,.txed [contenteditable]:focus{background:none}
@page{size:A4;margin:14mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
document.head.append(st);

const SHF='<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>';
const PRN='<path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><path d="M6 14h12v8H6z"/>';
const EXP='<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>';
const SHR='<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>';
const UP='<path d="M12 19V5M5 12l7-7 7 7"/>';
const DN='<path d="M12 5v14M19 12l-7 7-7-7"/>';
const CPY='<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>';

const fechaCorta=f=>{if(!f)return'Sin fecha';const [y,m,d]=f.split('-');return d+'/'+m+'/'+y};

let C=[],T=[],A=[],R=[],el=null,rep=null,tm=null;
let pestana='misa';try{const p=localStorage.getItem('pestanaRep');if(p==='evento'||p==='milista')pestana=p}catch(e){}   // pestaña Misas | Mi lista | Eventos de la lista
let RL=[],ML=null,momento='',ov={};      // RL: todos los repertorios (incluye «Mi lista»); ML: id de la lista abierta; ov: canciones recién cambiadas, mientras llega la copia de Firebase
let CA=[],carpetaAbierta=null;   // CARPETAS: CA = carpetas (ya filtradas por misión y ocultas, ver estado.js) · carpetaAbierta = la que se está viendo en la lista (null = fuera de carpetas). Van aquí arriba porque alCambiar() las usa nada más cargar.
const yo=()=>{const s=sesion();return s?s.id:null};
const esDeUsuario=()=>nivelActivo()==='usuario';
const esMio=r=>!!r.duenoId&&r.duenoId===yo();
// ¿este repertorio se ve en las pestañas Misas y Eventos? Las «Mi lista» no. Todos ven los compartidos de la misión
// y los que crearon ellos mismos (privado:true + duenoId, que es lo que guarda una cuenta «Usuario»).
const visibleRep=r=>!r.miLista&&(!r.privado||esMio(r));
// soloVer: una cuenta «Usuario» solo MIRA lo que no creó ella (se abre en la ventana Compartir, sin editar ni eliminar).
const soloVer=r=>esDeUsuario()&&!esMio(r);
// puedeOcultar: la cuenta Misión y su Editor pueden ocultar un repertorio de la misión a los Usuarios de esa misión (campo «oculto»; el filtro está en estado.js).
const puedeOcultar=()=>{const n=nivelActivo();return n==='mision'||n==='editor-mision'};
const enlaceVer=id=>location.origin+location.pathname+'#ver/'+id;
const alb=c=>A.find(a=>a.id===c.albumId)?.nombre||'';
const titAlb=c=>`<span>${esc(c.titulo)}</span>`+(alb(c)?`<small>${esc(alb(c))}</small>`:'');
const ref=()=>{if(!el)return;if(ML)pintarML();else if(rep)pder();else lista()};
alCambiarEquipos(()=>{if(el&&rep){pizq();pder()}});
// Los datos (ya filtrados por misión, ver estado.js) se leen de ahí en vez de escucharlos por
// cuenta propia: antes esto leía canciones/álbumes SIN filtrar por misión (mismo tipo de bug
// que se corrigió en escalas.js), y encima los leía de nuevo aunque ya los tuviera estado.js.
alCambiar(()=>{CA=E.carpetas||[];C=E.canciones;T=E.etiquetas;A=E.albumes;if(RL!==E.repertorios){RL=E.repertorios;ov={}}R=RL.filter(visibleRep);ref()});   // «ov» solo se limpia cuando lo que cambió fue de verdad «repertorios»
const rand=()=>Math.random().toString(36).slice(2,8);
const sec=id=>rep.secciones.find(s=>s.id===id);
// ===== CHIGO · Etiquetas separadas en «Misas» y «Otros» (ver etiquetas.js) =====
// En las secciones de un evento solo se ofrecen las etiquetas del grupo «Otros» (grupo:'otro').
// Si una sección ya tenía elegida una etiqueta de misa antes de este cambio, se conserva para no perderla.
const etiquetasEvento=s=>T.filter(t=>t.grupo==='otro'||t.id===s.tag);
// ===== FIN CHIGO =====
const tagId=n=>T.find(t=>t.nombre.toLowerCase()===n.toLowerCase())?.id;
// ===== TIEMPOS · canciones que se ofrecen en cada momento de la misa =====
// El tiempo sale de la fecha del repertorio (sin fecha, la de hoy). Etiquetas de tiempo: grupo 'tiempo' (ver etiquetas.js).
//  · Tiempo Ordinario: solo las canciones del momento SIN etiqueta de tiempo (como siempre).
//  · Adviento, Navidad, Cuaresma, Triduo o Pascua: candMom devuelve {tiempo, esp, gen}
//      esp = canciones del momento con la etiqueta de ese tiempo · gen = las del momento sin ninguna etiqueta de tiempo (ordinarias).
//    Las que son solo de otro tiempo no se ofrecen (salvo con «Ver todas las canciones»).
const tiempoRep=()=>{try{return infoLiturgica((rep&&rep.fecha)||aYmd(new Date()),'').tiempo}catch(e){return'Tiempo Ordinario'}};
const candMom=id=>{
  const g=tagId(MOM.find(m=>m[0]===id)[1]),base=g?C.filter(c=>(c.etiquetas||[]).includes(g)):[];
  const ids=T.filter(t=>t.grupo==='tiempo').map(t=>t.id),conTiempo=c=>(c.etiquetas||[]).some(x=>ids.includes(x));
  const gen=base.filter(c=>!conTiempo(c)),tm=tiempoRep();
  if(tm==='Tiempo Ordinario')return gen;
  const et=T.find(t=>t.grupo==='tiempo'&&(t.tiempo||t.nombre)===tm);
  return {tiempo:tm,esp:et?base.filter(c=>c.etiquetas.includes(et.id)):[],gen};
};
// Lista plana para «Al azar» y «Aleatorio»: primero las del tiempo; si no hay ninguna, las ordinarias.
const candPlano=id=>{const c=candMom(id);return Array.isArray(c)?c:(c.esp.length?c.esp:c.gen)};
// ===== FIN TIEMPOS =====
const candSec=s=>s.tag?C.filter(c=>(c.etiquetas||[]).includes(s.tag)):C;
const usadas=()=>[...Object.values(rep.misa),...rep.secciones.flatMap(s=>s.canciones)];
const azar=(l,u)=>{const d=l.filter(c=>!u.includes(c.id)),b=d.length?d:l;return b.length?b[Math.floor(Math.random()*b.length)].id:null};
const guarda=()=>{clearTimeout(tm);tm=setTimeout(flush,300)};
function flush(){clearTimeout(tm);tm=null;if(rep){const {id,...d}=rep;guardar('repertorios',id,d,false)}}

// =====================================================================
//  CARPETAS de Repertorio (hasta 3 niveles) — colección «carpetas»
//    {nombre, padreId (null = fuera de toda carpeta), seccion: 'misa'|'evento'|'milista', oculto, privado, duenoId}
//  Cada repertorio (o «Mi lista») guarda  carpetaId  (vacío = fuera de carpetas).
//  Cada pestaña (Misas, Eventos, Mi lista) tiene sus propias carpetas.
//  Se mueven con: arrastrar y soltar, «Mover a carpeta» (menú ⋮ de la carpeta) y el selector «Carpeta» dentro del repertorio.
// =====================================================================
const MAX_PROF=3;
const I_CARPETA='<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>';
const I_CARPETA_MAS=I_CARPETA+'<path d="M12 10.5v5M9.5 13h5"/>';
const visibleCar=c=>c.seccion==='milista'?esMio(c):(!c.privado||esMio(c));          // las de Mi lista y las privadas (de un Usuario) son solo de su dueño
const carEditable=c=>c.seccion==='milista'||!esDeUsuario()||esMio(c);             // un Usuario solo toca las suyas
const efCar=r=>r.carpetaId&&CA.some(c=>c.id===r.carpetaId&&visibleCar(c))?r.carpetaId:null;   // carpeta válida de un repertorio (si ya no existe, queda fuera de carpetas)
const hijas=id=>CA.filter(c=>c.padreId===id);
const descendientes=id=>{const s=new Set(),ver=x=>hijas(x).forEach(c=>{if(!s.has(c.id)){s.add(c.id);ver(c.id)}});ver(id);return s};
const prof=c=>{let n=1,x=c,k=0;while(x&&x.padreId&&k++<8){x=CA.find(y=>y.id===x.padreId);if(x)n++}return n};   // nivel de una carpeta (1, 2 o 3)
const altura=(c,k=0)=>1+Math.max(0,...hijas(c.id).map(h=>k>6?0:altura(h,k+1)));                             // niveles que ocupa una carpeta con todo lo que lleva dentro
const arbolCar=(seccion,padre=null,nivel=1)=>nivel>MAX_PROF?[]:CA.filter(c=>c.seccion===seccion&&visibleCar(c)&&(c.padreId||null)===padre).sort((a,b)=>(a.nombre||'').localeCompare(b.nombre||'','es',{sensitivity:'base'})).flatMap(c=>[{c,nivel},...arbolCar(seccion,c.id,nivel+1)]);
const carpetaNueva=()=>{const c=carpetaAbierta&&CA.find(x=>x.id===carpetaAbierta);return c&&carEditable(c)?c.id:undefined};   // lo que se crea estando dentro de una carpeta, queda en ella
const selCar=(id,seccion,actual)=>{                          // selector «Carpeta» (dentro de un repertorio o de una lista)
  const l=arbolCar(seccion).filter(x=>carEditable(x.c)||x.c.id===actual);
  if(!l.length&&!actual)return '';
  return `<label class="fl2">Carpeta<select id="${id}"><option value="">Sin carpeta</option>${l.map(({c,nivel})=>`<option value="${c.id}"${c.id===actual?' selected':''}>${'\u2003'.repeat(nivel-1)}${esc(c.nombre||'Sin nombre')}</option>`).join('')}</select></label>`;
};
const cuentaCar=c=>{
  const lista=c.seccion==='milista'?mias():R.filter(r=>(r.tipo==='evento'?'evento':'misa')===c.seccion);
  const nr=lista.filter(r=>efCar(r)===c.id).length,nc=CA.filter(x=>x.padreId===c.id&&visibleCar(x)).length,pal=c.seccion==='milista'?['lista','listas']:['repertorio','repertorios'];
  return [nr&&nr+' '+pal[nr>1?1:0],nc&&nc+(nc>1?' carpetas':' carpeta')].filter(Boolean).join(' \u00b7 ')||'Vac\u00eda';
};
function menuCar(c){                                         // el menú ⋮ de una carpeta (mismo estilo que el de Canciones)
  const ed=carEditable(c),b=(a,t,cl='')=>`<button class="${cl}" data-cacc="${a}" data-cid="${c.id}">${t}</button>`;
  const items=(ed?b('nombre','Editar nombre'):'')
    +(puedeOcultar()&&!c.privado&&c.seccion!=='milista'?b('ocultar',c.oculto?'Mostrar a los usuarios':'Ocultar a los usuarios'):'')
    +(ed?b('mover',ico(I_CARPETA,16)+' Mover a carpeta')+b('eliminar',ic('trs',16)+' Eliminar','rojo'):'');
  return items?`<details><summary aria-label="Opciones de \u00ab${esc(c.nombre||'')}\u00bb" title="Opciones">&#8942;</summary><div>${items}</div></details>`:'';
}
function htmlCarpeta(c,ml){
  const dnd=carEditable(c)?` draggable="true" data-dnd="car" data-id="${c.id}"`:'',info=cuentaCar(c)+(c.oculto?' \u00b7 Oculta a los usuarios':'');
  if(ml)return `<div class="card ml-card carp" data-carp="${c.id}"${dnd} role="button" tabindex="0"><div class="carpi" aria-hidden="true">${ico(I_CARPETA,24)}</div><div class="ml-t"><b>${esc(c.nombre||'Sin nombre')}</b><small>${info}</small></div>${menuCar(c)}</div>`;
  return `<div class="card rcard carp" data-carp="${c.id}"${dnd} role="button" tabindex="0"><div class="cf carpi" aria-hidden="true">${ico(I_CARPETA,26)}</div><div class="ri"><b>${esc(c.nombre||'Sin nombre')}</b><small>${info}</small></div>${menuCar(c)}</div>`;
}
function migas(){                                            // Misas › 2026 › Navidad
  const cadena=[];let x=CA.find(c=>c.id===carpetaAbierta),k=0;
  while(x&&k++<6){cadena.unshift(x);const p=x.padreId;x=p?CA.find(c=>c.id===p):null}
  const raiz=pestana==='milista'?'Mis listas':pestana==='evento'?'Eventos':'Misas';
  return `<nav class="mig" aria-label="Carpeta actual"><button data-mig="">${ico(I_CARPETA,15)} ${raiz}</button>${cadena.map((c,i)=>`<span class="sep">\u203a</span>${i<cadena.length-1?`<button data-mig="${c.id}">${esc(c.nombre||'Sin nombre')}</button>`:`<b aria-current="page">${esc(c.nombre||'Sin nombre')}</b>`}`).join('')}</nav>`;
}
function pedirNombre(titulo,valor,alAceptar){
  const o=modal(`<div class="mh"><h2>${esc(titulo)}</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><label class="fl2" style="margin-bottom:12px">Nombre de la carpeta<input id="cn" value="${esc(valor||'')}" autocomplete="off" maxlength="80"></label><div class="barra" style="justify-content:flex-end;margin:6px 0 0"><button class="sec" data-cx>Cancelar</button><button id="cok">Guardar</button></div>`);
  const ir=()=>{const v=$('#cn',o).value.trim();o.remove();if(v)alAceptar(v)};
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cx!=null)o.remove();else if(b.id==='cok')ir()};
  o.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ir()}};
  const i=$('#cn',o);i.focus();i.select();
}
// errCar: si Firebase no deja guardar una carpeta (lo más común: falta la regla de la colección «carpetas»), se avisa con el motivo real
const errCar=e=>{console.error('Carpetas:',e);const c=e&&(e.code||e.message)||'error';aviso(c==='permission-denied'||/permission/i.test(String(c))?'Firebase no deja guardar carpetas: falta la regla de la colecci\u00f3n \u00abcarpetas\u00bb en las reglas de Firestore.':'No se pudo guardar la carpeta ('+c+').')};
function nuevaCarpeta(){                                     // botón «Nueva carpeta»: se crea en la pestaña y en la carpeta donde estás
  const p=carpetaAbierta?CA.find(c=>c.id===carpetaAbierta):null;
  if(p&&!carEditable(p))return aviso('No puedes crear carpetas aqu\u00ed.');
  if(p&&prof(p)>=MAX_PROF)return aviso('Solo se permiten '+MAX_PROF+' niveles de carpetas.');
  pedirNombre('Nueva carpeta','',nombre=>{
    const d={nombre,seccion:pestana,padreId:p?p.id:null};
    if(esDeUsuario()||pestana==='milista'){d.privado=true;d.duenoId=yo()}
    crear('carpetas',d).catch(errCar);
  });
}
function accionCarpeta(a,id){
  const c=CA.find(x=>x.id===id);if(!c)return;
  if(a==='nombre'){if(carEditable(c))pedirNombre('Editar nombre de la carpeta',c.nombre,v=>guardar('carpetas',c.id,{nombre:v}).catch(errCar))}
  else if(a==='ocultar'){if(puedeOcultar()&&!c.privado)guardar('carpetas',c.id,{oculto:!c.oculto}).catch(errCar)}
  else if(a==='mover'){if(carEditable(c))moverCarpeta(c)}
  else if(a==='eliminar'){if(carEditable(c))borrarCarpeta(c)}
}
function moverCarpeta(c){
  const malas=new Set([c.id,...descendientes(c.id)]);
  const filas=[{c:null,nivel:0},...arbolCar(c.seccion).filter(x=>carEditable(x.c))].map(({c:f,nivel})=>{
    const aqui=(c.padreId||null)===(f?f.id:null),libre=!aqui&&!(f&&malas.has(f.id))&&(f?prof(f):0)+altura(c)<=MAX_PROF;
    return `<button class="fila" data-mv="${f?f.id:''}" ${libre?'':'disabled'} style="padding-left:${12+nivel*18}px">${f?esc(f.nombre||'Sin nombre'):'Sin carpeta'}${aqui?' (aqu\u00ed)':''}</button>`}).join('');
  const o=modal(`<div class="mh"><h2>Mover a carpeta</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><div class="lista2">${filas}</div>`);
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cx!=null)o.remove();else if(b.dataset.mv!==undefined){guardar('carpetas',c.id,{padreId:b.dataset.mv||null}).catch(errCar);o.remove()}};
}
function borrarCarpeta(c){                                   // se borra la carpeta CON todo lo que lleva dentro (subcarpetas y repertorios)
  const ids=new Set([c.id,...descendientes(c.id)]),reps=RL.filter(r=>ids.has(r.carpetaId)),cars=CA.filter(x=>ids.has(x.id));
  const nr=reps.length,nc=cars.length-1;
  let msg='\u00bfEliminar la carpeta \u00ab'+(c.nombre||'')+'\u00bb?';
  if(nr||nc)msg+='\n\nSe eliminar\u00e1 tambi\u00e9n todo lo que contiene: '+[nr&&nr+(nr>1?' repertorios':' repertorio'),nc&&nc+(nc>1?' subcarpetas':' subcarpeta')].filter(Boolean).join(' y ')+'.';
  if(!confirm(msg))return;
  eliminarVarios([...reps.map(item=>({col:'repertorios',item})),...cars.map(item=>({col:'carpetas',item}))]);
}
// ----- arrastrar y soltar: un repertorio (o lista) o una carpeta sobre una carpeta, o sobre el camino de arriba para sacarlo -----
let arr=null;
const quitaMarcas=()=>document.querySelectorAll('[data-vista=repertorio] .dentro').forEach(x=>x.classList.remove('dentro'));
function puedeSoltar(id){                                    // id = carpeta destino ('' = fuera de carpetas)
  if(!arr)return false;
  const f=id?CA.find(c=>c.id===id):null;
  if(id&&(!f||!carEditable(f)))return false;
  if(arr.t==='rep'){const r=RL.find(x=>x.id===arr.id);return !!r&&!soloVer(r)&&(r.carpetaId||null)!==(id||null)}
  const c=CA.find(x=>x.id===arr.id);
  if(!c||!carEditable(c)||(c.padreId||null)===(id||null)||id===c.id||(f&&descendientes(c.id).has(f.id)))return false;
  return (f?prof(f):0)+altura(c)<=MAX_PROF;
}
const destinoDnd=e=>{const d=arr&&e.target.closest&&e.target.closest('[data-carp],[data-mig]');if(!d)return null;const id=d.dataset.carp!==undefined?d.dataset.carp:d.dataset.mig;return puedeSoltar(id)?{d,id}:null};
function dndInicio(e){const t=e.target.closest&&e.target.closest('[data-dnd]');if(!t)return;arr={t:t.dataset.dnd,id:t.dataset.id};e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',t.dataset.id);setTimeout(()=>t.classList.add('arrastrando'),0)}
function dndSobre(e){if(!arr)return;quitaMarcas();const m=destinoDnd(e);if(m){e.preventDefault();m.d.classList.add('dentro')}}
function dndSoltar(e){const m=destinoDnd(e);if(m){e.preventDefault();if(arr.t==='rep')guardar('repertorios',arr.id,{carpetaId:m.id||null});else guardar('carpetas',arr.id,{padreId:m.id||null}).catch(errCar)}dndFin()}
function dndFin(){quitaMarcas();document.querySelectorAll('[data-vista=repertorio] .arrastrando').forEach(x=>x.classList.remove('arrastrando'));arr=null}
document.addEventListener('click',e=>{if(!e.target.closest('[data-vista=repertorio] details'))document.querySelectorAll('[data-vista=repertorio] details[open]').forEach(d=>d.removeAttribute('open'))},true);   // los men\u00fas ⋮ se cierran al tocar fuera

vistas.repertorio=e=>{
  el=e;rep=null;ML=null;carpetaAbierta=null;el.onclick=clic;el.ondragstart=dndInicio;el.ondragover=dndSobre;el.ondrop=dndSoltar;el.ondragend=dndFin;el.oninput=entra;el.onchange=entra;el.onkeydown=teclaTx;el.onpaste=pegaTx;el.onmousedown=e=>{if(e.target.closest('.fbx'))e.preventDefault()};   // los botones de formato no le quitan la selección al texto
  const a=sessionStorage.getItem('repAbrir'),f=sessionStorage.getItem('repFecha'),n=sessionStorage.getItem('repNuevo');
  sessionStorage.removeItem('repAbrir');sessionStorage.removeItem('repFecha');sessionStorage.removeItem('repNuevo');
  if(a&&R.find(x=>x.id===a)){abrir(a);if(!rep)lista()}
  else if(n){try{const v=JSON.parse(n);nuevo(v.fecha,v.tipo,v.nombre,v.evento)}catch(err){lista()}}   // creado desde el Calendario
  else if(f)nuevo(f,pestana);else{if(esDeUsuario())pestana='milista';lista()}   // el Usuario siempre entra en «Mi lista» (va primero)
};
addEventListener('hashchange',()=>{if(location.hash!=='#repertorio'){cerrarEq();flush();el=null;rep=null;ML=null}});
addEventListener('reinicio',e=>{if(e.detail==='repertorio'&&el){flush();rep=null;ML=null;carpetaAbierta=null;lista()}});

function lista(){
  el.className="";
  const cuadro=f=>{if(!f)return '<b>\u2013</b><span>Sin fecha</span>';const [y,m,d]=f.split('-').map(Number);return `<b>${d}</b><span>${MES[m-1].slice(0,3)}${y!==new Date().getFullYear()?' '+y:''}</span>`};
  const cuantas=r=>{const n=r.tipo==='evento'?(r.secciones||[]).reduce((a,x)=>a+(x.canciones||[]).length,0):Object.values(r.misa||{}).filter(Boolean).length;return n?n+(n>1?' canciones':' canci\u00f3n'):'Sin canciones'};
  const nueva=pestana==='evento'?'Nuevo repertorio de evento':pestana==='milista'?'Nueva lista':'Nuevo repertorio de misa';
  const pes=(k,t)=>`<button data-pest="${k}" class="${pestana===k?'on':''}" aria-pressed="${pestana===k}">${t}</button>`;
  const cab=`<div class="ch2"><h1>Repertorios</h1><div class="rtabs"><div class="seg" role="group" aria-label="Tipo de repertorio">${(esDeUsuario()?[['milista','Mi lista'],['misa','Misas'],['evento','Eventos']]:[['misa','Misas'],['milista','Mi lista'],['evento','Eventos']]).map(([k,t])=>pes(k,t)).join('')}</div><button data-nuevo aria-label="${nueva}" title="${nueva}">${ic('pls',18)}</button><button class="sec" data-ncar aria-label="Nueva carpeta" title="Nueva carpeta">${ico(I_CARPETA_MAS,18)}</button></div></div>`;
  if(carpetaAbierta&&!CA.some(c=>c.id===carpetaAbierta&&c.seccion===pestana&&visibleCar(c)))carpetaAbierta=null;   // esa carpeta ya no existe
  const carps=CA.filter(c=>c.seccion===pestana&&visibleCar(c)&&(c.padreId||null)===carpetaAbierta).sort((a,b)=>(b.creadoEn||0)-(a.creadoEn||0));   // las carpetas siguen el mismo orden que las listas (la m\u00e1s nueva primero)
  const mig=carpetaAbierta?migas():'';
  if(pestana==='milista'){                                       // las listas propias de quien esta usando la app
    const ls=mias().filter(r=>efCar(r)===carpetaAbierta).sort((a,b)=>(b.creadoEn||0)-(a.creadoEn||0));
    el.innerHTML=cab+mig+(carps.length||ls.length
      ?`<div class="ml-grid">${carps.map(c=>htmlCarpeta(c,true)).join('')}${ls.map(r=>`<div class="card ml-card" data-ml-open="${r.id}" draggable="true" data-dnd="rep" data-id="${r.id}" role="button" tabindex="0"><div class="ml-t"><b>${esc(r.nombre||'Sin nombre')}</b><small>${cuentaML(r)}</small></div><button class="ic" data-ml-borrar="${r.id}" aria-label="Eliminar \u00ab${esc(r.nombre||'Sin nombre')}\u00bb" title="Eliminar">${ic('trs',16)}</button></div>`).join('')}</div>`
      :`<p class="vacio">${carpetaAbierta?'Esta carpeta est\u00e1 vac\u00eda.':'A\u00fan no tienes listas. Pulsa \u00ab+\u00bb para crear la primera.'}</p>`);
    return;
  }
  el.innerHTML=cab+mig+`<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">`
    +carps.map(c=>htmlCarpeta(c,false)).join('')
    +R.filter(r=>(r.tipo==='evento'?'evento':'misa')===pestana&&efCar(r)===carpetaAbierta).sort((a,b)=>(b.fecha||'').localeCompare(a.fecha||'')).map(r=>`<div class="card rcard" data-open="${r.id}"${soloVer(r)?'':` draggable="true" data-dnd="rep" data-id="${r.id}"`} role="button" tabindex="0"><div class="cf" aria-hidden="true">${cuadro(r.fecha)}</div><div class="ri"><b>${esc(r.nombre||'Sin nombre')}</b><small>${cuantas(r)}${r.oculto?' \u00b7 Oculto a los usuarios':''}</small><span class="tipo">${r.tipo==='evento'?'Evento':'Misa'}</span></div>${soloVer(r)?'':`<button class="ic rj" data-del="${r.id}" aria-label="Eliminar \u00ab${esc(r.nombre||'Sin nombre')}\u00bb" title="Eliminar">${ic('trs',16)}</button>`}</div>`).join('')
    +'</div>'+(carps.length||R.some(r=>(r.tipo==='evento'?'evento':'misa')===pestana&&efCar(r)===carpetaAbierta)?'':`<p class="vacio">${carpetaAbierta?'Esta carpeta est\u00e1 vac\u00eda.':'A\u00fan no hay repertorios de '+(pestana==='evento'?'eventos':'misas')+'. Pulsa \u00ab+\u00bb para crear el primero.'}</p>`);
}
// nuevo(fecha, tipo, nombre, evento): crea un repertorio. El tipo (misa o evento) queda fijo.
// Si viene de un evento del Calendario, el evento guarda el id de este repertorio.
async function nuevo(f,tipo,nombre,evento,carpeta){
  const d={nombre:nombre||'Nuevo repertorio',fecha:f||'',tipo:tipo==='evento'?'evento':'misa',acordes:false,misa:{},secciones:[],textos:{},textosOrd:[]};
  if(carpeta)d.carpetaId=carpeta;                                 // creado desde una carpeta abierta: queda dentro de ella
  if(esDeUsuario()){d.privado=true;d.duenoId=yo()}                // lo que crea una cuenta «Usuario» es solo suyo (no sale en el Calendario ni lo ve la misión)
  const r=await crear('repertorios',d);
  if(evento)guardar('eventos',evento,{repertorioId:r.id});
  pestana=d.tipo;rep={id:r.id,...d};editor();
}
function abrir(id){const o=R.find(x=>x.id===id);if(o&&soloVer(o)){window.open(enlaceVer(id),'_blank','noopener');return}   // lo de la misión: solo ver, en la ventana Compartir
  rep=structuredClone(R.find(x=>x.id===id));pestana=rep.tipo==='evento'?'evento':'misa';carpetaAbierta=efCar(rep);rep.misa=rep.misa||{};rep.secciones=rep.secciones||[];rep.textos=rep.textos||{};rep.textosOrd=rep.textosOrd||[];editor()}
function editor(){
  el.className='';
  el.innerHTML=`<div class="rcols"><section class="c2" id="izq"></section><section><div class="ch2 noprint"><h2>Vista previa</h2><div class="mb"><button class="ic" data-share aria-label="Compartir" title="Compartir">${ico(SHR,18)}</button><button class="ic" data-copy aria-label="Copiar texto" title="Copiar todo el texto">${ico(CPY,18)}</button><button class="ic" data-print aria-label="Descargar PDF" title="Descargar PDF">${ico(EXP,18)}</button></div></div><div class="hojap" id="hoja"></div></section></div>`;
  pizq();pder();
}
function pizq(){
  const i=$('#izq');if(!i||!rep)return;
  const fila=([id,n])=>{const c=C.find(x=>x.id===rep.misa[id]);
    return`<div class="mrow"><div class="mn"><b>${n}</b>${c?titAlb(c):'<em class="falta">Sin canci\u00f3n</em>'}</div><button class="ic" data-pick="${id}" aria-label="Elegir canci\u00f3n para ${n}" title="Elegir">${ic('edt',15)}</button><button class="ic" data-rnd="${id}" aria-label="Canci\u00f3n al azar para ${n}" title="Al azar">${ico(SHF,15)}</button><button class="ic rj" data-rm="${id}" aria-label="Quitar canci\u00f3n de ${n}" title="Quitar"${c?'':' disabled'}>${ic('x',15)}</button></div>`};
  const secs=s=>`<div class="sec2"><div class="dh"><input class="inl" data-sn="${s.id}" value="${esc(s.nombre)}" placeholder="Nombre de la secci\u00f3n"><button class="ic" data-sesc="${s.id}" aria-label="Elegir escala de esta secci\u00f3n" title="Elegir escala">${ic('usr',15)}</button><button class="ic rj" data-sdel="${s.id}" aria-label="Eliminar secci\u00f3n">${ic('trs',15)}</button></div>
    ${textoEquipo(s.escala)?`<div class="escsec"><button class="escver" data-escver="${s.id}" aria-haspopup="dialog" title="Ver integrantes">${ic('usr',14)}<span>${esc(textoEquipo(s.escala))}</span></button><button data-sescq="${s.id}" aria-label="Quitar escala" title="Quitar escala">${ic('x',13)}</button></div>`:''}
    <label class="fl2">Opciones de canciones<select data-st="${s.id}"><option value="">Todas las canciones</option>${etiquetasEvento(s)/* Chigo */.sort((a,b)=>a.nombre.localeCompare(b.nombre,'es',{sensitivity:'base'})).map(t=>`<option value="${t.id}"${s.tag===t.id?'selected':''}>${esc(t.nombre)}</option>`).join('')}</select></label>`   // Chigo: solo etiquetas del grupo «Otros» (ver etiquetasEvento arriba)
    +s.canciones.map(id=>{const c=C.find(x=>x.id===id);return c?`<div class="mrow"><div class="mn">${titAlb(c)}</div><button class="ic rj" data-srm="${s.id}:${id}" aria-label="Quitar">${ic('x',15)}</button></div>`:''}).join('')
    +`<button class="sec" data-spick="${s.id}">${ic('pls',15)} Canci\u00f3n</button></div>`;
  i.innerHTML=`<div class="ch2"><button class="sec" data-back>${ic('lft',16)} Repertorios</button><span class="tipochip">${rep.tipo==='evento'?'Evento':'Misa'}</span></div>
    <div class="rhead"><label class="fl2">Nombre del repertorio<input id="rn" value="${esc(rep.nombre||'')}"></label>
    <label class="fl2">Fecha<input type="date" id="rf" value="${esc(rep.fecha||'')}"></label>${selCar('rcar',rep.tipo==='evento'?'evento':'misa',rep.carpetaId)}
    <label class="chk" style="margin:2px 0"><input type="checkbox" id="ra" ${rep.acordes?'checked':''}> Mostrar acordes</label>${puedeOcultar()&&!rep.privado?`<label class="chk" style="margin:2px 0"><input type="checkbox" id="ro" ${rep.oculto?'checked':''}> Ocultar a los usuarios de la misi\u00f3n</label>`:''}</div>`
    +(rep.tipo==='evento'?`<div class="azesc" style="grid-template-columns:1fr 1fr;margin-top:8px"><button data-sadd>${ic('pls',16)} A\u00f1adir secci\u00f3n</button><button class="sec" data-xnew>${ic('pls',16)} Texto</button></div>${rep.secciones.map(secs).join('')}`:`<div class="azesc" style="grid-template-columns:1fr 1fr auto"><button class="sec" data-alet>${ico(SHF,16)} Aleatorio</button><button class="sec" data-xnew>${ic('pls',16)} Texto</button><button class="sec besc${textoEquipo(rep.escala)?' elegida':''}" data-mesc title="Elegir escala para toda la misa">${ic('usr',16)}<span>Escala</span></button></div>${textoEquipo(rep.escala)?`<div class="escsec escmisa"><button class="escver" data-escver="m" aria-haspopup="dialog" title="Ver integrantes">${ic('usr',14)}<span>${esc(textoEquipo(rep.escala))}</span></button><button data-mescq aria-label="Quitar escala" title="Quitar escala">${ic('x',13)}</button></div>`:''}<div class="momentos">${MOM.map(fila).join('')}</div>`);
}
// ===================== esto se puede Borrar =====================
// Muestra el equipo elegido (escala) en la vista previa y en el PDF.
// Si no lo quieren, borra desde aquí hasta «hasta aquí» y también las dos líneas
// marcadas igual dentro de pder() (más abajo).
const stEq=document.createElement('style');
stEq.textContent=`.req{font-size:13.5px;color:var(--gris);margin:-14px 0 20px;line-height:1.45}.req b{color:var(--azul-tx)}.blk .req{margin:0 0 8px}`;
document.head.append(stEq);
const equipoPrevia=sel=>{const e=equipoDe(sel);if(!e)return '';
  return `<div class="req"><b>${esc(e.dia)} \u00b7 ${esc(e.equipo)}</b>${e.miembros.length?': '+e.miembros.map(p=>esc(p.nombre)+(p.ocupacion?' ('+esc(p.ocupacion)+')':'')).join(', '):''}</div>`};
// ===================== hasta aquí =====================

// Ventanita con las personas de la escala elegida (se abre al tocar la escala en la columna izquierda)
let pop=null,popDe=null;
function cerrarEq(){if(pop){pop.remove();pop=null;popDe=null}}
function verEquipo(btn,sel){
  if(pop&&popDe===btn.dataset.escver){cerrarEq();return}
  cerrarEq();
  const e=equipoDe(sel);
  pop=document.createElement('div');pop.className='eqpop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Integrantes de la escala');
  pop.innerHTML=e
    ?`<h3>${esc(e.dia)} \u00b7 ${esc(e.equipo)}</h3>`+(e.miembros.length?`<ul>${e.miembros.map(p=>`<li><span>${esc(p.nombre)}</span>${p.ocupacion?`<small>${esc(p.ocupacion)}</small>`:''}</li>`).join('')}</ul>`:'<p>Este equipo no tiene integrantes.</p>')
    :'<p>No se encontr\u00f3 esta escala.</p>';
  document.body.append(pop);popDe=btn.dataset.escver;
  const r=btn.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
  let y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);
  pop.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';pop.style.top=y+'px';
}
document.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&!e.target.closest('[data-escver]'))cerrarEq()},true);   // tocar fuera la cierra
document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrarEq()});
addEventListener('resize',cerrarEq);
addEventListener('scroll',e=>{if(pop&&!pop.contains(e.target))cerrarEq()},true);

function pder(forzar){
  const h=$('#hoja');if(!h||!rep)return;
  // Si se está escribiendo en un texto de la hoja, no se redibuja (el guardado automático lo hacía y cerraba la barra y el cursor).
  // forzar = true cuando el cambio sí hay que verlo (subir, bajar o quitar un texto, elegir canciones...).
  const ac=document.activeElement;
  if(!forzar&&ac&&ac.closest&&ac.closest('.txed')&&h.contains(ac))return;
  const hay=id=>C.find(x=>x.id===id);
  // sin = true en «Peticiones»: ahí no se muestra el álbum
  const song=(id,sin)=>{const c=hay(id);return c?cancion(c,rep.acordes,{album:sin?'':alb(c)}):''};
  // texto escrito a mano: se escribe directamente aquí (título y contenido), con flechas para moverlo y X para quitarlo. No sale al imprimir.
  const blkTx=t=>{
    const f=fcss(t.fuente),vac=!((t.titulo||'').trim()||(t.texto||'').trim());
    return `<div class="blk txed" data-id="${t.id}"${vac?' data-vacio':''}><div class="lab txl"><span data-tt="${t.id}" contenteditable="true" role="textbox" aria-label="T\u00edtulo del texto" data-ph="T\u00edtulo (ej. Salmo)">${esc(t.titulo||'')}</span><span class="txc noprint"><button class="ic" data-xup="${t.id}" aria-label="Subir texto" title="Subir">${ico(UP,14)}</button><button class="ic" data-xdn="${t.id}" aria-label="Bajar texto" title="Bajar">${ico(DN,14)}</button><button class="ic rj" data-xdel="${t.id}" aria-label="Quitar texto" title="Quitar">${ic('x',14)}</button></span></div><div class="txn" data-tx="${t.id}" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Texto" data-ph="Escribe aqu\u00ed el texto que ver\u00e1n todos" style="${f?'font-family:'+esc(f)+';':''}">${(t.texto||'').trim()?lineasTxHtml(lineasTx(t)):''}</div>${barraTx(t)}</div>`;
  };
  const txm=k=>textosDespues(rep,k,true).map(blkTx).join('');
  const b=(rep.tipo==='evento'
    ?[txm('ini'),...rep.secciones.map(s=>(s.canciones.some(hay)?`<div class="blk"><div class="lab">${esc(s.nombre||'Secci\u00f3n')}</div>${equipoPrevia(s.escala)/* esto se puede Borrar … hasta aquí */}${s.canciones.map(id=>song(id,esPeticiones(s.nombre))).join('')}</div>`:'')+txm(s.id))]
    :[txm('ini'),...MOM.map(([id,n])=>(hay(rep.misa[id])?`<div class="blk"><div class="lab">${n}</div>${song(rep.misa[id],esPeticiones(n))}</div>`:'')+txm(id))]).join('')||'<div class="falta">Elige canciones en la columna de la izquierda para ver aqu\u00ed c\u00f3mo quedar\u00e1 la hoja.</div>';
  h.innerHTML=`<h1 class="rt">${esc(rep.nombre||'')}</h1><div class="rf">${esc(fechaLarga(rep.fecha))}</div>${rep.tipo!=='evento'?equipoPrevia(rep.escala):''/* esto se puede Borrar … hasta aquí */}${b}`;
}

// compartir: en el celular abre el menú de compartir del teléfono (WhatsApp, copiar enlace...).
// En la computadora abre la ventana Compartir en una pestaña nueva y copia el enlace.
async function compartir(){
  flush();                                                   // guarda los últimos cambios antes de compartir
  const url=location.origin+location.pathname+'#ver/'+rep.id,titulo=rep.nombre||'Repertorio';
  const celular=matchMedia('(pointer:coarse)').matches;
  if(celular&&navigator.share){
    try{await navigator.share({title:titulo,text:titulo+(rep.fecha?' \u00b7 '+fechaLarga(rep.fecha):''),url});return}
    catch(e){if(e&&e.name==='AbortError')return}             // el usuario cerró el menú
  }
  let copiado=false;
  try{await navigator.clipboard.writeText(url);copiado=true}catch(e){}   // se copia ANTES de abrir la pestaña (después la página ya no tiene el foco)
  window.open(url,'_blank','noopener');
  aviso(copiado?'Enlace copiado. Ya puedes pegarlo en WhatsApp o en un correo.':'Se abri\u00f3 la ventana para compartir en una pesta\u00f1a nueva.');
}

// copiar: junta el texto de todas las canciones (sin acordes) y lo copia para pegarlo en WhatsApp, etc.
// Formato de cada canción:  MOMENTO  /  Título - Álbum  /  letra
const letraPlana=c=>(c.lineas?c.lineas.map(l=>l.r.map(x=>x.t).join('')):(c.letra||'').split('\n')).join('\n').trim();
// sin = true en «Peticiones»: ahí no se copia el álbum
const bloqueTxt=(momento,id,sin)=>{
  const c=C.find(x=>x.id===id);if(!c)return '';
  const a=sin?'':alb(c);
  return (momento?momento.toUpperCase()+'\n':'')+c.titulo+(a?' - '+a:'')+'\n'+letraPlana(c);
};
// textos escritos a mano que van después de un bloque (k)
const txCopia=k=>textosDespues(rep,k).map(t=>[(t.titulo||'').trim().toUpperCase(),(t.texto||'').trim()].filter(Boolean).join('\n'));
async function copiar(){
  const partes=rep.tipo==='evento'
    ?[...txCopia('ini'),...rep.secciones.flatMap(s=>[...s.canciones.map((id,i)=>bloqueTxt(i===0?s.nombre:'',id,esPeticiones(s.nombre))),...txCopia(s.id)])]   // el nombre de la sección solo antes de su primera canción
    :[...txCopia('ini'),...MOM.flatMap(([id,n])=>[rep.misa[id]?bloqueTxt(n,rep.misa[id],esPeticiones(n)):'',...txCopia(id)])];
  const txt=partes.filter(Boolean).join('\n\n');
  if(!txt){aviso('A\u00fan no hay canciones para copiar.');return}
  try{await navigator.clipboard.writeText(txt);aviso('Texto copiado. Ya puedes pegarlo en WhatsApp o donde quieras.')}
  catch(e){aviso('No se pudo copiar el texto.')}
}

function imprimir(){
  const t=document.title;
  document.title=(rep.nombre||'Repertorio')+(rep.fecha?' '+rep.fecha:'');
  window.print();
  setTimeout(()=>document.title=t,3000);
}

function clic(e){
  if(e.target.closest('details')&&!e.target.closest('[data-cacc]'))return;   // abrir/cerrar el menú ⋮ de una carpeta no abre la carpeta
  const b=e.target.closest('[data-nuevo],[data-ncar],[data-carp],[data-mig],[data-cacc],[data-open],[data-del],[data-back],[data-print],[data-copy],[data-share],[data-pest],[data-mesc],[data-mescq],[data-escver],[data-sesc],[data-sescq],[data-alet],[data-pick],[data-rnd],[data-rm],[data-sadd],[data-sdel],[data-spick],[data-srm],[data-xnew],[data-xup],[data-xdn],[data-xdel],[data-fx],[data-ml-open],[data-ml-borrar],[data-ml-volver],[data-ml-add],[data-ml-quitar],[data-ml-share],[data-ml-ver]');
  if(!b)return;const d=b.dataset,ok=()=>{cerrarEq();guarda();pizq();pder(true)};
  if(d.ncar!=null)nuevaCarpeta();
  else if(d.mig!=null){carpetaAbierta=d.mig||null;lista()}
  else if(d.carp){carpetaAbierta=d.carp;lista()}
  else if(d.cacc){const det=b.closest('details');if(det)det.removeAttribute('open');accionCarpeta(d.cacc,d.cid)}
  else if(d.nuevo!=null){pestana==='milista'?nuevaML(carpetaNueva()):nuevo('',pestana,undefined,undefined,carpetaNueva())}
  else if(d.mlBorrar){const r=mias().find(x=>x.id===d.mlBorrar);if(r)eliminar('repertorios',r,'\u00ab'+(r.nombre||'esta lista')+'\u00bb')}
  else if(d.mlOpen){ML=d.mlOpen;editorML()}
  else if(d.mlVolver!=null){ML=null;lista()}
  else if(d.mlAdd!=null)elegirML();
  else if(d.mlQuitar){const r=actualML();if(r)ponCancionesML(r,cancionesDeML(r).filter(x=>x!==d.mlQuitar))}
  else if(d.mlShare!=null)compartirML();
  else if(d.mlVer!=null){const r=actualML();if(!r)return;if(!cancionesDeML(r).length)return aviso('A\u00f1ade canciones para poder verla.');window.open(enlaceML(r),'_blank','noopener')}
  else if(d.pest){pestana=d.pest;carpetaAbierta=null;try{localStorage.setItem('pestanaRep',pestana)}catch(err){}lista();const t=el.querySelector(`[data-pest="${pestana}"]`);if(t)t.focus()}
  else if(d.escver)verEquipo(b,d.escver==='m'?rep.escala:sec(d.escver)?.escala);                  // ventanita con las personas de la escala
  else if(d.mesc!=null)elegirEscala(rep.escala,v=>{rep.escala=v;ok()});                          // una escala para toda la misa
  else if(d.sesc){const s=sec(d.sesc);elegirEscala(s.escala,v=>{s.escala=v;ok()})}                // una escala por sección
  else if(d.sescq){sec(d.sescq).escala=null;ok()}
  else if(d.mescq!=null){rep.escala=null;ok()}
  else if(d.del){const r=R.find(x=>x.id===d.del);if(!r||soloVer(r))return;eliminar('repertorios',r,'el repertorio "'+(r.nombre||'')+'"')}
  else if(d.open)abrir(d.open);
  else if(d.back!=null){cerrarEq();flush();rep=null;lista()}
  else if(d.print!=null)imprimir();
  else if(d.share!=null)compartir();
  else if(d.copy!=null)copiar();
  else if(d.alet!=null){
    if(Object.keys(rep.misa).length&&!confirm('Esto reemplaza las canciones elegidas. \u00bfContinuar?'))return;
    const nm={};MOM.forEach(([id])=>{const x=azar(candPlano(id),Object.values(nm));if(x)nm[id]=x});rep.misa=nm;ok();
  }
  else if(d.pick)elegir(MOM.find(m=>m[0]===d.pick)[1],candMom(d.pick),id=>{rep.misa[d.pick]=id;ok()});
  else if(d.rnd){const id=azar(candPlano(d.rnd),usadas());if(!id)return alert('No hay canciones con esa etiqueta.');rep.misa[d.rnd]=id;ok()}
  else if(d.rm){delete rep.misa[d.rm];ok()}
  else if(d.sadd!=null){rep.secciones.push({id:rand(),nombre:'',tag:'',canciones:[]});ok()}
  else if(d.sdel){const an=anclas(),prev=an[an.indexOf(d.sdel)-1]||'ini';Object.values(rep.textos||{}).forEach(t=>{if(t.despues===d.sdel)t.despues=prev});rep.secciones=rep.secciones.filter(s=>s.id!==d.sdel);ok()}   // sus textos pasan al bloque anterior
  else if(d.xnew!=null){const t=nuevoTx();ok();enfocaTx(t)}
  else if(d.xup){moverTx(d.xup,-1);ok()}
  else if(d.xdn){moverTx(d.xdn,1);ok()}
  else if(d.xdel){quitarTx(d.xdel);ok()}
  else if(d.fx==='cm'){const bar=b.closest('.tbx'),on=bar.classList.toggle('col');b.setAttribute('aria-expanded',String(on))}   // muestra u oculta los colores
  else if(d.fx){fmtTx(b.closest('.txed').dataset.id,d.fx);const bar=b.closest('.tbx');if(bar&&d.fx.startsWith('c:')){bar.classList.remove('col');const cb=bar.querySelector('[data-fx="cm"]');if(cb)cb.setAttribute('aria-expanded','false')}}   // al elegir un color se vuelven a ocultar
  else if(d.spick){const s=sec(d.spick);elegir(s.nombre||'Elegir canci\u00f3n',candSec(s),id=>{if(!s.canciones.includes(id))s.canciones.push(id);ok()})}
  else if(d.srm){const [sid,cid]=d.srm.split(':'),s=sec(sid);s.canciones=s.canciones.filter(x=>x!==cid);ok()}
}

// Textos escritos a mano (salmo, comentario...). Se escriben en la vista previa.
// rep.textos = {id:{titulo,texto,despues}}, rep.textosOrd = ids en orden. «despues» = después de qué bloque va ('ini', un momento de la misa o una sección).
const anclas=()=>['ini',...(rep.tipo==='evento'?rep.secciones.map(s=>s.id):MOM.map(m=>m[0]))];
const vivo=k=>k==='ini'||(rep.tipo==='evento'?!!(sec(k)&&sec(k).canciones.some(id=>C.find(x=>x.id===id))):!!C.find(x=>x.id===rep.misa[k]));   // ¿ese bloque se ve en la hoja?
function nuevoTx(){   // el texto nuevo aparece al final de la hoja
  const id='txt_'+rand(),vivas=anclas().filter(vivo);
  rep.textos=rep.textos||{};rep.textosOrd=rep.textosOrd||[];
  rep.textos[id]={titulo:'',texto:'',despues:vivas[vivas.length-1]||'ini'};rep.textosOrd.push(id);
  return id;
}
function moverTx(id,dir){
  const t=rep.textos[id],ord=rep.textosOrd,mismos=ord.filter(x=>rep.textos[x]&&rep.textos[x].despues===t.despues),j=mismos[mismos.indexOf(id)+dir];
  if(j){const a=ord.indexOf(id),b=ord.indexOf(j);[ord[a],ord[b]]=[ord[b],ord[a]];return}   // se cambia de lugar con el texto vecino
  const full=anclas(),ok=full.filter(vivo),i=full.indexOf(t.despues);
  const nuevo=dir<0?ok.filter(k=>full.indexOf(k)<i).pop():ok.find(k=>full.indexOf(k)>i);
  if(nuevo===undefined)return;
  t.despues=nuevo;ord.splice(ord.indexOf(id),1);
  if(dir<0)ord.push(id);else ord.unshift(id);   // al subir queda al final de los textos del bloque de arriba; al bajar, al principio de los de abajo
}
function quitarTx(id){if(rep.textos)delete rep.textos[id];rep.textosOrd=(rep.textosOrd||[]).filter(x=>x!==id)}
const enfocaTx=id=>{const i=el&&el.querySelector(`[data-tt="${id}"]`);if(i){i.focus();i.scrollIntoView({block:'center'})}};
const teclaTx=e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.tt!=null){e.preventDefault();e.target.blur()}};   // el título es de una sola línea
const pegaTx=e=>{const t=e.target.closest&&e.target.closest('[data-tt],[data-tx]');if(!t)return;e.preventDefault();   // pega solo texto, sin formato
  const s=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t.dataset.tt!=null?s.replace(/\s*\n\s*/g,' '):s)};

// ===== Formato de los textos escritos a mano (barra deslizante bajo el texto que se está escribiendo) =====
// Usa el mismo modelo que el editor de canciones: cada texto guarda sus líneas {r:[tramos {t,b,i,u,c,s}], s?} y su tipo de letra (fuente).
const TAM=16,DEFC='#1d2233',TAMS=[8,10,12,14,16,18,20,22,24,28,32,36,40,48,60],AL=['center','right','justify'],FUENTES=[...Object.keys(FIJAS),...PROPOR];
const COLORES=[...CT,...['#ff0000','#00ff00','#0000ff','#ffffff'].filter(c=>!CT.some(x=>String(x).toLowerCase()===c))];   // la paleta del editor + rojo, verde y azul puros + blanco
const barraTx=t=>{
  const cur=t.fuente||'Est\u00e1ndar (Arial)',fs=FUENTES.includes(cur)?FUENTES:[...FUENTES,cur];
  return `<div class="tbx noprint" role="toolbar" aria-label="Formato del texto"><select data-fxf title="Tipo de letra" aria-label="Tipo de letra">${fs.map(n=>`<option${n===cur?' selected':''}>${esc(n)}</option>`).join('')}</select>`
    +`<select data-fxz title="Tama\u00f1o de letra" aria-label="Tama\u00f1o de letra">${TAMS.map(n=>`<option value="${n}"${n===TAM?' selected':''}>${n}</option>`).join('')}</select><button class="sec fbx" data-fx="s-" title="Reducir tama\u00f1o" aria-label="Reducir tama\u00f1o">A\u2212</button><button class="sec fbx" data-fx="s+" title="Aumentar tama\u00f1o" aria-label="Aumentar tama\u00f1o">A+</button><span class="sp"></span>`
    +`<button class="sec fbx" data-fx="b" title="Negrita (Ctrl+B)" aria-label="Negrita"><b>B</b></button><button class="sec fbx" data-fx="i" title="Cursiva (Ctrl+I)" aria-label="Cursiva"><i style="font-family:Georgia,serif">I</i></button><button class="sec fbx" data-fx="u" title="Subrayado (Ctrl+U)" aria-label="Subrayado"><u>U</u></button><span class="sp"></span>`
    +`<button class="sec fbx" data-fx="cm" title="Color de texto" aria-label="Color de texto" aria-expanded="false"><span style="border-bottom:3px solid ${DEFC};line-height:1">A</span></button>`
    +`<span class="cs"><button class="sec fbx" data-fx="c:auto" title="Color autom\u00e1tico" aria-label="Color autom\u00e1tico">Auto</button>${COLORES.map(c=>`<button class="fbx sw" data-fx="c:${c}" style="background:${c}" title="${c}" aria-label="Color ${c}"></button>`).join('')}</span></div>`;
};
const pickF=x=>{const o={};for(const k in x)if(k!=='t'&&x[k]!=null)o[k]=x[k];return o};   // el formato de un tramo (todo menos el texto)
const aCh=l=>l.r.flatMap(x=>[...x.t].map(ch=>({ch,...pickF(x)})));                         // una línea como lista de letras, cada una con su formato
const compF=cs=>{const out=[];let ult=null,clave='';
  for(const c of cs){const {ch,...f}=c,o={};Object.keys(f).sort().forEach(k=>{if(f[k]!=null&&f[k]!==false)o[k]=f[k]});const cl=JSON.stringify(o);if(ult&&cl===clave)ult.t+=ch;else{ult={...o,t:ch};clave=cl;out.push(ult)}}
  return out};
const lineaF=(x,s,a,n)=>({r:x,...(s&&s!==TAM?{s}:{}),...(a?{a}:{}),...(n?{n}:{})});
const armarF=(l,chars)=>{const base=l.s||TAM;let z=l.s;
  if(chars.length){const sz=new Set(chars.map(c=>c.s||base));if(sz.size===1){z=[...sz][0];chars.forEach(c=>{delete c.s})}else chars.forEach(c=>{if(c.s===base)delete c.s})}
  return lineaF(compF(chars),z,l.a,l.n)};
const recortaF=ls=>{const o=[...ls];while(o.length>1&&!o[o.length-1].r.length)o.pop();return o};   // quita líneas vacías del final
// Convierte lo escrito en pantalla (un <div> por línea) en líneas con formato (igual que leerDom del editor de canciones).
const leerDomF=root=>{
  const out=[];let cur=[],L={},vivo=false,sb={};
  const fin2=()=>{out.push(lineaF(compF(cur.flatMap(x=>[...x.t].map(ch=>({ch,...pickF(x)})))),L.s,L.a,L.n));cur=[];L={...sb};vivo=false};
  const w=(n,sty,k)=>{
    if(n.nodeType===3){
      const t=n.data.replace(/\u00a0/g,' ');
      if(t){if(!L.s&&k.s)L.s=k.s;const o={...sty,t};if(k.s&&L.s&&k.s!==L.s)o.s=k.s;cur.push(o);vivo=true}
      return}
    if(n.nodeType!==1)return;
    if(n.nodeName==='BR'){fin2();return}
    const q={...sty},cs=n.style,blk=/^(DIV|P)$/.test(n.nodeName),td=cs.textDecoration+cs.textDecorationLine,fw=cs.fontWeight;
    if(/^(B|STRONG)$/.test(n.nodeName)||fw==='bold'||+fw>=600)q.b=1;else if(fw==='normal'||fw==='400')delete q.b;
    if(/^(I|EM)$/.test(n.nodeName)||cs.fontStyle==='italic')q.i=1;else if(cs.fontStyle==='normal')delete q.i;
    if(n.nodeName==='U'||/underline/.test(td))q.u=1;
    if(/^(S|STRIKE|DEL)$/.test(n.nodeName)||/line-through/.test(td))q.x=1;
    if(/none/.test(td)&&!/underline|line-through/.test(td)){delete q.u;delete q.x}
    if(OKC.test(cs.color)){if(colorOk(cs.color)===DEFC)delete q.c;else q.c=cs.color}
    const bg=cs.backgroundColor;if(bg){if(OKC.test(bg)&&!/,\s*0\)$/.test(bg))q.h=bg;else delete q.h}
    const k2=blk?{s:parseFloat(cs.fontSize)||k.s,a:AL.includes(cs.textAlign)?cs.textAlign:k.a,n:(n.dataset&&+n.dataset.n)||k.n}:{...k,s:parseFloat(cs.fontSize)||k.s};
    const sv=sb;
    if(blk){if(vivo)fin2();sb=k2;L={...k2}}
    n.childNodes.forEach(c=>w(c,q,k2));
    if(blk){if(vivo)fin2();sb=sv;L={...sb}}
  };
  w(root,{},{});
  if(vivo||!out.length)fin2();
  return out;
};
const marcaVacio=(nodo,x)=>{const w=nodo.closest('.txed');if(w)w.toggleAttribute('data-vacio',!((x.titulo||'').trim()||(x.texto||'').trim()))};
// leerTx: lee lo que hay escrito en el texto, lo guarda en el repertorio (y se guarda solo). No redibuja, así el cursor no se mueve.
function leerTx(body){
  const x=(rep.textos||{})[body.dataset.tx];if(!x)return;
  const ls=recortaF(leerDomF(body).map(l=>armarF(l,aCh(l))));
  x.texto=ls.map(l=>l.r.map(y=>y.t).join('')).join('\n');
  x.lineas=x.texto.trim()?ls:[];
  marcaVacio(body,x);guarda();
}
// La última selección hecha dentro de un texto: los botones y listas de la barra le quitan la selección al texto, y así se devuelve.
let selTx=null;
document.addEventListener('selectionchange',()=>{
  const x=getSelection();if(!x.rangeCount)return;
  const r=x.getRangeAt(0),n=r.commonAncestorContainer,e=n.nodeType===1?n:n.parentElement,b=e&&e.closest&&e.closest('[data-tx]');
  if(!b)return;selTx={id:b.dataset.tx,r:r.cloneRange()};marcaBarra(b);
});
const tamActual=()=>{const x=getSelection();if(!x.rangeCount)return TAM;const n=x.getRangeAt(0).startContainer,e=n.nodeType===1?n:n.parentElement;return e?parseFloat(getComputedStyle(e).fontSize)||TAM:TAM};
// marcaBarra: enciende B, I, U y muestra en la lista el tamaño donde está el cursor
function marcaBarra(body){
  const w=body.closest('.txed');if(!w)return;
  [['b','bold'],['i','italic'],['u','underline']].forEach(([k,c])=>{const bt=w.querySelector(`[data-fx="${k}"]`);if(!bt)return;let on=false;try{on=document.queryCommandState(c)}catch(err){}bt.classList.toggle('on',on);bt.setAttribute('aria-pressed',String(on))});
  const z=w.querySelector('[data-fxz]');
  if(z){const n=String(Math.round(tamActual()));if(![...z.options].some(o=>o.value===n))z.add(new Option(n,n));z.value=n}
}
function devuelveSel(body){
  const x=getSelection();let rg=null;
  if(x.rangeCount&&body.contains(x.getRangeAt(0).commonAncestorContainer))rg=x.getRangeAt(0).cloneRange();
  else if(selTx&&selTx.id===body.dataset.tx&&body.contains(selTx.r.commonAncestorContainer))rg=selTx.r;
  if(!rg)return false;
  if(document.activeElement!==body){body.focus({preventScroll:true});x.removeAllRanges();x.addRange(rg)}   // la lista de la barra le había quitado el cursor al texto
  return true;
}
// La línea donde está el cursor (si el texto está suelto, sin línea, se mete en una)
function lineaProp(body){
  const x=getSelection(),r=x.getRangeAt(0);let n=r.startContainer;
  if(n===body)n=body.childNodes[r.startOffset]||body.lastChild;
  if(!n){const d=document.createElement('div');d.innerHTML='<br>';body.append(d);const q=document.createRange();q.setStart(d,0);q.collapse(true);x.removeAllRanges();x.addRange(q);return d}
  while(n.parentNode&&n.parentNode!==body)n=n.parentNode;
  if(n.nodeName==='DIV')return n;
  const sn=r.startContainer,so=r.startOffset;
  let a=n,b=n;while(a.previousSibling&&a.previousSibling.nodeName!=='DIV')a=a.previousSibling;while(b.nextSibling&&b.nextSibling.nodeName!=='DIV')b=b.nextSibling;
  const d=document.createElement('div');body.insertBefore(d,a);
  for(let m=a;m;){const nx=m.nextSibling;d.append(m);if(m===b)break;m=nx}
  const q=document.createRange();q.setStart(sn,so);q.collapse(true);x.removeAllRanges();x.addRange(q);
  return d;
}
// Tamaño: con texto seleccionado cambia solo lo seleccionado; sin selección cambia la línea donde está el cursor
function aplicaTam(body,n){
  n=Math.max(6,Math.min(120,n));
  const r=getSelection().getRangeAt(0);
  if(r.collapsed){lineaProp(body).style.fontSize=n+'px';return}
  document.execCommand('styleWithCSS',false,false);document.execCommand('fontSize',false,'7');document.execCommand('styleWithCSS',false,true);
  body.querySelectorAll('font[size="7"]').forEach(f=>{
    const s=document.createElement('span');s.style.fontSize=n+'px';while(f.firstChild)s.append(f.firstChild);
    s.querySelectorAll('[style]').forEach(e=>{e.style.fontSize=''});     // los tamaños anteriores de dentro ya no valen
    f.replaceWith(s);
  });
}
// fmtTx(id, formato): b i u = negrita, cursiva, subrayado · c:#color = color (c:auto = automático) · s:N s+ s- = tamaño
function fmtTx(id,f){
  const body=el&&el.querySelector(`[data-tx="${id}"]`);if(!body||!devuelveSel(body))return;
  const [p,...q]=f.split(':'),v=q.join(':');
  document.execCommand('styleWithCSS',false,true);
  if(p==='b')document.execCommand('bold');
  else if(p==='i')document.execCommand('italic');
  else if(p==='u')document.execCommand('underline');
  else if(p==='c')document.execCommand('foreColor',false,v==='auto'||!OKC.test(v)?DEFC:v);
  else if(p==='s')aplicaTam(body,+v);
  else if(p==='s+'||p==='s-')aplicaTam(body,Math.round(tamActual())+(p==='s+'?2:-2));
  leerTx(body);marcaBarra(body);
}

function entra(e){
  const t=e.target;
  if(t.id==='ml-n'||t.id==='ml-m'||t.id==='ml-c'){cambiaML(e);return}   // nombre y filtro de una «Mi lista»
  if(!rep)return;
  if(t.id==='rn'){rep.nombre=t.value;guarda();pder()}
  else if(t.id==='rf'){rep.fecha=t.value;guarda();pder()}
  else if(t.id==='ra'&&e.type==='change'){rep.acordes=t.checked;guarda();pder()}
  else if(t.id==='rcar'&&e.type==='change'){if(t.value)rep.carpetaId=t.value;else delete rep.carpetaId;guarda()}   // mover el repertorio a otra carpeta
  else if(t.id==='ro'&&e.type==='change'){if(!puedeOcultar())return;rep.oculto=t.checked;guarda()}   // ocultar / mostrar a los Usuarios de la misión
  else if(t.dataset.tt!=null){const x=(rep.textos||{})[t.dataset.tt];if(!x)return;x.titulo=t.textContent.replace(/\s+/g,' ');marcaVacio(t,x);guarda()}   // título del texto (vista previa)
  else if(t.dataset.tx!=null){if(e.type!=='input')return;if(!t.innerText.trim()&&t.innerHTML)t.innerHTML='';leerTx(t)}                      // contenido del texto (se redibuja solo si queda vacío)
  else if(e.type==='change'&&t.dataset.fxf!=null){const w=t.closest('.txed'),x=(rep.textos||{})[w.dataset.id];if(!x)return;const v=t.value==='Est\u00e1ndar (Arial)'?'':t.value;x.fuente=v;const b=w.querySelector('[data-tx]');if(b)b.style.fontFamily=fcss(v);guarda()}   // tipo de letra de todo el texto
  else if(e.type==='change'&&t.dataset.fxz!=null)fmtTx(t.closest('.txed').dataset.id,'s:'+t.value)
  else if(t.dataset.sn&&e.type==='change'){const s=sec(t.dataset.sn);s.nombre=t.value.trim();const g=T.find(x=>x.nombre.toLowerCase()===s.nombre.toLowerCase());if(g&&!s.tag)s.tag=g.id;guarda();pizq();pder()}
  else if(t.dataset.st&&e.type==='change'){sec(t.dataset.st).tag=t.value;guarda()}
}

// elegir(titulo, cands, cb): ventana para elegir una canci\u00f3n.
//   cands = lista de canciones, o {tiempo, esp, gen} (TIEMPOS, ver candMom): se muestran dos grupos con encabezado,
//   primero las del tiempo y debajo las de \u00abTiempo Ordinario\u00bb para que se vea que no son de ese tiempo.
function elegir(titulo,cands,cb){
  const doble=!Array.isArray(cands);
  let todas=false,q='';
  const o=modal('<div id="el2"></div>'),z=$('#el2',o);
  const enc=x=>`<div style="margin:14px 0 4px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--oro-texto)">${esc(x)}</div>`;
  const p=()=>{
    const k=q.toLowerCase(),bus=l=>l.filter(c=>c.titulo.toLowerCase().includes(k)).sort((a,b)=>a.titulo.localeCompare(b.titulo));
    const fila=c=>`<button class="fila" data-s="${c.id}">${esc(c.titulo)}${alb(c)?`<small>${esc(alb(c))}</small>`:''}</button>`;
    let cuerpo;
    if(doble&&!todas){
      const e=bus(cands.esp),g=bus(cands.gen);
      cuerpo=enc(cands.tiempo)+(e.map(fila).join('')||`<p class="vac">${cands.esp.length?'Ninguna coincide con la b\u00fasqueda.':'A\u00fan no hay canciones de este momento para '+esc(cands.tiempo)+'.'}</p>`)
            +enc('Tiempo Ordinario')+(g.map(fila).join('')||`<p class="vac">${cands.gen.length?'Ninguna coincide con la b\u00fasqueda.':'No hay canciones ordinarias para este momento.'}</p>`);
    }else cuerpo=bus(todas?C:doble?[...cands.esp,...cands.gen]:cands).map(fila).join('')||'<p class="vac">No hay canciones para elegir.</p>';
    z.innerHTML=`<div class="mh"><h2>${esc(titulo)}</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><input id="bq" type="search" placeholder="Buscar canci\u00f3n" aria-label="Buscar canci\u00f3n" value="${esc(q)}" style="width:100%" autocomplete="off">`
      +(cands!==C?`<label class="chk"><input type="checkbox" id="vt" ${todas?'checked':''}> Ver todas las canciones</label>`:'')
      +`<div class="lista2">${cuerpo}</div>`;
  };
  p();
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cx!=null)o.remove();else if(b.dataset.s){o.remove();cb(b.dataset.s)}};
  o.oninput=e=>{if(e.target.id==='bq'){q=e.target.value;p();const i=$('#bq',o);i.focus();i.setSelectionRange(999,999)}};
  o.onchange=e=>{if(e.target.id==='vt'){todas=e.target.checked;p()}};
}

// =====================================================================
//  MI LISTA  ·  pestaña de Repertorio, entre «Misas» y «Eventos»  (antes era la pantalla milista.js)
//
//  Cada persona crea las listas de canciones que quiera para verlas, tocarlas en su ensayo o
//  compartirlas. Cada lista tiene: Nombre · Canción (filtro) · botón «Añadir canción».
//   - «Canción» solo sirve para encontrar canciones: muestra las que tienen esa etiqueta (las del
//     grupo «Otros», ver etiquetas.js). No se guarda dentro de la lista ni separa las canciones.
//   - Compartir / Abrir usan la pantalla #ver/ID (ver.js).
//
//  DÓNDE SE GUARDA: en la colección «repertorios» de Firestore (la misma que usa #ver/ID).
//  Se distinguen de los repertorios con:  miLista:true · tipo:'lista' · duenoId:<id de la cuenta> · canciones:[ids]
//  Solo las ve y las edita su dueño (ver mias()). Las pestañas Misas y Eventos no las incluyen (ver visibleRep).
// =====================================================================
const stML=document.createElement('style');
stML.textContent=`.ml-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:14px}
.ml-card{display:flex;align-items:center;gap:12px;padding:16px;text-align:left;cursor:pointer}
.ml-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.ml-t b{font-size:15px}.ml-t small{color:var(--gris);font-weight:500}
.ml-cols{display:grid;grid-template-columns:400px minmax(0,1fr);gap:24px;align-items:start}
.ml-form{display:grid;gap:14px}
@media(max-width:960px){.ml-cols{grid-template-columns:minmax(0,1fr)}.ml-cols .hojap{padding:24px 20px;min-height:300px}}
.ml-form .fl2{margin:0}
.ml-cuenta{margin:0 0 4px;color:var(--gris);font-weight:600;font-size:13px}
.ml-fila{display:flex;align-items:center;gap:6px;padding:9px 0;border-bottom:1px solid var(--linea)}
.ml-fila:last-child{border-bottom:0}
.ml-n{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.ml-n b{font-size:14.5px}.ml-n small{color:var(--gris);font-weight:500;font-size:12.5px}
.ml-sub{margin:6px 0 10px;color:var(--gris);font-size:13.5px}
button.fila.ml-op{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
.ml-ot{display:flex;flex-direction:column;min-width:0}.ml-ot small{color:var(--gris);font-weight:500;font-size:12.5px}
button.fila.ml-op.ya{background:var(--oro-claro);color:var(--azul-tx)}
.ml-ck{flex:none;font-weight:800}
/* celular: en las cuentas «Usuario» (clase solo-ver, ver base.js) los botones de la barra van centrados, con un «|» entre ellos */
@media(max-width:760px){body.solo-ver #nav{display:flex;justify-content:center;gap:28px;flex:1 1 auto;min-width:0}
body.solo-ver #nav a{position:relative}
body.solo-ver #nav a+a::before{content:'';position:absolute;left:-14px;top:50%;height:60%;width:1px;transform:translateY(-50%);background:currentColor;opacity:.35}}`;
document.head.append(stML);

const mias=()=>RL.filter(r=>r.miLista&&r.duenoId===yo());
const actualML=()=>mias().find(r=>r.id===ML);
const cancionesDeML=r=>ov[r.id]||r.canciones||[];
const cuentaML=r=>{const n=cancionesDeML(r).length;return n?n+(n>1?' canciones':' canci\u00f3n'):'Sin canciones'};
const enlaceML=r=>location.origin+location.pathname+'#ver/'+r.id;

// Etiquetas que se ofrecen en «Canción»: las del grupo «Otros». Si todavía no hay ninguna en «Otros» se muestran todas.
const etiquetasML=()=>{const otros=T.filter(t=>t.grupo==='otro');return otros.length?otros:T};
const opcionesML=()=>{
  const l=etiquetasML();
  if(momento&&!l.some(t=>t.id===momento))momento='';              // esa etiqueta ya no existe
  return '<option value="">Todas las canciones</option>'+l.map(t=>`<option value="${t.id}"${t.id===momento?' selected':''}>${esc(t.nombre)}</option>`).join('');
};
async function nuevaML(carpeta){
  const r=await crear('repertorios',{nombre:'Nueva lista',tipo:'lista',miLista:true,duenoId:yo(),...(carpeta?{carpetaId:carpeta}:{}),canciones:[],acordes:false,fecha:'',misa:{},secciones:[],textos:{},textosOrd:[]});
  ML=r.id;editorML();
}
function pintarML(){
  if(!el||!el.isConnected)return;
  if(ML&&!actualML())ML=null;                                     // la lista se borró
  if(ML){if($('#ml-ed',el)){const m=$('#ml-m',el);if(m&&document.activeElement!==m)m.innerHTML=opcionesML();pintarCancionesML()}else editorML()}   // también se refrescan las etiquetas si cargaron después
  else lista();
}
function editorML(){
  const r=actualML();if(!r)return;
  el.className='';
  el.innerHTML=`<div id="ml-ed">
    <div class="ml-cols"><section class="c2 ml-form">
      <div class="ch2"><button class="sec" data-ml-volver>${ic('lft',16)} Mis listas</button></div>
      <label class="fl2">Nombre<input id="ml-n" value="${esc(r.nombre||'')}" autocomplete="off"></label>${selCar('ml-c','milista',r.carpetaId)}
      <label class="fl2">Canci\u00f3n<select id="ml-m">${opcionesML()}</select></label>
      <button data-ml-add>${ic('pls',16)} A\u00f1adir canci\u00f3n</button>
      <div id="ml-can"></div>
    </section>
    <section><div class="ch2"><h2>Vista previa</h2><div class="mb"><button class="sec" data-ml-ver>Abrir</button><button class="ic" data-ml-share aria-label="Compartir" title="Compartir">${ico(SHR,18)}</button></div></div><div class="hojap" id="ml-hoja"></div></section></div></div>`;
  pintarCancionesML();
}
function pintarCancionesML(){
  const z=$('#ml-can',el),r=actualML();if(!z||!r)return;
  const filas=cancionesDeML(r).map(id=>{const c=C.find(x=>x.id===id);
    return c?`<div class="ml-fila"><div class="ml-n"><b>${esc(c.titulo)}</b>${alb(c)?`<small>${esc(alb(c))}</small>`:''}</div><button class="ic" data-ml-quitar="${id}" aria-label="Quitar \u00ab${esc(c.titulo)}\u00bb" title="Quitar">${ic('x',15)}</button></div>`:''}).join('');
  z.innerHTML=filas?`<p class="ml-cuenta">${cuentaML(r)}</p>${filas}`:'<p class="vacio">Esta lista a\u00fan no tiene canciones.</p>';
  // Vista previa: solo las canciones (título y letra), sin nombre de la lista, fecha ni etiqueta
  const h=$('#ml-hoja',el);
  if(h)h.innerHTML=cancionesDeML(r).map(id=>C.find(x=>x.id===id)).filter(Boolean).map(c=>cancion(c,false,{album:''})).join('')||'<div class="falta">Elige canciones para verlas aqu\u00ed.</div>';
}
function ponCancionesML(r,arr){ov[r.id]=arr;guardar('repertorios',r.id,{canciones:arr});pintarCancionesML()}

// Elegir canciones (la ventana sigue abierta para tocar varias)
function elegirML(){
  const r=actualML();if(!r)return;
  const tag=momento,nombreM=(T.find(t=>t.id===tag)||{}).nombre||'Todas las canciones';
  let q='';
  const o=modal('<div id="ml-pk"></div>'),z=$('#ml-pk',o);
  const p=()=>{
    const k=q.toLowerCase(),ya=cancionesDeML(actualML()||r);
    const l=C.filter(c=>(!tag||(c.etiquetas||[]).includes(tag))&&c.titulo.toLowerCase().includes(k)).sort((a,b)=>a.titulo.localeCompare(b.titulo));
    z.innerHTML=`<div class="mh"><h2>A\u00f1adir canci\u00f3n</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div>
      <p class="ml-sub">Canci\u00f3n: <b>${esc(nombreM)}</b></p>
      <input id="ml-q" type="search" placeholder="Buscar canci\u00f3n" aria-label="Buscar canci\u00f3n" value="${esc(q)}" style="width:100%" autocomplete="off">
      <div class="lista2">${l.map(c=>{const si=ya.includes(c.id);return `<button class="fila ml-op${si?' ya':''}" data-s="${c.id}" aria-pressed="${si}"><span class="ml-ot"><span>${esc(c.titulo)}</span>${alb(c)?`<small>${esc(alb(c))}</small>`:''}</span><span class="ml-ck">${si?'\u2713':''}</span></button>`}).join('')||`<p class="vacio">No hay canciones con esa etiqueta. Cambia \u00abCanci\u00f3n\u00bb a \u00abTodas las canciones\u00bb.</p>`}</div>
      <div class="barra" style="justify-content:flex-end;margin-top:10px"><button data-cx>Listo</button></div>`;
  };
  p();
  o.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.cx!=null){o.remove();return}
    if(b.dataset.s){
      const r2=actualML();if(!r2)return;const ya=cancionesDeML(r2),id=b.dataset.s;
      const lz=$('.lista2',o),top=lz?lz.scrollTop:0;
      ponCancionesML(r2,ya.includes(id)?ya.filter(x=>x!==id):[...ya,id]);   // tocar otra vez la quita
      p();const lz2=$('.lista2',o);if(lz2)lz2.scrollTop=top;
    }
  };
  o.oninput=e=>{if(e.target.id==='ml-q'){q=e.target.value;p();const i=$('#ml-q',o);i.focus();i.setSelectionRange(999,999)}};
}

// Compartir (mismo método que los repertorios: enlace #ver/ID)
async function compartirML(){
  const r=actualML();if(!r)return;
  if(!cancionesDeML(r).length)return aviso('A\u00f1ade canciones antes de compartir.');
  const url=enlaceML(r),titulo=r.nombre||'Mi lista';
  if(matchMedia('(pointer:coarse)').matches&&navigator.share){
    try{await navigator.share({title:titulo,text:titulo,url});return}
    catch(e){if(e&&e.name==='AbortError')return}
  }
  let copiado=false;
  try{await navigator.clipboard.writeText(url);copiado=true}catch(e){}
  window.open(url,'_blank','noopener');
  aviso(copiado?'Enlace copiado. Ya puedes pegarlo en WhatsApp o en un correo.':'Se abri\u00f3 la lista en una pesta\u00f1a nueva.');
}
// nombre y filtro de la lista abierta
function cambiaML(e){
  if(e.type!=='change')return;
  const t=e.target,r=actualML();if(!r)return;
  if(t.id==='ml-n')guardar('repertorios',r.id,{nombre:t.value.trim()||'Mi lista'});
  else if(t.id==='ml-m')momento=t.value;
  else if(t.id==='ml-c')guardar('repertorios',r.id,{carpetaId:t.value||null});
}
