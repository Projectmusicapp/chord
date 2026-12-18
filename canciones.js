// =====================================================================
//  CANCIONES.JS  ·  La pantalla «Canciones»
//  Aquí está todo lo que ves al entrar a Canciones: el buscador, los
//  álbumes (agrupados por artista), las canciones de cada álbum, el
//  orden (manual, A-Z, Z-A), las carpetas dentro de cada álbum y el botón «Vista».
//
//  MAPA DE ESTE ARCHIVO (usa Ctrl+F para encontrar cada parte):
//   1. ESTILOS .............. colores y tamaños de esta pantalla
//   2. PREFERENCIAS ......... lo que recuerda cada dispositivo
//   3. ORDEN ................ ordenar(), guardarOrden(), moverUno()
//   4. AGRUPAR POR ARTISTA .. gruposDeAlbumes()
//   5. DIBUJAR .............. barra, menú «Vista», álbumes, canciones
//   6. ACCIONES ............. qué pasa al hacer clic
//   7. ARRASTRAR Y SOLTAR ... orden manual con el mouse
//   8. FORMULARIOS .......... ventanitas para álbum y artista
//   9. ARRANQUE ............. cómo se conecta con el resto de la app
// =====================================================================
import {$,esc,guardar,crear,eliminar,imagen,vistas,ic,modal,aviso,puedeEditar,esNivelAdmin,puedeEditarAlbum} from "./base.js";
import {plano} from "./formato.js";
import {E,alCambiar} from "./estado.js";
import {abrir,editando,forzarCierre} from "./editor.js";
// (el botón «Etiquetas» pasó al panel «Configuración» de la cabecera; ver usuarios.js y etiquetas.js)
import "./hoja.js";

// ---------------------------------------------------------------------
// 1. ESTILOS de esta pantalla
// ---------------------------------------------------------------------
const hoja=document.createElement('style');
hoja.textContent=`.lst{display:grid;gap:8px}
.fila2{display:flex;align-items:center;gap:14px;background:var(--blanco);border-radius:var(--r-m);padding:8px 52px 8px 8px;cursor:pointer;position:relative;box-shadow:var(--sombra-1);transition:box-shadow .2s;outline-offset:2px}
.fila2:hover{box-shadow:var(--sombra-2)}
.fila2 .mini{width:46px;height:46px;border-radius:var(--r-s);background:var(--capa) center/cover;display:grid;place-items:center;flex:none;color:var(--linea-2)}
.fila2 b{flex:1;min-width:0;word-break:break-word;font-size:15px}.fila2 details{top:50%;transform:translateY(-50%)}
#canc .fila2 small,#canc .card small{display:block;color:var(--gris);font-weight:500;font-size:12.5px}
#canc .card small{margin:0 4px 4px}
.buscar{position:relative;flex:1 1 260px;min-width:200px}
.buscar>svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--gris);pointer-events:none}
.buscar input{width:100%;padding-left:38px;padding-right:40px}
.buscar input::-webkit-search-cancel-button,.buscar input::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}
.buscar .x{position:absolute;right:5px;top:50%;transform:translateY(-50%);width:30px;height:30px;min-height:0;padding:0;border-radius:50%;background:transparent;color:var(--gris);font-size:20px;line-height:1}
.buscar .x:hover{background:var(--suave);filter:none}
.vbox{position:relative}.vmenu{position:absolute;right:0;top:100%;z-index:12;background:var(--blanco);border:1px solid var(--linea);border-radius:12px;box-shadow:var(--sombra-2);padding:12px;width:248px;margin-top:6px}
.vt{font-size:12.5px;font-weight:700;color:var(--gris);margin:10px 0 5px}.vt:first-child{margin-top:0}
.vseg{display:flex;background:var(--suave);border-radius:var(--r-s);padding:2px;gap:2px}.vseg button{flex:1;background:transparent;color:var(--azul-tx);min-height:30px;padding:5px 4px;font-size:13px;border-radius:7px}.vseg button.on{background:var(--azul);color:#fff}
.vchk{display:flex;gap:8px;align-items:center;margin-top:12px;font-weight:600;font-size:13.5px;cursor:pointer}
.grupo{margin-bottom:18px}.gh{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;background:none;color:var(--azul-tx);padding:6px 4px;font-weight:700;font-size:15.5px;border-radius:var(--r-s);justify-content:flex-start;margin-bottom:6px}
.gh:hover{background:var(--suave);filter:none}.gh .chev{display:inline-flex;transition:transform .15s;color:var(--gris)}.grupo.abierto .chev{transform:rotate(90deg)}
.gc{color:var(--gris);font-weight:600;font-size:13px;background:var(--suave);border-radius:999px;padding:1px 9px}.gl{flex:1;height:1px;background:var(--linea-2);margin-left:6px}div.gh{cursor:default}
.ruta{display:flex;align-items:center;gap:12px;margin-bottom:16px;flex-wrap:wrap}.ruta h2{margin:0;font-size:24px}.ruta small{color:var(--gris);font-size:14px;font-weight:600}
.ruta .btn-com{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;min-height:0;padding:0 11px;font-size:13px;border-radius:var(--r-s)}
.vacio{color:var(--gris);background:var(--blanco);border:1px dashed var(--linea-2);border-radius:var(--r-l);padding:28px 20px;text-align:center}
.arrastrando{opacity:.4}.antes{box-shadow:-5px 0 0 var(--oro)!important}.despues{box-shadow:5px 0 0 var(--oro)!important}
.lst .antes{box-shadow:0 -4px 0 var(--oro)!important}.lst .despues{box-shadow:0 4px 0 var(--oro)!important}
#canc .barra{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
#canc .buscar{flex:1 1 150px;min-width:110px;max-width:260px}
#canc .buscar input{height:34px;min-height:0;padding-top:0;padding-bottom:0;padding-left:32px;padding-right:32px;font-size:14px}
#canc .buscar>svg{left:10px;width:15px;height:15px}
#canc .buscar .x{width:26px;height:26px;font-size:18px;right:4px}
#canc .barra .tbtn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;min-height:0;min-width:34px;padding:0 11px;font-size:13px;border-radius:var(--r-s)}
#canc .barra .tbtn.solo{padding:0;width:34px}
.carp{color:var(--azul-tx)}
.dentro{outline:3px dashed var(--oro);outline-offset:-3px;border-radius:var(--r-m)}
.carps{margin-bottom:12px}
.mvl{display:grid;gap:6px;margin-top:6px}.mvl button{display:flex;align-items:center;gap:8px;justify-content:flex-start;text-align:left}.mvl button.on{background:var(--azul);color:#fff}
.nota-int{background:var(--oro-claro);border:1px solid var(--linea-2);border-left:4px solid var(--oro);border-radius:var(--r-m);padding:10px 14px;margin:0 0 14px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.nota-int b{display:block;font-size:12.5px;color:var(--oro-texto);margin-bottom:2px}
.nota-int p{margin:0;font-size:14px;color:var(--tx);white-space:pre-wrap;word-break:break-word}
@media(min-width:761px){.vmenu{width:204px;padding:10px;margin-top:4px}.vt{font-size:12px;margin:8px 0 4px}.vseg button{min-height:26px;font-size:12px;padding:3px 4px}.vchk{font-size:12.5px;margin-top:10px}}
@media(max-width:760px){#canc .buscar{flex:1 1 0;max-width:none}#canc .barra .tbtn{padding:0;width:34px}#canc .barra .tbtn .tt{display:none}.ruta .btn-com{padding:0;width:34px}.ruta .btn-com .tt{display:none}.vmenu{width:min(248px,calc(100vw - 28px))}}`;
document.head.append(hoja);

