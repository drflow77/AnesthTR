'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import Mapa, { type MapaProps } from './Mapa';
import {
  CASOS, FOCOS, FUENTES, NERVIOS, PUERTAS, RAICES, RECORRIDO, nervio,
  type NervioId, type Raiz, type Vista,
} from './datos';
import s from './plexo.module.css';

type Modo = 'recorrido' | 'explorar' | 'practicar';

const MODOS: { id: Modo; nombre: string }[] = [
  { id: 'recorrido', nombre: 'Recorrido' },
  { id: 'explorar', nombre: 'Explorar' },
  { id: 'practicar', nombre: 'Practicar' },
];

/* ───────── Práctica ───────── */

interface Pregunta {
  tipo: 'mapa' | 'raices' | 'caso';
  nervio: NervioId;
  enunciado: string;
  opciones: string[];
  correcta: string;
  porque: string;
  repaso?: boolean;
}

const revolver = <T,>(xs: T[]): T[] => {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const RANGOS = [...new Set(NERVIOS.map((n) => n.rango))];

function armarRonda(): Pregunta[] {
  const mapa = revolver(NERVIOS).slice(0, 4).map((n): Pregunta => {
    // Los dos nervios de L1 corren casi paralelos: nunca se ofrecen juntos.
    const gemelos: NervioId[] = ['iliohipogastrico', 'ilioinguinal'];
    const otros = NERVIOS.filter((o) => o.id !== n.id && o.vista === n.vista && !(gemelos.includes(n.id) && gemelos.includes(o.id)));
    return {
      tipo: 'mapa',
      nervio: n.id,
      enunciado: '¿Qué nervio está iluminado en el mapa?',
      opciones: revolver([n.nombre, ...revolver(otros).slice(0, 3).map((o) => o.nombre)]),
      correcta: n.nombre,
      porque: n.recorrido,
    };
  });
  const raices = revolver(NERVIOS).slice(0, 3).map((n): Pregunta => ({
    tipo: 'raices',
    nervio: n.id,
    enunciado: `¿Qué raíces forman el nervio ${n.nombre.toLowerCase()}?`,
    opciones: revolver([n.rango, ...revolver(RANGOS.filter((r) => r !== n.rango)).slice(0, 3)]),
    correcta: n.rango,
    porque: `Nace de ${n.rango}. ${n.motor.startsWith('Ninguno') ? `Da sensibilidad a: ${n.sensitivo.toLowerCase()}` : `Inerva: ${n.motor.charAt(0).toLowerCase()}${n.motor.slice(1)}`}`,
  }));
  const casos = revolver(CASOS).slice(0, 5).map((c): Pregunta => ({
    tipo: 'caso',
    nervio: c.nervio,
    enunciado: c.texto,
    opciones: revolver([c.nervio, ...c.distractores].map((id) => nervio(id).nombre)),
    correcta: nervio(c.nervio).nombre,
    porque: c.porque,
  }));
  return revolver([...mapa, ...raices, ...casos]);
}

/* ───────── Módulo ───────── */

export default function Modulo() {
  const [modo, setModo] = useState<Modo>('recorrido');

  // Recorrido
  const [paso, setPaso] = useState(0);

  // Explorar
  const [elegido, setElegido] = useState<NervioId | null>(null);
  const [raiz, setRaiz] = useState<Raiz | null>(null);
  const [vista, setVista] = useState<Vista>('frente');

  // Practicar
  const [ronda, setRonda] = useState<Pregunta[] | null>(null);
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState<string | null>(null);
  const [aciertos, setAciertos] = useState(0);
  const [fallados, setFallados] = useState<NervioId[]>([]);

  const cabecera = useRef<HTMLElement>(null);
  const panel = useRef<HTMLElement>(null);

  // Al cambiar de contenido, el título nuevo queda a la vista: en escritorio
  // se desplaza el panel; en móvil, la página, dejando el mapa fijo arriba.
  const alInicio = useCallback(() => {
    panel.current?.scrollTo({ top: 0 });
    const alto = cabecera.current?.offsetHeight ?? 0;
    if (window.scrollY > alto) window.scrollTo({ top: alto });
  }, []);

  const irAPaso = useCallback((n: number) => {
    setPaso(Math.max(0, Math.min(RECORRIDO.length - 1, n)));
    alInicio();
  }, [alInicio]);

  const cambiarModo = (m: Modo) => {
    setModo(m);
    alInicio();
  };

  useEffect(() => {
    if (modo !== 'recorrido') return;
    const tecla = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === 'ArrowRight') irAPaso(paso + 1);
      if (e.key === 'ArrowLeft') irAPaso(paso - 1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [modo, paso, irAPaso]);

  // Si el nervio se eligió desde el mapa, su ficha puede estar fuera de la vista.
  const traerFicha = useRef(false);
  useEffect(() => {
    if (!traerFicha.current) return;
    traerFicha.current = false;
    panel.current?.querySelector('li:has(> [aria-expanded="true"])')?.scrollIntoView({ block: 'start' });
  }, [elegido, modo]);

  const elegirDesdeMapa = (id: NervioId) => {
    traerFicha.current = true;
    elegirNervio(id);
  };

  const elegirNervio = (id: NervioId) => {
    setRaiz(null);
    if (elegido === id) { setElegido(null); return; }
    setElegido(id);
    setVista(nervio(id).vista);
  };

  const elegirRaiz = (r: Raiz) => {
    setElegido(null);
    if (raiz === r) { setRaiz(null); return; }
    setRaiz(r);
    // De L1 a L3 todo es plexo lumbar; desde L5, todo es sacro. L4 está en ambos.
    if (['L1', 'L2', 'L3'].includes(r)) setVista('frente');
    else if (r !== 'L4') setVista('atras');
  };

  const verEnMapa = (id: NervioId) => {
    traerFicha.current = true;
    setRaiz(null);
    setElegido(id);
    setVista(nervio(id).vista);
    cambiarModo('explorar');
  };

  const empezarRonda = () => {
    setRonda(armarRonda());
    setIndice(0);
    setRespuesta(null);
    setAciertos(0);
    setFallados([]);
    cambiarModo('practicar');
  };

  const pregunta = ronda && indice < ronda.length ? ronda[indice] : null;

  const responder = (op: string) => {
    if (!pregunta || !ronda || respuesta) return;
    setRespuesta(op);
    if (op === pregunta.correcta) {
      if (!pregunta.repaso) setAciertos((a) => a + 1);
      return;
    }
    if (!pregunta.repaso) {
      setFallados((f) => (f.includes(pregunta.nervio) ? f : [...f, pregunta.nervio]));
      setRonda([...ronda, { ...pregunta, opciones: revolver(pregunta.opciones), repaso: true }]);
    }
  };

  /* Qué muestra el mapa en cada modo */
  let mapa: MapaProps;
  if (modo === 'recorrido') {
    const p = RECORRIDO[paso];
    mapa = {
      vista: p.vista, foco: p.foco, activos: p.activos, etiquetas: p.etiquetas ?? p.activos,
      raices: p.raices ?? [], realce: p.realce, descripcion: `Mapa del plexo lumbosacro. ${p.titulo}`,
    };
  } else if (modo === 'explorar') {
    const n = elegido ? nervio(elegido) : null;
    const porRaiz = raiz ? NERVIOS.filter((x) => x.raices.includes(raiz)).map((x) => x.id) : [];
    mapa = {
      vista,
      foco: n && n.vista === vista ? n.foco : raiz ? FOCOS.muslo : FOCOS.pelvis,
      activos: n ? [n.id] : porRaiz,
      etiquetas: n ? [n.id] : [],
      raices: raiz ? [raiz] : [],
      realce: n ? (['arriba', 'abajo'].includes(n.puerta) ? 'piriforme' : 'psoas') : undefined,
      descripcion: n ? `Mapa del plexo lumbosacro con el nervio ${n.nombre.toLowerCase()} resaltado` : 'Mapa interactivo del plexo lumbosacro',
      onNervio: elegirDesdeMapa,
      onRaiz: elegirRaiz,
    };
  } else {
    const n = pregunta ? nervio(pregunta.nervio) : null;
    const mostrar = n && (pregunta!.tipo === 'mapa' || respuesta !== null);
    mapa = {
      vista: mostrar ? n.vista : 'frente',
      foco: mostrar ? n.foco : FOCOS.completa,
      activos: mostrar ? [n.id] : [],
      etiquetas: mostrar && respuesta !== null ? [n.id] : [],
      raices: [],
      descripcion: mostrar && respuesta === null
        ? `Nervio por identificar. ${n.recorrido}`
        : 'Mapa del plexo lumbosacro',
    };
  }

  const p = RECORRIDO[paso];
  const ultimo = paso === RECORRIDO.length - 1;

  return (
    <main className={s.modulo}>
      <header ref={cabecera} className={s.cabecera}>
        <Link href="/" className={s.volver}>← AnesthTR</Link>
        <h1>Plexo lumbosacro</h1>
      </header>

      <section className={s.mapa} aria-label="Mapa anatómico">
        <Mapa {...mapa} />
        {modo === 'explorar' && (
          <div className={s.vistas} role="group" aria-label="Vista del mapa">
            {(['frente', 'atras'] as Vista[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={vista === v}
                onClick={() => {
                  setVista(v);
                  if (elegido && nervio(elegido).vista !== v) setElegido(null);
                }}
              >
                {v === 'frente' ? 'Por delante' : 'Por detrás'}
              </button>
            ))}
          </div>
        )}
      </section>

      <section ref={panel} className={s.panel}>
        <nav className={s.modos} aria-label="Modo de aprendizaje">
          {MODOS.map((m) => (
            <button key={m.id} type="button" aria-current={modo === m.id ? 'page' : undefined} onClick={() => cambiarModo(m.id)}>
              {m.nombre}
            </button>
          ))}
        </nav>

        {modo === 'recorrido' && (
          <div className={s.contenido}>
            <div className={s.avance} role="group" aria-label="Pasos del recorrido">
              {RECORRIDO.map((x, i) => (
                <button
                  key={x.titulo}
                  type="button"
                  aria-label={`Paso ${i + 1}: ${x.titulo}`}
                  aria-current={i === paso ? 'step' : undefined}
                  data-visto={i <= paso}
                  onClick={() => irAPaso(i)}
                />
              ))}
            </div>
            <article className={s.paso} aria-live="polite" key={paso}>
              <p className={s.contador}>Paso {paso + 1} de {RECORRIDO.length}</p>
              <h2>{p.titulo}</h2>
              <p className={s.texto}>{p.texto}</p>
              {p.activos.length > 0 && p.activos.length <= 2 && (
                <dl className={s.funciones}>
                  {p.activos.map((id) => {
                    const n = nervio(id);
                    return (
                      <div key={id} style={{ '--tono': n.color } as React.CSSProperties}>
                        <dt>{n.nombre} <span>{n.rango}</span></dt>
                        <dd>{n.explora}</dd>
                      </div>
                    );
                  })}
                </dl>
              )}
              {(paso === 1 || paso === 8) && <Puertas ids={paso === 1 ? ['lateral', 'anterior', 'medial'] : ['arriba', 'abajo']} />}
              {p.clave && (
                <p className={s.clave}><strong>En la práctica</strong>{p.clave}</p>
              )}
            </article>
            <div className={s.controles}>
              <button type="button" className={s.secundario} onClick={() => irAPaso(paso - 1)} disabled={paso === 0}>Anterior</button>
              {ultimo
                ? <button type="button" className={s.primario} onClick={empezarRonda}>Practicar</button>
                : <button type="button" className={s.primario} onClick={() => irAPaso(paso + 1)}>Siguiente</button>}
            </div>
          </div>
        )}

        {modo === 'explorar' && (
          <div className={s.contenido}>
            <h2 className={s.oculto}>Explorar nervios</h2>
            <p className={s.texto} aria-live="polite">
              {raiz ? resumenRaiz(raiz, vista) : 'Toca un nervio en el mapa o en la lista. Con una raíz ves todo lo que depende de ella.'}
            </p>
            <div className={s.raices} role="group" aria-label="Filtrar por raíz">
              {RAICES.map((r) => (
                <button key={r} type="button" aria-pressed={raiz === r} onClick={() => elegirRaiz(r)}>{r}</button>
              ))}
            </div>
            {PUERTAS.map((pt) => (
              <div key={pt.id} className={s.grupo} style={{ '--tono': pt.color } as React.CSSProperties}>
                <h3>{pt.nombre}</h3>
                <ul>
                  {NERVIOS.filter((n) => n.puerta === pt.id).map((n) => {
                    const abierto = elegido === n.id;
                    return (
                      <li key={n.id} data-apagado={raiz !== null && !n.raices.includes(raiz)} style={{ '--tono': n.color } as React.CSSProperties}>
                        <button type="button" aria-expanded={abierto} onClick={() => elegirNervio(n.id)}>
                          <span>{n.nombre}</span>
                          <span className={s.rango}>{n.rango}</span>
                        </button>
                        {abierto && (
                          <dl className={s.ficha}>
                            <div><dt>Recorrido</dt><dd>{n.recorrido}</dd></div>
                            <div><dt>Músculos</dt><dd>{n.motor}</dd></div>
                            <div><dt>Piel</dt><dd>{n.sensitivo}</dd></div>
                            <div><dt>Cómo explorarlo</dt><dd>{n.explora}</dd></div>
                            <div><dt>En la práctica</dt><dd>{n.anestesia}</dd></div>
                          </dl>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}

        {modo === 'practicar' && (
          <div className={s.contenido}>
            {!ronda && (
              <div className={s.paso}>
                <h2>Doce preguntas sobre el mapa</h2>
                <p className={s.texto}>Identifica nervios, recuerda sus raíces y resuelve casos de quirófano. Lo que falles vuelve al final de la ronda.</p>
                <button type="button" className={s.primario} onClick={empezarRonda}>Empezar</button>
              </div>
            )}

            {pregunta && ronda && (
              <div className={s.paso} key={indice}>
                <p className={s.contador}>
                  {pregunta.repaso ? 'Repaso de una que fallaste' : `Pregunta ${indice + 1} de 12`}
                </p>
                <h2 className={pregunta.tipo === 'caso' ? s.caso : undefined}>{pregunta.enunciado}</h2>
                {pregunta.tipo === 'caso' && !pregunta.enunciado.includes('¿') && <p className={s.texto}>¿Qué nervio está implicado?</p>}
                <div className={s.opciones}>
                  {pregunta.opciones.map((op) => (
                    <button
                      key={op}
                      type="button"
                      aria-disabled={respuesta !== null}
                      data-estado={respuesta === null ? undefined : op === pregunta.correcta ? 'bien' : op === respuesta ? 'mal' : 'resto'}
                      onClick={() => responder(op)}
                    >
                      {op}
                    </button>
                  ))}
                </div>
                <div aria-live="polite">
                  {respuesta !== null && (
                    <div className={s.retro}>
                      <strong>{respuesta === pregunta.correcta ? 'Correcto' : `Era ${pregunta.correcta}`}</strong>
                      <p>{pregunta.porque}</p>
                    </div>
                  )}
                </div>
                {respuesta !== null && (
                  <button type="button" className={s.primario} onClick={() => { setIndice(indice + 1); setRespuesta(null); alInicio(); }}>
                    {indice + 1 === ronda.length ? 'Ver resultado' : 'Siguiente'}
                  </button>
                )}
              </div>
            )}

            {ronda && !pregunta && (
              <div className={s.paso}>
                <h2>{aciertos} de 12 al primer intento</h2>
                {fallados.length === 0 ? (
                  <p className={s.texto}>Sin errores. Haz otra ronda: las preguntas cambian.</p>
                ) : (
                  <>
                    <p className={s.texto}>Repasa estos nervios en el mapa:</p>
                    <ul className={s.repasar}>
                      {fallados.map((id) => (
                        <li key={id}>
                          <button type="button" style={{ '--tono': nervio(id).color } as React.CSSProperties} onClick={() => verEnMapa(id)}>
                            <span>{nervio(id).nombre}</span><span className={s.rango}>{nervio(id).rango}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <button type="button" className={s.primario} onClick={empezarRonda}>Otra ronda</button>
              </div>
            )}
          </div>
        )}

        <details className={s.fuentes}>
          <summary>Fuentes</summary>
          <ul>
            {FUENTES.map((f) => (
              <li key={f.url}><a href={f.url} target="_blank" rel="noopener noreferrer">{f.texto}</a></li>
            ))}
          </ul>
          <p>Las raíces varían entre personas y entre textos; aquí se usan los rangos más citados. El mapa es esquemático. Material educativo: no sustituye el juicio clínico.</p>
        </details>
      </section>
    </main>
  );
}

function resumenRaiz(r: Raiz, vista: Vista) {
  const propios = NERVIOS.filter((n) => n.raices.includes(r));
  const ocultos = propios.filter((n) => n.vista !== vista).length;
  const total = `${r} participa en ${propios.length} nervios.`;
  if (!ocultos) return total;
  return `${total} ${ocultos === propios.length ? 'Se ven' : `${ocultos} se ven`} ${vista === 'frente' ? 'por detrás' : 'por delante'}.`;
}

function Puertas({ ids }: { ids: string[] }) {
  return (
    <ul className={s.puertas}>
      {PUERTAS.filter((pt) => ids.includes(pt.id)).map((pt) => (
        <li key={pt.id} style={{ '--tono': pt.color } as React.CSSProperties}>
          <strong>{pt.nombre}</strong>
          <span>{NERVIOS.filter((n) => n.puerta === pt.id && n.id !== 'tibial' && n.id !== 'peroneo').map((n) => n.nombre).join(', ')}</span>
        </li>
      ))}
    </ul>
  );
}
