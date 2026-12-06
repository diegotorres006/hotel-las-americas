/* ==========================================================================
   HOTEL LAS AMÉRICAS — CONFIGURACIÓN GENERAL Y CONSTANTES DEL SISTEMA
   Archivo: src/config/constants.js
   Distribución Oficial según "LISTADO DE HABITACIONES HOTEL LAS AMÉRICAS CUENCA":
   - 31 Habitaciones Reales (Todas con Baño Privado)
   - 3 Pisos (1° Piso Alto, 2° Piso Alto, 3° Piso Alto)
   - Capacidad Total: 95 Personas
   ========================================================================== */

const PISOS_META_HOTEL_AMERICAS = {
  piso1: { piso: 'PRIMER PISO ALTO', pisoCorto: '1° Piso', pisoId: 'piso1', orden: 1, nombre: 'Primer Piso Alto' },
  piso2: { piso: 'SEGUNDO PISO ALTO', pisoCorto: '2° Piso', pisoId: 'piso2', orden: 2, nombre: 'Segundo Piso Alto' },
  piso3: { piso: 'TERCER PISO ALTO', pisoCorto: '3° Piso', pisoId: 'piso3', orden: 3, nombre: 'Tercer Piso Alto' }
};
const PISOS_META_HOTEL_NORTE = PISOS_META_HOTEL_AMERICAS;

const TIPOS_META_CATALOGO = {
  individual: { capacidad: 1, tipo: 'Individual', categoriaFiltro: 'individual' },
  matrimonial: { capacidad: 2, tipo: 'Matrimonial', categoriaFiltro: 'matrimonial' },
  doble: { capacidad: 2, tipo: 'Doble Twin', categoriaFiltro: 'doble' },
  triple: { capacidad: 3, tipo: 'Triple', categoriaFiltro: 'triple' },
  cuadruple: { capacidad: 4, tipo: 'Cuádruple', categoriaFiltro: 'cuadruple' },
  quintuple: { capacidad: 5, tipo: 'Familiar Quíntuple', categoriaFiltro: 'quintuple' },
  sextuple: { capacidad: 6, tipo: 'Familiar Séxtuple', categoriaFiltro: 'sextuple' }
};

function crearHabitacionCatalogo(numero, pisoId, categoria, descripcionCamas, camas, tarifa, capacidadOverride = null) {
  const numStr = String(numero).trim();
  const pMeta = PISOS_META_HOTEL_AMERICAS[pisoId] || PISOS_META_HOTEL_AMERICAS.piso1;
  const tMeta = TIPOS_META_CATALOGO[categoria] || TIPOS_META_CATALOGO.matrimonial;
  return {
    numero: numStr,
    id: parseInt(numStr, 10),
    piso: pMeta.piso,
    pisoCorto: pMeta.pisoCorto,
    pisoId: pMeta.pisoId,
    capacidad: capacidadOverride != null ? Number(capacidadOverride) : tMeta.capacidad,
    tipo: tMeta.tipo,
    categoriaFiltro: tMeta.categoriaFiltro,
    descripcionCamas,
    camas,
    tarifa,
    conBano: true
  };
}

const CATALOGO_AUDIO_VERSION_2026 = '2026-12-americas-31h';