// ---------------------------------------------------------------------
// 2. PREFERENCIAS  (se guardan en este dispositivo, no en Firebase)
// ---------------------------------------------------------------------
const PREF={
  vista:'cuadricula',        // 'cuadricula' o 'lista'
  ordenAlbumes:'manual',     // 'manual', 'az' o 'za'
  ordenCanciones:'manual',   // igual, para las canciones dentro de un álbum
  agrupar:true,              // ¿agrupar los álbumes por artista?
  plegados:[]                // grupos de artistas que están cerrados
};
try{
  Object.assign(PREF,JSON.parse(localStorage.getItem('prefCanciones')||'{}'));
  if(!localStorage.getItem('prefCanciones')&&localStorage.getItem('vistaCanciones')==='lista')PREF.vista='lista';   // recuerda la vista de la versión anterior
}catch(e){}
const guardarPreferencias=()=>{try{localStorage.setItem('prefCanciones',JSON.stringify(PREF))}catch(e){}};

// ---------------------------------------------------------------------
// Variables de lo que está pasando en pantalla
// ---------------------------------------------------------------------
let el=null;               // el contenedor de esta pantalla
let albumAbierto=null;     // id del álbum que estás viendo (null = lista de álbumes)
let carpetaAbierta=null;   // id de la carpeta abierta dentro del álbum (null = raíz del álbum)
let barraK='';             // qué barra está dibujada (raíz o álbum), para redibujarla solo si cambia
let busqueda='';           // texto del buscador
let menuAbierto=false;     // ¿está abierto el menú «Vista»?
let fotoPara=null;         // álbum al que se le está cambiando la foto
let arrastre=null;         // lo que se está arrastrando ahora mismo
let destino=null;          // dónde se va a soltar

