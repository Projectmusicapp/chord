// =====================================================================
//  ESTADO.JS  ·  Datos compartidos
//  Aquí se leen de Firebase los álbumes, canciones, etiquetas y
//  repertorios UNA sola vez. Los demás archivos los usan así:
//     E.albumes   E.canciones   E.etiquetas   E.repertorios
//
//  Antes, calendario.js/repertorio.js/milista.js tenían cada uno su
//  propio listener sobre las mismas colecciones (leyéndolas varias
//  veces por sesión), y el de repertorio.js ni siquiera filtraba por
//  misión (igual que el bug que se corrigió en escalas.js): mostraba,
//  y dejaba editar o borrar, canciones/álbumes/repertorios de
//  CUALQUIER misión en el buscador y la lista de Repertorio.
//
//  Para enterarte cuando algo cambia:
//     const dejarDeEscuchar = alCambiar(() => { ...tu código... });
// =====================================================================
import {escuchar,escucharPropio,guardar,visibleBiblioteca,nivelActivo} from "./base.js";

export const E={albumes:[],canciones:[],etiquetas:[],repertorios:[],carpetas:[],usuarios:[],notificaciones:[],ocupaciones:[],ocupacionesListas:false};

// Cuentas: las lee usuarios.js (una sola vez) y las publica aquí para que otras pantallas (p. ej. escalas.js) las usen.
export function publicarUsuarios(lista){E.usuarios=lista;avisar()}

// ---------- Lista de quienes quieren enterarse de los cambios ----------
const oyentes=[];
export function alCambiar(funcion){
  oyentes.push(funcion);
  funcion();   // por si ya había datos cuando alguien se suscribe (si no, se quedaría con el estado inicial vacío para siempre)
  return ()=>{const i=oyentes.indexOf(funcion);if(i>=0)oyentes.splice(i,1)};   // devuelve cómo dejar de escuchar
}
const avisar=()=>oyentes.slice().forEach(f=>f());

// ---------- Etiquetas que vienen creadas la primera vez ----------
const ETIQUETAS_BASE=['Canto de entrada','Kyrie','Gloria','Aclamaci\u00f3n','Peticiones','Ofertorio','Santo','Elevaci\u00f3n','Anunciamos','Am\u00e9n','Cordero','Comuni\u00f3n','Acci\u00f3n de gracias','Canto a Mar\u00eda'];

// ---------- Álbumes y canciones: se filtran según quién esté viendo (ver visibleBiblioteca en base.js) ----------
// Una canción es visible si su álbum lo es. Se recalcula cuando cambian los álbumes,
// las canciones, o el ámbito actual (al cambiar de espacio de trabajo).
let crudoAlbumes=[],crudoCanciones=[];
function recalcularBiblioteca(){
  E.albumes=crudoAlbumes.filter(visibleBiblioteca);
  const idsVisibles=new Set(E.albumes.map(a=>a.id));
  E.canciones=crudoCanciones.filter(c=>idsVisibles.has(c.albumId));
  avisar();
}
escuchar('albumes',l=>{crudoAlbumes=l;recalcularBiblioteca()});
escuchar('canciones',l=>{crudoCanciones=l;recalcularBiblioteca()});
addEventListener('ambitocambio',recalcularBiblioteca);

// ---------- Escuchar Firebase ----------
// Avisos para una cuenta (los crea escalas.js al asignar a alguien a un equipo; se muestran en Novedades de Inicio, ver usuarios.js).
// Campos: {usuarioId, titulo, sub, creadoEn}
escuchar('notificaciones',l=>{E.notificaciones=l;avisar()});
escuchar('etiquetas',l=>{
  E.etiquetas=l.sort((a,b)=>a.nombre.localeCompare(b.nombre));
  if(!l.length)ETIQUETAS_BASE.forEach(n=>guardar('etiquetas','b-'+n.toLowerCase().replace(/\W+/g,'-'),{nombre:n}));   // crea las etiquetas base si no hay ninguna
  avisar();
});

// Repertorios (y las «Mi lista», que viven en la misma colección): ya filtrados por misión.
// Cada pantalla que los use (repertorio.js, calendario.js, milista.js) aplica su propio filtro
// extra sobre esta misma lista (p.ej. sin «Mi lista», o solo las de un día, o solo las propias).
// Repertorios y CARPETAS de Repertorio (colección «carpetas»: {nombre, padreId, seccion: misa|evento|milista, oculto, privado, duenoId}).
// OCULTOS (campo «oculto», lo pone la Misión o su Editor): los Usuarios de la misión no ven un repertorio oculto, ni una carpeta oculta
// con todo lo que hay dentro (subcarpetas y repertorios), ni aquí ni en Calendario. Si todavía no se sabe el nivel de la cuenta, tampoco
// se muestran (así no hay un instante en que se vean). La ventana Compartir (ver.js) no usa esta lista: quien tenga el enlace puede abrirlo.
// escucharPropio vuelve a llamar a estas funciones cuando cambia el espacio o la sesión, así que el filtro siempre está al día.
let crudoRep=[],crudoCar=[];
function recalcularRepertorios(){
  const n=nivelActivo();
  if(n&&n!=='usuario'){E.repertorios=crudoRep;E.carpetas=crudoCar}
  else{
    const porId=new Map(crudoCar.map(c=>[c.id,c]));
    const oculta=c=>{let x=c,k=0;while(x&&k++<10){if(x.oculto)return true;x=x.padreId?porId.get(x.padreId):null}return false};
    const malas=new Set(crudoCar.filter(oculta).map(c=>c.id));
    E.carpetas=crudoCar.filter(c=>!malas.has(c.id));
    E.repertorios=crudoRep.filter(r=>!r.oculto&&!malas.has(r.carpetaId));
  }
  avisar();
}
escucharPropio('repertorios',l=>{crudoRep=l;recalcularRepertorios()});
escucharPropio('carpetas',l=>{crudoCar=l;recalcularRepertorios()});

// Ocupaciones de las personas de Escalas (Voz, Salmo, Guitarra...): de cada misión, ordenadas por el campo «orden».
// Campos: {nombre, orden}. escalas.js las crea la primera vez, y las edita desde «Gestionar personas».
escucharPropio('ocupaciones',l=>{
  E.ocupaciones=l.slice().sort((a,b)=>(a.orden||0)-(b.orden||0)||String(a.nombre||'').localeCompare(String(b.nombre||'')));
  E.ocupacionesListas=true;
  avisar();
});
