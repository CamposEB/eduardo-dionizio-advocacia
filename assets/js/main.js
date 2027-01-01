const WHATS = '5562994407278';
const areas = [
  ['Reforma Tributária', 'Empresas e profissionais', 'Entenda o que muda com o IBS e a CBS, o CNPJ técnico e os novos prazos, com orientação prática para a transição.', 'Empresas, autônomos e profissionais que precisam se preparar para as mudanças.'],
  ['Planejamento tributário', 'Previsibilidade fiscal', 'Organização fiscal para pagar o imposto correto, sem excessos, com análise da sua realidade antes de qualquer decisão.', 'Quem quer previsibilidade e segurança na rotina fiscal.'],
  ['Consultoria tributária', 'Análise de casos', 'Análise de dúvidas e situações fiscais concretas, com explicação clara dos caminhos e dos riscos de cada escolha.', 'Quem recebeu uma cobrança, notificação ou precisa decidir com segurança.'],
  ['Autônomos e profissionais liberais', 'Pessoa física', 'Orientação sobre tributação da renda, CNPJ e as novas exigências para quem trabalha por conta própria.', 'Autônomos e profissionais liberais que recebem como pessoa física ou jurídica.']
];
document.getElementById('cards-areas').innerHTML = areas.map((a, i) => `
  <article class="card reveal" style="--i:${i}">
    <svg class="coluna" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 14h48M14 14l4-7h28l4 7M14 50h36M10 57h44M18 22v22M27 22v22M37 22v22M46 22v22"/></g></svg><span class="num">0${i + 1}</span><span class="categoria">${a[1]}</span><h3>${a[0]}</h3><p>${a[2]}</p>
    <p class="para-quem"><strong>Para quem:</strong> ${a[3]}</p>
    <a target="_blank" rel="noopener" href="https://wa.me/${WHATS}?text=${encodeURIComponent('Olá, Eduardo! Vim pelo site e quero falar sobre ' + a[0] + '.')}">Falar sobre ${a[0]} →</a>
  </article>`).join('');

const faq = [
  ['O atendimento é online?', 'Sim. Reuniões por videochamada, envio de documentos digitais e atendimento pelo WhatsApp permitem conduzir o trabalho à distância, em qualquer estado.'],
  ['Você atende fora de Goiás?', 'Sim, o atendimento é para todo o Brasil. Questões tributárias federais e a Reforma Tributária valem para o país inteiro.'],
  ['Como são os honorários?', 'Os honorários são apresentados com transparência na proposta, depois da análise do seu caso, antes de qualquer compromisso.'],
  ['O que eu compartilho fica em sigilo?', 'Sim. Tudo o que você compartilhar está protegido pelo sigilo profissional da advocacia.'],
  ['O que devo levar para a primeira conversa?', 'Se tiver, documentos relacionados à dúvida: notificações, cobranças, declarações ou contratos. Se não tiver, comece contando a situação pelo WhatsApp.']
];
document.getElementById('faq').innerHTML = faq.map((f, i) =>
  `<details class="reveal" style="--i:${i}"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

document.getElementById('form-contato').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Olá, Eduardo! Meu nome é ${d.get('nome')}. Vim pelo site e quero falar sobre ${d.get('assunto')}.` +
    (d.get('resumo') ? `\n\nResumo: ${d.get('resumo')}` : '');
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`, '_blank');
});

const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('aberto')));

document.querySelectorAll('.passos li').forEach((li, i) => li.style.setProperty('--i', i));

const reduzMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const revelaveis = document.querySelectorAll('.reveal');
if (reduzMovimento || !('IntersectionObserver' in window)) {
  revelaveis.forEach(el => el.classList.add('visivel'));
} else {
  const observador = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visivel');
        observador.unobserve(e.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -30px 0px' });
  revelaveis.forEach(el => observador.observe(el));
  const revelarVisiveis = () => revelaveis.forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('visivel');
  });
  addEventListener('scroll', revelarVisiveis, { passive: true });
  addEventListener('load', revelarVisiveis);
  setTimeout(revelarVisiveis, 400);
}

let ultimoY = 0;
const topo = document.getElementById('topo');
addEventListener('scroll', () => {
  const y = scrollY;
  topo.classList.toggle('oculto', y > 160 && y > ultimoY && !menu.classList.contains('aberto'));
  topo.classList.toggle('rolado', y > 24);
  ultimoY = y;
}, { passive: true });


const heroBg = document.querySelector('.hero-bg');
if (heroBg && !reduzMovimento) {
  addEventListener('scroll', () => {
    if (scrollY < innerHeight) heroBg.style.translate = `0 ${scrollY * 0.12}px`;
  }, { passive: true });
}