// ---------------------------------------------------------------------
// ICONOS propios de esta pantalla y ayudas para CARPETAS
//  Las carpetas viven dentro del álbum:  álbum.carpetas = [{id,nombre,notaInterna?}]
//  y cada canción guarda  carpetaId  (vacío = en la raíz del álbum).
// ---------------------------------------------------------------------
const ico=(p,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I_CARPETA='<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>';
const I_CARPETA_MAS='<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M12 10.5v5M9.5 13h5"/>';
const I_CANCION_MAS='<path d="M8 17V5l9-2v8"/><circle cx="5.5" cy="17" r="2.5"/><circle cx="14.5" cy="14" r="2.5"/><path d="M19 16v6M16 19h6"/>';
const I_ALBUM_MAS='<circle cx="10" cy="13" r="7.5"/><circle cx="10" cy="13" r="2.2"/><path d="M19 2v6M16 5h6"/>';
const I_VISTA='<path d="M3 6h9M18 6h3M3 12h3M12 12h9M3 18h11M20 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>';
const I_COPIAR='<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1"/>';
const I_COMENTARIO='<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>';
const I_LAPIZ='<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>';
const I_PERSONA='<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>';
const I_IMAGEN='<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>';
const I_OJO='<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
const I_OJO_TACHADO='<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><path d="M1 1l22 22"/>';
const carpetasDe=a=>Array.isArray(a&&a.carpetas)?a.carpetas.filter(c=>c&&c.id):[];
const carDe=(c,alb)=>carpetasDe(alb).some(x=>x.id===c.carpetaId)?c.carpetaId:'';   // carpeta válida de una canción ('' = raíz)
const nuevoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const puedeComentarInterno=()=>esNivelAdmin();

// ---------------------------------------------------------------------
// 3. ORDEN
// ---------------------------------------------------------------------
const alfa=(a,b)=>a.localeCompare(b,'es',{sensitivity:'base'});   // compara dos textos ignorando mayúsculas y tildes

// ordenar(lista, modo, texto): devuelve una copia de la lista ordenada.
//   modo 'az' = de la A a la Z,  'za' = de la Z a la A,
//   'manual' = según el campo «orden» (los que no lo tienen van al final, por nombre).
function ordenar(lista,modo,texto){
  const copia=[...lista],porNombre=(a,b)=>alfa(texto(a),texto(b));
  if(modo==='az')return copia.sort(porNombre);
  if(modo==='za')return copia.sort((a,b)=>porNombre(b,a));
  return copia.sort((a,b)=>((a.orden??1e9)-(b.orden??1e9))||porNombre(a,b));
}

// guardarOrden: le pone a cada elemento su número de posición (0, 1, 2...) en Firebase.
function guardarOrden(coleccion,lista){
  lista.forEach((o,i)=>{if(o.orden!==i)guardar(coleccion,o.id,{orden:i})});
}

// Un «contenedor» es el grupo donde se reordena:  'alb:Artista'  o  'can:idDelAlbum'.
function listaDelContenedor(cont){
  if(cont.startsWith('alb:')){
    const artista=cont.slice(4);
    return ordenar(E.albumes.filter(a=>claveGrupo(a)===artista),'manual',a=>a.nombre);
  }
  const [idAlbum,idCar='']=cont.slice(4).split('|'),alb=E.albumes.find(a=>a.id===idAlbum);   // 'can:idAlbum|idCarpeta'
  return ordenar(E.canciones.filter(c=>c.albumId===idAlbum&&carDe(c,alb)===idCar),'manual',c=>c.titulo);
}

// moverUno: sube (-1) o baja (+1) un elemento una posición.
function moverUno(tipo,id,cont,paso){
  if(tipo==='carpeta'){                                              // las carpetas se ordenan dentro del álbum (cont = 'car:idAlbum')
    const a=E.albumes.find(x=>x.id===cont.slice(4));if(!a)return;
    const l=[...carpetasDe(a)],i=l.findIndex(x=>x.id===id),j=i+paso;
    if(i<0||j<0||j>=l.length)return;
    [l[i],l[j]]=[l[j],l[i]];guardar('albumes',a.id,{carpetas:l});return;
  }
  const lista=listaDelContenedor(cont),i=lista.findIndex(x=>x.id===id),j=i+paso;
  if(i<0||j<0||j>=lista.length)return;
  const nueva=[...lista];[nueva[i],nueva[j]]=[nueva[j],nueva[i]];
  guardarOrden(tipo==='album'?'albumes':'canciones',nueva);
}

// ---------------------------------------------------------------------
// 4. AGRUPAR POR ARTISTA
// ---------------------------------------------------------------------
const artistaDe=a=>(a.artista||'').trim();
const hayArtistas=()=>E.albumes.some(a=>artistaDe(a));
const agrupando=()=>PREF.agrupar&&hayArtistas();          // si ningún álbum tiene artista, no se muestran grupos
const claveGrupo=a=>agrupando()?artistaDe(a):'';          // en qué grupo está un álbum ('' = «Sin artista» o sin grupos)
const listaDeArtistas=()=>[...new Set(E.albumes.map(artistaDe).filter(Boolean))].sort(alfa);

// gruposDeAlbumes: devuelve [{nombre, albumes:[...]}]. nombre = null significa «sin encabezados».
function gruposDeAlbumes(){
  const modo=PREF.ordenAlbumes,texto=a=>a.nombre;
  if(!agrupando())return [{nombre:null,albumes:ordenar(E.albumes,modo,texto)}];
  const mapa=new Map();
  E.albumes.forEach(a=>{const k=artistaDe(a);if(!mapa.has(k))mapa.set(k,[]);mapa.get(k).push(a)});
  const nombres=[...mapa.keys()].filter(Boolean).sort(alfa);
  if(modo==='za')nombres.reverse();
  const grupos=nombres.map(n=>({nombre:n,albumes:ordenar(mapa.get(n),modo,texto)}));
  if(mapa.has(''))grupos.push({nombre:'',albumes:ordenar(mapa.get(''),modo,texto)});   // «Sin artista» al final
  return grupos;
}

// ---------------------------------------------------------------------
// 5. DIBUJAR
// ---------------------------------------------------------------------
const fotoDe=alb=>alb&&alb.foto?`style="background-image:url(${alb.foto})"`:'';

// menuDe: el menú ⋮ de cada álbum, carpeta o canción.
function menuDe(tipo,o,cont,titulo,editable,ocultarBtn){
  const datos=`data-tipo="${tipo}" data-id="${o.id}" data-cont="${esc(cont)}"`;
  const boton=(acc,texto,clase='')=>`<button class="${clase}" data-acc="${acc}" ${datos}>${texto}</button>`;
  const albDe=tipo==='cancion'?E.albumes.find(a=>a.id===o.albumId):null;
  const copiar=tipo==='cancion'?boton('copiar',ico(I_COPIAR,16)+' Copiar letra'):'';
  const comentario=puedeComentarInterno()?boton('comentario',ico(I_COMENTARIO,16)+' Comentario'):'';
  const deAlbum=editable&&tipo==='album'?boton('nombre',ico(I_LAPIZ,16)+' Editar nombre')+boton('artista',ico(I_PERSONA,16)+' Editar artista')+boton('foto',ico(I_IMAGEN,16)+' Editar foto del \u00e1lbum'):(editable&&tipo==='carpeta'?boton('nombre','Editar nombre'):'');
  const aCarpeta=editable&&tipo==='cancion'&&(carpetasDe(albDe).length||o.carpetaId)?boton('carpeta',ico(I_CARPETA,16)+' Mover a carpeta'):'';
  const ocultar=ocultarBtn?boton('ocultar',o.oculto?ico(I_OJO,16)+' Mostrar a todos':ico(I_OJO_TACHADO,16)+' Ocultar de los dem\u00e1s'):'';
  const elim=editable?boton('eliminar',ic('trs',16)+' Eliminar','rojo'):'';
  if(!copiar&&!comentario&&!deAlbum&&!aCarpeta&&!ocultar&&!elim)return '';
  return `<details><summary aria-label="Opciones de \u00ab${esc(titulo)}\u00bb" title="Opciones">&#8942;</summary><div>${copiar}${comentario}${deAlbum}${ocultar}${aCarpeta}${elim}</div></details>`;
}

// item: dibuja UN álbum o UNA canción (como tarjeta o como fila, según la vista).
function item(tipo,o,cont,arrastrable,mueveOrden=arrastrable){
  const esAlbum=tipo==='album',alb=esAlbum?o:E.albumes.find(a=>a.id===o.albumId);
  const titulo=esAlbum?o.nombre:o.titulo,lista=PREF.vista==='lista';
  const editable=puedeEditarAlbum(alb),puedeArrastrar=arrastrable&&editable;
  const ocultarBtn=esAlbum&&esNivelAdmin()&&!o.misionId;
  const icono=alb&&alb.foto?'':(esAlbum?ic('dsc',lista?22:40):ic('mus',lista?20:30));
  const n=esAlbum?E.canciones.filter(c=>c.albumId===o.id).length:0;
  const detalle=esAlbum?`<small>${n} ${n===1?'canci\u00f3n':'canciones'}</small>`:(cont==='busqueda'&&alb?`<small>${esc(alb.nombre)}</small>`:'');
  const notaTxt=!esAlbum&&puedeComentarInterno()?(o.notaInterna||'').trim():'';
  const notaCan=notaTxt?`<small style="color:var(--oro-texto)">${esc(notaTxt)}</small>`:'';
  const datos=`data-tipo="${tipo}" data-id="${o.id}" data-cont="${esc(cont)}" ${puedeArrastrar?'draggable="true"':''} role="button" tabindex="0"`;
  const menu=menuDe(tipo,o,cont,titulo,editable,ocultarBtn);
  const oc=esAlbum&&o.oculto?` <small style="color:var(--rojo)">(oculto)</small>`:'';
  if(lista)return `<div class="fila2" ${datos}><div class="mini" ${fotoDe(alb)}>${icono}</div><b>${esc(titulo)}${oc}${detalle}${notaCan}</b>${menu}</div>`;
  return `<div class="card" ${datos}><div class="foto" ${fotoDe(alb)}>${icono}</div><b>${esc(titulo)}${oc}</b>${detalle}${notaCan}${menu}</div>`;
}

const claseLista=(chica)=>PREF.vista==='lista'?'lst':'grid'+(chica?' chico':'');

// htmlAlbumes: la lista de álbumes, con los grupos de artistas plegables.
function htmlAlbumes(){
  if(!E.albumes.length)return '<p class="vacio">A\u00fan no hay \u00e1lbumes. Usa el bot\u00f3n de nuevo \u00e1lbum para crear el primero.</p>';
  const manual=PREF.ordenAlbumes==='manual';
  return gruposDeAlbumes().map(g=>{
    const cont='alb:'+(g.nombre||''),filas=`<div class="${claseLista(false)}">${g.albumes.map(a=>item('album',a,cont,manual)).join('')}</div>`;
    if(g.nombre===null)return filas;                                  // sin encabezados
    const clave='a:'+g.nombre,plegado=PREF.plegados.includes(clave);
    return `<section class="grupo ${plegado?'':'abierto'}"><button class="gh" data-grupo="${esc(clave)}" aria-expanded="${!plegado}"><span class="chev">${ic('rgt',16)}</span><span class="gn">${esc(g.nombre||'Sin artista')}</span><span class="gc">${g.albumes.length}</span><span class="gl"></span></button>${plegado?'':filas}</section>`;
  }).join('');
}

// htmlCarpeta: una carpeta dentro de un álbum (tarjeta o fila).
function htmlCarpeta(alb,c,edita){
  const lista=PREF.vista==='lista',n=E.canciones.filter(x=>x.albumId===alb.id&&x.carpetaId===c.id).length;
  const manual=PREF.ordenCanciones==='manual',arr=edita&&manual?'draggable="true"':'';
  const datos=`data-tipo="carpeta" data-id="${esc(c.id)}" data-cont="car:${esc(alb.id)}" ${arr} role="button" tabindex="0"`;
  const menu=menuDe('carpeta',c,'car:'+alb.id,c.nombre,edita,false);
  const det=`<small>${n} ${n===1?'canci\u00f3n':'canciones'}</small>`;
  if(lista)return `<div class="fila2" ${datos}><div class="mini carp">${ico(I_CARPETA,22)}</div><b>${esc(c.nombre)}${det}</b>${menu}</div>`;
  return `<div class="card" ${datos}><div class="foto carp">${ico(I_CARPETA,40)}</div><b>${esc(c.nombre)}</b>${det}${menu}</div>`;
}

// htmlComentarioAlbum: botón al lado del título (sin cuadro si no hay texto) y barra si ya tiene comentario.
function htmlComentarioAlbum(alb,car){
  if(!puedeComentarInterno()||!alb)return {boton:'',barra:''};
  const obj=car||alb,texto=(obj.notaInterna||'').trim();
  const tipo=car?'carpeta':'album',id=car?car.id:alb.id,cont=car?('car:'+alb.id):('alb:'+artistaDe(alb));
  const attrs=`data-acc="comentario" data-tipo="${tipo}" data-id="${esc(id)}" data-cont="${esc(cont)}"`;
  const boton=texto?'':`<button type="button" class="btn-com" ${attrs} title="A\u00f1adir comentario" aria-label="A\u00f1adir comentario">${ico(I_COMENTARIO,17)}<span class="tt">A\u00f1adir comentario</span></button>`;
  const etiqueta=car?`Comentario · Carpeta \u00ab${esc(car.nombre)}\u00bb`:`Comentario · \u00c1lbum \u00ab${esc(alb.nombre)}\u00bb`;
  const barra=texto?`<div class="nota-int"><div><b>${etiqueta}</b><p>${esc(texto)}</p></div><button type="button" class="sec" ${attrs}>Editar</button></div>`:'';
  return {boton,barra};
}

// htmlAlbum: las carpetas y canciones de un álbum abierto (o de una de sus carpetas).
function htmlAlbum(alb){
  const manual=PREF.ordenCanciones==='manual',edita=puedeEditarAlbum(alb);
  const carps=carpetasDe(alb),car=carpetaAbierta?carps.find(c=>c.id===carpetaAbierta):null;
  if(carpetaAbierta&&!car)carpetaAbierta=null;                        // la carpeta ya no existe
  const canciones=ordenar(E.canciones.filter(c=>c.albumId===alb.id&&carDe(c,alb)===(car?car.id:'')),PREF.ordenCanciones,c=>c.titulo);
  let carpetas=[...carps];
  if(PREF.ordenCanciones==='az')carpetas.sort((a,b)=>alfa(a.nombre,b.nombre));else if(PREF.ordenCanciones==='za')carpetas.sort((a,b)=>alfa(b.nombre,a.nombre));
  const com=htmlComentarioAlbum(alb,car);
  const cab=`<div class="ruta"><button class="sec" data-volver aria-label="Volver" title="Volver">${ic('lft',16)}</button><div><h2>${esc(car?car.nombre:alb.nombre)}</h2>${car?`<small>${esc(alb.nombre)}</small>`:(artistaDe(alb)?`<small>${esc(artistaDe(alb))}</small>`:'')}</div>${com.boton}</div>`;
  const cont='can:'+alb.id+'|'+(car?car.id:'');
  const filas=canciones.map(c=>item('cancion',c,cont,manual||carps.length>0,manual)).join('')+(car?'':carpetas.map(c=>htmlCarpeta(alb,c,edita)).join(''));   // canciones primero, carpetas al final, todo junto
  const cuerpo=filas?`<div class="${claseLista(true)}">${filas}</div>`:`<p class="vacio">${car?'Esta carpeta a\u00fan no tiene canciones.':'Este \u00e1lbum a\u00fan no tiene canciones.'}</p>`;
  return cab+com.barra+cuerpo;
}

// coincide: ¿esta canción coincide con lo que escribiste en el buscador?
function coincide(c,q){
  const alb=E.albumes.find(a=>a.id===c.albumId);
  const nombresEtiquetas=(c.etiquetas||[]).map(id=>(E.etiquetas.find(t=>t.id===id)||{}).nombre||'').join(' ');
  return [c.titulo,c.letra||'',nombresEtiquetas,alb?alb.nombre:'',alb?artistaDe(alb):''].join(' ').toLowerCase().includes(q);
}

function htmlBusqueda(q){
  const res=ordenar(E.canciones.filter(c=>coincide(c,q)),PREF.ordenCanciones==='manual'?'az':PREF.ordenCanciones,c=>c.titulo);
  return `<div class="gh"><span class="gn">Resultados</span><span class="gc">${res.length}</span><span class="gl"></span></div>`
    +(res.length?`<div class="${claseLista(true)}">${res.map(c=>item('cancion',c,'busqueda',false)).join('')}</div>`:`<p class="vacio">No hay canciones que coincidan con \u00ab${esc(busqueda.trim())}\u00bb.</p>`);
}

// claveBarra: qué barra toca (raíz o dentro de un álbum, con o sin permiso de editar).
function claveBarra(){
  const alb=E.albumes.find(a=>a.id===albumAbierto);
  return (alb?'a':'r')+((alb?puedeEditarAlbum(alb):puedeEditar())?1:0);
}
// pintarBarra: la barra de arriba.
//   Raíz de Canciones:  Buscar · Nuevo álbum · Vista
//   Dentro de un álbum: Buscar · Nueva carpeta · Nueva canción · Vista
function pintarBarra(){
  const b=$('#barra');if(!b)return;
  barraK=claveBarra();
  const dentro=barraK[0]==='a',edita=barraK[1]==='1';
  const btn=(id,icono,titulo,corto)=>`<button class="tbtn" id="${id}" title="${titulo}" aria-label="${titulo}">${ico(icono,17)}<span class="tt">${corto}</span></button>`;
  b.innerHTML=`<div class="buscar" role="search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><input id="q" type="text" inputmode="search" enterkeyhint="search" placeholder="Buscar" aria-label="Buscar canciones" value="${esc(busqueda)}" autocomplete="off"><button class="x" id="qx" aria-label="Borrar b\u00fasqueda" ${busqueda?'':'hidden'}>&times;</button></div>`
    +(edita?(dentro?btn('nk',I_CARPETA_MAS,'Nueva carpeta','Carpeta')+btn('nc',I_CANCION_MAS,'Nueva canci\u00f3n','Canci\u00f3n'):btn('na',I_ALBUM_MAS,'Nuevo \u00e1lbum','\u00c1lbum')):'')
    +`<span class="vbox"><button class="sec tbtn solo" id="vista" title="Vista" aria-label="Vista" aria-haspopup="true" aria-expanded="false">${ico(I_VISTA,17)}</button><div class="vmenu" hidden></div></span>`;
  pintarMenu();
}

// pintarContenido: dibuja la parte de abajo (álbumes, canciones o resultados).
function pintarContenido(){
  const zona=$('#contenido');if(!zona||editando())return;
  const q=busqueda.trim().toLowerCase(),alb=E.albumes.find(a=>a.id===albumAbierto);
  if(albumAbierto&&!alb){albumAbierto=null;carpetaAbierta=null}     // el álbum ya no existe
  if(claveBarra()!==barraK)pintarBarra();
  zona.innerHTML=q?htmlBusqueda(q):(alb?htmlAlbum(alb):htmlAlbumes());
}

// htmlMenu: el contenido del menú «Vista».
function htmlMenu(){
  const grupo=(clave,opciones)=>`<div class="vseg">${opciones.map(([v,t])=>`<button data-p="${clave}:${v}" class="${PREF[clave]===v?'on':''}">${t}</button>`).join('')}</div>`;
  const orden=[['manual','Manual'],['az','A &rarr; Z'],['za','Z &rarr; A']];
  return `<div class="vt">Ver como</div>${grupo('vista',[['cuadricula','Cuadr\u00edcula'],['lista','Lista']])}
    <div class="vt">Ordenar \u00e1lbumes</div>${grupo('ordenAlbumes',orden)}
    <div class="vt">Ordenar canciones</div>${grupo('ordenCanciones',orden)}
    <label class="vchk"><input type="checkbox" data-pc="agrupar" ${PREF.agrupar?'checked':''}> Agrupar \u00e1lbumes por artista</label>`;
}
function pintarMenu(){const m=$('.vmenu');if(m){m.innerHTML=htmlMenu();m.hidden=!menuAbierto}const b=$('#vista');if(b)b.setAttribute('aria-expanded',String(menuAbierto))}

// montar: dibuja la barra de arriba (una sola vez al entrar a la pantalla).
function montar(){
  el.innerHTML=`<div id="canc"><div class="barra" id="barra"></div>
    <div id="contenido"></div><input type="file" id="ff" accept="image/*" hidden></div>`;
  const raiz=$('#canc');
  raiz.addEventListener('click',alHacerClic);
  raiz.addEventListener('input',alEscribir);
  raiz.addEventListener('change',alCambiarAlgo);
  raiz.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const abierto=raiz.querySelector('details[open]');
    if(abierto){cerrarMenus();abierto.querySelector('summary').focus();return}
    if(e.target.id==='q')borrarBusqueda();
    else if(menuAbierto){menuAbierto=false;pintarMenu();$('#vista').focus()}
  });
  raiz.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open)cerrarMenus(e.target)},true);   // al abrir un menú ⋮ se cierran los demás
  raiz.addEventListener('dragstart',alEmpezarArrastre);
  raiz.addEventListener('dragover',alPasarArrastrando);
  raiz.addEventListener('drop',alSoltar);
  raiz.addEventListener('dragend',alTerminarArrastre);
  barraK='';pintarBarra();pintarContenido();
}

