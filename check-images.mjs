// Checks that every demo product image link still works.
// Run from the project root (next to package.json):  node check-images.mjs

import { demoProducts } from './src/data/products.js';

const results = await Promise.all(
  demoProducts.map(async (product) => {
    try {
      const response = await fetch(product.image, { method: 'HEAD' });

      return {
        id: product.id,
        name: product.name,
        ok: response.ok,
        status: response.status
      };
    } catch {
      return {
        id: product.id,
        name: product.name,
        ok: false,
        status: 'network error'
      };
    }
  })
);

results.forEach(result => {
  console.log(`${result.ok ? 'OK  ' : 'FAIL'} #${result.id} ${result.name} (${result.status})`);
});

const broken = results.filter(result => !result.ok);

console.log(
  broken.length === 0
    ? '\nAll images are working.'
    : `\n${broken.length} image(s) are broken. Send the FAIL lines to Claude.`
);