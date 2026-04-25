const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// 1. Encoding Cleanup
html = html.replace(/Paranǭ/g, 'Paraná');
html = html.replace(/Regiǜo/g, 'Região');
html = html.replace(/Conexǜo/g, 'Conexão');
html = html.replace(/estǭvel/g, 'estável');
html = html.replace(/regiǜo/g, 'região');
html = html.replace(/ǜo/g, 'ção');
html = html.replace(/grǭtis/g, 'grátis');
html = html.replace(/Óptica/g, 'Óptica');

// 2. Year Update
html = html.replace(/2025/g, '2026');

// 3. Ultra-Minimalist Footer
const ultraMinimalistFooter = `
<footer class="footer">
  <div class="container" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; padding: 40px 0; border-top: 1px solid rgba(255,255,255,0.05);">
    <div style="display: flex; align-items: center; gap: 20px;">
      <img src="logo.png" alt="Netfly" style="height: 28px; filter: brightness(0) invert(1);">
      <p style="font-size: 0.75rem; opacity: 0.3;">&copy; 2026 Netfly Telecom.</p>
    </div>
    <div style="display: flex; gap: 30px; font-size: 0.8rem;">
      <a href="#" onclick="navigateTo('page-entrada')" style="color: #fff; opacity: 0.5; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.5'; this.style.color='#fff'">Mudar Estado</a>
      <a href="#" style="color: #fff; opacity: 0.5; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.5'; this.style.color='#fff'">Privacidade</a>
      <a href="#" style="color: #fff; opacity: 0.5; transition: 0.3s;" onmouseover="this.style.opacity='1'; this.style.color='var(--primary)'" onmouseout="this.style.opacity='0.5'; this.style.color='#fff'">Contato</a>
    </div>
  </div>
</footer>`;

html = html.replace(/<footer[\s\S]*?<\/footer>/g, ultraMinimalistFooter);

// 4. CSS Cleanup (Remove duplicate or old state-card CSS)
html = html.replace(/\.state-cards\{[\s\S]*?opacity:\.7;position:relative;z-index:1\}/g, '');
html = html.replace(/\.state-card\{[\s\S]*?z-index:1\}/g, '');
html = html.replace(/\.state-card::before\{[\s\S]*?opacity:1\}/g, '');
html = html.replace(/\.state-map\{[\s\S]*?z-index:1\}/g, '');
html = html.replace(/\.state-map svg\{[\s\S]*?100%\}/g, '');
html = html.replace(/\.state-card h3\{[\s\S]*?z-index:1\}/g, '');
html = html.replace(/\.state-card \.city\{[\s\S]*?z-index:1\}/g, '');

fs.writeFileSync('index.html', html);
console.log('Final polish applied!');
