'use client';

import { useCallback, useState } from 'react';
import { NERVIOS, RAICES, nervio, type Foco, type NervioId, type Raiz, type Realce, type Vista } from './datos';
import s from './plexo.module.css';

const ANCHO = 800;

const VERTEBRAS: { id: Raiz; y: number; w: number }[] = [
  { id: 'L1', y: 130, w: 34 },
  { id: 'L2', y: 182, w: 36 },
  { id: 'L3', y: 234, w: 38 },
  { id: 'L4', y: 286, w: 40 },
  { id: 'L5', y: 338, w: 42 },
];

const SACRAS: { id: Raiz; y: number; x: number }[] = [
  { id: 'S1', y: 402, x: 34 },
  { id: 'S2', y: 434, x: 29 },
  { id: 'S3', y: 466, x: 24 },
  { id: 'S4', y: 496, x: 18 },
];

const SILUETA =
  'M400 -400 L232 -400 L232 -60 C236 60 240 150 214 220 C180 290 118 340 108 440 C96 540 92 620 104 720 C118 840 150 940 164 1010 C172 1060 160 1110 160 1170 C162 1270 192 1380 202 1450 C204 1500 180 1560 178 1600 C180 1630 310 1630 318 1604 C322 1560 314 1500 314 1456 C322 1370 340 1260 330 1170 C326 1110 322 1060 326 1010 C344 920 380 780 388 690 C390 664 396 656 400 650 Z';

const ILIACO =
  'M340 380 C322 345 292 318 250 306 C205 294 165 312 148 352 C136 384 138 420 152 448 C160 462 172 468 176 484 C180 500 186 506 190 516 C184 540 192 572 214 590 C226 602 232 622 240 642 C248 664 272 666 284 650 C304 630 340 624 370 634 C384 638 392 630 392 616 L392 574 C392 562 376 558 362 560 C336 558 312 540 298 518 C288 498 306 470 326 452 C340 436 346 410 340 380 Z M286 570 C300 560 326 568 336 584 C342 600 326 612 306 616 C286 622 268 612 268 596 C268 584 276 574 286 570 Z';

const FEMUR =
  'M236 514 C250 524 254 546 244 560 C236 572 222 574 212 572 C204 584 202 600 200 622 C208 628 210 640 200 650 C200 760 216 880 238 960 C246 990 272 1004 288 1024 C300 1044 294 1066 274 1066 C262 1066 258 1056 248 1056 C240 1056 234 1066 220 1066 C200 1064 194 1042 200 1020 C206 996 204 970 200 950 C184 860 164 740 160 650 C150 636 138 610 140 582 C140 560 152 546 168 548 C180 550 186 556 194 548 C198 528 216 508 236 514 Z';

const TIBIA =
  'M202 1080 C220 1072 276 1072 292 1080 C296 1100 280 1126 272 1160 C266 1240 270 1350 278 1430 C284 1450 296 1464 294 1480 C288 1488 276 1480 268 1474 L236 1474 C236 1456 246 1440 246 1420 C242 1320 234 1220 226 1150 C216 1124 200 1104 202 1080 Z';

const PERONE =
  'M196 1096 C204 1088 214 1094 214 1106 C212 1120 208 1130 210 1160 C214 1270 222 1360 228 1440 C232 1462 232 1486 224 1494 C214 1494 212 1476 214 1458 C212 1370 202 1260 198 1160 C198 1134 190 1112 196 1096 Z';

const PIE_FRENTE =
  'M234 1486 C226 1516 206 1552 200 1582 C198 1600 210 1606 224 1606 L286 1606 C302 1604 304 1588 300 1572 C296 1540 294 1512 290 1490 C274 1482 252 1480 234 1486 Z';

const TALON =
  'M240 1486 C236 1510 234 1560 244 1584 C260 1600 282 1594 288 1574 C294 1540 290 1510 286 1488 C272 1482 254 1482 240 1486 Z';

const SACRO =
  'M334 372 C350 362 375 358 400 360 C425 358 450 362 466 372 C470 400 462 430 450 462 C440 492 428 520 416 540 C410 548 390 548 384 540 C372 520 360 492 350 462 C338 430 330 400 334 372 Z';

const COXIS = 'M388 549 C394 554 406 554 412 549 C412 566 408 582 400 590 C392 582 388 566 388 549 Z';

