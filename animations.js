if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
    intro.from(".hero .eyebrow, .hero h1, .hero .lede, .hero .actions", {
      y: 12,
      opacity: 0.65,
      duration: 0.45,
      stagger: 0.07,
      clearProps: "opacity,transform",
    });
    intro.from(".hero .portrait", {
      y: 12,
      opacity: 0.65,
      duration: 0.55,
      clearProps: "opacity,transform",
    }, 0.12);

    gsap.utils.toArray(".timeline > li, .card").forEach((item) => {
      gsap.from(item, {
        y: 12,
        opacity: 0.72,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: item,
          start: "top 92%",
          once: true,
        },
      });
    });
  });
}
