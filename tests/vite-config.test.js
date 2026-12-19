// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { adsensePlugin } from '../vite.config.js';

describe('AdSense build plugin', () => {
  it('injects the AdSense script for the configured client in builds', () => {
    const plugin = adsensePlugin({
      enabled: true,
      client: 'ca-pub-1234567890123456',
    });

    expect(plugin.apply).toBe('build');
    expect(plugin.transformIndexHtml()).toEqual([
      {
        tag: 'script',
        attrs: {
          async: true,
          src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456',
          crossorigin: 'anonymous',
        },
        injectTo: 'head',
      },
    ]);
  });

  it('omits the script when disabled', () => {
    const plugin = adsensePlugin({ enabled: false, client: '' });

    expect(plugin.transformIndexHtml()).toEqual([]);
  });

  it('rejects malformed client IDs', () => {
    const plugin = adsensePlugin({ enabled: true, client: 'pub-123"><b>' });

    expect(() => plugin.transformIndexHtml()).toThrow(
      'Invalid AdSense client ID',
    );
  });
});
