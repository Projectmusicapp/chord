// ===== PANTALLA: ESCALAS (personas, equipos por día, modo edición) =====
import {$,esc,guardar,crear,eliminar,vistas,ic,modal,puedeEditar,ambitoActual,sesion,rolesDe,nivelEn,esNivelGeneral} from "./base.js";
import {E,alCambiar} from "./estado.js";
import {diasDeEscalas,listaPersonas,alCambiarEquipos} from "./equipos.js";

const st=document.createElement('style');
st.textContent=`[data-vista=escalas] .c2{margin-bottom:26px}
@keyframes escIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}
.per{display:flex;align-items:center;gap:12px;background:var(--blanco);border:1px solid var(--linea);border-radius:16px;padding:10px 14px;min-width:0;transition:box-shadow .15s,transform .15s,border-color .15s}
.per[data-pe]{cursor:pointer}
.per[data-pe]:hover{box-shadow:var(--sombra-1);transform:translateY(-1px);border-color:var(--linea-2)}
.per[data-pe]:focus-visible{outline:2px solid var(--azul);outline-offset:2px}
.per>div{min-width:0;flex:1}
.per b{display:block;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.per small{display:block;color:var(--gris);font-weight:600;font-size:12.5px;margin-top:2px;overflow-wrap:anywhere}
.av{width:42px;height:42px;border-radius:50%;background:var(--azul);color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px;flex:none;letter-spacing:.02em}
.av.voz{background:var(--oro);color:var(--sobre-oro)}
.dia{background:var(--capa);border-radius:20px;padding:18px;margin-top:16px}
[data-vista=escalas] .dh{display:flex;align-items:center;gap:8px;margin-bottom:14px}
[data-vista=escalas] .dh h3{margin:0;flex:1;font-size:20px;font-weight:800}
.eq{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.tm{background:var(--blanco);border:1px solid var(--linea);border-radius:16px;padding:12px;position:relative;box-shadow:var(--sombra-1)}
.th{display:flex;align-items:center;gap:6px;margin-bottom:8px;min-height:32px}
.th b{font-size:15px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th .cuenta{margin-left:auto;color:var(--azul-tx);font-size:12px;font-weight:800;background:var(--oro-claro);border-radius:999px;padding:2px 9px}
.mem{width:100%;min-height:64px;background:transparent;color:var(--tx);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;text-align:left;font-weight:600;border:1px solid var(--linea);cursor:pointer}
.mem:hover{filter:none;border-color:var(--azul);background:var(--capa)}
.mem em{color:var(--gris);font-weight:700;font-style:normal;display:flex;align-items:center;justify-content:center;gap:6px;margin:auto;padding:10px 0}
[data-vista=escalas] .mrow{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:7px 4px;border-bottom:1px solid var(--linea)}
[data-vista=escalas] .mrow:last-child{border-bottom:0}
[data-vista=escalas] .mrow small{color:var(--gris);font-weight:600;text-align:right;font-size:12px}
.per[data-pe] .av{transition:transform .15s}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.oc-chip{flex:none;min-height:32px;padding:4px 13px;border-radius:999px;border:1px solid var(--linea-2,var(--linea));background:var(--blanco);color:var(--tx);font-size:13px;font-weight:700;line-height:1.2}
.oc-chip:hover{filter:none;background:var(--capa)}
.oc-chip[aria-pressed=true],.oc-chip[aria-pressed=true]:hover{background:var(--azul);border-color:var(--azul);color:#fff}
.otabs{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 12px;scrollbar-width:thin}
.otab{flex:none;min-height:36px;padding:6px 14px;border-radius:999px;background:var(--capa);color:var(--tx);font-weight:700;display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.otab:hover{filter:none;background:var(--suave)}
.otab small{background:var(--blanco);color:var(--gris);font-weight:800;font-size:12px;border-radius:999px;padding:1px 7px}
.otab[aria-selected=true],.otab[aria-selected=true]:hover{background:var(--azul);color:#fff}
.otab[aria-selected=true] small{background:#ffffff33;color:#fff}
.otab.mas{padding:6px 12px}
.osec{margin-top:2px}
.oh{display:flex;align-items:center;gap:8px;margin:2px 0 12px}
.oh .ot{flex:1;min-width:0}
.oh b{display:block;font-size:17px}
.oh small{color:var(--gris);font-weight:600;font-size:12.5px}
.alta{background:var(--capa);border-radius:16px;padding:12px;display:grid;gap:10px;margin-bottom:12px}
.alta .fila{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.alta .fila input{flex:1;min-width:160px}
.fila-p{display:flex;align-items:center;gap:8px;background:var(--blanco);border:1px solid var(--linea);border-radius:14px;padding:8px 6px 8px 12px;margin-bottom:8px;position:relative}
.fila-p .cuerpo{flex:1;min-width:0;display:grid;gap:6px}
.fila-p input{width:100%;border:0;background:transparent;font-weight:700;font-size:15px;padding:2px 0;min-height:0}
.fila-p input:focus{box-shadow:none;border-bottom:2px solid var(--azul)}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tag{font-size:11.5px;font-weight:800;color:var(--azul-tx);background:var(--oro-claro);border-radius:999px;padding:2px 9px}
.pmw{position:relative;flex:none}
.pmenu{position:absolute;right:0;top:100%;z-index:8;margin-top:6px;background:var(--blanco);border:1px solid var(--linea);border-radius:16px;box-shadow:var(--sombra-2);padding:14px;display:grid;gap:14px;width:min(300px,calc(100vw - 40px));animation:escIn .14s ease-out}
.campo{display:grid;gap:8px}
.campo .etq{font-size:11.5px;font-weight:800;color:var(--gris);text-transform:uppercase;letter-spacing:.06em}
.campo select,.campo input{width:100%}
.correo{color:var(--gris);font-size:12.5px;font-weight:600;overflow-wrap:anywhere}
.peligro{color:#d64545!important;background:transparent!important;justify-content:flex-start;border:1px solid #d6454550}
.ped{display:grid;gap:18px}
.vac{color:var(--gris);font-weight:600}
.pop{position:absolute;left:0;right:0;top:100%;z-index:6;margin-top:8px;display:flex;flex-direction:column;background:var(--blanco);border:1px solid var(--linea);border-radius:18px;box-shadow:var(--sombra-2);overflow:hidden;max-height:min(380px,62vh);animation:escIn .14s ease-out}
.pp-cab{padding:12px 12px 10px;border-bottom:1px solid var(--linea)}
.pp-q{position:relative}
.pp-q svg{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--gris);pointer-events:none}
.pp-q .bq{width:100%;margin:0;padding-left:36px;min-height:40px;border-radius:12px}
.pp-lista{flex:1;min-height:0;overflow:auto;padding:6px}
.pp-lista .vac{padding:12px;margin:0}
.pop .sinres[hidden],.pi[hidden]{display:none}
.pi{display:grid;border-radius:12px}
.pi.on{background:var(--capa)}
.pr{position:relative;display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:12px;cursor:pointer;min-width:0;transition:background .12s}
.pr:hover{background:var(--capa)}
.pr:focus-within{box-shadow:inset 0 0 0 2px var(--azul)}
.pr input{position:absolute;opacity:0;width:1px;height:1px;margin:0;pointer-events:none}
.pr-av{width:34px;height:34px;border-radius:50%;background:var(--capa);color:var(--azul-tx);display:grid;place-items:center;font-weight:800;font-size:12.5px;flex:none}
.pi.on .pr-av{background:var(--azul);color:#fff}
.pr-t{flex:1;min-width:0;display:grid;gap:1px}
.pr-t b{font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pr-t small{color:var(--gris);font-size:12px;font-weight:600;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pr-ok{width:22px;height:22px;border-radius:50%;border:2px solid var(--linea-2,var(--linea));flex:none;display:grid;place-items:center;color:transparent}
.pi.on .pr-ok{background:var(--azul);border-color:var(--azul);color:#fff}
.rls{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 10px 56px}
.pp-pie{padding:10px 12px 12px;border-top:1px solid var(--linea)}
.pp-listo{width:100%;min-height:42px;border-radius:12px;background:var(--azul);color:#fff;font-weight:800;border:0}
.pp-listo:hover{filter:brightness(1.05)}`;
document.head.append(st);

