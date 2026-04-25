const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Encoding & Year Fixes
html = html.replace(/PARAN\?/g, 'PARANÁ');
html = html.replace(/"ptica/g, 'Óptica');
html = html.replace(/ǜo/g, 'ção');
html = html.replace(/grǭtis/g, 'grátis');
html = html.replace(/© 2025/g, '© 2026');
html = html.replace(/&copy; 2025/g, '&copy; 2026');
html = html.replace(/&#169; 2025/g, '&#169; 2026');

// 2. Redesign Entrada Cards (State Tiles)
const paranaRegex = /<div class="state-card fade-in d1"[\s\S]*?Parana[\s\S]*?Ver Planos[\s\S]*?<\/div>/;
const newStatePR = `
<div class="state-tile fade-in d1" onclick="navigateTo('page-parana')">
  <div class="state-overlay"></div>
  <div class="state-content">
    <span class="state-tag">PR</span>
    <h2>Paraná</h2>
    <p>Pontal do Paraná e Litoral</p>
  </div>
  <div class="state-action">Explorar Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
</div>`;
html = html.replace(paranaRegex, newStatePR);

const scRegex = /<div class="state-card fade-in d2"[\s\S]*?Santa Catarina[\s\S]*?Ver Planos[\s\S]*?<\/div>/;
const newStateSC = `
<div class="state-tile fade-in d2" onclick="navigateTo('page-sc')">
  <div class="state-overlay"></div>
  <div class="state-content">
    <span class="state-tag">SC</span>
    <h2>Santa Catarina</h2>
    <p>Penha e Região</p>
  </div>
  <div class="state-action">Explorar Planos <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></div>
</div>`;
html = html.replace(scRegex, newStateSC);

// 3. Minimalist Footer (Global)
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
      <a href="https://www.instagram.com/netfly_fibra/" target="_blank" style="color: #fff; width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary)'; this.style.background='var(--primary)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='transparent'">
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.281.11-.705.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/></svg>
      </a>
      <a href="https://www.facebook.com/netflytelecom" target="_blank" style="color: #fff; width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; display: grid; place-items: center; transition: 0.3s;" onmouseover="this.style.borderColor='var(--primary)'; this.style.background='var(--primary)'" onmouseout="this.style.borderColor='rgba(255,255,255,0.1)'; this.style.background='transparent'">
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/></svg>
      </a>
    </div>
  </div>
</footer>`;

html = html.replace(/<footer class="entrada-footer">[\s\S]*?<\/footer>/g, minimalistFooter);
html = html.replace(/<footer class="footer">[\s\S]*?<\/footer>/g, minimalistFooter);

fs.writeFileSync('index.html', html);
console.log('Final Redesign Applied!');
