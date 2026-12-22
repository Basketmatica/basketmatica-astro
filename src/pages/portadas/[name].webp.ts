// Portadas de la web: /portadas/<slug>[-dark][-600].webp.
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { THEMES, coverName, covers } from '../../covers';
import { renderCover } from '../../covers/render';

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(covers).flatMap((key) =>
    THEMES.flatMap((theme) =>
      [600, 1200].map((width) => ({ params: { name: coverName(key, theme, width) }, props: { key, theme, width } })),
    ),
  );

export const GET: APIRoute = async ({ props }) => {
  const png = renderCover(covers[props.key]!, props.theme, { width: props.width });
  const webp = await sharp(png).webp({ quality: 90 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};