let P=[],X=[],el=null,edit=false,abre=null,man=null,perAbierto=true,busq='',abrePrev=null,pmAbierto=null,firmaUs='',addAbierto=null,tabAct=null,edM=null,edId=null,addOcs=[],addOcAbierto=false;
const OCUPACIONES_BASE=['Voz','Salmo','Acci\u00f3n de Gracias','Guitarra','Piano','Viol\u00edn','Bajo','Percusi\u00f3n'];
// Lista de ocupaciones que se usa: la de la misi\u00f3n si ya existe; si todav\u00eda no (o no se pudo crear), la lista base,
// as\u00ed siempre hay ocupaciones a la vista. Los ids de la lista base son los mismos con los que luego se guardan.
const catalogo=()=>E.ocupaciones.length?E.ocupaciones:OCUPACIONES_BASE.map((n,i)=>({id:(ambitoActual()?ambitoActual()+'_':'')+'o'+i,nombre:n,orden:i,virtual:true}));
// Antes de a\u00f1adir o renombrar, si todav\u00eda es la lista base, se guarda completa en la base de datos
function asegurarBase(){
  if(E.ocupaciones.length||!puedeEditar())return;
  const amb=ambitoActual();
  OCUPACIONES_BASE.forEach((n,o)=>guardar('ocupaciones',(amb?amb+'_':'')+'o'+o,{nombre:n,orden:o}));
}

const equipos=()=>['A','B','C','D'].map(x=>({nombre:'Equipo '+x,miembros:[]}));
// quitarDeEquipos(pid): al eliminar una persona, la saca de los «miembros» de cualquier equipo que la tenga
// (si no, el id queda huérfano en Firestore para siempre, aunque no cause errores porque el resto del código
// ya filtra defensivamente los ids que no encuentra).
const quitarDeEquipos=pid=>X.forEach(x=>{
  if(!x.equipos.some(q=>(q.miembros||[]).includes(pid)))return;
  guardar('escalas',x.id,{equipos:x.equipos.map(q=>(q.miembros||[]).includes(pid)?{...q,miembros:q.miembros.filter(m=>m!==pid),roles:Object.fromEntries(Object.entries(q.roles||{}).filter(([k])=>k!==pid))}:q)});
});
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();   // para buscar sin importar tildes ni mayúsculas
const ini=n=>(n||'').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();

