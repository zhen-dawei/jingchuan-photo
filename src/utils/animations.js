export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8
    }
  }
};

export const staggerContainer = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export const hoverBounce = {
  scale: 1.05,
  transition: {
    duration: 0.24,
    ease: "easeOut"
  }
};

export const tapScale = {
  scale: 0.95
};