import { metadatosDePagina } from '../metadatos';

export const metadata = metadatosDePagina({
  ruta: '/anafilaxia',
  titulo: 'Anafilaxia Perioperatoria — Simulador Clínico | AnesthTR',
  descripcion: 'Simulador interactivo de anafilaxia en quirófano: reconocimiento, tratamiento inmediato y crisis refractaria, con el algoritmo NAP6 / Association of Anaesthetists y su fisiopatología.',
});

export default function AnafilaxiaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
