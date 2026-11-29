// =====================================================================
//  INSTALAR.JS · Bloque «Instalar app» / «Descargar para Android», en la pantalla de inicio de sesión
//
//   - «Instalar app»: usa el instalador nativo del navegador (Android/Chrome/Edge/escritorio).
//     Esto es instalar la PWA (ya existe manifest.json y sw.js): no hace falta nada más.
//     En iOS no existe ese instalador, así que ahí se muestran instrucciones en su lugar.
//   - «Descargar para Android»: enlaza al .apk que se publica solo (ver .github/workflows/apk.yml),
//     un wrapper (TWA) que abre esta misma web a pantalla completa, como una app.
//   - Si ya se abrió como app instalada (display-mode: standalone) no se muestra nada: ya la tiene.
//
//  Lo usa login.js, en la pantalla de «Iniciar sesión».
// =====================================================================
import {svgI as svg} from "./formato.js";

// Enlace estable: siempre apunta al último .apk publicado como Release en GitHub (ver el workflow).
const APK_URL='https://github.com/Projectmusicapp/chord/releases/latest/download/musicapp.apk';
const DESCARGA='<path d="M12 3v11m0 0l-4.5-4.5M12 14l4.5-4.5"/><path d="M4 19h16"/>';
const ANDROID='<rect x="6" y="7" width="12" height="13" rx="2.5"/><path d="M9 3.5L10.3 6M15 3.5L13.7 6"/><path d="M6 11h12"/><path d="M9.2 16.2v1.3M14.8 16.2v1.3"/>';

const st=document.createElement('style');
st.textContent=`.instalar{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.instalar a.sec{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:var(--alto-control);background:var(--suave);color:var(--azul-tx);border:0;border-radius:var(--r-m);padding:8px 15px;font-weight:700;font-size:14.5px;line-height:1.2;text-decoration:none;-webkit-tap-highlight-color:transparent}
@media(hover:hover){.instalar a.sec:hover{filter:brightness(.95)}}`;
document.head.append(st);

let difiere=null;   // el evento beforeinstallprompt, guardado para usarlo cuando se toque «Instalar app»
// Se registra apenas carga el módulo (antes de que exista ningún botón): si no se captura a tiempo,
// el navegador muestra su propia barrita de instalación en vez de dejarnos decidir cuándo ofrecerla.
addEventListener('beforeinstallprompt',e=>{e.preventDefault();difiere=e;refrescar()});
addEventListener('appinstalled',()=>{difiere=null;refrescar()});

const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const esIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);

let cont=null;
function refrescar(){if(cont&&cont.isConnected)pintar()}

function pintar(){
  if(standalone()){cont.hidden=true;cont.innerHTML='';return}
  cont.hidden=false;
  const instalar=difiere
    ?`<button type="button" class="sec" id="btnInstalar">${svg(DESCARGA,16)} Instalar app</button>`
    :esIOS()?'<p class="ayuda" style="margin:0 0 2px">Para instalarla en este iPhone/iPad: toca Compartir y luego «Agregar a pantalla de inicio».</p>':'';
  cont.innerHTML=`${instalar}<a class="sec" href="${APK_URL}">${svg(ANDROID,16)} Descargar para Android</a>`;
  const b=cont.querySelector('#btnInstalar');
  if(b)b.onclick=async()=>{
    if(!difiere)return;
    b.disabled=true;
    difiere.prompt();
    await difiere.userChoice;
    difiere=null;refrescar();
  };
}

// montarInstalar(contenedor): pinta el bloque dentro de ese elemento (un <div> vacío en el formulario de login).
export function montarInstalar(contenedor){
  contenedor.className='instalar';
  cont=contenedor;
  pintar();
}