// ---------------------------------------------------------------------
// 6. ACCIONES (qué pasa al hacer clic)
// ---------------------------------------------------------------------
// cerrarMenus(excepto): cierra los menús ⋮ abiertos (menos el indicado)
const cerrarMenus=excepto=>document.querySelectorAll('#canc details[open]').forEach(d=>{if(d!==excepto)d.removeAttribute('open')});
// Tocar en cualquier parte fuera de un menú ⋮ lo cierra
document.addEventListener('click',e=>{if(!e.target.closest('#canc details'))cerrarMenus()},true);
function borrarBusqueda(){
  busqueda='';const q=$('#q');if(q){q.value='';q.focus()}
  const x=$('#qx');if(x)x.hidden=true;
  pintarContenido();
}
function alEscribir(e){
  if(e.target.id!=='q')return;
  busqueda=e.target.value;$('#qx').hidden=!busqueda;pintarContenido();
}
function alCambiarAlgo(e){
  const t=e.target;
  if(t.id==='ff'&&t.files[0]&&fotoPara){imagen(t.files[0]).then(f=>guardar('albumes',fotoPara,{foto:f}));t.value=''}   // nueva foto de álbum
  else if(t.dataset.pc==='agrupar'){PREF.agrupar=t.checked;guardarPreferencias();pintarMenu();pintarContenido()}       // casilla «Agrupar»
}

