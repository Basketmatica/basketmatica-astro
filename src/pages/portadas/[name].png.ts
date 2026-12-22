// Tarjeta social (Open Graph / X) de cada portada: PNG de 1200×630, en claro.
import type { APIRoute, GetStaticPaths } from 'astro';
import { covers } from '../../covers';
import { renderCover } from '../../covers/render';

export const getStaticPaths: GetStaticPaths = () => Object.keys(covers).map((name) => ({ params: { name } }));

export const GET: APIRoute = ({ params }) =>
  new Response(new Uint8Array(renderCover(covers[params.name!]!, 'light', { height: 630 })), {
    headers: { 'Content-Type': 'image/png' },
  });