// Ocupaciones de una persona (campo «ocupaciones»: lista de nombres; «ocupacion» guarda lo mismo como texto para el resto de la app)
const ocsDe=p=>{
  if(Array.isArray(p.ocupaciones))return p.ocupaciones;
  const idx=new Map(catalogo().map(o=>[norm(o.nombre),o.nombre])),r=[];   // persona de antes: se reconoce por el nombre
  String(p.ocupacion||'').split(/\s*[,;\/]\s*/).filter(Boolean).forEach(t=>{const n=idx.get(norm(t));if(n&&!r.includes(n))r.push(n)});
  return r;
};
const ocTxt=p=>Array.isArray(p.ocupaciones)?p.ocupaciones.join(', '):(p.ocupacion||'');
const escribirOcupaciones=(pid,arr)=>guardar('personas',pid,{ocupaciones:arr,ocupacion:arr.join(', ')});
// Orden de las personas: según la ocupaci\u00f3n que va primero en la lista de ocupaciones (Voz, Salmo, ...) y luego por nombre
const rango=p=>{let r=999;ocsDe(p).forEach(n=>{const i=catalogo().findIndex(o=>o.nombre===n);if(i>=0&&i<r)r=i});return r};
const cmpPersona=(a,b)=>rango(a)-rango(b)||(a.nombre||'').localeCompare(b.nombre||'');
const ordenarPersonas=arr=>[...arr].sort(cmpPersona);
// Ordenar los miembros de un equipo (Voz primero)
// En cada equipo, cada persona tiene las ocupaciones que se eligieron PARA ESE EQUIPO (campo «roles» del equipo: {idPersona:[ocupaciones]}).
// Si no hay ninguna elegida (equipos de antes), se muestran todas las que la persona sabe hacer.
const rolesEn=(q,p)=>{const v=((q.roles||{})[p.id]||[]).filter(n=>ocsDe(p).includes(n));return v.length?v:ocsDe(p)};
const rangoEn=(q,p)=>{let r=999;rolesEn(q,p).forEach(n=>{const i=catalogo().findIndex(o=>o.nombre===n);if(i>=0&&i<r)r=i});return r};
// Ordenar los miembros de un equipo seg\u00fan lo que hacen en \u00e9l (Voz primero, luego Salmo...)
const ordenarMiembros=(ids,q)=>[...ids].sort((a,b)=>{const pa=P.find(x=>x.id===a)||{},pb=P.find(x=>x.id===b)||{};return rangoEn(q,pa)-rangoEn(q,pb)||(pa.nombre||'').localeCompare(pb.nombre||'')});

// Los datos (ya filtrados por misi\u00f3n) viven en equipos.js, para no leerlos dos veces:
// ver el comentario al principio de ese archivo.
alCambiarEquipos(()=>{
  P=ordenarPersonas(listaPersonas());
  X=diasDeEscalas();
  // El id de S\u00e1bado/Domingo incluye la misi\u00f3n (como idDia en calendario.js): antes eran los
  // mismos dos ids fijos para todas las misiones, as\u00ed que la primera vez que CUALQUIER misi\u00f3n
  // entraba aqu\u00ed sin d\u00edas propios, le robaba (sobrescrib\u00eda) el S\u00e1bado/Domingo de la que los
  // tuviera creados antes. Los documentos viejos con el id fijo siguen funcionando igual para
  // quien ya los ten\u00eda (se identifican por su campo misionId, no por su id), esto solo evita
  // que una misi\u00f3n nueva choque con ellos.
  if(!X.length&&puedeEditar()){const amb=ambitoActual();[['sabado','S\u00e1bado'],['domingo','Domingo']].forEach(([n,nom],o)=>guardar('escalas',amb?amb+'_'+n:n,{nombre:nom,orden:o,equipos:equipos()}))}
  procesar();
  pintar();
  pMan();
  pEd();
});

// ---------- Cuenta vinculada a cada persona (campo «usuarioId» de la persona) ----------
// Las cuentas de nivel «Misi\u00f3n» no son una persona: no se pueden vincular.
const esMisionU=u=>{const amb=ambitoActual();return !!amb&&nivelEn(u,amb)==='mision'};
// Cuentas que se pueden elegir: las de ESTA misi\u00f3n (o, en el espacio general, las que tienen un rol general), activas,
// que no sean Misi\u00f3n y que no est\u00e9n ya vinculadas a otra persona (una cuenta = una sola persona). La ya elegida siempre aparece.
function cuentasDisponibles(p){
  const amb=ambitoActual(),usadas=new Set(P.filter(x=>x.id!==p.id&&x.usuarioId).map(x=>x.usuarioId));
  return E.usuarios
    .filter(u=>u.id===p.usuarioId||(u.activo!==false&&!esMisionU(u)&&!usadas.has(u.id)&&(amb?nivelEn(u,amb)!==null:rolesDe(u).some(r=>esNivelGeneral(r.nivel)))))
    .sort((a,b)=>(a.nombre||a.correo||'').localeCompare(b.nombre||b.correo||'','es'));
}
// Si la cuenta vinculada se elimin\u00f3, se desactiv\u00f3 o es de nivel Misi\u00f3n, se quita el v\u00ednculo (solo si ya se cargaron las cuentas)
function limpiarVinculos(){
  if(!puedeEditar()||!E.usuarios.length)return;
  P.forEach(p=>{if(!p.usuarioId)return;const u=E.usuarios.find(x=>x.id===p.usuarioId);if(!u||u.activo===false||esMisionU(u))guardar('personas',p.id,{usuarioId:''})});
}