function alHacerClic(e){
  const t=e.target;
  // Cerrar el menú «Vista» si hiciste clic fuera de él
  if(menuAbierto&&!t.closest('.vbox')){menuAbierto=false;pintarMenu()}

  // --- Barra de arriba ---
  if(t.closest('#qx'))return borrarBusqueda();
  if(t.closest('#na'))return formulario('Nuevo \u00e1lbum',[{id:'nombre',etiqueta:'Nombre del \u00e1lbum'},{id:'artista',etiqueta:'Artista (opcional)',lista:listaDeArtistas()}],v=>{
    if(!v.nombre)return alert('Escribe un nombre.');
    crear('albumes',{nombre:v.nombre,artista:v.artista});
  });
  if(t.closest('#nc')){
    const destino=albumAbierto?E.albumes.find(a=>a.id===albumAbierto):null;
    if(destino&&!puedeEditarAlbum(destino))return alert('No puedes a\u00f1adir canciones a este \u00e1lbum.');
    const editables=ordenar(E.albumes.filter(puedeEditarAlbum),'az',a=>a.nombre);
    const albumId=destino?destino.id:editables[0]&&editables[0].id;
    if(!albumId)return alert('Primero crea un \u00e1lbum.');
    return abrir(destino&&carpetaAbierta?{albumId,carpetaId:carpetaAbierta}:{albumId},pintarContenido);
  }
  if(t.closest('#nk')){
    const alb=E.albumes.find(a=>a.id===albumAbierto);
    if(!alb||!puedeEditarAlbum(alb))return alert('No puedes crear carpetas en este \u00e1lbum.');
    return formulario('Nueva carpeta',[{id:'nombre',etiqueta:'Nombre de la carpeta'}],v=>{
      if(!v.nombre)return alert('Escribe un nombre.');
      guardar('albumes',alb.id,{carpetas:[...carpetasDe(alb),{id:nuevoId(),nombre:v.nombre}]});
    });
  }
  if(t.closest('#vista')){menuAbierto=!menuAbierto;return pintarMenu()}
  const opcion=t.closest('[data-p]');                                  // botones del menú «Vista»
  if(opcion){const [clave,valor]=opcion.dataset.p.split(':');PREF[clave]=valor;guardarPreferencias();pintarMenu();return pintarContenido()}

  // --- Contenido ---
  const grupo=t.closest('[data-grupo]');                               // plegar o desplegar un artista
  if(grupo){const k=grupo.dataset.grupo,i=PREF.plegados.indexOf(k);if(i>=0)PREF.plegados.splice(i,1);else PREF.plegados.push(k);guardarPreferencias();return pintarContenido()}
  if(t.closest('[data-volver]')){if(carpetaAbierta)carpetaAbierta=null;else albumAbierto=null;return pintarContenido()}
  const accion=t.closest('[data-acc]');                                // botones del menú ⋮ y del comentario
  if(accion){const d=accion.dataset;hacer(d.acc,d.tipo,d.id,d.cont);const det=accion.closest('details');if(det)det.removeAttribute('open');return}
  if(t.closest('summary'))return;                                      // abrir el menú ⋮ no abre el elemento
  const it=t.closest('[data-tipo][data-id]');                          // clic en un álbum o canción
  if(it){
    if(it.dataset.tipo==='album'){albumAbierto=it.dataset.id;carpetaAbierta=null;return pintarContenido()}
    if(it.dataset.tipo==='carpeta'){carpetaAbierta=it.dataset.id;return pintarContenido()}
    const c=E.canciones.find(x=>x.id===it.dataset.id);if(!c)return;
    const alb=E.albumes.find(a=>a.id===c.albumId);
    abrir(c,pintarContenido,{soloLectura:!puedeEditarAlbum(alb)});   // si no puede editar este álbum, se abre el mismo editor pero solo para leer (y transponer sin guardar)
  }
}

