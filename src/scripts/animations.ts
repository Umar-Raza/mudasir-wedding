import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { petals } from './petals';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

const mm = gsap.matchMedia();

// Jin logon ne phone mein "reduce motion" lagaya ho, unke liye koi animation nahi: sab seedha dikhega
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const heroDraw = hero ? gsap.utils.toArray<SVGPathElement>(hero.querySelectorAll('[data-draw]')) : [];
  const heroFade = hero ? hero.querySelectorAll('[data-fade]') : [];
  const heroItems = hero ? hero.querySelectorAll('[data-hero-item]') : [];

  /* ---------- 1. Hero: lifafa khulte hi mehrab draw ho aur Bismillah ubhre ---------- */
  gsap.set(heroDraw, { drawSVG: '50% 50%' });
  const heroWipe = hero ? hero.querySelectorAll('[data-wipe]') : [];
  gsap.set([heroFade, heroItems], { autoAlpha: 0 });
  gsap.set(heroWipe, { clipPath: 'inset(-5% 0% -5% 100%)' });

  const heroTl = gsap
    .timeline({ paused: true })
    .to(heroDraw, { drawSVG: '0% 100%', duration: 2, ease: 'power2.inOut', stagger: 0.25 })
    // Bismillah dayen se bayen, jaise likhi ja rahi ho
    .to(heroWipe, { clipPath: 'inset(-5% 0% -5% 0%)', duration: 1.8, ease: 'power1.inOut' }, '-=1.3')
    .to(heroFade, { autoAlpha: 1, duration: 0.8 }, '-=1.2')
    .fromTo(
      heroItems,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 1, stagger: 0.3 },
      '-=1.4',
    );

  // Agar lifafa skip hua ho (?open) to seedha chala do
  if (!document.documentElement.classList.contains('skip-env')) {
    window.addEventListener(
      'card:reveal',
      () => {
        heroTl.play();
        petals(34);
      },
      { once: true },
    );
  } else {
    heroTl.play();
  }

  /* ---------- 2. Scroll par sections ubharte hain ---------- */
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      duration: 0.9,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  /* ---------- 3. Naam: qalam se likhe jaane jaisa effect ---------- */
  gsap.utils.toArray<HTMLElement>('[data-write]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(-30% 105% -30% -10%)', autoAlpha: 0.2 },
      {
        clipPath: 'inset(-30% -10% -30% -10%)',
        autoAlpha: 1,
        duration: 1.8,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );
  });

  /* ---------- 4. Hero ke bahar ki sunehri lakeerein scroll par draw hon ---------- */
  gsap.utils.toArray<SVGSVGElement>('svg').forEach((svg) => {
    if (hero?.contains(svg)) return;
    const paths = svg.querySelectorAll('[data-draw]');
    if (!paths.length) return;
    gsap.from(paths, {
      drawSVG: 0,
      duration: 1.6,
      ease: 'power2.inOut',
      stagger: 0.08,
      scrollTrigger: { trigger: svg, start: 'top 90%', once: true },
    });
  });

  /* ---------- 5. Jhalar upar se khulti hai ---------- */
  gsap.utils.toArray<SVGSVGElement>('[data-edge]').forEach((edge) => {
    gsap.from(edge, {
      scaleY: 0,
      transformOrigin: 'top',
      duration: 1,
      ease: 'back.out(2.5)',
      scrollTrigger: { trigger: edge, start: 'top 92%', once: true },
    });
  });

  /* ---------- 6. Button beech se dono taraf khulte hain ---------- */
  gsap.utils.toArray<HTMLElement>('[data-unroll]').forEach((btn) => {
    gsap.from(btn, {
      clipPath: 'inset(0 42% 0 42%)',
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'all',
      scrollTrigger: { trigger: btn, start: 'top 92%', once: true },
    });
  });

  /* ---------- 7. Tareekh ginti hui 28 tak ---------- */
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    gsap.from(el, {
      textContent: 1,
      snap: { textContent: 1 },
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // Fonts load hone ke baad positions dobara naapo
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('card:opened', () => ScrollTrigger.refresh(), { once: true });
});
