const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Update Years to 2026
html = html.replace(/&#169; 2025/g, '&#169; 2026');
html = html.replace(/&copy; 2025/g, '&copy; 2026');
html = html.replace(/© 2025/g, '© 2026');

// 2. Redesign Entrada Footer (Minimalist)
const newEntradaFooter = `
<footer class="entrada-footer">
  <div class="container" style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 40px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px;">
    <div class="ef-logo"><img src="logo.png" alt="Netfly Fibra" style="height: 40px; filter: brightness(0) invert(1);"></div>
    <div style="display: flex; gap: 24px; font-size: 0.85rem; opacity: 0.8;">
      <a href="#" style="color: #fff;">Privacidade</a>
      <a href="#" style="color: #fff;">Termos</a>
      <a href="#" style="color: #fff;">Cookies</a>
    </div>
    <p style="font-size: 0.8rem; opacity: 0.5;">&#169; 2026 Netfly Telecom. Todos os direitos reservados.</p>
  </div>
</footer>`;

html = html.replace(/<footer class="entrada-footer">[\s\S]*?<\/footer>/, newEntradaFooter);

// 3. Redesign Main Footer (Minimalist)
const newMainFooter = `
<footer class="footer">
  <div class="container">
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 60px; margin-bottom: 60px;">
      <div>
        <div class="footer-logo"><img src="logo.png" alt="Netfly" style="filter: brightness(0) invert(1);"></div>
        <p style="opacity: 0.7; font-size: 0.9rem; max-width: 280px;">Conexão ultraveloz e experiência digital completa para sua casa ou empresa.</p>
      </div>
      <div>
        <h4 style="color: #fff; margin-bottom: 20px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">Links Úteis</h4>
        <ul style="list-style: none; padding: 0; display: grid; gap: 12px; font-size: 0.85rem;">
          <li><a href="#" onclick="navigateTo('page-entrada')" style="color: rgba(255,255,255,0.7);">Trocar de Estado</a></li>
          <li><a href="#" style="color: rgba(255,255,255,0.7);">Área do Cliente</a></li>
          <li><a href="#" style="color: rgba(255,255,255,0.7);">Trabalhe Conosco</a></li>
        </ul>
      </div>
      <div>
        <h4 style="color: #fff; margin-bottom: 20px; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">Siga-nos</h4>
        <div style="display: flex; gap: 16px;">
          <a href="https://www.instagram.com/netfly_fibra/" target="_blank" style="color: #fff; background: rgba(255,255,255,0.1); width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.background='var(--primary)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">IG</a>
          <a href="https://www.facebook.com/netflytelecom" target="_blank" style="color: #fff; background: rgba(255,255,255,0.1); width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.background='var(--primary)'" onmouseout="this.style.background='rgba(255,255,255,0.1)'">FB</a>
        </div>
      </div>
    </div>
    <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 30px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; font-size: 0.8rem; opacity: 0.5;">
      <p>&#169; 2026 Netfly Telecom. Todos os direitos reservados.</p>
      <div style="display: flex; gap: 20px;">
        <a href="#" style="color: #fff;">Privacidade</a>
        <a href="#" style="color: #fff;">Termos</a>
      </div>
    </div>
  </div>
</footer>`;

// Replace both main footers (PR and SC)
html = html.replace(/<footer class="footer">[\s\S]*?<\/footer>/g, newMainFooter);

// 4. Redesign Entrada Page (Selection tiles)
const newStatePR = `
<div class="state-tile fade-in d1" onclick="navigateTo('page-parana')">
  <div class="state-overlay"></div>
  <div class="state-content">
    <span class="state-tag">PR</span>
    <h2>Paraná</h2>
    <p>Pontal do Paraná e Litoral</p>
  </div>
  <div class="state-action">Ver Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
</div>`;

const newStateSC = `
<div class="state-tile fade-in d2" onclick="navigateTo('page-sc')">
  <div class="state-overlay"></div>
  <div class="state-content">
    <span class="state-tag">SC</span>
    <h2>Santa Catarina</h2>
    <p>Penha e Região</p>
  </div>
  <div class="state-action">Ver Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
</div>`;

html = html.replace(/<div class="state-card">[\s\S]*?Parana[\s\S]*?Ver Planos<\/button>\s*<\/div>/, newStatePR);
html = html.replace(/<div class="state-card">[\s\S]*?Santa Catarina[\s\S]*?Ver Planos<\/button>\s*<\/div>/, newStateSC);

// Update container for state tiles
html = html.replace(/<div class="state-cards">/g, '<div class="state-tiles" style="display: flex; gap: 24px; flex-wrap: wrap; justify-content: center; width: 100%; max-width: 1000px; margin: 0 auto; position: relative; z-index: 10;">');

// 5. CSS for State Tiles
const stateTilesCss = `
/* Premium State Tiles */
.state-tile {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 32px;
  width: 100%;
  max-width: 440px;
  min-height: 280px;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  color: #fff;
}
.state-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 100% 0%, rgba(255, 106, 0, 0.15), transparent 70%);
  opacity: 0;
  transition: opacity 0.5s;
}
.state-tile:hover {
  transform: translateY(-12px) scale(1.02);
  border-color: rgba(255, 106, 0, 0.4);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
}
.state-tile:hover .state-overlay { opacity: 1; }
.state-tag {
  background: var(--primary);
  color: #fff;
  padding: 6px 12px;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 1px;
  margin-bottom: 24px;
  display: inline-block;
}
.state-tile h2 { font-size: 2.2rem; margin-bottom: 8px; font-weight: 700; }
.state-tile p { opacity: 0.7; font-size: 1.1rem; }
.state-action {
  margin-top: 40px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  color: var(--primary);
  transform: translateX(-10px);
  opacity: 0;
  transition: all 0.4s;
}
.state-tile:hover .state-action {
  transform: translateX(0);
  opacity: 1;
}
`;

if (!html.includes('Premium State Tiles')) {
  html = html.replace('</style>', stateTilesCss + '\n</style>');
}

fs.writeFileSync('index.html', html);
console.log('Footer and Entrada redesign applied!');