// ---------- Ocupaciones ----------
// La primera vez (si la misi\u00f3n no tiene ninguna) se crean las de arriba. Los ids llevan la misi\u00f3n para no chocar entre misiones.
function crearOcupacionesBase(){
  if(!E.ocupacionesListas||E.ocupaciones.length||!puedeEditar())return;
  const amb=ambitoActual();
  OCUPACIONES_BASE.forEach((n,o)=>guardar('ocupaciones',(amb?amb+'_':'')+'o'+o,{nombre:n,orden:o}));
}
// Personas de antes (con la ocupaci\u00f3n escrita a mano): se pasan a las ocupaciones que coincidan; lo que no coincide queda
// en «ocupacionAnterior» y la persona sin ocupaci\u00f3n, para que se la asignen.
function migrarOcupaciones(){
  if(!puedeEditar()||!E.ocupacionesListas||!E.ocupaciones.length)return;
  const idx=new Map(catalogo().map(o=>[norm(o.nombre),o.nombre]));
  P.forEach(p=>{
    if(Array.isArray(p.ocupaciones))return;
    const ok=[],resto=[];
    String(p.ocupacion||'').split(/\s*[,;\/]\s*/).filter(Boolean).forEach(t=>{const n=idx.get(norm(t));if(!n)resto.push(t);else if(!ok.includes(n))ok.push(n)});
    guardar('personas',p.id,{ocupaciones:ok,ocupacion:ok.join(', '),...(resto.length?{ocupacionAnterior:resto.join(', ')}:{})});
  });
}
function procesar(){crearOcupacionesBase();migrarOcupaciones();limpiarVinculos()}
function nuevaOcupacion(){
  const n=prompt('Nombre de la nueva ocupaci\u00f3n');if(n===null)return;
  const nuevo=n.trim();if(!nuevo)return;
  if(catalogo().some(o=>norm(o.nombre)===norm(nuevo)))return alert('Esa ocupaci\u00f3n ya existe.');
  asegurarBase();
  crear('ocupaciones',{nombre:nuevo,orden:Math.max(-1,...catalogo().map(o=>o.orden||0))+1});
}
// Al renombrar una ocupaci\u00f3n, cambia sola en todas las personas que la tienen
function editarOcupacion(id){
  const o=catalogo().find(x=>x.id===id);if(!o)return;
  const n=prompt('Nombre de la ocupaci\u00f3n',o.nombre);if(n===null)return;
  const nuevo=n.trim();if(!nuevo||nuevo===o.nombre)return;
  if(catalogo().some(x=>x.id!==id&&norm(x.nombre)===norm(nuevo)))return alert('Esa ocupaci\u00f3n ya existe.');
  asegurarBase();
  guardar('ocupaciones',id,{nombre:nuevo});
  P.filter(p=>ocsDe(p).includes(o.nombre)).forEach(p=>escribirOcupaciones(p.id,ocsDe(p).map(x=>x===o.nombre?nuevo:x)));
  X.forEach(x=>{   // y en lo que cada persona hace dentro de los equipos
    if(!x.equipos.some(q=>Object.values(q.roles||{}).some(r=>r.includes(o.nombre))))return;
    guardar('escalas',x.id,{equipos:x.equipos.map(q=>q.roles?{...q,roles:Object.fromEntries(Object.entries(q.roles).map(([k,r])=>[k,r.map(n=>n===o.nombre?nuevo:n)]))}:q)});
  });
}
// Cuando cambian las cuentas o las ocupaciones se reordena, se revisa lo anterior y se redibuja
alCambiar(()=>{
  const f=E.usuarios.map(u=>u.id+'|'+(u.nombre||'')+'|'+(u.correo||'')+'|'+(u.activo===false)+'|'+JSON.stringify(rolesDe(u))).join(';')+'#'+E.ocupacionesListas+catalogo().map(o=>o.id+':'+o.nombre+':'+o.orden).join(';');
  if(f===firmaUs)return;firmaUs=f;
  P=ordenarPersonas(listaPersonas());
  procesar();pintar();pMan();pEd();
});
// Aviso a la cuenta de la persona cuando la ponen en un equipo (se ve en Novedades de Inicio)
function avisarPersona(pid,equipo,dia){
  const p=P.find(x=>x.id===pid),yo=sesion();
  if(!p||!p.usuarioId||(yo&&yo.id===p.usuarioId))return;
  const titulo='Te asignaron a '+equipo;
  if((E.notificaciones||[]).some(n=>n.usuarioId===p.usuarioId&&n.titulo===titulo&&n.sub===dia&&Date.now()-(n.creadoEn||0)<600000))return;   // evita repetir si se marca y desmarca seguido
  crear('notificaciones',{usuarioId:p.usuarioId,titulo,sub:dia});
}

vistas.escalas=e=>{el=e;edit=false;abre=null;el.onclick=clic;el.onchange=cambia;
  el.oninput=ev=>{if(ev.target.dataset.pq!=null){busq=ev.target.value;filtrar()}};
  el.onkeydown=ev=>{if((ev.key==='Enter'||ev.key===' ')&&ev.target.dataset&&ev.target.dataset.pe){ev.preventDefault();editarPersona(ev.target.dataset.pe);return}if(ev.key==='Escape'&&abre){const k=abre;abre=null;pintar();const b=el.querySelector(`[data-el="${k}"]`);if(b)b.focus()}};
  pintar()};
addEventListener('hashchange',()=>{if(location.hash!=='#escalas')el=null});

