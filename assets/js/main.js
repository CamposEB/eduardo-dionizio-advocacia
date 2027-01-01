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
  }, { threshold: 0, rootMargin: '0px 0px 60px 0px' });
  revelaveis.forEach(el => observador.observe(el));
}

/* Um único listener de rolagem, limitado a um quadro por vez:
   nada de ler layout nem alternar classes a cada evento. */
let ultimoY = 0;
let quadroPendente = false;
const topo = document.getElementById('topo');
const aoRolar = () => {
  quadroPendente = false;
  const y = scrollY;
  const ocultar = y > 160 && y > ultimoY && !menu.classList.contains('aberto');
  if (ocultar !== topo.classList.contains('oculto')) topo.classList.toggle('oculto', ocultar);
  const rolado = y > 24;
  if (rolado !== topo.classList.contains('rolado')) topo.classList.toggle('rolado', rolado);
  ultimoY = y;
};
addEventListener('scroll', () => {
  if (!quadroPendente) { quadroPendente = true; requestAnimationFrame(aoRolar); }
}, { passive: true });

/* O botão flutuante sai de cena enquanto o formulário está na tela,
   para nunca cobrir campos nem o botão de enviar. */
const flutuante = document.querySelector('.flutuante');
const formulario = document.getElementById('form-contato');
if (flutuante && formulario && 'IntersectionObserver' in window) {
  new IntersectionObserver(entradas => {
    entradas.forEach(e => flutuante.classList.toggle('oculto-form', e.isIntersecting));
  }, { threshold: 0.12 }).observe(formulario);
}

