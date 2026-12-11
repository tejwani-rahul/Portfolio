import React, { StrictMode } from 'react';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = process.cwd();
const outputPath = resolve(root, 'dist', 'index.html');
const emptyRoot = '<div id="root"></div>';
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { Root } = await server.ssrLoadModule('/src/main.jsx');
  const markup = renderToString(
    React.createElement(StrictMode, null, React.createElement(Root)),
  );
  const html = await readFile(outputPath, 'utf8');

  if (!html.includes(emptyRoot)) {
    throw new Error('Could not find the empty React root in dist/index.html');
  }

  await writeFile(outputPath, html.replace(emptyRoot, `<div id="root">${markup}</div>`));
} finally {
  await server.close();
}