// Panel para elegir las personas de un equipo (se abre con el botón del equipo)
const ICONO_BUSCAR='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
const ICONO_OK='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
function panelPersonas(q,k){
  if(!P.length)return '<p class="vac">Primero añade personas con el botón «Gestionar».</p>';
  const filas=P.map(p=>{
    const sel=q.miembros.includes(p.id),ocs=ocsDe(p),mias=rolesEn(q,p);
    const chips=sel&&ocs.length>1?`<div class="rls">${ocs.map(n=>`<button type="button" class="oc-chip" data-rl="${k}|${p.id}" data-v="${esc(n)}" aria-pressed="${mias.includes(n)}">${esc(n)}</button>`).join('')}</div>`:'';
    return `<div class="pi${sel?' on':''}" data-n="${esc(norm(p.nombre+' '+ocTxt(p)))}"><label class="pr"><input type="checkbox" data-pk="${k}" value="${p.id}" ${sel?'checked':''}><span class="pr-av" aria-hidden="true">${esc(ini(p.nombre))}</span><span class="pr-t"><b>${esc(p.nombre)}</b><small>${esc(ocTxt(p)||'Sin ocupación')}</small></span><span class="pr-ok" aria-hidden="true">${sel?ICONO_OK:''}</span></label>${chips}</div>`;
  }).join('');
  return `<div class="pp-cab"><div class="pp-q">${ICONO_BUSCAR}<input type="search" class="bq" data-pq="${k}" value="${esc(busq)}" placeholder="Buscar persona" aria-label="Buscar persona" autocomplete="off"></div></div>`
    +`<div class="pp-lista">${filas}<p class="vac sinres" hidden>Nadie coincide con la búsqueda.</p></div>`
    +`<div class="pp-pie"><button type="button" class="pp-listo" data-cl>Listo</button></div>`;
}

function pintar(){
  if(!el)return;
  if(abre!==abrePrev){busq='';abrePrev=abre}   // el buscador empieza vacío cada vez que se abre un equipo

  const popPrev=el.querySelector('.pop');
  const scrollTop=popPrev?popPrev.scrollTop:0;
  const act=document.activeElement,foco=act&&act.dataset&&act.dataset.pk?act.dataset.pk+'|'+act.value:null,focoQ=!!(act&&act.dataset&&act.dataset.pq!=null);   // casilla que tenía el cursor

  const dias=X.map(d=>`<div class="dia"><div class="dh">${edit?`<input class="inl" data-dn="${d.id}" value="${esc(d.nombre)}">`:`<h3>${esc(d.nombre)}</h3>`}`
    +(edit?`<button class="sec" data-ea="${d.id}">${ic('pls',15)} Equipo</button><button class="ic rj" data-dx="${d.id}" aria-label="Eliminar el d\u00eda ${esc(d.nombre)}" title="Eliminar d\u00eda">${ic('trs',16)}</button>`:'')+'</div><div class="eq">'
    +d.equipos.map((q,i)=>{
      const k=d.id+':'+i;
      const miembrosOrdenados=ordenarMiembros(q.miembros,q);
      const n=q.miembros.filter(m=>P.some(x=>x.id===m)).length;
      return `<div class="tm"><div class="th">${edit?`<input class="inl" data-en="${k}" value="${esc(q.nombre)}" aria-label="Nombre del equipo"><button class="ic rj" data-ex="${k}" aria-label="Eliminar ${esc(q.nombre)}" title="Eliminar equipo">${ic('trs',15)}</button>`:`<b>${esc(q.nombre)}</b>`}</div>`
        +`<button class="mem${puedeEditar()?'':' ro'}" ${puedeEditar()?'':'disabled'} data-el="${k}" aria-expanded="${abre===k}" aria-label="${esc(q.nombre)} de ${esc(d.nombre)}: ${n?n+(n>1?' personas. Cambiar':' persona. Cambiar'):'elegir personas'}">${miembrosOrdenados.map(m=>{const p=P.find(x=>x.id===m);return p?`<span class="mrow"><span>${esc(p.nombre)}</span><small>${esc(rolesEn(q,p).join(', '))}</small></span>`:''}).join('')||(puedeEditar()?`<em>${ic('pls',15)} Elegir personas</em>`:'<em>Sin personas</em>')}</button>`
        +(abre===k?`<div class="pop">${panelPersonas(q,k)}</div>`:'')+'</div>';
    }).join('')+'</div></div>').join('');

  // Secciones ordenadas: Personas ARRIBA, Escalas por d\u00eda ABAJO
  el.innerHTML=`<section class="c2"><div class="ch2"><h1 style="font-size:26px">Escalas</h1>${puedeEditar()?`<div class="mb"><button class="${edit?'':'sec'}" id="ed" aria-pressed="${edit}">${edit?'Listo':ic('edt',16)+' Editar'}</button><button id="da">${ic('pls',16)} A\u00f1adir d\u00eda</button></div>`:''}</div>${dias||'<p class="vac">A\u00fan no hay d\u00edas. Pulsa \u00abA\u00f1adir d\u00eda\u00bb.</p>'}</section>`
  +`<section class="c2"><div class="ch2"><button class="pbar" id="tp" aria-expanded="${perAbierto}" aria-controls="pg"><span class="pt">Personas<small>${P.length}</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>${puedeEditar()?`<button class="sec" id="gp">${ic('usr',16)} Gestionar personas</button>`:''}</div>`
    +(perAbierto?`<div class="pgrid" id="pg">`+(P.map(p=>`<div class="per"${puedeEditar()?` data-pe="${p.id}" role="button" tabindex="0" aria-label="Editar a ${esc(p.nombre)}"`:''}><span class="av${ocTxt(p).toLowerCase().includes('voz')?' voz':''}" aria-hidden="true">${esc(ini(p.nombre))}</span><div><b>${esc(p.nombre)}</b><small>${esc(ocTxt(p)||'Sin ocupaci\u00f3n')}</small></div></div>`).join('')||'<p class="vac">A\u00fan no hay personas. Pulsa \u00abGestionar personas\u00bb para a\u00f1adirlas.</p>')+`</div>`:'')
    +`</section>`;

  const popNew=el.querySelector('.pop');
  if(popNew&&scrollTop)popNew.scrollTop=scrollTop;
  filtrar();
  if(focoQ){const q=el.querySelector('.pop [data-pq]');if(q){q.focus();q.setSelectionRange(999,999)}}
  if(foco){const [k,v]=foco.split('|'),c=el.querySelector(`[data-pk="${k}"][value="${v}"]`);if(c)c.focus()}
}

