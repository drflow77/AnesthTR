import { metadatosDePagina } from '../metadatos';
import Modulo from './Modulo';

export const metadata = metadatosDePagina({
  ruta: '/plexo-lumbosacro',
  titulo: 'Plexo Lumbosacro — Modo de Aprendizaje | AnesthTR',
  descripcion:
    'Mapa interactivo del plexo lumbosacro para anestesiología: recorrido guiado, 13 nervios con raíces, función y bloqueo, y práctica con casos de quirófano.',
});

export default function Page() {
  return <Modulo />;
}
