<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-copy">
        &copy; {{ currentYear }} Shaakier Railoun. Built with Vue 3 &amp; Firebase.
      </p>
      <div class="footer-links">
        <a
          v-for="social in socials"
          :key="social.id"
          :id="`footer-social-${social.id}`"
          :href="social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-social-link"
          :aria-label="`${social.label} (opens in a new tab)`"
        >
          <i :class="social.icon" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'FooterSection',
  props: {
    socials: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    currentYear() {
      return new Date().getFullYear();
    },
  },
};
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  padding: 1.75rem 0;
  margin-top: 2rem;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.footer-copy {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.footer-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 1.05rem;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.footer-social-link:hover {
  color: var(--accent);
  border-color: var(--accent);
}

@media only screen and (max-width: 540px) {
  .footer-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
