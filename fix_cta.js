const fs = require('fs');
let h = fs.readFileSync('index.html', 'utf8');

// Replace btn btn-primary inside cta-box sections → btn-cta
// The CTA boxes each have a btn btn-primary with "Falar com consultor" text
h = h.replace(
  /class="btn btn-primary" href="https:\/\/api\.whatsapp\.com\/send\?phone=554137212728" target="_blank">Falar com consultor/g,
  'class="btn-cta" href="https://api.whatsapp.com/send?phone=554137212728" target="_blank">Falar com consultor'
);

fs.writeFileSync('index.html', h);
console.log('Done! CTA buttons updated.');

// Verify
const count = (h.match(/btn-cta/g) || []).length;
console.log('btn-cta occurrences:', count);
