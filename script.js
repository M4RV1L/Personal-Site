tsParticles.load("tsparticles", {
  background: { color: { value: "#ffffff" } },
  particles: {
    number: { value: 55, density: { enable: true, area: 500 } },
    color: { value: "#8000ffff" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    links: {
      enable: true,
      distance: 130,
      color: "#c084fc",
      opacity: 0.25,
      width: 3.5
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      straight: true,
      outModes: { default: "bounce" },
      angle: { value: 90, offset: 0 }
    }
  },
  interactivity: {
    detectsOn: "window",
    events: {
      onHover: { enable: true, mode: "grab" },
      onClick: { enable: true, mode: "push" }
    },
    modes: {
      grab: { distance: 170, links: { opacity: 0.8 } }
    }
  }
});