const PSOAS =
  'M366 112 C346 150 322 220 308 290 C296 350 270 420 240 480 C222 530 200 580 190 640 C196 652 206 652 210 642 C224 590 250 550 276 510 C310 450 336 380 346 320 C354 260 360 200 372 140 Z';
const PSOAS_FIBRAS = [
  'M364 134 C346 200 328 260 316 320 C300 392 262 470 236 526 C220 566 206 606 200 640',
  'M368 150 C354 220 342 280 330 336 C312 402 278 470 248 526 C226 568 210 610 204 640',
  'M360 124 C340 178 322 236 310 300',
];

const PIRIFORME =
  'M356 432 C320 436 270 470 220 510 C196 528 172 540 156 548 C150 556 152 566 162 568 C200 566 250 552 290 532 C320 518 348 510 372 506 C366 480 360 456 356 432 Z';
const PIRIFORME_FIBRAS = [
  'M356 448 C318 458 266 494 162 554',
  'M362 468 C320 478 262 516 164 560',
  'M368 490 C326 498 262 530 170 564',
];

const PUENTE = [
  'M362 312 C352 340 344 370 342 396',
  'M362 364 C354 376 346 388 342 398',
  'M342 396 C336 420 326 444 318 468',
];
const RAICES_SACRAS = [
  'M364 402 C348 424 330 450 318 470',
  'M370 434 C352 450 334 464 318 474',
  'M376 466 C356 474 336 478 318 478',
  'M382 496 C362 494 338 488 318 482',
];

const cuerpoVertebral = (w: number) =>
  `M${-w} -19 Q0 -23 ${w} -19 Q${w - 6} 0 ${w} 19 Q0 23 ${-w} 19 Q${-w + 6} 0 ${-w} -19 Z`;
const apofisis = (w: number, d: 1 | -1) =>
  `M${d * (w - 3)} -8 C${d * (w + 14)} -14 ${d * (w + 28)} -16 ${d * (w + 37)} -11 C${d * (w + 42)} -5 ${d * (w + 36)} 1 ${d * (w + 27)} 0 C${d * (w + 16)} 1 ${d * (w + 8)} 4 ${d * (w - 3)} 4 Z`;

function Esqueleto({ vista }: { vista: Vista }) {
  const lado = (
    <>
      <path className={s.costilla} d="M366 28 C310 38 262 78 248 138" />
      <path className={s.costilla} d="M366 78 C330 86 300 108 282 136" />
      <path className={s.hueso} d={FEMUR} />
      <path className={s.hueso} d={ILIACO} fillRule="evenodd" />
      <path className={s.hueso} d={PERONE} />
      <path className={s.hueso} d={TIBIA} />
      {vista === 'frente' ? (
        <>
          <ellipse className={s.hueso} cx="246" cy="1030" rx="24" ry="27" />
          <path className={s.hueso} d={PIE_FRENTE} />
          <path className={s.linea} d="M222 1606 L226 1576 M240 1606 L242 1572 M257 1606 L257 1570 M274 1606 L272 1570" />
          <path className={s.ligamento} d="M152 448 C210 500 290 548 366 564" />
        </>
      ) : (
        <>
          <path className={s.hueso} d={TALON} />
          <path className={s.ligamento} d="M372 522 L308 552" />
          <path className={s.linea} d="M250 612 C262 624 276 632 284 646" />
        </>
      )}
    </>
  );
  return (
    <g aria-hidden="true">
      <path className={s.silueta} d={SILUETA} />
      <path className={s.silueta} d={SILUETA} transform={`translate(${ANCHO} 0) scale(-1 1)`} />
      {lado}
      <g transform={`translate(${ANCHO} 0) scale(-1 1)`}>{lado}</g>
      {[-26, 26, 78].map((y) => (
        <path key={y} className={s.hueso} transform={`translate(400 ${y})`} d={cuerpoVertebral(32)} opacity={y === 78 ? 0.8 : 0.45} />
      ))}
      <path className={s.hueso} d={SACRO} />
      <path className={s.hueso} d={COXIS} />
      {SACRAS.map((r) => (
        <g key={r.id}>
          <ellipse className={s.agujero} cx={400 - r.x} cy={r.y} rx="6" ry="5" />
          <ellipse className={s.agujero} cx={400 + r.x} cy={r.y} rx="6" ry="5" />
        </g>
      ))}
      {VERTEBRAS.map((v) => (
        <g key={v.id} transform={`translate(400 ${v.y})`}>
          <rect className={s.disco} x={-v.w + 3} y={20} width={(v.w - 3) * 2} height={12} rx={6} />
          <path className={s.hueso} d={apofisis(v.w, 1)} />
          <path className={s.hueso} d={apofisis(v.w, -1)} />
          <path className={s.hueso} d={cuerpoVertebral(v.w)} />
        </g>
      ))}
    </g>
  );
}

