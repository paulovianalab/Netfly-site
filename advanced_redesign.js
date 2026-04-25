const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Robust State Selection Redesign (Replacing the whole section content)
const entradaSectionStart = html.indexOf('<section class="entrada-hero">');
const entradaSectionEnd = html.indexOf('</section>', entradaSectionStart) + 10;

const newEntradaContent = `
<section class="entrada-hero">
  <div class="entrada-bg-overlay"></div>
  <img src="logo.png" alt="Netfly Fibra" class="logo-img fade-in">
  <p class="entrada-subtitle fade-in">Conexão ultraveloz e estável para sua casa e empresa.</p>
  <p class="entrada-instruction fade-in">Selecione sua região para ver planos exclusivos:</p>
  
  <div class="state-tiles fade-in d1">
    <div class="state-tile" onclick="navigateTo('page-parana')">
      <div class="tile-blur"></div>
      <div class="tile-content">
        <span class="tile-tag">PR</span>
        <h2>Paraná</h2>
        <p>Pontal do Paraná e Litoral</p>
      </div>
      <div class="tile-action">Acessar Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
    
    <div class="state-tile" onclick="navigateTo('page-sc')">
      <div class="tile-blur"></div>
      <div class="tile-content">
        <span class="tile-tag">SC</span>
        <h2>Santa Catarina</h2>
        <p>Penha e Região</p>
      </div>
      <div class="tile-action">Acessar Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
    </div>
  </div>
</section>`;

if (entradaSectionStart !== -1) {
    html = html.substring(0, entradaSectionStart) + newEntradaContent + html.substring(entradaSectionEnd);
}

// 2. Global Footer Redesign (Minimalist 2026)
const minimalistFooter = `
<footer class="footer">
  <div class="container" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 40px; padding: 60px 0; border-top: 1px solid rgba(255,255,255,0.05);">
    <div>
      <img src="logo.png" alt="Netfly" style="height: 32px; filter: brightness(0) invert(1); margin-bottom: 12px;">
      <p style="font-size: 0.8rem; opacity: 0.4;">&copy; 2026 Netfly Telecom. Conectando você ao futuro.</p>
    </div>
    <div style="display: flex; gap: 40px; font-size: 0.85rem; font-weight: 500;">
      <a href="#" onclick="navigateTo('page-entrada')" style="color: #fff; opacity: 0.7; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.7'; this.style.color='#fff'">Mudar Estado</a>
      <a href="#" style="color: #fff; opacity: 0.7; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.7'; this.style.color='#fff'">Privacidade</a>
      <a href="#" style="color: #fff; opacity: 0.7; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.7'; this.style.color='#fff'">Contato</a>
    </div>
    <div style="display: flex; gap: 12px;">
      <a href="https://www.instagram.com/netfly_fibra/" target="_blank" style="color: #fff; width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary)'; this.style.background='var(--primary)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='transparent'">IG</a>
      <a href="https://www.facebook.com/netflytelecom" target="_blank" style="color: #fff; width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary)'; this.style.background='var(--primary)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='transparent'">FB</a>
    </div>
  </div>
</footer>`;

html = html.replace(/<footer[\s\S]*?<\/footer>/g, minimalistFooter);

// 3. CSS for High-End Selection
const highEndCss = `
/* High-End State Selection */
.entrada-bg-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(255, 106, 0, 0.1), transparent 70%);
  pointer-events: none;
}
.state-tiles {
  display: flex;
  gap: 28px;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 20px;
  z-index: 10;
}
.state-tile {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 36px;
  width: 100%;
  max-width: 400px;
  min-height: 260px;
  padding: 40px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  color: #fff;
}
.tile-blur {
  position: absolute;
  inset: 0;
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  z-index: -1;
}
.state-tile:hover {
  transform: translateY(-15px) scale(1.03);
  background: rgba(255, 255, 255, 0.07);
  border-color: var(--primary);
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
}
.tile-tag {
  background: var(--primary);
  padding: 6px 14px;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 800;
  display: inline-block;
  margin-bottom: 20px;
  letter-spacing: 1px;
}
.state-tile h2 { font-size: 2.2rem; margin-bottom: 10px; }
.state-tile p { opacity: 0.6; font-size: 1.05rem; }
.tile-action {
  margin-top: 30px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: var(--primary);
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.4s;
}
.state-tile:hover .tile-action {
  opacity: 1;
  transform: translateX(0);
}
@media(max-width: 480px) {
  .state-tile { padding: 32px; min-height: 220px; }
  .state-tile h2 { font-size: 1.8rem; }
}
`;

if (!html.includes('High-End State Selection')) {
  html = html.replace('</style>', highEndCss + '\n</style>');
}

// 4. Update all 2025 to 2026
html = html.replace(/2025/g, '2026');

fs.writeFileSync('index.html', html);
console.log('Advanced Redesign Applied!');
