const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Update CSS for TV and Diferenciais
const oldCssTvDif = `/* TV */
.tv-section{background:var(--light);padding:100px 0;text-align:center;position:relative}
.tv-grid{display:grid;grid-template-columns:1fr;gap:24px;margin-top:32px;max-width:900px;margin-left:auto;margin-right:auto}
@media(min-width:768px){.tv-grid{grid-template-columns:repeat(3,1fr)}}
.tv-card{background:var(--white);border:1px solid #eee;border-radius:20px;padding:36px 24px;transition:var(--tr)}
.tv-card:hover{transform:translateY(-6px);box-shadow:var(--shadow);border-color:var(--primary)}
.tv-icon{width:64px;height:64px;margin:0 auto 16px;background:rgba(255,106,0,.08);border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:1.8rem}
.tv-card h4{margin-bottom:8px;font-size:1.1rem;color:var(--text)}.tv-card p{font-size:.9rem;color:var(--text-light)}
/* DIFERENCIAIS */
.diferenciais{background:var(--primary);color:#fff;padding:80px 0;text-align:center;position:relative;overflow:hidden}
.diferenciais::before{content:'';position:absolute;top:-100px;right:-100px;width:400px;height:400px;background:rgba(255,255,255,.06);border-radius:50%}
.dif-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;max-width:900px;margin:0 auto;position:relative;z-index:1}
@media(min-width:768px){.dif-grid{grid-template-columns:repeat(4,1fr)}}
.dif-item{display:flex;flex-direction:column;align-items:center;gap:14px}
.dif-icon{width:68px;height:68px;background:rgba(255,255,255,.18);border-radius:20px;display:flex;align-items:center;justify-content:center;font-size:1.6rem;transition:var(--tr)}
.dif-item:hover .dif-icon{transform:translateY(-4px);background:rgba(255,255,255,.25)}
.dif-item h4{font-size:.9rem;font-weight:500}`;

const newCssTvDif = `/* TV PREMIUM */
.tv-section { background: var(--white); padding: 120px 0; text-align: center; }
.tv-grid { display: grid; grid-template-columns: 1fr; gap: 32px; max-width: 1200px; margin: 60px auto 0; }
@media(min-width: 768px) { .tv-grid { grid-template-columns: repeat(3, 1fr); } }
.tv-card { background: var(--light); border: 1px solid rgba(0,0,0,0.03); border-radius: 32px; overflow: hidden; text-align: left; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); display: flex; flex-direction: column; }
.tv-card:hover { transform: translateY(-8px); box-shadow: 0 24px 48px rgba(0,0,0,0.06); }
.tv-image { width: 100%; aspect-ratio: 16/10; overflow: hidden; }
.tv-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.tv-card:hover .tv-image img { transform: scale(1.05); }
.tv-content { padding: 32px; }
.tv-content h4 { font-size: 1.4rem; letter-spacing: -0.02em; margin-bottom: 8px; color: var(--text); }
.tv-content p { color: var(--text-light); font-size: 1.05rem; line-height: 1.6; }

/* DIFERENCIAIS PREMIUM */
.diferenciais { background: var(--secondary); color: #fff; padding: 140px 0; text-align: center; position: relative; overflow: hidden; }
.diferenciais::before { content: ''; position: absolute; top: -200px; left: 50%; transform: translateX(-50%); width: 800px; height: 800px; background: radial-gradient(circle, rgba(255,106,0,0.1) 0%, transparent 70%); border-radius: 50%; pointer-events: none; }
.dif-grid { display: grid; grid-template-columns: 1fr; gap: 24px; max-width: 1200px; margin: 80px auto 0; position: relative; z-index: 1; }
@media(min-width: 768px) { .dif-grid { grid-template-columns: repeat(2, 1fr); } }
@media(min-width: 1024px) { .dif-grid { grid-template-columns: repeat(4, 1fr); } }
.dif-item { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-radius: 28px; padding: 48px 32px; display: flex; flex-direction: column; align-items: flex-start; text-align: left; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); gap: 24px; }
.dif-item:hover { background: rgba(255,255,255,0.04); border-color: rgba(255,106,0,0.3); transform: translateY(-8px); }
.dif-icon { width: 64px; height: 64px; background: linear-gradient(135deg, var(--primary) 0%, #ff8c3a 100%); border-radius: 20px; display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 32px rgba(255,106,0,0.25); transition: transform 0.4s ease; }
.dif-item:hover .dif-icon { transform: scale(1.1); }
.dif-icon svg { width: 32px; height: 32px; color: #fff; stroke-width: 2.5; }
.dif-item h4 { font-size: 1.25rem; letter-spacing: -0.02em; font-weight: 600; line-height: 1.4; color: #fff; }`;

html = html.replace(oldCssTvDif, newCssTvDif);