// Oculta a quienes no coinciden con lo escrito (sin volver a dibujar, así el cursor no se pierde)
function filtrar(){
  const q=norm(busq),p=el&&el.querySelector('.pop');if(!p)return;
  let hay=0;
  p.querySelectorAll('.pi[data-n]').forEach(l=>{const ok=!q||l.dataset.n.includes(q);l.hidden=!ok;if(ok)hay++});
  const s=p.querySelector('.sinres');if(s)s.hidden=hay>0||!p.querySelector('.pi[data-n]');
}

function clic(e){
  const t=e.target.closest('button,[data-el],[data-pe]');
  if(abre&&!e.target.closest('.tm')){abre=null;pintar()}
  if(!t)return;const d=t.dataset,dia=id=>X.find(x=>x.id===id);
  if(!puedeEditar()&&t.id!=='tp')return;   // el rol «usuario» solo mira: lo único que puede hacer es abrir o cerrar el panel de Personas
  if(t.id==='gp')gestionar();
  else if(d.pe)editarPersona(d.pe);
  else if(d.rl!=null){
    const [k,pid]=d.rl.split('|'),[id,i]=k.split(':'),x=dia(id),p=P.find(y=>y.id===pid);
    if(!x||!p||!x.equipos[i])return;
    const eq=structuredClone(x.equipos),q=eq[i];q.roles=q.roles||{};
    const act=new Set(rolesEn(q,p));act.has(d.v)?act.delete(d.v):act.add(d.v);
    if(!act.size)return;   // siempre debe quedar al menos una
    q.roles[pid]=catalogo().map(o=>o.nombre).filter(n=>act.has(n));
    q.miembros=ordenarMiembros(q.miembros,q);
    guardar('escalas',id,{equipos:eq});
  }
  else if(t.id==='tp'){perAbierto=!perAbierto;pintar()}
  else if(t.id==='ed'){edit=!edit;abre=null;pintar()}
  else if(t.id==='da'){const n=prompt('Nombre del d\u00eda (ej: Viernes)');if(n&&n.trim())crear('escalas',{nombre:n.trim(),orden:X.length,equipos:equipos()})}
  else if(d.ea){const x=dia(d.ea),n=prompt('Nombre del equipo','Equipo '+String.fromCharCode(65+x.equipos.length));if(n&&n.trim())guardar('escalas',x.id,{equipos:[...x.equipos,{nombre:n.trim(),miembros:[]}]})}
  else if(d.dx){const x=dia(d.dx);eliminar('escalas',x,'el d\u00eda "'+x.nombre+'"')}
  else if(d.ex){const [id,i]=d.ex.split(':'),x=dia(id);if(confirm('\u00bfEliminar el equipo "'+x.equipos[i].nombre+'"?'))guardar('escalas',id,{equipos:x.equipos.filter((_,k)=>k!=i)})}
  else if(d.el!=null){abre=abre===d.el?null:d.el;pintar();if(abre){const q=el.querySelector('.pop [data-pq]');if(q)q.focus()}}
  else if(d.cl!=null){abre=null;pintar()}
}

function cambia(e){
  const t=e.target,d=t.dataset,v=t.value.trim();
  if(d.dn){if(v)guardar('escalas',d.dn,{nombre:v});else pintar()}
  else if(d.en){const [id,i]=d.en.split(':'),targetDia=X.find(x=>x.id===id);if(!targetDia)return;const eq=structuredClone(targetDia.equipos);if(v){eq[i].nombre=v;guardar('escalas',id,{equipos:eq})}else pintar()}
  else if(d.pk){
    const [id,i]=d.pk.split(':'),targetDia=X.find(x=>x.id===id);
    if(!targetDia)return;
    const eq=structuredClone(targetDia.equipos);
    const yaEstaba=eq[i].miembros.includes(t.value);
    const m=new Set(eq[i].miembros);t.checked?m.add(t.value):m.delete(t.value);   // se parte de los que ya estaban (así no se pierde a quien el buscador oculta)
    // ocupaci\u00f3n que har\u00e1 en este equipo: si sabe hacer varias, empieza con la primera y se puede cambiar con los botones
    eq[i].roles=eq[i].roles||{};
    if(t.checked&&!yaEstaba){const p=P.find(x=>x.id===t.value),ocs=p?ocsDe(p):[];if(ocs.length)eq[i].roles[t.value]=catalogo().map(o=>o.nombre).filter(n=>ocs.includes(n)).slice(0,1)}
    if(!t.checked)delete eq[i].roles[t.value];
    eq[i].miembros=ordenarMiembros([...m],eq[i]);
    guardar('escalas',id,{equipos:eq});
    if(t.checked&&!yaEstaba)avisarPersona(t.value,eq[i].nombre,targetDia.nombre);
  }
}

