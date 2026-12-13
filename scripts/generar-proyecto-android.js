#!/usr/bin/env node
// =====================================================================
//  GENERAR-PROYECTO-ANDROID.JS
//
//  Genera, desde cero, el proyecto Android (TWA, «Trusted Web Activity») que
//  abre esta misma web a pantalla completa. Lo corre .github/workflows/apk.yml
//  en cada compilación — no hace falta correrlo a mano.
//
//  Hace lo mismo que «bubblewrap init», pero sin preguntas (bubblewrap init es
//  siempre interactivo), usando la misma librería (@bubblewrap/core) por detrás.
//  Lee el manifest.json YA PUBLICADO (ver firebase.json / .github/workflows/
//  firebase-hosting.yml) para tomar nombre, colores e ícono; si esa web
//  todavía no está publicada, este paso falla (a propósito: no tiene sentido
//  empaquetar una app que apunte a un sitio que no existe).
//
//  Variables de entorno (todas con un valor por defecto razonable):
//   PROD_URL            la web ya publicada (debe tener /manifest.json)
//   PACKAGE_ID          identificador de la app en Android
//   KEYSTORE_PATH       dónde está la llave de firma (.github/workflows/apk.yml
//                       la deja en esta misma carpeta, decodificada del secret)
//   KEYSTORE_ALIAS      alias dentro de esa llave
//   TARGET_DIR          carpeta donde se genera el proyecto (se borra y se
//                       vuelve a crear en cada corrida: nunca se guarda en git)
//   APP_VERSION_CODE    entero que SIEMPRE debe subir respecto del anterior
//                       (si no, Android rechaza la actualización); el workflow
//                       usa el número de corrida de GitHub Actions
// =====================================================================
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@bubblewrap/core');

const PROD_URL = process.env.PROD_URL || 'https://ministerio-musica-620d4.web.app';
const PACKAGE_ID = process.env.PACKAGE_ID || 'app.musicapp.android';
const KEYSTORE_PATH = process.env.KEYSTORE_PATH || path.resolve(__dirname, '..', 'musicapp-release.keystore');
const KEYSTORE_ALIAS = process.env.KEYSTORE_ALIAS || 'musicapp';
const TARGET_DIR = process.env.TARGET_DIR || path.resolve(__dirname, '..', 'android');
const APP_VERSION_CODE = parseInt(process.env.APP_VERSION_CODE || '1', 10);

async function main() {
  const manifestUrl = PROD_URL.replace(/\/$/, '') + '/manifest.json';
  console.log('Leyendo', manifestUrl, '...');
  const twaManifest = await TwaManifest.fromWebManifest(manifestUrl);

  // Lo que el manifest.json de la web no decide (nombre del paquete, versión, firma):
  twaManifest.packageId = PACKAGE_ID;
  twaManifest.appVersionCode = APP_VERSION_CODE;
  twaManifest.appVersionName = String(APP_VERSION_CODE);
  twaManifest.signingKey = { path: KEYSTORE_PATH, alias: KEYSTORE_ALIAS };
  // La app se abre siempre en la pantalla de inicio de sesión (igual que al abrir la web).
  twaManifest.startUrl = '/';

  const error = twaManifest.validate();
  if (error) throw new Error('El twa-manifest generado no es válido: ' + error);

  fs.rmSync(TARGET_DIR, { recursive: true, force: true });
  fs.mkdirSync(TARGET_DIR, { recursive: true });

  await new TwaGenerator().createTwaProject(
    TARGET_DIR, twaManifest, new ConsoleLog('generar-proyecto-android'), () => {},
  );

  const manifestFile = path.join(TARGET_DIR, 'twa-manifest.json');
  await twaManifest.saveToFile(manifestFile);

  // manifest-checksum.txt: así, al correr «bubblewrap build» justo después, no se detiene
  // a preguntar si se quiere actualizar el proyecto (ve que el checksum ya está al día).
  const contents = fs.readFileSync(manifestFile);
  const suma = crypto.createHash('sha1').update(contents).digest('hex');
  fs.writeFileSync(path.join(TARGET_DIR, 'manifest-checksum.txt'), suma);

  console.log('Listo. Proyecto Android generado en', TARGET_DIR, '· versionCode', APP_VERSION_CODE, '· paquete', PACKAGE_ID);
}

main().catch((err) => {
  console.error('No se pudo generar el proyecto Android:', err);
  process.exit(1);
});