export interface MapaProps {
  vista: Vista;
  foco: Foco;
  activos: NervioId[];
  etiquetas: NervioId[];
  raices: Raiz[];
  realce?: Realce;
  descripcion: string;
  onNervio?: (id: NervioId) => void;
  onRaiz?: (r: Raiz) => void;
}

export default function Mapa({ vista, foco, activos, etiquetas, raices, realce, descripcion, onNervio, onRaiz }: MapaProps) {
  const [caja, setCaja] = useState({ w: 640, h: 800, listo: false });
  const [animar, setAnimar] = useState(false);

  // Mide al montar, sin esperar al observador, y solo después permite animar la
  // cámara: así el primer encuadre aparece ya en su sitio.
  const marco = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const medir = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (w && h) setCaja((c) => (c.listo && c.w === w && c.h === h ? c : { w, h, listo: true }));
    };
    medir();
    // Dos cuadros: el primero pinta el encuadre medido. En una pestaña de fondo
    // no hay cuadros, así que la animación espera a que alguien la vea.
    let cuadro = requestAnimationFrame(() => {
      cuadro = requestAnimationFrame(() => setAnimar(true));
    });
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => { cancelAnimationFrame(cuadro); ro.disconnect(); };
  }, []);

  // La cámara: encuadra `foco` dentro del marco. Por detrás, todo está reflejado.
  const cx = vista === 'atras' ? ANCHO - foco.cx : foco.cx;
  const k = Math.min(caja.w / foco.w, caja.h / foco.h);
  const tx = caja.w / 2 - cx * k;
  const ty = caja.h / 2 - foco.cy * k;
  // Los trazos no crecen en proporción al zoom, para que se lean igual de lejos y de cerca.
  const g = Math.pow(k, -0.62);

  const encendidas = new Set<Raiz>(raices.length ? raices : activos.flatMap((id) => nervio(id).raices));
  const colorRaiz = activos.length === 1 ? nervio(activos[0]).color : '#e8f1ff';

  const capa = (v: Vista) => {
    const visible = v === vista;
    const propios = NERVIOS.filter((n) => n.vista === v);
    return (
      <g key={v} className={s.capa} data-visible={visible} aria-hidden={!visible}>
        <Esqueleto vista={v} />
        <g transform={v === 'atras' ? `translate(${ANCHO} 0) scale(-1 1)` : undefined}>
          <g clipPath="url(#plexo-piel)">
            {visible && propios.filter((n) => activos.includes(n.id) && activos.length <= 2).flatMap((n) =>
              n.territorio.map((d, i) => (
                <path key={`${n.id}${i}`} className={s.territorio} d={d} style={{ fill: n.color }} />
              )),
            )}
          </g>

          {v === 'frente' ? (
            <g className={s.musculo} data-realce={realce === 'psoas'}>
              <path d={PSOAS} />
              {PSOAS_FIBRAS.map((d) => <path key={d} className={s.fibra} d={d} />)}
            </g>
          ) : (
            <g className={s.musculo} data-realce={realce === 'piriforme'}>
              <path d={PIRIFORME} />
              {PIRIFORME_FIBRAS.map((d) => <path key={d} className={s.fibra} d={d} />)}
            </g>
          )}

          {v === 'frente' && (
            <g className={s.puente} data-realce={realce === 'puente'} strokeWidth={3.4 * g}>
              {RAICES_SACRAS.map((d) => <path key={d} d={d} />)}
              {PUENTE.map((d) => <path key={d} className={s.puenteTronco} d={d} />)}
            </g>
          )}

          {propios.map((n) => {
            const activo = visible && activos.includes(n.id);
            return (
              <g key={n.id} className={s.nervio} data-activo={activo} style={{ color: n.color }}>
                {n.trazos.map((d, i) => (
                  <g key={i}>
                    {activo && <path className={s.halo} d={d} strokeWidth={n.grosor * 3.2 * g} />}
                    <path className={s.trazo} d={d} strokeWidth={(activo ? n.grosor : n.grosor * 0.62) * g} pathLength={1} style={{ animationDelay: `${Math.min(i, 5) * 90}ms` }} />
                    {onNervio && visible && (
                      <path className={s.toque} d={d} strokeWidth={18 / k} onClick={() => onNervio(n.id)} />
                    )}
                  </g>
                ))}
              </g>
            );
          })}
        </g>
      </g>
    );
  };

  const alturaRaiz = (r: Raiz) =>
    VERTEBRAS.find((v) => v.id === r)?.y ?? SACRAS.find((v) => v.id === r)!.y;

  return (
    <div ref={marco} className={s.marco} data-listo={caja.listo} data-animar={animar}>
      <svg className={s.lienzo} role="img" aria-label={descripcion}>
        <defs>
          <linearGradient id="plexo-hueso" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dcebff" stopOpacity="0.42" />
            <stop offset="0.55" stopColor="#9fbce0" stopOpacity="0.24" />
            <stop offset="1" stopColor="#7d9cc6" stopOpacity="0.34" />
          </linearGradient>
          <linearGradient id="plexo-musculo" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0" stopColor="#d9646c" stopOpacity="0.72" />
            <stop offset="1" stopColor="#8f3444" stopOpacity="0.62" />
          </linearGradient>
          <path id="plexo-eje-psoas" d="M250 496 C290 420 322 340 338 220" />
          <path id="plexo-eje-piriforme" d="M500 488 C540 512 580 536 632 554" />
          <clipPath id="plexo-piel"><path d={SILUETA} /></clipPath>
        </defs>
        <g className={s.camara} style={{ transform: `translate(${tx}px, ${ty}px) scale(${k})` }}>
          {capa('frente')}
          {capa('atras')}
          {k > 0.5 && realce === 'psoas' && vista === 'frente' && (
            <text className={s.nombreMusculo} aria-hidden="true">
              <textPath href="#plexo-eje-psoas" startOffset="50%">Psoas mayor</textPath>
            </text>
          )}
          {k > 0.5 && realce === 'piriforme' && vista === 'atras' && (
            <text className={s.nombreMusculo} aria-hidden="true">
              <textPath href="#plexo-eje-piriforme" startOffset="50%">Piriforme</textPath>
            </text>
          )}
          {/* Lejos, los rótulos serían ilegibles: se ocultan por debajo de unos 7 px. */}
          {RAICES.filter((r) => k * (r[0] === 'L' ? 18 : 14) > 7).map((r) => (
            <text
              key={r}
              x={400}
              y={alturaRaiz(r)}
              className={s.raiz}
              data-activa={encendidas.has(r)}
              data-toque={Boolean(onRaiz)}
              style={encendidas.has(r) ? { fill: colorRaiz } : undefined}
              fontSize={r[0] === 'L' ? 18 : 14}
              onClick={onRaiz ? () => onRaiz(r) : undefined}
            >
              {r}
            </text>
          ))}
        </g>
      </svg>

      {etiquetas.map((id) => {
        const n = nervio(id);
        if (n.vista !== vista) return null;
        const ex = vista === 'atras' ? ANCHO - n.etiqueta.x : n.etiqueta.x;
        const px = Math.max(92, Math.min(caja.w - 92, tx + ex * k));
        const py = Math.max(64, Math.min(caja.h - 28, ty + n.etiqueta.y * k));
        return (
          <div key={`${vista}${id}`} className={s.etiqueta} aria-hidden="true" style={{ transform: `translate(${px}px, ${py}px) translate(-50%, -50%)`, color: n.color }}>
            <strong>{n.nombre}</strong> <span>{n.rango}</span>
          </div>
        );
      })}

      <p className={s.orientacion} data-lado={vista === 'frente' ? 'izq' : 'der'}>
        {vista === 'frente' ? 'Vista anterior' : 'Vista posterior'}, lado derecho del paciente
      </p>
    </div>
  );
}
