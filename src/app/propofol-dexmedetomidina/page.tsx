import Link from 'next/link';
import { metadatosDePagina } from '../metadatos';

export const metadata = metadatosDePagina({
  ruta: '/propofol-dexmedetomidina',
  titulo: 'Propofol y Dexmedetomidina — Examen Interactivo | AnesthTR',
  descripcion: 'Examen de alta especialidad y estilo ENARM TR: 26 preguntas sobre receptores GABA-A y alfa-2, modulación NMDA, toxicidad y PRIS, farmacocinética TCI y evidencia clínica (2021-2026).',
});

export default function PropofolDexmedetomidinaHub() {
  return (
    <main className="container">
      {/* HEADER */}
      <div className="hero" style={{ paddingBottom: '28px' }}>
        <div className="hero-glow" />
        <div style={{ marginBottom: '10px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(56,189,248,0.12)', color: '#38bdf8',
            padding: '4px 12px', borderRadius: '4px', fontSize: '11px',
            fontWeight: 700, letterSpacing: '0.4px',
            border: '1px solid rgba(56,189,248,0.3)',
          }}>
            PROPOFOL (13)
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: 'rgba(167,139,250,0.12)', color: '#a78bfa',
            padding: '4px 12px', borderRadius: '4px', fontSize: '11px',
            fontWeight: 700, letterSpacing: '0.4px',
            border: '1px solid rgba(167,139,250,0.3)',
          }}>
            DEXMEDETOMIDINA (13)
          </span>
        </div>
        <h1 style={{
          fontSize: '36px', fontWeight: 900, letterSpacing: '-0.04em',
          background: 'linear-gradient(135deg, #f8fafc 25%, #38bdf8 60%, #a78bfa 100%)',
          WebkitBackgroundClip: 'text', color: 'transparent',
          marginBottom: '10px',
        }}>
          Propofol & Dexmedetomidina
        </h1>
        <p style={{ fontSize: '15px', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto', lineHeight: '1.6' }}>
          Examen interactivo de 26 preguntas (13 y 13) con formato ENARM TR, modo repaso y examen, retroalimentación clínica exhaustiva y bibliografía indizada 2021–2026.
        </p>
      </div>

      {/* BACK LINK */}
      <Link href="/" style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px',
        transition: 'color 0.15s',
      }}>
        ← Volver al inicio
      </Link>

      {/* TOOLS */}
      <div className="section-label">Herramientas de evaluación</div>

      {/* QUIZ CARD PRINCIPAL */}
      <a href="/propofol-dexmedetomidina/quiz.html" className="glass-card card-link" style={{ borderColor: 'rgba(56,189,248,0.35)' }}>
        <div className="card-icon-wrap" style={{ background: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(167,139,250,0.2))', color: '#38bdf8' }}>
          🧠
        </div>
        <div className="card-body">
          <div className="card-header">
            <span className="card-grade" style={{ background: 'rgba(56,189,248,0.15)', color: '#38bdf8', border: '1px solid rgba(56,189,248,0.3)' }}>
              Examen ENARM TR
            </span>
            <span className="card-status active">26 Preguntas</span>
          </div>
          <h2 className="card-title">Simulador Interactivo: Propofol & Dexmedetomidina</h2>
          <p className="card-desc">
            Incluye en Propofol: receptores GABA-A (subunidades β3/β2 y mutación Asn265), modulación e inhibición de NMDA, neuroprotección cerebral, fisiopatología mitocondrial y clínica del PRIS (patrón Brugada), farmacocinética contextual y modelos TCI (Eleveld).
            En Dexmedetomidina: selectividad α2:α1 (1600:1), señalización Gi/GIRK, sedación biomimética N2 en locus coeruleus, preservación ventilatoria, hemodinamia bifásica (α2B vs α2A), antinocicepción espinal, ensayo clínico MENDS2 (NEJM 2021), prevención de delirio y vía intranasal.
          </p>
          <div className="card-meta">
            <span>📝 26 preguntas</span>
            <span>📚 Citas estilo ENARM TR (2021-2026)</span>
            <span>⚡ Modo Repaso & Examen</span>
            <span>🎯 Filtro por fármaco</span>
          </div>
        </div>
        <div className="card-arrow">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </a>

      {/* TEMARIO DESGLOSADO */}
      <div className="section-label" style={{ marginTop: '28px' }}>Temario y Competencias Evaluadas</div>

      <div className="card-grid">
        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#38bdf8', marginBottom: '8px' }}>
            💉 Propofol (13 Preguntas)
          </h3>
          <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '18px', lineHeight: '1.6' }}>
            <li>Estructura criomicroscópica (cryo-EM) y bolsillos β+/α-.</li>
            <li>Subunidad β3 y mutación Asn265 en pérdida de reflejos.</li>
            <li>Inhibición alostérica no competitiva de receptores NMDA.</li>
            <li>Acoplamiento CMRO₂-FSC y preservación de autorregulación.</li>
            <li>Fisiopatología del PRIS: desacoplamiento mitocondrial y bloqueo de CPT-1.</li>
            <li>Factores de riesgo del PRIS: umbral &gt;4-5 mg/kg/h por &gt;48h.</li>
            <li>Tríada clínica del PRIS y patrón electrocardiográfico Brugada.</li>
            <li>Manejo inmediato del PRIS: suspensión, CRRT y contraindicación de lípidos.</li>
            <li>Vida media contexto-sensitiva (VMCS) y saturación periférica.</li>
            <li>Modelo TCI universal de Eleveld (BJA 2021).</li>
            <li>Mecanismo de vasodilatación arterial y bloqueo del barorreflejo.</li>
            <li>Aporte calórico de la emulsión (1.1 kcal/mL) y triglicéridos.</li>
            <li>Dolor a la inyección mediado por calicreína-cinina y técnica Bier.</li>
          </ul>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#a78bfa', marginBottom: '8px' }}>
            🧠 Dexmedetomidina (13 Preguntas)
          </h3>
          <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '18px', lineHeight: '1.6' }}>
            <li>Selectividad α2:α1 (1620:1 vs 220:1 para clonidina).</li>
            <li>Cascada efectora: proteína Gi/o, caída de AMPc, GIRK y cierre de canales Ca²⁺.</li>
            <li>Acción en Locus Coeruleus y activación del VLPO (sueño N2 cooperativo).</li>
            <li>Preservación de la curva de respuesta ventilatoria al CO₂ y tono faríngeo.</li>
            <li>Respuesta bifásica: vasoconstricción periférica α2B vs simpaticolisis α2A.</li>
            <li>Antinocicepción en sustancia gelatinosa espinal y ahorro de opioides (30-50%).</li>
            <li>Ensayo clínico MENDS2 (NEJM 2021) en sepsis y ventilación mecánica.</li>
            <li>Prevención de delirio postoperatorio en geriatría con dosis bajas (0.1-0.2 mcg/kg/h).</li>
            <li>Neurocirugía en paciente despierto (awake craniotomy) y registro de ECoG.</li>
            <li>Metabolismo hepático por glucuronidación (UGT2B10/1A4) y CYP2A6.</li>
            <li>Adyuvante perineural: inhibición de la corriente catiónica Ih y vasoconstricción.</li>
            <li>Premedicación intranasal pediátrica y prevención de delirio por sevoflurano.</li>
            <li>Síndrome de abstinencia hiperadrenérgica y esquema de retiro escalonado.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
