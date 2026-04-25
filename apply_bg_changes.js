const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Update .diferenciais background
const difBgFix = `
/* Diferenciais Background */
.diferenciais {
  background-image: url('vantagens_bg.png') !important;
  background-size: cover !important;
  background-position: center !important;
  /* Dark overlay to ensure text is readable */
  box-shadow: inset 0 0 0 2000px rgba(26, 26, 46, 0.4);
}
`;
if (!html.includes('Diferenciais Background')) {
  html = html.replace('</style>', difBgFix + '\n</style>');
}

// 2. Change blue backgrounds to orange
html = html.replace(/\.cta-box\{background:linear-gradient\(135deg,var\(--secondary\) 0%,#2d2d5e 100%\)/g, '.cta-box{background:linear-gradient(135deg,var(--primary) 0%,#ff8a33 100%)');

html = html.replace(/\.footer\{background:var\(--secondary\)/g, '.footer{background:var(--primary)');
// Update footer text to solid white for contrast on orange
html = html.replace(/\.footer\{background:var\(--primary\);color:rgba\(255,255,255,\.7\)/g, '.footer{background:var(--primary);color:#ffffff');

html = html.replace(/\.top-bar\{background:var\(--secondary\)/g, '.top-bar{background:var(--primary)');
// Update top-bar text to solid white for contrast on orange
html = html.replace(/\.top-bar\{background:var\(--primary\);color:rgba\(255,255,255,\.6\)/g, '.top-bar{background:var(--primary);color:#ffffff');

fs.writeFileSync('index.html', html);
console.log('Background changes applied!');