// Tarifas referenciales temporales por tipo (pendientes de confirmación oficial de gerencia)
const DISTRIBUCION_HOTEL_AMERICAS = [
  // PRIMER PISO ALTO (12 habitaciones · Capacidad: 27 personas)
  crearHabitacionCatalogo('100', 'piso1', 'matrimonial', 'MATRIMONIAL 3 PLAZAS', 1, 25, 2),
  crearHabitacionCatalogo('201', 'piso1', 'matrimonial', 'MATRIMONIAL (2 1/2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('202', 'piso1', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('203', 'piso1', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('204', 'piso1', 'doble',       '2 CAMAS INDIVIDUALES', 2, 25, 2),
  crearHabitacionCatalogo('205', 'piso1', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('206', 'piso1', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('207', 'piso1', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('208', 'piso1', 'matrimonial', 'MATRIMONIAL (2 1/2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('209', 'piso1', 'matrimonial', 'MATRIMONIAL (2 1/2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('210', 'piso1', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('211', 'piso1', 'triple',      '1 CAMA DE 2 PLAZAS + 1 INDIVIDUAL', 2, 35, 3),

  // SEGUNDO PISO ALTO (10 habitaciones · Capacidad: 33 personas)
  crearHabitacionCatalogo('301', 'piso2', 'cuadruple',   'MATRIMONIAL (2 1/2 PLAZAS) + 2 INDIVIDUALES', 3, 45, 4),
  crearHabitacionCatalogo('302', 'piso2', 'quintuple',   '2 MATRIMONIALES (2 PLAZAS) + INDIVIDUAL', 3, 55, 5),
  crearHabitacionCatalogo('303', 'piso2', 'doble',       '2 CAMAS INDIVIDUALES', 2, 25, 2),
  crearHabitacionCatalogo('304', 'piso2', 'individual',  '1 CAMA INDIVIDUAL', 1, 15, 1),
  crearHabitacionCatalogo('305', 'piso2', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('306', 'piso2', 'quintuple',   'LITERA (MATRIMONIAL E INDIVIDUAL) + 2 INDIVIDUALES', 3, 55, 5),
  crearHabitacionCatalogo('307', 'piso2', 'cuadruple',   'MATRIMONIAL + 2 INDIVIDUALES', 3, 45, 4),
  crearHabitacionCatalogo('308', 'piso2', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('309', 'piso2', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('310', 'piso2', 'cuadruple',   'MATRIMONIAL + 2 INDIVIDUALES', 3, 45, 4),

  // TERCER PISO ALTO (9 habitaciones · Capacidad: 35 personas)
  crearHabitacionCatalogo('401', 'piso3', 'quintuple',   '1 LITERA Y 3 INDIVIDUALES', 4, 55, 5),
  crearHabitacionCatalogo('402', 'piso3', 'cuadruple',   '1 MATRIMONIAL Y 2 INDIVIDUALES', 3, 45, 4),
  crearHabitacionCatalogo('403', 'piso3', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('404', 'piso3', 'sextuple',    '3 LITERAS', 3, 65, 6),
  crearHabitacionCatalogo('405', 'piso3', 'sextuple',    '3 LITERAS', 3, 65, 6),
  crearHabitacionCatalogo('406', 'piso3', 'triple',      '3 CAMAS INDIVIDUALES', 3, 35, 3),
  crearHabitacionCatalogo('407', 'piso3', 'matrimonial', 'MATRIMONIAL (2 PLAZAS)', 1, 25, 2),
  crearHabitacionCatalogo('408', 'piso3', 'triple',      '1 CAMA DE 2 PLAZAS Y 1 INDIVIDUAL', 2, 35, 3),
  crearHabitacionCatalogo('409', 'piso3', 'triple',      '3 CAMAS INDIVIDUALES', 3, 35, 3)
];

// Alias de compatibilidad interna
const DISTRIBUCION_HOTEL_NORTE = DISTRIBUCION_HOTEL_AMERICAS;

const TARIFAS_MOMENTOS_HOTEL_AMERICAS = {
  unaHora: 12,
  dosATresHoras: 15,
  maxHorasRecomendadas: 3
};
const TARIFAS_MOMENTOS_HOTEL_NORTE = TARIFAS_MOMENTOS_HOTEL_AMERICAS;

const CONFIG_TEMPORADA_DEFAULT = {
  modo: 'normal', // 'normal' | 'fin_semana' | 'feriado'
  precioMatrimonialFinSemana: 25,
  recargoFeriadoPorPersona: 3,
  precioMatrimonialFeriado: 30,
  incluirEconomicasFeriado: true,
  etiquetaFeriado: 'Feriado'
};

// Reglas tarifarias por habitación (se completarán cuando gerencia confirme precios oficiales)
const REGLAS_TARIFA_HABITACIONES_OFICIAL = {};

function obtenerTarifaReferenciaOficialHab(hab) {
  if (!hab) return 25;
  const r = REGLAS_TARIFA_HABITACIONES_OFICIAL[Number(hab.id)] || null;
  if (!r) return Number(hab.tarifa || 25);
  const cap = Math.max(1, Number(hab.capacidad || 1));
  if (r.precioPareja != null && cap === 2) return Number(r.precioPareja);
  if (r.precioPorPersona != null) return Math.round(r.precioPorPersona * cap * 100) / 100;
  return Number(hab.tarifa || 25);
}

function aplicarReglaTarifaOficialAHabitacion(h) {
  if (!h) return h;
  h.conBano = true;
  const r = REGLAS_TARIFA_HABITACIONES_OFICIAL[Number(h.id)];
  if (!r) return h;
  Object.assign(h, {
    reglaTarifa: r.reglaTarifa,
    precioPorPersona: r.precioPorPersona,
    precio1Persona: r.precio1Persona,
    precioPareja: r.precioPareja,
    precioGrupo45: r.precioGrupo45 ?? null,
    conVentana: Boolean(r.conVentana),
    esEconomica: Boolean(r.esEconomica),
    aplicaFinDeSemana: Boolean(r.aplicaFinDeSemana),
    tarifa: obtenerTarifaReferenciaOficialHab(h)
  });
  return h;
}

function ordenarListaHabitacionesCatalogo(lista) {
  if (!Array.isArray(lista)) return [];
  return [...lista].sort((a, b) => {
    const oa = PISOS_META_HOTEL_AMERICAS[a?.pisoId]?.orden || 99;
    const ob = PISOS_META_HOTEL_AMERICAS[b?.pisoId]?.orden || 99;
    if (oa !== ob) return oa - ob;
    const na = parseInt(a?.numero, 10) || Number(a?.id) || 0;
    const nb = parseInt(b?.numero, 10) || Number(b?.id) || 0;
    return na - nb;
  });
}

function calcularResumenCatalogoHabitaciones(lista = DISTRIBUCION_HOTEL_AMERICAS) {
  const arr = Array.isArray(lista) ? lista : [];
  const capTotal = arr.reduce((s, h) => s + Number(h.capacidad || 0), 0);
  const pisos = {};
  ['piso1', 'piso2', 'piso3'].forEach(pid => {
    const sub = arr.filter(h => h.pisoId === pid);
    pisos[pid] = {
      cantidadHabitaciones: sub.length,
      capacidadTotal: sub.reduce((s, h) => s + Number(h.capacidad || 0), 0)
    };
  });
  const tipos = { todos: arr.length };
  Object.keys(TIPOS_META_CATALOGO).forEach(tid => {
    tipos[tid] = arr.filter(h => h.categoriaFiltro === tid).length;
  });
  return { totalHabitaciones: arr.length, capacidadTotal: capTotal, pisos, tipos };
}

const _RESUMEN_CATALOGO_INICIAL = calcularResumenCatalogoHabitaciones(DISTRIBUCION_HOTEL_AMERICAS);

const PISOS_HOTEL_AMERICAS = [
  { id: 'todos', label: 'Todos', nombre: 'Todos los Pisos', cantidadHabitaciones: _RESUMEN_CATALOGO_INICIAL.totalHabitaciones, capacidadTotal: _RESUMEN_CATALOGO_INICIAL.capacidadTotal },
  { id: 'piso1', label: '1° Piso', nombre: 'Primer Piso Alto', ..._RESUMEN_CATALOGO_INICIAL.pisos.piso1 },
  { id: 'piso2', label: '2° Piso', nombre: 'Segundo Piso Alto', ..._RESUMEN_CATALOGO_INICIAL.pisos.piso2 },
  { id: 'piso3', label: '3° Piso', nombre: 'Tercer Piso Alto', ..._RESUMEN_CATALOGO_INICIAL.pisos.piso3 },
];
const PISOS_HOTEL_NORTE = PISOS_HOTEL_AMERICAS;

const TIPOS_HABITACION_HOTEL_AMERICAS = [
  { id: 'todos', label: `Todos (${_RESUMEN_CATALOGO_INICIAL.tipos.todos})`, personas: null },
  { id: 'individual', label: `Individual · 1 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.individual})`, personas: 1 },
  { id: 'matrimonial', label: `Matrimonial · 2 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.matrimonial})`, personas: 2 },
  { id: 'doble', label: `Doble Twin · 2 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.doble})`, personas: 2 },
  { id: 'triple', label: `Triple · 3 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.triple})`, personas: 3 },
  { id: 'cuadruple', label: `Cuádruple · 4 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.cuadruple})`, personas: 4 },
  { id: 'quintuple', label: `Quíntuple · 5 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.quintuple})`, personas: 5 },
  { id: 'sextuple', label: `Séxtuple · 6 Pers. (${_RESUMEN_CATALOGO_INICIAL.tipos.sextuple})`, personas: 6 }
];
const TIPOS_HABITACION_HOTEL_NORTE = TIPOS_HABITACION_HOTEL_AMERICAS;

const TURNOS_HOTEL_AMERICAS = {
  MANANA: 'Mañana (08:00 – 13:00)',
  TARDE: 'Tarde (13:00 – 18:00)',
  NOCHE: 'Noche (18:00 – 08:00)',
  SUPERVISION: 'Supervisión General',
};
const TURNOS_HOTEL_NORTE = TURNOS_HOTEL_AMERICAS;

const MIGRACION_TURNOS_LEGACY = {
  'Mañana (08:00 – 17:00)': TURNOS_HOTEL_AMERICAS.MANANA,
  'Tarde (14:00 – 22:00)': TURNOS_HOTEL_AMERICAS.TARDE,
  'Noche (22:00 – 06:00)': TURNOS_HOTEL_AMERICAS.NOCHE,
};

// Usuarios iniciales configurados para pruebas (Admin PIN 0000 · Empleado PIN 1234)
const EMPLEADOS_DEFAULT = [
  { id: 1, nombre: 'Empleado Recepción', cargo: 'Recepcionista', pin: '1234', turno: TURNOS_HOTEL_AMERICAS.MANANA, color: 'bg-slate-800', tarifaHora: 0, asistenciaDiaria: {} },
  { id: 2, nombre: 'Administradora General', cargo: 'Administración', pin: '0000', turno: TURNOS_HOTEL_AMERICAS.SUPERVISION, color: 'bg-purple-900', tarifaHora: 0, asistenciaDiaria: {} },
];

const CATALOGO_BAR_VERSION_2026 = '2026-11-bar-42p-s0';

const CATEGORIAS_BAR = [
  'Todos',
  'Bebidas',
  'Galletas',
  'Dulces',
  'Aseo'
];

const PRODUCTOS_BAR_DEFAULT = [
  // BEBIDAS (24)
  { id: 1,  codigo: 'BEB-01', nombre: 'Cola Coca Pequeña',      categoria: 'Bebidas',  precio: 0.75, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 2,  codigo: 'BEB-02', nombre: 'Cola Coca Litro',        categoria: 'Bebidas',  precio: 1.50, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 3,  codigo: 'BEB-03', nombre: 'Cola Sprite Pequeña',    categoria: 'Bebidas',  precio: 0.75, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 4,  codigo: 'BEB-04', nombre: 'Cola Sprite Litro',      categoria: 'Bebidas',  precio: 1.50, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 5,  codigo: 'BEB-05', nombre: 'Cola Fiora Pequeña',     categoria: 'Bebidas',  precio: 0.75, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 6,  codigo: 'BEB-06', nombre: 'Cola Fiora Litro',       categoria: 'Bebidas',  precio: 1.50, stock: 0, icon: '🥤', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 7,  codigo: 'BEB-07', nombre: 'Cola Fanta Pequeña',     categoria: 'Bebidas',  precio: 0.75, stock: 0, icon: '🍊', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 8,  codigo: 'BEB-08', nombre: 'Cola Fanta Litro',       categoria: 'Bebidas',  precio: 1.50, stock: 0, icon: '🍊', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 9,  codigo: 'BEB-09', nombre: 'Agua 1/2 Litro',         categoria: 'Bebidas',  precio: 0.75, stock: 0, icon: '💧', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 10, codigo: 'BEB-10', nombre: 'Agua Litro',             categoria: 'Bebidas',  precio: 1.00, stock: 0, icon: '💧', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 11, codigo: 'BEB-11', nombre: 'Agua Galón',             categoria: 'Bebidas',  precio: 2.00, stock: 0, icon: '🚰', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 12, codigo: 'BEB-12', nombre: 'Jugo Natura',            categoria: 'Bebidas',  precio: 1.00, stock: 0, icon: '🧃', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 13, codigo: 'BEB-13', nombre: 'Power Litro',            categoria: 'Bebidas',  precio: 1.50, stock: 0, icon: '⚡', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 14, codigo: 'BEB-14', nombre: 'Power Pequeño',          categoria: 'Bebidas',  precio: 1.00, stock: 0, icon: '⚡', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 15, codigo: 'BEB-15', nombre: 'Fuze Tea',               categoria: 'Bebidas',  precio: 1.00, stock: 0, icon: '🧋', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 16, codigo: 'BEB-16', nombre: 'Caffe Lato',             categoria: 'Bebidas',  precio: 2.00, stock: 0, icon: '☕', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 17, codigo: 'BEB-17', nombre: 'Cerveza Pilsener',       categoria: 'Bebidas',  precio: 2.00, stock: 0, icon: '🍺', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 18, codigo: 'BEB-18', nombre: 'Cerveza Corona',         categoria: 'Bebidas',  precio: 3.00, stock: 0, icon: '🍻', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 19, codigo: 'BEB-19', nombre: 'Monster',                categoria: 'Bebidas',  precio: 3.00, stock: 0, icon: '⚡', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 20, codigo: 'BEB-20', nombre: 'Cerveza Club',           categoria: 'Bebidas',  precio: 2.00, stock: 0, icon: '🍺', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 21, codigo: 'BEB-21', nombre: 'Leche Toni',             categoria: 'Bebidas',  precio: 1.25, stock: 0, icon: '🥛', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 22, codigo: 'BEB-22', nombre: 'Coca Lata',              categoria: 'Bebidas',  precio: 2.00, stock: 0, icon: '🥫', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 23, codigo: 'BEB-23', nombre: 'Toni Mix',               categoria: 'Bebidas',  precio: 1.25, stock: 0, icon: '🥛', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 24, codigo: 'BEB-24', nombre: 'Toni Bebible',           categoria: 'Bebidas',  precio: 1.25, stock: 0, icon: '🥛', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  // GALLETAS (7)
  { id: 25, codigo: 'GAL-01', nombre: 'Galletas Ricas',         categoria: 'Galletas', precio: 0.75, stock: 0, icon: '🍪', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 26, codigo: 'GAL-02', nombre: 'Galletas Daisy',         categoria: 'Galletas', precio: 1.25, stock: 0, icon: '🍪', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 27, codigo: 'GAL-03', nombre: 'Galletas Oreo',          categoria: 'Galletas', precio: 0.75, stock: 0, icon: '🍪', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 28, codigo: 'GAL-04', nombre: 'Galletas Amor',          categoria: 'Galletas', precio: 1.25, stock: 0, icon: '🍪', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 29, codigo: 'GAL-05', nombre: 'Taco Vainilla / Sal',    categoria: 'Galletas', precio: 1.00, stock: 0, icon: '🥨', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 30, codigo: 'GAL-06', nombre: 'Papa Grande',            categoria: 'Galletas', precio: 1.25, stock: 0, icon: '🥔', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 31, codigo: 'GAL-07', nombre: 'Papa Pequeña - Chifle',  categoria: 'Galletas', precio: 0.80, stock: 0, icon: '🥔', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  // DULCES (6)
  { id: 32, codigo: 'DUL-01', nombre: 'Manichos',               categoria: 'Dulces',   precio: 0.75, stock: 0, icon: '🍫', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 33, codigo: 'DUL-02', nombre: 'Galak',                  categoria: 'Dulces',   precio: 0.75, stock: 0, icon: '🍫', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 34, codigo: 'DUL-03', nombre: 'Chupetes',               categoria: 'Dulces',   precio: 0.25, stock: 0, icon: '🍭', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 35, codigo: 'DUL-04', nombre: 'Maní Dulce / Sal',       categoria: 'Dulces',   precio: 0.50, stock: 0, icon: '🥜', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 36, codigo: 'DUL-05', nombre: 'Chifle Sal',             categoria: 'Dulces',   precio: 0.50, stock: 0, icon: '🍌', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 37, codigo: 'DUL-06', nombre: 'Chifle Dulce',           categoria: 'Dulces',   precio: 0.50, stock: 0, icon: '🍌', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  // ASEO (5)
  { id: 38, codigo: 'ASE-01', nombre: 'Pasta Dental',           categoria: 'Aseo',     precio: 1.00, stock: 0, icon: '🪥', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 39, codigo: 'ASE-02', nombre: 'Cepillo Dental',         categoria: 'Aseo',     precio: 1.00, stock: 0, icon: '🪥', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 40, codigo: 'ASE-03', nombre: 'Desodorante Grande',     categoria: 'Aseo',     precio: 3.00, stock: 0, icon: '🧴', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 41, codigo: 'ASE-04', nombre: 'Rasuradora',             categoria: 'Aseo',     precio: 1.75, stock: 0, icon: '🪒', catalogoVersion: CATALOGO_BAR_VERSION_2026 },
  { id: 42, codigo: 'ASE-05', nombre: 'Naipe',                  categoria: 'Aseo',     precio: 1.50, stock: 0, icon: '🃏', catalogoVersion: CATALOGO_BAR_VERSION_2026 }
];

// Sin datos ficticios ni huéspedes simulados
const TURNOS_HISTORICOS_DEFAULT = [];
const HUESPEDES_DEFAULT = [];

// Configuración de Fondo Fijo de Cajas Independientes (Hospedaje y Bar)
const CONFIG_CAJAS_DEFAULT = {
  fondoFijoHospedaje: 200.00,
  fondoFijoBar: 50.00
};

const D2FAC_CONFIG = {
  apiBase: 'https://www.vmredes.com/facturasApp/',
  rucUsuario: '0301752861002',
  passUsuario: '0301752861',
  razonSocialEmisor: 'TORRES ROBLES EDGAR ALFREDO',
  nombreComercial: 'HOTEL LAS AMÉRICAS',
  establecimiento: '002-002',
  servicioHospedaje: {
    idPromocion: '32267',
    codigo: 'x001',
    codigoAuxiliar: '32267',
    titulo: 'SERVICIO DE HOSPEDAJE ',
    ivaPorcentaje: 15
  }
};