// Update HTML for Diferenciais - remove style="color:#fff" since it's already in CSS
html = html.replace(/<h2 class="section-title fade-in" style="color:#fff">Ser Netfly tem <span style="color:#fff">vantagens unicas\.<\/span><\/h2>/g, '<h2 class="section-title fade-in" style="color:#fff">Ser Netfly tem <span style="color:var(--primary)">vantagens unicas.</span></h2>');
html = html.replace(/<p class="section-sub fade-in d1" style="color:rgba\(255,255,255,\.7\);margin-left:auto;margin-right:auto">Mais do que internet, uma experiencia completa\.<\/p>/g, '<p class="section-sub fade-in d1" style="color:rgba(255,255,255,.7);margin-left:auto;margin-right:auto">Mais do que internet, uma experiencia completa.</p>');

// Add modern Phosphor/Feather-like icons for Diferenciais
const iconWifi = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/></svg>`;
const iconZap = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;
const iconHeadphones = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>`;
const iconShield = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`;

html = html.replace(/<div class="dif-item fade-in d1"><div class="dif-icon">.*?<\/div><h4>Roteador e instalacao sem custo<\/h4><\/div>/g, 
  `<div class="dif-item fade-in d1"><div class="dif-icon">${iconWifi}</div><h4>Roteador e<br>instalação grátis</h4></div>`);
html = html.replace(/<div class="dif-item fade-in d2"><div class="dif-icon">.*?<\/div><h4>Conexao 100% fibra optica<\/h4><\/div>/g, 
  `<div class="dif-item fade-in d2"><div class="dif-icon">${iconZap}</div><h4>Conexão 100%<br>Fibra Óptica</h4></div>`);
html = html.replace(/<div class="dif-item fade-in d3"><div class="dif-icon">.*?<\/div><h4>Suporte 24 horas, 7 dias<\/h4><\/div>/g, 
  `<div class="dif-item fade-in d3"><div class="dif-icon">${iconHeadphones}</div><h4>Suporte local<br>24h / 7 dias</h4></div>`);
html = html.replace(/<div class="dif-item fade-in d4"><div class="dif-icon">.*?<\/div><h4>Estabilidade e seguranca<\/h4><\/div>/g, 
  `<div class="dif-item fade-in d4"><div class="dif-icon">${iconShield}</div><h4>Estabilidade e<br>Máxima Segurança</h4></div>`);

// Update TV HTML
const oldTvHtml1 = `<div class="tv-card fade-in d1"><div class="tv-icon" style="overflow:hidden;padding:0;"><img src="tv_sc.png" alt="TV" style="width:100%;height:100%;object-fit:cover;border-radius:12px;"></div><h4>Filmes e Series</h4><p>Os melhores lancamentos do cinema direto na sua TV.</p></div>`;
const oldTvHtml2 = `<div class="tv-card fade-in d2"><div class="tv-icon" style="overflow:hidden;padding:0;"><img src="tv_sc.png" alt="TV" style="width:100%;height:100%;object-fit:cover;border-radius:12px;"></div><h4>Esportes ao Vivo</h4><p>Futebol, MMA e muito mais em alta definicao.</p></div>`;
const oldTvHtml3 = `<div class="tv-card fade-in d3"><div class="tv-icon" style="overflow:hidden;padding:0;"><img src="tv_sc.png" alt="TV" style="width:100%;height:100%;object-fit:cover;border-radius:12px;"></div><h4>Infantil</h4><p>Desenhos e programas educativos para toda a familia.</p></div>`;

const newTvHtml1 = `<div class="tv-card fade-in d1"><div class="tv-image"><img src="tv_sc.png" alt="Filmes e Séries"></div><div class="tv-content"><h4>Filmes e Séries</h4><p>Os melhores lançamentos do cinema direto na sua TV para curtir com a família.</p></div></div>`;
const newTvHtml2 = `<div class="tv-card fade-in d2"><div class="tv-image"><img src="tv_sports.png" alt="Esportes ao Vivo"></div><div class="tv-content"><h4>Esportes ao Vivo</h4><p>Acompanhe todos os lances do futebol, lutas e muito mais em alta definição.</p></div></div>`;
const newTvHtml3 = `<div class="tv-card fade-in d3"><div class="tv-image"><img src="tv_kids.png" alt="Infantil"></div><div class="tv-content"><h4>Programação Infantil</h4><p>Desenhos, animes e programas educativos para garantir a diversão das crianças.</p></div></div>`;

html = html.replace(new RegExp(oldTvHtml1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newTvHtml1);
html = html.replace(new RegExp(oldTvHtml2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newTvHtml2);
html = html.replace(new RegExp(oldTvHtml3.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newTvHtml3);

// Since my regex approach for TV icons might fail if there's a slight change, I'll do a fallback:
html = html.replace(/<div class="tv-card fade-in d1">.*?<\/div>/g, newTvHtml1);
html = html.replace(/<div class="tv-card fade-in d2">.*?<\/div>/g, newTvHtml2);
html = html.replace(/<div class="tv-card fade-in d3">.*?<\/div>/g, newTvHtml3);

fs.writeFileSync('index.html', html);
console.log('Successfully upgraded layout!');