// ---------- Piezas comunes: ocupaciones (botones) y cuenta vinculada ----------
const chipsOc=(atributos,marcadas)=>catalogo().map(o=>`<button type="button" class="oc-chip" ${atributos(o)} aria-pressed="${marcadas.includes(o.nombre)}">${esc(o.nombre)}</button>`).join('');
const htmlOcs=p=>`<div class="campo"><span class="etq">Ocupación</span><div class="chips">${chipsOc(o=>`data-pc="${p.id}" data-v="${esc(o.nombre)}"`,ocsDe(p))}</div></div>`;
const htmlCuenta=p=>{
  const sel=E.usuarios.find(u=>u.id===p.usuarioId);
  return `<div class="campo"><span class="etq">Cuenta vinculada</span><select data-pu="${p.id}"><option value="">Sin cuenta</option>${cuentasDisponibles(p).map(u=>`<option value="${u.id}" ${u.id===p.usuarioId?'selected':''}>${esc(u.nombre||u.correo||'')}</option>`).join('')}</select>${sel?`<small class="correo">${esc(sel.correo||'')}</small>`:''}</div>`;
};
function alternarOcupacion(pid,v){
  const p=P.find(x=>x.id===pid);if(!p)return;
  const s=new Set(ocsDe(p));s.has(v)?s.delete(v):s.add(v);
  escribirOcupaciones(p.id,catalogo().map(o=>o.nombre).filter(n=>s.has(n)));
}

// ---------- Ventana de edición de una persona (desde la tarjeta o desde Gestionar) ----------
// Se cierra al tocar fuera de ella. Supone que modal() devuelve el fondo oscuro que la cubre.
function editarPersona(pid){
  if(!puedeEditar()||!P.some(x=>x.id===pid))return;
  cerrarEd();
  edId=pid;
  edM=modal(`<div class="mh"><h2>Editar persona</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><div class="ped" id="ped"></div>`);
  pEd();
  edM.onclick=e=>{
    if(e.target===edM)return cerrarEd();
    const t=e.target.closest('button');if(!t)return;const d=t.dataset;
    if(d.cx!=null)cerrarEd();
    else if(d.pc)alternarOcupacion(d.pc,d.v);
    else if(d.px){const p=P.find(x=>x.id===d.px);if(p){cerrarEd();quitarDeEquipos(p.id);eliminar('personas',p,'a "'+p.nombre+'"')}}
  };
  edM.onchange=e=>{
    const t=e.target,d=t.dataset;
    if(d.pn){if(t.value.trim())guardar('personas',d.pn,{nombre:t.value.trim()});else pEd()}
    else if(d.pu)guardar('personas',d.pu,{usuarioId:t.value});
  };
}
function cerrarEd(){if(edM)edM.remove();edM=null;edId=null}
function pEd(){
  if(!edM||!edM.isConnected)return;
  const p=P.find(x=>x.id===edId);
  if(!p){cerrarEd();return}
  $('#ped',edM).innerHTML=`<div class="campo"><span class="etq">Nombre</span><input data-pn="${p.id}" value="${esc(p.nombre)}" aria-label="Nombre"></div>${htmlOcs(p)}${htmlCuenta(p)}<button class="sec peligro" data-px="${p.id}">${ic('trs',15)} Eliminar persona</button>`;
}