function editarComentario(tipo,id,cont){
  if(!puedeComentarInterno())return;
  if(tipo==='carpeta'){
    const albId=cont&&cont.startsWith('car:')?cont.slice(4):albumAbierto;
    const a=E.albumes.find(x=>x.id===albId);if(!a)return;
    const carps=carpetasDe(a),c=carps.find(x=>x.id===id);if(!c)return;
    return formularioComentario('Comentario · '+c.nombre,c.notaInterna||'',txt=>{
      guardar('albumes',a.id,{carpetas:carps.map(x=>x.id===id?{...x,notaInterna:txt||null}:x)});
      aviso('Comentario guardado.');
    });
  }
  if(tipo==='album'){
    const alb=E.albumes.find(a=>a.id===id);if(!alb)return;
    return formularioComentario('Comentario · '+alb.nombre,alb.notaInterna||'',txt=>{
      guardar('albumes',alb.id,{notaInterna:txt||null});
      aviso('Comentario guardado.');
    });
  }
  if(tipo==='cancion'){
    const can=E.canciones.find(c=>c.id===id);if(!can)return;
    return formularioComentario('Comentario · '+can.titulo,can.notaInterna||'',txt=>{
      guardar('canciones',can.id,{notaInterna:txt||null});
      aviso('Comentario guardado.');
    });
  }
}

