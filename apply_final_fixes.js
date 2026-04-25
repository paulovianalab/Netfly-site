const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Revert top-bar to blue
html = html.replace(/\.top-bar\{background:var\(--primary\)/g, '.top-bar{background:var(--secondary)');

// 2. Remove span.badge from nav-logo and add it to top-bar
// Parana
html = html.replace(/<span class="badge">Parana<\/span>/g, '');
const topBarPR = `<div class="top-bar"><div class="container" style="display:flex; justify-content:space-between; align-items:center;"><span style="flex:1;">Acesse nossas midias: <a href="https://www.instagram.com/netfly_fibra/" target="_blank">Instagram</a> | <a href="https://www.facebook.com/netflytelecom" target="_blank">Facebook</a></span><span style="flex:1; text-align:center;"><span class="badge" style="margin:0; font-size:0.85rem;">ESTADO: PARANÁ</span></span><a style="flex:1; text-align:right;" href="https://ixc.netflytelecom.com.br/central_assinante_web/login" target="_blank">Area do Cliente</a></div></div>`;
html = html.replace(/<div class="top-bar"><div class="container"><span>Acesse nossas midias: <a href="https:\/\/www\.instagram\.com\/netfly_fibra\/" target="_blank">Instagram<\/a> \| <a href="https:\/\/www\.facebook\.com\/netflytelecom" target="_blank">Facebook<\/a><\/span><a href="https:\/\/ixc\.netflytelecom\.com\.br\/central_assinante_web\/login" target="_blank">Area do Cliente<\/a><\/div><\/div>\s*<nav class="navbar"><div class="container">\s*<a class="nav-logo" href="#" onclick="navigateTo\('page-parana'\)">/g, topBarPR + '\n  <nav class="navbar"><div class="container">\n  <a class="nav-logo" href="#" onclick="navigateTo(\'page-parana\')">');

// Santa Catarina
html = html.replace(/<span class="badge">Santa Catarina<\/span>/g, '');
const topBarSC = `<div class="top-bar"><div class="container" style="display:flex; justify-content:space-between; align-items:center;"><span style="flex:1;">Acesse nossas midias: <a href="https://www.instagram.com/netfly_fibra/" target="_blank">Instagram</a> | <a href="https://www.facebook.com/netflytelecom" target="_blank">Facebook</a></span><span style="flex:1; text-align:center;"><span class="badge" style="margin:0; font-size:0.85rem;">ESTADO: SANTA CATARINA</span></span><a style="flex:1; text-align:right;" href="https://ixc.netflytelecom.com.br/central_assinante_web/login" target="_blank">Area do Cliente</a></div></div>`;
html = html.replace(/<div class="top-bar"><div class="container"><span>Acesse nossas midias: <a href="https:\/\/www\.instagram\.com\/netfly_fibra\/" target="_blank">Instagram<\/a> \| <a href="https:\/\/www\.facebook\.com\/netflytelecom" target="_blank">Facebook<\/a><\/span><a href="https:\/\/ixc\.netflytelecom\.com\.br\/central_assinante_web\/login" target="_blank">Area do Cliente<\/a><\/div><\/div>\s*<nav class="navbar"><div class="container">\s*<a class="nav-logo" href="#" onclick="navigateTo\('page-sc'\)">/g, topBarSC + '\n  <nav class="navbar"><div class="container">\n  <a class="nav-logo" href="#" onclick="navigateTo(\'page-sc\')">');

// Update CSS for top bar mobile responsiveness
const topBarCss = `
/* Top Bar Center Layout */
@media(max-width: 768px) {
  .top-bar .container {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }
  .top-bar .container > span, .top-bar .container > a {
    text-align: center !important;
  }
}
`;
if (!html.includes('Top Bar Center Layout')) {
  html = html.replace('</style>', topBarCss + '\n</style>');
}

// 3. Fix Entrada Background
const entradaBgFix = `
/* Entrada Background */
.entrada-hero {
  background-image: url('vantagens_bg.png') !important;
  background-size: cover !important;
  background-position: center !important;
  background-color: var(--secondary) !important;
}
.entrada-hero::before, .entrada-hero::after {
  display: none !important;
}
.entrada-subtitle, .entrada-instruction {
  color: #fff !important;
}
.state-card {
  background: rgba(255,255,255,0.95) !important;
  box-shadow: 0 10px 40px rgba(0,0,0,0.5) !important;
}
`;
if (!html.includes('Entrada Background')) {
  html = html.replace('</style>', entradaBgFix + '\n</style>');
}

// 4. Fix Button Pseudo elements
const btnPseudoFix = `
/* Fix Pseudo elements over solid buttons */
.nav-links a.btn-outline::before, .nav-links a.btn-outline::after,
.nav-links a.nav-phone-btn::before, .nav-links a.nav-phone-btn::after {
  display: none !important;
}
`;
if (!html.includes('Fix Pseudo elements over solid buttons')) {
  html = html.replace('</style>', btnPseudoFix + '\n</style>');
}

fs.writeFileSync('index.html', html);
console.log('Fixes applied successfully!');
