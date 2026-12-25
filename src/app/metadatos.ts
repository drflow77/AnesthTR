import type { Metadata } from 'next';

export const TITULO_SITIO = 'AnesthTR — Evaluaciones de Anestesiología';
export const DESCRIPCION_SITIO =
  'Portal interactivo de simuladores y evaluaciones para Anestesiología. Desarrollado por Medicode Solutions.';

// Next reemplaza `openGraph` y `twitter` completos, no los fusiona: una página que
// los define pierde la imagen de la raíz si no la repite aquí.
const IMAGEN = { url: '/opengraph-image.png', width: 1200, height: 630, alt: 'AnesthTR' };

/**
 * Metadata de una página indexable. Cada una declara su propia URL canónica:
 * el layout raíz no lo hace, porque todas la heredarían y Google las tomaría
 * por copias de la home.
 */
export function metadatosDePagina({ ruta, titulo, descripcion }: {
  ruta: `/${string}`;
  titulo: string;
  descripcion: string;
}): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: 'website',
      siteName: 'AnesthTR',
      locale: 'es_MX',
      url: ruta,
      title: titulo,
      description: descripcion,
      images: [IMAGEN],
    },
    twitter: {
      card: 'summary_large_image',
      title: titulo,
      description: descripcion,
      images: [IMAGEN],
    },
  };
}