// hacer: ejecuta una acción del menú ⋮ o del comentario.
function hacer(acc,tipo,id,cont){
  if(acc==='comentario')return editarComentario(tipo,id,cont);
  if(tipo==='carpeta'){                                            // acciones de una carpeta
    const a=E.albumes.find(x=>x.id===albumAbierto);if(!a)return;
    const carps=carpetasDe(a),c=carps.find(x=>x.id===id);if(!c)return;
    if(acc==='nombre')formulario('Editar nombre de la carpeta',[{id:'nombre',etiqueta:'Nombre',valor:c.nombre}],v=>{if(v.nombre)guardar('albumes',a.id,{carpetas:carps.map(x=>x.id===id?{...x,nombre:v.nombre}:x)})});
    else if(acc==='eliminar'){
      if(E.canciones.some(x=>x.albumId===a.id&&x.carpetaId===id))return alert('Primero mueve o elimina las canciones de esta carpeta.');
      if(confirm('\u00bfEliminar la carpeta "'+c.nombre+'"?'))guardar('albumes',a.id,{carpetas:carps.filter(x=>x.id!==id)});
    }
    return;
  }
  const alb=E.albumes.find(a=>a.id===id),can=E.canciones.find(c=>c.id===id);
  if(acc==='copiar'){                                              // copia solo la letra al portapapeles
    if(!can)return;
    const txt=can.letra?can.letra:(can.lineas||[]).map(plano).join('\n');
    if(!txt.trim())return aviso('Esta canci\u00f3n no tiene letra.');
    copiarTexto(txt).then(ok=>aviso(ok?'Letra copiada.':'No se pudo copiar la letra.'));
    return;
  }
  if(acc==='carpeta'){if(can)moverACarpeta(can);return}
  if(acc==='ocultar')guardar('albumes',alb.id,{oculto:!alb.oculto});
  else if(acc==='nombre')formulario('Editar nombre del \u00e1lbum',[{id:'nombre',etiqueta:'Nombre',valor:alb.nombre}],v=>{if(v.nombre)guardar('albumes',alb.id,{nombre:v.nombre})});
  else if(acc==='artista')formulario('Artista del \u00e1lbum',[{id:'artista',etiqueta:'Artista (vac\u00edo = sin artista)',valor:artistaDe(alb),lista:listaDeArtistas()}],v=>guardar('albumes',alb.id,{artista:v.artista}));
  else if(acc==='foto'){fotoPara=alb.id;$('#ff').click()}
  else if(acc==='eliminar'){
    if(tipo==='album'){
      if(E.canciones.some(c=>c.albumId===alb.id))return alert('Primero mueve o elimina las canciones de este \u00e1lbum.');
      eliminar('albumes',alb,'el \u00e1lbum "'+alb.nombre+'"');
    }else eliminar('canciones',can,'la canci\u00f3n "'+can.titulo+'"');
  }
}

// copiarTexto: copia al portapapeles (con plan B para navegadores que no dejan usar la API nueva).
async function copiarTexto(t){
  try{await navigator.clipboard.writeText(t);return true}catch(_){}
  try{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(_){return false}
}
// moverACarpeta: ventanita para elegir en qué carpeta del álbum queda una canción.
function moverACarpeta(can){
  const alb=E.albumes.find(a=>a.id===can.albumId);if(!alb)return;
  const actual=carDe(can,alb),opts=[{id:'',n:'Sin carpeta (ra\u00edz del \u00e1lbum)'},...carpetasDe(alb).map(c=>({id:c.id,n:c.nombre}))];
  const o=modal(`<div class="mh"><h2>Mover a carpeta</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><div class="mvl">${opts.map(x=>`<button class="sec ${x.id===actual?'on':''}" data-cid="${esc(x.id)}">${ico(I_CARPETA,16)} ${esc(x.n)}</button>`).join('')}</div>`);
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.cx!=null)o.remove();
    else if(b.dataset.cid!=null){guardar('canciones',can.id,{carpetaId:b.dataset.cid||null});o.remove()}};
}

