const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Subtitle & Title alignment
const alignmentFix = `
/* Subtitle & Title alignment fix */
.section-title, .section-sub {
  text-align: center !important;
  margin-left: auto !important;
  margin-right: auto !important;
}
`;
if (!html.includes('Subtitle & Title alignment fix')) {
  html = html.replace('</style>', alignmentFix + '\n</style>');
}

// 2. Button hover text color fix
const btnHoverFix = `
/* Button hover color fix */
.nav-links a.btn-outline:hover {
  color: #ffffff !important;
}
`;
if (!html.includes('Button hover color fix')) {
  html = html.replace('</style>', btnHoverFix + '\n</style>');
}

// 3. WhatsApp button replacing emoji
const whatsappSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" style="margin-right:6px;"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>`;

const waClassFix = `
/* WhatsApp Button Nav */
.nav-phone-btn {
  display: inline-flex !important;
  align-items: center;
  border-color: #25D366 !important;
  color: #25D366 !important;
  font-weight: 600;
}
.nav-links a.nav-phone-btn:hover {
  background: #25D366 !important;
  color: #fff !important;
}
`;
if (!html.includes('WhatsApp Button Nav')) {
  html = html.replace('</style>', waClassFix + '\n</style>');
}

// Replace the HTML
html = html.replace(/<a class="nav-phone" href="tel:4137212728">&#128222; \(41\) 3721-2728<\/a>/g, `<a class="btn btn-outline nav-phone-btn" href="https://api.whatsapp.com/send?phone=554137212728" target="_blank">${whatsappSvg} (41) 3721-2728</a>`);

html = html.replace(/<a class="nav-phone" href="tel:4734064919">&#128222; \(47\) 3406-4919<\/a>/g, `<a class="btn btn-outline nav-phone-btn" href="https://api.whatsapp.com/send?phone=554734064919" target="_blank">${whatsappSvg} (47) 3406-4919</a>`);

fs.writeFileSync('index.html', html);
console.log('Fixes applied!');
