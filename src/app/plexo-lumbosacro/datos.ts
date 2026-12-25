// Contenido clínico y geometría del módulo de plexo lumbosacro.
//
// Coordenadas: el mapa mide 800 x 1620 con la columna centrada en x = 400.
// Todos los nervios están trazados en el lado derecho del paciente (x < 400).
// La vista posterior se dibuja con las mismas coordenadas y se refleja al pintar.

export type Raiz = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'S1' | 'S2' | 'S3' | 'S4';
export type Vista = 'frente' | 'atras';
export type PuertaId = 'lateral' | 'anterior' | 'medial' | 'arriba' | 'abajo';

export const RAICES: Raiz[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4'];

export interface Foco { cx: number; cy: number; w: number; h: number }

export interface Puerta { id: PuertaId; nombre: string; color: string }

// El color del mapa codifica una sola cosa: por dónde sale el nervio.
export const PUERTAS: Puerta[] = [
  { id: 'lateral', nombre: 'Borde lateral del psoas', color: '#ffb454' },
  { id: 'anterior', nombre: 'Cara anterior del psoas', color: '#ff86a6' },
  { id: 'medial', nombre: 'Borde medial del psoas', color: '#4fd1e8' },
  { id: 'arriba', nombre: 'Por encima del piriforme', color: '#b4e26a' },
  { id: 'abajo', nombre: 'Por debajo del piriforme', color: '#ae9cff' },
];

export type NervioId =
  | 'iliohipogastrico' | 'ilioinguinal' | 'cutaneo-lateral' | 'femoral'
  | 'genitofemoral' | 'obturador'
  | 'gluteo-superior'
  | 'gluteo-inferior' | 'cutaneo-posterior' | 'pudendo' | 'ciatico' | 'tibial' | 'peroneo';

export interface Nervio {
  id: NervioId;
  nombre: string;
  raices: Raiz[];
  rango: string;
  puerta: PuertaId;
  color: string;
  vista: Vista;
  recorrido: string;
  motor: string;
  sensitivo: string;
  explora: string;
  anestesia: string;
  grosor: number;
  trazos: string[];
  territorio: string[];
  foco: Foco;
  etiqueta: { x: number; y: number };
}

export const FOCOS = {
  pelvis: { cx: 300, cy: 380, w: 480, h: 620 },
  abdomen: { cx: 280, cy: 380, w: 420, h: 560 },
  muslo: { cx: 270, cy: 600, w: 420, h: 1020 },
  completa: { cx: 290, cy: 830, w: 420, h: 1640 },
  gluteo: { cx: 280, cy: 490, w: 340, h: 420 },
  pierna: { cx: 245, cy: 1260, w: 300, h: 800 },
} satisfies Record<string, Foco>;

const c = (id: PuertaId) => PUERTAS.find((p) => p.id === id)!.color;

export const NERVIOS: Nervio[] = [
  {
    id: 'iliohipogastrico',
    nombre: 'Iliohipogástrico',
    raices: ['L1'],
    rango: 'L1',
    puerta: 'lateral',
    color: c('lateral'),
    vista: 'frente',
    recorrido: 'Cruza el cuadrado lumbar hacia la cresta iliaca y sigue entre los músculos de la pared abdominal. Suele recibir fibras de T12.',
    motor: 'Oblicuo interno y transverso del abdomen.',
    sensitivo: 'Piel suprapúbica y glútea posterolateral.',
    explora: 'Sensibilidad por encima del pubis.',
    anestesia: 'Se bloquea junto con el ilioinguinal, entre el oblicuo interno y el transverso, medial a la espina iliaca anterosuperior.',
    grosor: 2.6,
    trazos: ['M362 156 C350 160 340 164 330 172 C270 214 158 292 141 334 C126 374 190 470 340 522'],
    territorio: ['M286 484 C330 500 366 506 400 508 L400 552 C356 548 316 534 284 514 Z'],
    foco: FOCOS.abdomen,
    etiqueta: { x: 150, y: 222 },
  },
  {
    id: 'ilioinguinal',
    nombre: 'Ilioinguinal',
    raices: ['L1'],
    rango: 'L1',
    puerta: 'lateral',
    color: c('lateral'),
    vista: 'frente',
    recorrido: 'Corre justo por debajo del iliohipogástrico, entra al conducto inguinal y sale por el anillo inguinal superficial.',
    motor: 'Oblicuo interno y transverso del abdomen.',
    sensitivo: 'Cara superomedial del muslo; raíz del pene y escroto anterior, o monte del pubis y labios mayores.',
    explora: 'Sensibilidad en la ingle y la parte alta y medial del muslo.',
    anestesia: 'Útil en la plastía inguinal. Para la manipulación del cordón también interviene el genitofemoral, que este bloqueo no cubre de forma fiable.',
    grosor: 2.6,
    trazos: ['M362 160 C350 168 338 176 328 186 C276 230 178 308 163 348 C146 394 224 508 352 556 C374 565 380 592 380 622'],
    territorio: ['M336 596 C352 582 382 584 394 600 L389 688 C366 696 342 664 336 596 Z'],
    foco: FOCOS.abdomen,
    etiqueta: { x: 280, y: 650 },
  },
  {
    id: 'cutaneo-lateral',
    nombre: 'Cutáneo femoral lateral',
    raices: ['L2', 'L3'],
    rango: 'L2–L3',
    puerta: 'lateral',
    color: c('lateral'),
    vista: 'frente',
    recorrido: 'Cruza el músculo iliaco y entra al muslo por el extremo lateral del ligamento inguinal, cerca de la espina iliaca anterosuperior.',
    motor: 'Ninguno. Es sensitivo puro.',
    sensitivo: 'Cara anterolateral del muslo hasta la rodilla.',
    explora: 'Ardor o adormecimiento lateral del muslo sin debilidad: meralgia parestésica.',
    anestesia: 'Es uno de los tres nervios que busca el bloqueo de la fascia iliaca. Cubre la cara lateral del muslo, sitio habitual de toma de injertos de piel.',
    grosor: 2.8,
    trazos: [
      'M362 208 C344 232 326 256 314 276',
      'M362 260 C344 266 328 272 314 278',
      'M314 277 C280 320 188 416 168 452 C148 488 138 540 138 620 C138 740 160 860 178 960',
      'M139 640 C158 700 174 760 186 820',
    ],
    territorio: ['M106 560 C140 540 170 560 180 620 C190 760 200 880 204 980 C186 1004 168 992 158 970 C130 860 94 720 106 560 Z'],
    foco: FOCOS.muslo,
    etiqueta: { x: 6, y: 500 },
  },
  {
    id: 'femoral',
    nombre: 'Femoral',
    raices: ['L2', 'L3', 'L4'],
    rango: 'L2–L4',
    puerta: 'lateral',
    color: c('lateral'),
    vista: 'frente',
    recorrido: 'Baja entre el psoas y el iliaco, pasa bajo el ligamento inguinal lateral a la arteria femoral y termina como nervio safeno en la cara medial de la pierna.',
    motor: 'Iliaco, pectíneo, sartorio y cuádriceps: flexiona la cadera y extiende la rodilla.',
    sensitivo: 'Cara anterior del muslo y, por el safeno, cara medial de la pierna.',
    explora: 'Extender la rodilla contra resistencia. Reflejo rotuliano.',
    anestesia: 'El bloqueo femoral debilita el cuádriceps y aumenta el riesgo de caída. En voluntarios redujo la fuerza 49 %, contra 8 % con el bloqueo en el canal de los aductores.',
    grosor: 4.4,
    trazos: [
      'M362 208 C340 250 316 300 300 340',
      'M362 260 C340 290 316 320 300 344',
      'M362 312 C340 326 316 340 300 350',
      'M300 346 C280 396 252 450 232 500 C222 530 220 560 222 590',
      'M222 590 C206 640 190 700 188 760',
      'M222 590 C222 660 216 740 218 820',
      'M222 590 C244 680 286 820 306 960 C318 1040 304 1110 300 1180 C296 1280 300 1400 302 1470 C300 1500 296 1530 292 1550',
    ],
    territorio: [
      'M190 640 C230 610 280 640 296 700 C310 800 306 900 300 1000 C280 1052 220 1052 206 1000 C190 880 180 760 190 640 Z',
      'M290 1090 C318 1088 334 1150 332 1200 C328 1300 318 1400 314 1480 C304 1500 288 1490 286 1460 C290 1340 280 1200 290 1090 Z',
    ],
    foco: FOCOS.completa,
    etiqueta: { x: 70, y: 720 },
  },
  {
    id: 'genitofemoral',
    nombre: 'Genitofemoral',
    raices: ['L1', 'L2'],
    rango: 'L1–L2',
    puerta: 'anterior',
    color: c('anterior'),
    vista: 'frente',
    recorrido: 'Perfora el psoas y baja sobre su cara anterior. Se divide en un ramo genital, que entra al conducto inguinal, y uno femoral.',
    motor: 'Cremáster, por el ramo genital.',
    sensitivo: 'Escroto anterior o labios mayores, y piel anterosuperior del muslo.',
    explora: 'Reflejo cremastérico.',
    anestesia: 'Explica el dolor al traccionar el cordón espermático cuando el bloqueo ilioinguinal parece completo.',
    grosor: 2.8,
    trazos: [
      'M362 157 C356 176 350 196 346 214',
      'M362 208 C356 212 350 216 346 222',
      'M346 214 C338 240 330 262 322 282 C306 330 290 380 272 424',
      'M272 424 C286 470 326 536 358 574 C366 592 364 616 366 642',
      'M272 424 C254 468 240 510 238 560 C238 590 242 620 244 650',
    ],
    territorio: ['M206 580 C230 566 262 570 276 590 C280 640 262 690 240 696 C216 690 202 630 206 580 Z'],
    foco: FOCOS.pelvis,
    etiqueta: { x: 186, y: 400 },
  },
  {
    id: 'obturador',
    nombre: 'Obturador',
    raices: ['L2', 'L3', 'L4'],
    rango: 'L2–L4',
    puerta: 'medial',
    color: c('medial'),
    vista: 'frente',
    recorrido: 'Baja pegado a la pared lateral de la pelvis, cerca de la vejiga, y llega al muslo por el conducto obturador.',
    motor: 'Aductores del muslo y grácil.',
    sensitivo: 'Cara medial del muslo, con extensión variable.',
    explora: 'Juntar los muslos contra resistencia.',
    anestesia: 'Su estímulo durante la resección transuretral de la pared lateral de la vejiga provoca una aducción brusca. La anestesia neuroaxial no la evita, porque el estímulo es distal al bloqueo.',
    grosor: 3.4,
    trazos: [
      'M362 208 C354 270 346 330 342 372',
      'M362 260 C356 310 348 346 342 378',
      'M362 312 C356 340 348 364 342 384',
      'M342 380 C334 420 316 460 308 500 C304 530 300 556 302 580',
      'M302 580 C310 640 316 720 312 800',
      'M302 580 C292 640 284 700 286 760',
    ],
    territorio: ['M318 690 C346 680 382 690 388 700 C376 790 350 880 336 930 C318 920 308 780 318 690 Z'],
    foco: FOCOS.muslo,
    etiqueta: { x: 424, y: 790 },
  },
  {
    id: 'gluteo-superior',
    nombre: 'Glúteo superior',
    raices: ['L4', 'L5', 'S1'],
    rango: 'L4–S1',
    puerta: 'arriba',
    color: c('arriba'),
    vista: 'atras',
    recorrido: 'Es el único que sale por encima del piriforme. Corre entre el glúteo medio y el menor.',
    motor: 'Glúteo medio, glúteo menor y tensor de la fascia lata: separan el muslo y estabilizan la pelvis.',
    sensitivo: 'Ninguno en la piel.',
    explora: 'Pararse en un pie. Si la pelvis cae hacia el lado contrario, el signo de Trendelenburg es positivo.',
    anestesia: 'Una inyección intramuscular mal ubicada en el glúteo puede lesionarlo. Usa el cuadrante superolateral.',
    grosor: 3,
    trazos: [
      'M362 312 C350 350 338 390 326 420',
      'M362 364 C350 386 338 404 326 420',
      'M364 402 C350 410 338 416 326 421',
      'M326 420 C296 398 256 396 214 424',
      'M270 402 C236 424 206 456 184 486',
    ],
    territorio: [],
    foco: FOCOS.gluteo,
    etiqueta: { x: 226, y: 372 },
  },
  {
    id: 'gluteo-inferior',
    nombre: 'Glúteo inferior',
    raices: ['L5', 'S1', 'S2'],
    rango: 'L5–S2',
    puerta: 'abajo',
    color: c('abajo'),
    vista: 'atras',
    recorrido: 'Sale por debajo del piriforme y se reparte de inmediato en la cara profunda del glúteo mayor.',
    motor: 'Glúteo mayor: extiende la cadera.',
    sensitivo: 'Ninguno en la piel.',
    explora: 'Levantarse de una silla o subir un escalón sin usar las manos.',
    anestesia: 'Sale junto al ciático. En un abordaje transglúteo con neuroestimulador, la contracción del glúteo no equivale a haber encontrado el ciático.',
    grosor: 3,
    trazos: [
      'M362 364 C346 420 330 490 312 530',
      'M364 402 C346 446 328 500 312 532',
      'M370 434 C350 470 328 510 312 534',
      'M312 532 C296 556 272 572 244 578',
      'M300 548 C290 574 282 596 276 620',
    ],
    territorio: [],
    foco: FOCOS.gluteo,
    etiqueta: { x: 214, y: 610 },
  },
  {
    id: 'cutaneo-posterior',
    nombre: 'Cutáneo femoral posterior',
    raices: ['S1', 'S2', 'S3'],
    rango: 'S1–S3',
    puerta: 'abajo',
    color: c('abajo'),
    vista: 'atras',
    recorrido: 'Sale bajo el piriforme junto al ciático, pero se vuelve superficial y baja por el centro del muslo.',
    motor: 'Ninguno. Es sensitivo puro.',
    sensitivo: 'Cara posterior del muslo y parte del periné.',
    explora: 'Sensibilidad de la cara posterior del muslo.',
    anestesia: 'Un bloqueo ciático poplíteo no lo alcanza: la piel posterior del muslo sigue sintiendo.',
    grosor: 2.8,
    trazos: [
      'M364 402 C344 452 320 506 300 540',
      'M370 434 C350 476 322 516 300 541',
      'M376 466 C352 500 322 526 300 542',
      'M300 541 C284 600 268 680 262 780 C258 860 256 930 256 990',
      'M280 624 C300 640 330 648 352 650',
    ],
    territorio: ['M168 690 C220 664 300 664 342 694 C342 800 322 920 308 1020 C280 1062 210 1062 188 1010 C168 900 158 780 168 690 Z'],
    foco: FOCOS.muslo,
    etiqueta: { x: 90, y: 850 },
  },
  {
    id: 'pudendo',
    nombre: 'Pudendo',
    raices: ['S2', 'S3', 'S4'],
    rango: 'S2–S4',
    puerta: 'abajo',
    color: c('abajo'),
    vista: 'atras',
    recorrido: 'Sale de la pelvis bajo el piriforme, rodea la espina ciática por detrás del ligamento sacroespinoso y vuelve a entrar por el agujero ciático menor.',
    motor: 'Músculos del periné y esfínteres externos de la uretra y el ano.',
    sensitivo: 'Periné y genitales externos.',
    explora: 'Tono del esfínter anal y sensibilidad perineal.',
    anestesia: 'El bloqueo pudendo se hace junto a la espina ciática. Da analgesia perineal en el expulsivo, no alivia el dolor de las contracciones.',
    grosor: 3,
    trazos: [
      'M370 434 C356 478 344 512 334 534',
      'M376 466 C362 494 348 518 334 536',
      'M382 496 C366 512 350 526 334 538',
      'M334 536 C316 544 304 556 308 570 C316 592 346 604 372 624',
      'M342 602 C356 622 368 638 384 650',
    ],
    territorio: ['M338 602 C358 590 400 596 400 610 L400 668 C376 668 346 642 338 602 Z'],
    foco: FOCOS.gluteo,
    etiqueta: { x: 356, y: 668 },
  },
  {
    id: 'ciatico',
    nombre: 'Ciático',
    raices: ['L4', 'L5', 'S1', 'S2', 'S3'],
    rango: 'L4–S3',
    puerta: 'abajo',
    color: c('abajo'),
    vista: 'atras',
    recorrido: 'Pasa entre la tuberosidad isquiática y el trocánter mayor y baja por detrás del muslo. Se divide en tibial y peroneo común cerca del hueco poplíteo, a una altura variable.',
    motor: 'Isquiotibiales y, por sus dos ramas, todos los músculos por debajo de la rodilla.',
    sensitivo: 'Pierna y pie, excepto la cara medial, que es del safeno.',
    explora: 'Flexionar la rodilla y mover el pie en todas las direcciones.',
    anestesia: 'En el hueco poplíteo se inyecta dentro de la vaina común, donde el tibial y el peroneo empiezan a separarse. Si la cirugía incluye el maléolo medial, agrega el safeno.',
    grosor: 6.4,
    trazos: [
      'M362 312 C346 400 320 480 288 540',
      'M362 364 C346 430 320 490 288 541',
      'M364 402 C346 450 320 500 288 542',
      'M370 434 C350 476 320 512 288 543',
      'M376 466 C354 498 322 522 288 544',
      'M288 542 C262 580 232 600 226 650 C222 740 232 830 246 920',
      'M227 700 C244 740 262 780 268 820',
    ],
    territorio: [],
    foco: FOCOS.muslo,
    etiqueta: { x: 120, y: 770 },
  },
  {
    id: 'tibial',
    nombre: 'Tibial',
    raices: ['L4', 'L5', 'S1', 'S2', 'S3'],
    rango: 'L4–S3',
    puerta: 'abajo',
    color: c('abajo'),
    vista: 'atras',
    recorrido: 'Sigue recto por el hueco poplíteo y la pantorrilla, pasa detrás del maléolo medial y termina en la planta.',
    motor: 'Compartimento posterior de la pierna y casi todos los músculos de la planta: flexión plantar, inversión y flexión de los dedos.',
    sensitivo: 'Talón y planta del pie.',
    explora: 'Caminar de puntas.',
    anestesia: 'Con neuroestimulador responde con flexión plantar o inversión del pie.',
    grosor: 4.2,
    trazos: [
      'M246 920 C250 980 252 1040 254 1090 C258 1200 268 1340 292 1456 C300 1490 286 1530 276 1562',
      'M276 1545 C266 1570 256 1588 246 1598',
      'M254 1130 C240 1160 234 1190 232 1220',
    ],
    territorio: ['M232 1500 C250 1490 290 1490 302 1506 C312 1550 312 1600 290 1618 C250 1624 226 1612 222 1590 C224 1550 226 1520 232 1500 Z'],
    foco: FOCOS.pierna,
    etiqueta: { x: 312, y: 1240 },
  },
  {
    id: 'peroneo',
    nombre: 'Peroneo común',
    raices: ['L4', 'L5', 'S1', 'S2'],
    rango: 'L4–S2',
    puerta: 'abajo',
    color: '#f3a5f0',
    vista: 'atras',
    recorrido: 'Se desvía hacia afuera, rodea el cuello del peroné casi bajo la piel y se divide en superficial y profundo.',
    motor: 'Compartimentos anterior y lateral de la pierna: dorsiflexión y eversión del pie.',
    sensitivo: 'Cara anterolateral de la pierna y dorso del pie.',
    explora: 'Caminar de talones. Si no puede, hay pie caído.',
    anestesia: 'Protege el cuello del peroné al colocar al paciente en litotomía: ahí el nervio se comprime contra el hueso.',
    grosor: 3.8,
    trazos: [
      'M246 920 C234 970 206 1030 190 1084 C182 1104 188 1122 202 1134',
      'M202 1134 C206 1220 214 1320 222 1430 C224 1480 216 1540 212 1580',
      'M202 1134 C222 1180 232 1260 240 1400',
    ],
    territorio: ['M160 1110 C180 1100 206 1110 214 1150 C222 1260 232 1380 236 1470 C220 1490 204 1470 200 1440 C180 1340 158 1220 160 1110 Z'],
    foco: FOCOS.pierna,
    etiqueta: { x: 96, y: 1030 },
  },
];

export const nervio = (id: NervioId) => NERVIOS.find((n) => n.id === id)!;

export type Realce = 'psoas' | 'piriforme' | 'puente';

export interface Paso {
  titulo: string;
  texto: string;
  clave?: string;
  vista: Vista;
  foco: Foco;
  activos: NervioId[];
  etiquetas?: NervioId[];
  raices?: Raiz[];
  realce?: Realce;
}

const LUMBARES: NervioId[] = ['iliohipogastrico', 'ilioinguinal', 'cutaneo-lateral', 'femoral', 'genitofemoral', 'obturador'];

export const RECORRIDO: Paso[] = [
  {
    titulo: 'Nueve raíces y dos músculos',
    texto: 'Casi toda la fuerza y la sensibilidad de la pierna sale de las raíces L1 a S4. Para no memorizar una lista, ubica dos músculos: el psoas y el piriforme. Cada nervio se reconoce por dónde sale respecto a ellos.',
    vista: 'frente',
    foco: FOCOS.pelvis,
    activos: [],
    raices: RAICES,
    realce: 'psoas',
  },
  {
    titulo: 'El psoas tiene tres salidas',
    texto: 'El plexo lumbar se forma dentro del psoas mayor. Cuatro nervios salen por su borde lateral, uno perfora su cara anterior y uno baja por su borde medial.',
    clave: 'El bloqueo del plexo lumbar por vía posterior deposita el anestésico dentro del psoas, donde los nervios todavía van juntos.',
    vista: 'frente',
    foco: FOCOS.pelvis,
    activos: LUMBARES,
    etiquetas: [],
    realce: 'psoas',
  },
  {
    titulo: 'Borde lateral: los dos de L1',
    texto: 'El iliohipogástrico y el ilioinguinal corren casi paralelos, rodean la pared abdominal y terminan en el pubis y la ingle. El ilioinguinal es el de abajo y el que entra al conducto inguinal.',
    clave: 'Se bloquean juntos, entre el oblicuo interno y el transverso, medial a la espina iliaca anterosuperior.',
    vista: 'frente',
    foco: FOCOS.abdomen,
    activos: ['iliohipogastrico', 'ilioinguinal'],
    realce: 'psoas',
  },
  {
    titulo: 'Borde lateral: el que solo siente',
    texto: 'El cutáneo femoral lateral no mueve ningún músculo. Pasa junto a la espina iliaca anterosuperior y da sensibilidad a la cara anterolateral del muslo.',
    clave: 'Si se comprime bajo el ligamento inguinal arde la cara lateral del muslo sin perder fuerza: meralgia parestésica.',
    vista: 'frente',
    foco: FOCOS.muslo,
    activos: ['cutaneo-lateral'],
    realce: 'psoas',
  },
  {
    titulo: 'Borde lateral: el femoral',
    texto: 'Es el más grueso del plexo lumbar. Extiende la rodilla con el cuádriceps y no se acaba en el muslo: su rama safena llega hasta la cara medial de la pierna.',
    clave: 'En voluntarios, el bloqueo femoral redujo la fuerza del cuádriceps 49 %; el del canal de los aductores, 8 %.',
    vista: 'frente',
    foco: FOCOS.completa,
    activos: ['femoral'],
  },
  {
    titulo: 'Cara anterior: solo el genitofemoral',
    texto: 'Atraviesa el psoas y baja sobre él. Su nombre dice a dónde va: un ramo genital, que mueve el cremáster, y un ramo femoral, para la piel alta del muslo.',
    vista: 'frente',
    foco: FOCOS.pelvis,
    activos: ['genitofemoral'],
    realce: 'psoas',
  },
  {
    titulo: 'Borde medial: el obturador',
    texto: 'Comparte raíces con el femoral, L2 a L4, pero toma el camino contrario. Baja por dentro de la pelvis, cruza el conducto obturador y junta los muslos.',
    clave: 'El bloqueo de fascia iliaca infrainguinal no lo alcanza de forma fiable. En un estudio con resonancia, el anestésico llegó a su zona en 1 de 10 voluntarios, contra 8 de 10 con el abordaje suprainguinal.',
    vista: 'frente',
    foco: FOCOS.muslo,
    activos: ['obturador'],
    realce: 'psoas',
  },
  {
    titulo: 'L4 y L5 hacen el puente',
    texto: 'Parte de L4 se une con L5 y forma el tronco lumbosacro, en blanco en el mapa, que baja a la pelvis para sumarse a S1–S4. Por eso L4 aparece en nervios de los dos plexos.',
    vista: 'frente',
    foco: { cx: 330, cy: 390, w: 300, h: 380 },
    activos: [],
    raices: ['L4', 'L5', 'S1', 'S2', 'S3', 'S4'],
    realce: 'puente',
  },
  {
    titulo: 'El piriforme: uno arriba, los demás abajo',
    texto: 'Ahora mira por detrás. Todos salen por el agujero ciático mayor. Encima del piriforme sale un solo nervio, el glúteo superior; debajo salen todos los demás.',
    vista: 'atras',
    foco: FOCOS.gluteo,
    activos: ['gluteo-superior', 'gluteo-inferior', 'cutaneo-posterior', 'pudendo', 'ciatico'],
    etiquetas: [],
    realce: 'piriforme',
  },
  {
    titulo: 'Los dos glúteos',
    texto: 'El superior mueve al glúteo medio y al menor, que sostienen la pelvis al pararte en un pie. El inferior mueve al glúteo mayor, que te levanta de la silla.',
    clave: 'Pelvis que cae al lado contrario: glúteo superior. No puede subir un escalón: glúteo inferior.',
    vista: 'atras',
    foco: FOCOS.gluteo,
    activos: ['gluteo-superior', 'gluteo-inferior'],
    realce: 'piriforme',
  },
  {
    titulo: 'La piel de atrás del muslo',
    texto: 'El cutáneo femoral posterior sale junto al ciático y es solo sensitivo. Se separa pronto de él y baja superficial hasta el hueco poplíteo.',
    clave: 'Con un bloqueo poplíteo completo, la piel posterior del muslo sigue sintiendo.',
    vista: 'atras',
    foco: FOCOS.muslo,
    activos: ['cutaneo-posterior'],
    realce: 'piriforme',
  },
  {
    titulo: 'El pudendo sale y vuelve a entrar',
    texto: 'Deja la pelvis bajo el piriforme, da la vuelta en la espina ciática y regresa por el agujero ciático menor. Controla los esfínteres externos y la sensibilidad del periné.',
    clave: 'La espina ciática es la referencia para bloquearlo.',
    vista: 'atras',
    foco: FOCOS.gluteo,
    activos: ['pudendo'],
    realce: 'piriforme',
  },
  {
    titulo: 'El ciático son dos nervios juntos',
    texto: 'Reúne L4 a S3 y baja entre la tuberosidad isquiática y el trocánter mayor. En realidad lleva dos nervios en una misma vaina, el tibial y el peroneo común, que se separan cerca del hueco poplíteo.',
    clave: 'La altura de esa división varía entre pacientes. Búscala con ultrasonido antes de inyectar.',
    vista: 'atras',
    foco: FOCOS.muslo,
    activos: ['ciatico'],
    realce: 'piriforme',
  },
  {
    titulo: 'Puntas y talones',
    texto: 'Pide al paciente que camine de puntas y pruebas el tibial. Pídele que camine de talones y pruebas el peroneo común. El tibial va por detrás hasta la planta; el peroneo rodea el cuello del peroné.',
    clave: 'La cara medial de la pierna no es de ninguno de los dos: es del safeno, rama del femoral.',
    vista: 'atras',
    foco: FOCOS.pierna,
    activos: ['tibial', 'peroneo'],
  },
];

export interface Caso { texto: string; nervio: NervioId; distractores: NervioId[]; porque: string }

export const CASOS: Caso[] = [
  {
    texto: 'Después de un bloqueo para artroplastia de rodilla, la paciente intenta levantarse y la rodilla se le dobla. No logra extenderla contra resistencia.',
    nervio: 'femoral',
    distractores: ['obturador', 'ciatico', 'gluteo-superior'],
    porque: 'La extensión de la rodilla depende del cuádriceps, que inerva el femoral.',
  },
  {
    texto: 'Durante la resección transuretral de un tumor en la pared lateral de la vejiga, el muslo se junta de golpe con cada corte.',
    nervio: 'obturador',
    distractores: ['femoral', 'pudendo', 'genitofemoral'],
    porque: 'El obturador pasa junto a la pared lateral de la vejiga. La corriente lo estimula y contrae los aductores.',
  },
  {
    texto: 'Tras una cirugía larga en litotomía, el paciente no puede levantar la punta del pie y refiere adormecimiento en el dorso.',
    nervio: 'peroneo',
    distractores: ['tibial', 'femoral', 'gluteo-inferior'],
    porque: 'El peroneo común se comprime contra el cuello del peroné. Su lesión causa pie caído y pérdida de sensibilidad en el dorso del pie.',
  },
  {
    texto: 'Una paciente embarazada refiere ardor en la cara anterolateral del muslo. La fuerza y los reflejos son normales.',
    nervio: 'cutaneo-lateral',
    distractores: ['femoral', 'obturador', 'cutaneo-posterior'],
    porque: 'Síntomas solo sensitivos en esa zona corresponden al cutáneo femoral lateral, comprimido bajo el ligamento inguinal.',
  },
  {
    texto: 'Con un bloqueo ciático poplíteo completo, el paciente siente la incisión sobre el maléolo medial. ¿De qué nervio viene esa sensibilidad?',
    nervio: 'femoral',
    distractores: ['tibial', 'peroneo', 'obturador'],
    porque: 'La cara medial de la pierna y el tobillo es territorio del safeno, rama terminal del femoral.',
  },
  {
    texto: 'Después de una inyección intramuscular en el glúteo, la pelvis del paciente cae hacia el lado contrario al apoyar esa pierna.',
    nervio: 'gluteo-superior',
    distractores: ['gluteo-inferior', 'ciatico', 'obturador'],
    porque: 'Es un signo de Trendelenburg: fallan el glúteo medio y el menor, inervados por el glúteo superior.',
  },
  {
    texto: 'Una paciente en periodo expulsivo necesita analgesia perineal y no tiene catéter epidural. Vas a infiltrar junto a la espina ciática.',
    nervio: 'pudendo',
    distractores: ['genitofemoral', 'cutaneo-posterior', 'gluteo-inferior'],
    porque: 'El pudendo rodea la espina ciática antes de volver a entrar a la pelvis. Da la sensibilidad del periné.',
  },
  {
    texto: 'El paciente no puede pararse de puntas y no siente la planta del pie.',
    nervio: 'tibial',
    distractores: ['peroneo', 'femoral', 'cutaneo-posterior'],
    porque: 'La flexión plantar y la sensibilidad de la planta dependen del tibial.',
  },
  {
    texto: 'El paciente camina en plano con la pelvis nivelada, pero no logra levantarse de la silla ni subir escalones sin apoyarse.',
    nervio: 'gluteo-inferior',
    distractores: ['gluteo-superior', 'obturador', 'peroneo'],
    porque: 'Falta fuerza para extender la cadera, función del glúteo mayor. La pelvis nivelada indica que el glúteo superior está íntegro.',
  },
  {
    texto: 'Al rozar la cara medial del muslo no hay ascenso del testículo. ¿Qué nervio lleva la respuesta motora de ese reflejo?',
    nervio: 'genitofemoral',
    distractores: ['pudendo', 'obturador', 'femoral'],
    porque: 'El ramo genital del genitofemoral inerva el cremáster.',
  },
  {
    texto: 'Tras un bloqueo poplíteo exitoso, el paciente sigue sintiendo la piel de la cara posterior del muslo.',
    nervio: 'cutaneo-posterior',
    distractores: ['tibial', 'cutaneo-lateral', 'peroneo'],
    porque: 'El cutáneo femoral posterior se separa del ciático desde el glúteo, así que un bloqueo distal no lo cubre.',
  },
];

export interface Fuente { texto: string; url: string }

export const FUENTES: Fuente[] = [
  { texto: 'TeachMeAnatomy. The Lumbar Plexus.', url: 'https://teachmeanatomy.info/lower-limb/nerves/lumbar-plexus/' },
  { texto: 'TeachMeAnatomy. The Sacral Plexus.', url: 'https://teachmeanatomy.info/lower-limb/nerves/sacral-plexus/' },
  { texto: 'Kenhub. Lumbar plexus: relación de cada rama con el psoas.', url: 'https://www.kenhub.com/en/library/anatomy/lumbar-plexus' },
  { texto: 'NYSORA. Ultrasound-Guided Popliteal Sciatic Nerve Block.', url: 'https://www.nysora.com/ultrasound-guided-popliteal-sciatic-block' },
  { texto: 'Jaeger P, et al. Adductor canal block versus femoral nerve block and quadriceps strength. Anesthesiology. 2013;118(2):409-15.', url: 'https://doi.org/10.1097/ALN.0b013e318279fa0b' },
  { texto: 'Vermeylen K, et al. Supra-inguinal injection for fascia iliaca compartment block: a volunteer study. Reg Anesth Pain Med. 2019.', url: 'https://doi.org/10.1136/rapm-2018-100092' },
  { texto: 'Dalili D, et al. Selective MR neurography-guided lumbosacral plexus perineural injections. Skeletal Radiol. 2023;52(10):1929-47.', url: 'https://doi.org/10.1007/s00256-023-04384-7' },
];