// ---------- Gestionar personas: una pestaña por ocupación ----------
function cerrarGestion(){pmAbierto=null;addOcAbierto=false;if(man)man.remove();man=null}
function gestionar(){
  pmAbierto=null;addAbierto=null;addOcAbierto=false;addOcs=[];
  man=modal(`<div class="mh"><h2>Personas</h2><button class="ic" data-cx aria-label="Cerrar">${ic('x')}</button></div><div id="lp"></div>`);
  pMan();

  const addPersona=()=>{
    const inp=$('#na',man),n=inp?inp.value.trim():'';
    if(!n)return alert('Escribe un nombre.');
    const arr=catalogo().map(o=>o.nombre).filter(x=>addOcs.includes(x));
    crear('personas',{nombre:n,ocupaciones:arr,ocupacion:arr.join(', ')});
    inp.value='';
    const t=catalogo().find(x=>x.id===tabAct);addOcs=t?[t.nombre]:[];addOcAbierto=false;
    pMan();const q=$('#na',man);if(q)q.focus();
  };

  man.onclick=e=>{
    if(e.target===man)return cerrarGestion();                              // clic fuera de la ventana
    if(pmAbierto&&!e.target.closest('.pmw')){pmAbierto=null;pMan()}          // clic fuera del menú de 3 puntos
    if(addOcAbierto&&!e.target.closest('.alta')){addOcAbierto=false;pMan()}  // clic fuera del selector de ocupación
    const t=e.target.closest('button');if(!t)return;const d=t.dataset;
    if(d.cx!=null)return cerrarGestion();
    if(d.no!=null)return nuevaOcupacion();
    if(d.ot){tabAct=d.ot;addAbierto=null;addOcAbierto=false;pmAbierto=null;return pMan()}
    if(d.na!=null){const v=d.v;addOcs=addOcs.includes(v)?addOcs.filter(x=>x!==v):[...addOcs,v];return pMan()}
    if(d.ocsel!=null){addOcAbierto=!addOcAbierto;return pMan()}
    if(d.pc)return alternarOcupacion(d.pc,d.v);
    if(d.oe)return editarOcupacion(d.oe);
    if(d.oa){
      addAbierto=addAbierto===d.oa?null:d.oa;addOcAbierto=false;
      if(addAbierto){const o=catalogo().find(x=>x.id===d.oa);addOcs=o?[o.nombre]:[]}
      pMan();if(addAbierto){const q=$('#na',man);if(q)q.focus()}
      return;
    }
    if(d.oo!=null)return addPersona();
    if(d.pm){pmAbierto=pmAbierto===d.pm?null:d.pm;return pMan()}
    if(d.px){pmAbierto=null;const p=P.find(x=>x.id===d.px);if(p){quitarDeEquipos(p.id);eliminar('personas',p,'a "'+p.nombre+'"')}}
  };
  man.onkeydown=e=>{
    if(e.key==='Enter'&&e.target.id==='na'){e.preventDefault();addPersona()}
    else if(e.key==='Escape'){if(addOcAbierto){addOcAbierto=false;pMan()}else cerrarGestion()}
  };
  man.onchange=e=>{
    const t=e.target,d=t.dataset;
    if(d.pn){if(t.value.trim())guardar('personas',d.pn,{nombre:t.value.trim()});else pMan()}
    else if(d.pu)guardar('personas',d.pu,{usuarioId:t.value});
  };
}

function pMan(){
  if(!man||!man.isConnected)return;
  const act=document.activeElement,naVal=act&&act.id==='na'?act.value:null;
  const tb=man.querySelector('.otabs'),scrollTabs=tb?tb.scrollLeft:0;
  const puntos='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
  const fila=p=>{
    const key=p.id+'|x',abierto=pmAbierto===key,ocs=ocsDe(p);
    const menu=abierto?`<div class="pmenu">${htmlOcs(p)}${htmlCuenta(p)}<button class="sec peligro" data-px="${p.id}">${ic('trs',15)} Eliminar persona</button></div>`:'';
    return `<div class="fila-p"><div class="cuerpo"><input data-pn="${p.id}" value="${esc(p.nombre)}" aria-label="Nombre">${ocs.length?`<div class="tags">${ocs.map(n=>`<span class="tag">${esc(n)}</span>`).join('')}</div>`:''}</div><span class="pmw"><button class="ic" data-pm="${key}" aria-expanded="${abierto}" aria-label="Más opciones de ${esc(p.nombre)}" title="Más opciones">${puntos}</button>${menu}</span></div>`;
  };
  const porNombre=arr=>arr.slice().sort((a,b)=>(a.nombre||'').localeCompare(b.nombre||''));
  const secs=catalogo().map(o=>({id:o.id,nombre:o.nombre,gente:porNombre(P.filter(p=>ocsDe(p).includes(o.nombre)))}));
  const sin=P.filter(p=>!ocsDe(p).length);
  if(sin.length)secs.push({id:'_sin',nombre:'Sin ocupación',gente:porNombre(sin),fija:true});
  if(!secs.some(x=>x.id===tabAct))tabAct=secs.length?secs[0].id:null;
  const s=secs.find(x=>x.id===tabAct);

  const alta=`<div class="alta">
      <div class="fila"><input id="na" placeholder="Nombre de la persona" aria-label="Nombre" autocomplete="off"><button type="button" class="sec" data-ocsel="1" aria-expanded="${addOcAbierto}">${ic('pls',15)} Ocupación${addOcs.length?` · ${addOcs.length}`:''}</button><button type="button" data-oo="1">Añadir</button></div>
      ${addOcAbierto?`<div class="chips">${chipsOc(o=>`data-na="1" data-v="${esc(o.nombre)}"`,addOcs)}</div>`:''}
    </div>`;

  $('#lp',man).innerHTML=`<div class="otabs" role="tablist">${secs.map(x=>`<button type="button" role="tab" class="otab" data-ot="${x.id}" aria-selected="${x.id===tabAct}">${esc(x.nombre)}<small>${x.gente.length}</small></button>`).join('')}<button type="button" class="otab mas" data-no="1" aria-label="Nueva ocupación" title="Nueva ocupación">${ic('pls',16)}</button></div>`
    +(s?`<section class="osec"><div class="oh"><div class="ot"><b>${esc(s.nombre)}</b><small>${s.gente.length} ${s.gente.length===1?'persona':'personas'}</small></div>${s.fija?'':`<button class="ic" data-oe="${s.id}" aria-label="Renombrar ocupación" title="Renombrar ocupación">${ic('edt',15)}</button><button class="sec" data-oa="${s.id}">${ic('pls',15)} Añadir</button>`}</div>`
      +(!s.fija&&addAbierto===s.id?alta:'')
      +(s.gente.map(fila).join('')||'<p class="vac">Nadie todavía.</p>')+'</section>'
      :'<p class="vac">Sin personas todavía.</p>');

  const tb2=man.querySelector('.otabs');if(tb2)tb2.scrollLeft=scrollTabs;
  if(naVal!==null){const q=$('#na',man);if(q){q.value=naVal;q.focus()}}
}
