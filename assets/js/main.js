const WHATS = '5562994407278';

document.getElementById('form-contato').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const assunto = d.get('assunto') || 'uma questão tributária';
  const texto = `Olá, Eduardo! Meu nome é ${d.get('nome')}. Vim pelo site e quero falar sobre ${assunto}.` +
    (d.get('resumo') ? `\n\nResumo: ${d.get('resumo')}` : '');
  window.open(`https://wa.me/${WHATS}?text=${encodeURIComponent(texto)}`, '_blank');
});

const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
const fecharMenu = () => {
  menu.classList.remove('aberto');
  btnMenu.setAttribute('aria-expanded', 'false');
  btnMenu.setAttribute('aria-label', 'Abrir menu');
};
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', String(aberto));
  btnMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) {
    fecharMenu();
    btnMenu.focus();
  }
});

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

/* O botão flutuante sai de cena enquanto o formulário está na tela,
   para nunca cobrir campos nem o botão de enviar. */
const flutuante = document.querySelector('.flutuante');
const formulario = document.getElementById('form-contato');
if (flutuante && formulario && 'IntersectionObserver' in window) {
  new IntersectionObserver(entradas => {
    entradas.forEach(e => flutuante.classList.toggle('oculto-form', e.isIntersecting));
  }, { threshold: 0.12 }).observe(formulario);
}

/* E também fica fora do hero, para não cobrir os selos de confiança. */
if (flutuante) {
  const alternarFlutuante = () => flutuante.classList.toggle('oculto-inicio', scrollY < innerHeight * 0.72);
  addEventListener('scroll', alternarFlutuante, { passive: true });
  alternarFlutuante();
}
