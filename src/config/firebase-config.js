/* ==========================================================================
   HOTEL LAS AMÉRICAS — CONFIGURACIÓN DE FIREBASE WEB SDK & SEGURIDAD CLOUD
   Archivo: src/config/firebase-config.js
   Proyecto: sistemahotellasamericas | Sitio Hosting: sistemahotellasamericas.firebaseapp.com
   ========================================================================== */

const FIREBASE_CONFIG_HOTEL_AMERICAS = {
  apiKey: (typeof window !== 'undefined' && window.__FIREBASE_API_KEY_HOTEL_AMERICAS__) || '',
  authDomain: 'sistemahotellasamericas.firebaseapp.com',
  projectId: 'sistemahotellasamericas',
  storageBucket: 'sistemahotellasamericas.firebasestorage.app',
  messagingSenderId: '82103220394',
  appId: '1:82103220394:web:8b9df7ca77e09d4f7eb8d3'
};

// Alias de compatibilidad interna
const FIREBASE_CONFIG_HOTEL_NORTE = FIREBASE_CONFIG_HOTEL_AMERICAS;

const FIREBASE_OWNER_ADMIN_EMAIL = 'juandiegotorresmaldonado49@gmail.com';
const FIREBASE_OWNER_ADMIN_UID = '';
const FIREBASE_HOTEL_AUTHORIZED_EMAIL = 'hotel.lasamericascuenca@gmail.com';
const FIREBASE_HOTEL_AUTHORIZED_UID = '';
const FIREBASE_HOSTING_URL = 'https://sistemahotellasamericas.firebaseapp.com';

// Modo producción seguro: exige inicio de sesión Google verificado antes de cargar o mostrar datos.
const FIREBASE_MODO_PRUEBAS_LECTURA_ABIERTA = false;
