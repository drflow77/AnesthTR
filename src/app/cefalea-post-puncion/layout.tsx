import { metadatosDePagina } from '../metadatos';

export const metadata = metadatosDePagina({
  ruta: '/cefalea-post-puncion',
  titulo: 'Cefalea Pos-Punción Dural — Simulador y Criterios ICHD-3 | AnesthTR',
  descripcion: 'Fisiopatología interactiva de Monro-Kellie, calculadora diagnóstica ICHD-3 y simulador de decisiones para la cefalea pos-punción dural, incluido el parche hemático epidural.',
});

export default function CefaleaPostPuncionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
