import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Keep unpublished images out of public/ and every production build.
export async function getStaticPaths() {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  const root = join(process.cwd(), 'src/editions');
  const dirs = new Set(await readdir(root));
  const files = new Set<string>();
  const paths = [];
  for (const { id } of entries) {
    if (!dirs.has(id)) continue;
    for (const file of await readdir(join(root, id))) {
      if (!/^[a-z0-9-]+\.(webp|png)$/.test(file)) continue;
      if (files.has(file)) throw new Error('Duplicate article image: ' + file);
      files.add(file);
      paths.push({ params: { file }, props: { path: join(root, id, file) } });
    }
  }
  return paths;
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await readFile(props.path)), {
    headers: { 'Content-Type': props.path.endsWith('.png') ? 'image/png' : 'image/webp' },
  });
