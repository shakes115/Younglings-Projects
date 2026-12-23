<template>
  <header id="header" class="hero">
    <div class="container hero-inner">
      <p class="hero-role">{{ hero.role }}</p>
      <h1 class="hero-title">
        {{ hero.greeting }} <span class="hero-name">{{ hero.name }}</span>
        <span class="hero-location">{{ hero.location }}</span>
      </h1>
      <p class="hero-tagline">{{ hero.tagline }}</p>

      <div class="hero-actions">
        <a
          id="hero-projects-btn"
          href="#portfolio"
          class="btn btn-primary"
          @click.prevent="$emit('navigate', 'portfolio')"
        >
          View Projects
        </a>
        <a
          id="hero-contact-btn"
          href="#contact"
          class="btn btn-outline"
          @click.prevent="$emit('navigate', 'contact')"
        >
          Contact Me
        </a>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'HeroSection',
  props: {
    hero: {
      type: Object,
      required: true,
    },
  },
  emits: ['navigate'],
};
</script>

<style scoped>
.hero {
  min-height: 88vh;
  padding: calc(var(--nav-height) + 4rem) 0 4.5rem;
  display: flex;
  align-items: center;
  background: radial-gradient(
    circle at 80% 25%,
    rgba(0, 255, 94, 0.08) 0%,
    rgba(5, 6, 5, 0) 52%
  );
}

.hero-inner {
  max-width: 820px;
  margin-left: max(1.25rem, calc((100% - var(--container-max)) / 2));
  margin-right: auto;
  text-align: left;
}

.hero-role {
  font-size: clamp(0.95rem, 1.5vw, 1.1rem);
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 1rem;
}

.hero-title {
  font-size: clamp(2.35rem, 5.4vw, 4.1rem);
  font-weight: 700;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.hero-name {
  color: var(--accent);
}

.hero-location {
  display: block;
}

.hero-tagline {
  margin-top: 1.35rem;
  max-width: 58ch;
  font-size: clamp(1rem, 1.6vw, 1.15rem);
  color: var(--text-secondary);
}

.hero-actions {
  margin-top: 2.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

@media only screen and (max-width: 768px) {
  .hero {
    min-height: auto;
    padding: calc(var(--nav-height) + 3rem) 0 3.25rem;
  }

  .hero-inner {
    width: min(100% - 2rem, var(--container-max));
    margin-inline: auto;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-actions .btn {
    width: 100%;
  }
}
</style>
