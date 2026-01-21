gsap.registerPlugin(ScrollTrigger);

/* HERO */
gsap.from(".hero-left h1", { x: -60, opacity: 0, duration: 1 });
gsap.from(".hero-left p", { x: -60, opacity: 0, delay: 0.3 });
gsap.from(".hero-form", { y: 30, opacity: 0, delay: 0.6 });

gsap.from(".hero-card", {
  scale: 0.7,
  opacity: 0,
  stagger: 0.3,
  delay: 0.8
});

gsap.to(".hero-circle", {
  y: 20,
  repeat: -1,
  yoyo: true,
  duration: 3
});

/* FEATURES */
gsap.from(".features h2, .features .subtitle", {
  y: 40,
  opacity: 0,
  scrollTrigger: {
    trigger: ".features",
    start: "top 80%"
  }
});

gsap.from(".feature-card", {
  y: 80,
  opacity: 0,
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".features",
    start: "top 75%"
  }
});

/* TESTIMONIALS */
gsap.from(".testimonials h2", {
  y: 40,
  opacity: 0,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 80%"
  }
});

gsap.from(".testi-circle", {
  scale: 0,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 75%"
  }
});

gsap.from(".testi-card.left", {
  x: -150,
  opacity: 0,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 70%"
  }
});

gsap.from(".testi-card.right", {
  x: 150,
  opacity: 0,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 70%"
  }
});

gsap.from(".testi-card.bottom", {
  y: 150,
  opacity: 0,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 70%"
  }
});
