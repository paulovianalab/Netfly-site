const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const newGrid = `<div class="tv-grid">
  <div class="tv-card fade-in d1"><div class="tv-image"><img src="tv_sc.png" alt="Filmes e Series"></div><div class="tv-content"><h4>Filmes e Séries</h4><p>Os melhores lançamentos do cinema direto na sua TV para curtir com a família.</p></div></div>
  <div class="tv-card fade-in d2"><div class="tv-image"><img src="tv_sports.png" alt="Esportes ao Vivo"></div><div class="tv-content"><h4>Esportes ao Vivo</h4><p>Acompanhe todos os lances do futebol, lutas e muito mais em alta definição.</p></div></div>
  <div class="tv-card fade-in d3"><div class="tv-image"><img src="tv_kids.png" alt="Infantil"></div><div class="tv-content"><h4>Programação Infantil</h4><p>Desenhos, animes e programas educativos para garantir a diversão das crianças.</p></div></div>
</div>`;

html = html.replace(/<div class="tv-grid">[\s\S]*?<\/a><\/div>/g, newGrid + '\n<div style="margin-top:36px" class="fade-in d4"><a class="btn btn-primary" href="#">Conhecer pacotes de TV &#8594;</a></div>');

fs.writeFileSync('index.html', html);
console.log('Fixed TV section!');