// ---------------------------------------------------------------------
// 7. ARRASTRAR Y SOLTAR (orden manual con el mouse, solo en computadora)
// ---------------------------------------------------------------------
const elemento=e=>e.target.closest?e.target.closest('[data-tipo][data-id][draggable="true"]'):null;
function alEmpezarArrastre(e){
  const t=elemento(e);if(!t)return;
  arrastre={id:t.dataset.id,tipo:t.dataset.tipo,cont:t.dataset.cont};destino=null;
  e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',t.dataset.id);
  setTimeout(()=>t.classList.add('arrastrando'),0);
}
function alPasarArrastrando(e){
  if(!arrastre)return;
  destino=null;quitarMarcas();
  const manual=arrastre.tipo==='album'||PREF.ordenCanciones==='manual';   // reordenar solo en modo manual
  if(arrastre.tipo==='cancion'&&e.target.closest){
    const albDe=arrastre.cont.slice(4).split('|')[0];
    const v=e.target.closest('[data-volver]');                            // en una carpeta: soltar sobre el botón de volver la saca a la raíz del álbum
    if(v&&carpetaAbierta){e.preventDefault();v.classList.add('dentro');destino={raiz:true};return}
    const f=e.target.closest('[data-tipo="carpeta"][data-id]');           // soltar sobre una carpeta: la canción entra en ella
    if(f&&f.dataset.cont.slice(4)===albDe){e.preventDefault();f.classList.add('dentro');destino={carpeta:f.dataset.id};return}
  }
  const t=elemento(e);if(!t||!manual||t.dataset.cont!==arrastre.cont||t.dataset.id===arrastre.id)return;   // solo dentro del mismo grupo
  e.preventDefault();
  const r=t.getBoundingClientRect(),enFila=t.classList.contains('fila2');
  const despues=enFila?e.clientY>r.top+r.height/2:e.clientX>r.left+r.width/2;
  t.classList.add(despues?'despues':'antes');destino={id:t.dataset.id,despues};
}
function alSoltar(e){
  if(!arrastre||!destino)return;
  e.preventDefault();
  if(destino.raiz||destino.carpeta!==undefined){                          // mover una canción a una carpeta (o sacarla de ella)
    guardar('canciones',arrastre.id,{carpetaId:destino.raiz?null:destino.carpeta});
    return alTerminarArrastre();
  }
  if(arrastre.tipo==='carpeta'){                                          // reordenar carpetas dentro del álbum
    const a=E.albumes.find(x=>x.id===arrastre.cont.slice(4));
    if(a){
      const lista=carpetasDe(a),movido=lista.find(x=>x.id===arrastre.id),resto=lista.filter(x=>x.id!==arrastre.id),pos=resto.findIndex(x=>x.id===destino.id);
      if(movido&&pos>=0){resto.splice(destino.despues?pos+1:pos,0,movido);guardar('albumes',a.id,{carpetas:resto})}
    }
    return alTerminarArrastre();
  }
  const lista=listaDelContenedor(arrastre.cont),movido=lista.find(x=>x.id===arrastre.id);
  const resto=lista.filter(x=>x.id!==arrastre.id),pos=resto.findIndex(x=>x.id===destino.id);
  if(movido&&pos>=0){resto.splice(destino.despues?pos+1:pos,0,movido);guardarOrden(arrastre.tipo==='album'?'albumes':'canciones',resto)}
  alTerminarArrastre();
}
const quitarMarcas=()=>document.querySelectorAll('.antes,.despues,.dentro').forEach(x=>x.classList.remove('antes','despues','dentro'));
function alTerminarArrastre(){quitarMarcas();document.querySelectorAll('.arrastrando').forEach(x=>x.classList.remove('arrastrando'));arrastre=null;destino=null}

// ---------------------------------------------------------------------
// 8. FORMULARIOS (ventanitas con uno o dos campos)
//    campos = [{id, etiqueta, valor, lista}]   alAceptar recibe {id: texto}
// ---------------------------------------------------------------------
function formulario(titulo,campos,alAceptar){
  const o=modal(`<div class="mh"><h2>${esc(titulo)}</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div>`
    +campos.map(c=>`<label class="fl2" style="margin-bottom:12px">${esc(c.etiqueta)}<input id="f_${c.id}" value="${esc(c.valor||'')}" ${c.lista?`list="l_${c.id}"`:''} autocomplete="off"></label>${c.lista?`<datalist id="l_${c.id}">${c.lista.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`:''}`).join('')
    +'<div class="barra" style="justify-content:flex-end;margin:6px 0 0"><button class="sec" data-cx>Cancelar</button><button id="ok">Guardar</button></div>');
  const aceptar=()=>{const v={};campos.forEach(c=>{v[c.id]=$('#f_'+c.id,o).value.trim()});o.remove();alAceptar(v)};
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cx!=null)o.remove();else if(b.id==='ok')aceptar()};
  o.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();aceptar()}};
  const primero=$('input',o);if(primero){primero.focus();primero.select()}
}

function formularioComentario(titulo,valorActual,alGuardar){
  const o=modal(`<div class="mh"><h2>${esc(titulo)}</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div>`
    +`<label class="fl2" style="margin-bottom:12px">Comentario<textarea id="f_nota" rows="4" style="width:100%;resize:vertical" placeholder="Ej. Faltan acordes en el coro, revisar tono...">${esc(valorActual||'')}</textarea></label>`
    +'<div class="barra" style="justify-content:flex-end;margin:6px 0 0"><button class="sec" data-cx>Cancelar</button><button id="ok">Guardar</button></div>');
  const aceptar=()=>{const txt=$('#f_nota',o).value.trim();o.remove();alGuardar(txt)};
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.cx!=null)o.remove();else if(b.id==='ok')aceptar()};
  const ta=$('#f_nota',o);if(ta){ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}
}

// ---------------------------------------------------------------------
// 9. ARRANQUE (cómo se conecta con el resto de la app)
// ---------------------------------------------------------------------
vistas.canciones=contenedor=>{el=contenedor;albumAbierto=null;carpetaAbierta=null;busqueda='';menuAbierto=false;montar()};
alCambiar(()=>{if(el&&!editando())pintarContenido()});                      // cuando cambian los datos, se vuelve a dibujar
addEventListener('hashchange',()=>{if(location.hash!=='#canciones'){el=null;forzarCierre()}});   // al salir de la pantalla
addEventListener('reinicio',e=>{                                            // clic en «Canciones» de la barra de arriba
  if(e.detail==='canciones'&&el){forzarCierre();albumAbierto=null;carpetaAbierta=null;busqueda='';menuAbierto=false;montar()}
});
