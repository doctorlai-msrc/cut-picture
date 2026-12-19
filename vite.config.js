import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

import { defineConfig } from 'vite';

// Google AdSense, added to production builds only. Edit these defaults or
// override them per build with ADSENSE_ENABLED=true|false and ADSENSE_CLIENT.
const adsense = {
  enabled: (process.env.ADSENSE_ENABLED || 'true') === 'true',
  client: process.env.ADSENSE_CLIENT || 'ca-pub-5311181282559050',
};

const packageJson = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url)),
);
const [year, month, day] = packageJson.version.split('.');
const versionDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;

function getRevision() {
  if (process.env.GITHUB_SHA) {
    return process.env.GITHUB_SHA.slice(0, 7);
  }
  try {
    return execFileSync('git', ['rev-parse', '--short=7', 'HEAD'], {
      encoding: 'utf8',
    }).trim();
  } catch {
    return 'unknown';
  }
}

export function adsensePlugin({ enabled, client }) {
  return {
    name: 'cut-picture-adsense',
    apply: 'build',
    transformIndexHtml() {
      if (!enabled) {
        return [];
      }
      if (!/^ca-pub-\d+$/.test(client)) {
        throw new Error(`Invalid AdSense client ID: ${client}`);
      }
      return [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`,
            crossorigin: 'anonymous',
          },
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(`${versionDate} (${getRevision()})`),
  },
  plugins: [adsensePlugin(adsense)],
  build: {
    emptyOutDir: true,
    sourcemap: true,
  },
});
