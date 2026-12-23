<template>
  <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled }" aria-label="Primary navigation">
    <div class="container navbar-inner">
      <a
        href="#header"
        id="nav-brand-link"
        class="brand"
        @click.prevent="navigateTo('header')"
      >
        Shaakier<span class="brand-dot">.</span>
      </a>

      <button
        id="mobile-menu-toggle"
        type="button"
        class="menu-toggle"
        :aria-expanded="isMenuOpen ? 'true' : 'false'"
        aria-controls="primary-nav-list"
        :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="toggleMenu"
      >
        <i :class="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
      </button>

      <ul
        id="primary-nav-list"
        class="nav-list"
        :class="{ 'nav-list--open': isMenuOpen }"
      >
        <li v-for="link in links" :key="link.id" class="nav-item">
          <a
            :id="`nav-link-${link.id}`"
            :href="`#${link.id}`"
            class="nav-link"
            :class="{ 'nav-link--active': activeSection === link.id }"
            :aria-current="activeSection === link.id ? 'location' : undefined"
            @click.prevent="navigateTo(link.id)"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'NavBar',
  props: {
    links: {
      type: Array,
      required: true,
    },
    activeSection: {
      type: String,
      default: 'header',
    },
    isScrolled: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['navigate'],
  data() {
    return {
      isMenuOpen: false,
    };
  },
  mounted() {
    window.addEventListener('keydown', this.handleKeydown);
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.handleKeydown);
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen;
    },
    navigateTo(sectionId) {
      this.isMenuOpen = false;
      this.$emit('navigate', sectionId);
    },
    handleKeydown(event) {
      if (event.key === 'Escape' && this.isMenuOpen) {
        this.isMenuOpen = false;
      }
    },
    handleResize() {
      if (window.innerWidth > 768 && this.isMenuOpen) {
        this.isMenuOpen = false;
      }
    },
  },
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--nav-height);
  z-index: 999;
  background: rgba(5, 6, 5, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid transparent;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}

.navbar--scrolled {
  background: rgba(5, 6, 5, 0.96);
  border-bottom-color: var(--border-subtle);
}

.navbar-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  text-decoration: none;
}

.brand-dot {
  color: var(--accent);
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 1.15rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.menu-toggle:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 2rem;
  list-style: none;
}

.nav-link {
  position: relative;
  display: inline-block;
  padding: 0.35rem 0;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.98rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: width 0.25s ease;
}

.nav-link:hover,
.nav-link--active {
  color: var(--text-primary);
}

.nav-link:hover::after,
.nav-link--active::after {
  width: 100%;
}

/* Mobile navigation rules placed after desktop styles so they aren't overridden */
@media only screen and (max-width: 768px) {
  .menu-toggle {
    display: inline-flex;
  }

  .nav-list {
    position: fixed;
    top: var(--nav-height);
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    padding: 1rem 1.25rem 1.5rem;
    background: rgba(10, 12, 11, 0.98);
    border-bottom: 1px solid var(--border-subtle);
    transform: translateY(-120%);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: transform 0.25s ease, opacity 0.2s ease, visibility 0.25s ease;
  }

  .nav-list--open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .nav-link {
    display: block;
    padding: 0.75rem 0.85rem;
    border-radius: var(--radius-sm);
    font-size: 1rem;
  }

  .nav-link::after {
    display: none;
  }

  .nav-link--active,
  .nav-link:hover {
    background: var(--accent-soft);
    color: var(--accent);
  }
}
</style>
