const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const contrastFix = `
/* Contrast Fix for Orange Backgrounds */
.footer h4 { color: #ffffff !important; }
.footer a:hover { color: rgba(255, 255, 255, 0.7) !important; text-decoration: underline; }
.top-bar a { color: #ffffff !important; }
.top-bar a:hover { color: rgba(255, 255, 255, 0.8) !important; text-decoration: underline; }
.cta-box .btn-white { color: var(--primary) !important; }
`;
if (!html.includes('Contrast Fix for Orange Backgrounds')) {
  html = html.replace('</style>', contrastFix + '\n</style>');
}

fs.writeFileSync('index.html', html);
console.log('Contrast fixes applied!');
