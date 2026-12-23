<template>
  <section id="about" class="section about-section" aria-labelledby="about-heading">
    <div class="container about-grid">
      <div class="about-media">
        <div class="portrait-frame">
          <img
            :src="about.image"
            :alt="about.imageAlt"
            class="portrait-img"
            loading="lazy"
          >
        </div>
      </div>

      <div class="about-content">
        <span class="section-eyebrow">Background</span>
        <h2 id="about-heading" class="section-title">About Me</h2>
        <p class="about-bio">{{ about.bio }}</p>

        <div class="tab-list" role="tablist" aria-label="Skills, experience, and education">
          <button
            v-for="(tab, index) in about.tabs"
            :id="`about-tab-${tab.id}`"
            :key="tab.id"
            ref="tabButtons"
            type="button"
            role="tab"
            class="tab-button"
            :class="{ 'tab-button--active': activeTab === tab.id }"
            :aria-selected="activeTab === tab.id ? 'true' : 'false'"
            :aria-controls="`about-panel-${tab.id}`"
            :tabindex="activeTab === tab.id ? 0 : -1"
            @click="selectTab(tab.id)"
            @keydown="handleTabKeydown($event, index)"
          >
            {{ tab.label }}
          </button>
        </div>

        <div
          v-for="tab in about.tabs"
          v-show="activeTab === tab.id"
          :id="`about-panel-${tab.id}`"
          :key="`panel-${tab.id}`"
          role="tabpanel"
          :aria-labelledby="`about-tab-${tab.id}`"
          class="tab-panel"
        >
          <ul class="qualification-list">
            <li
              v-for="(item, itemIdx) in tab.items"
              :key="`${tab.id}-${itemIdx}`"
              class="qualification-item"
            >
              <span class="qualification-highlight">{{ item.highlight }}</span>
              <p class="qualification-desc">{{ item.description }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  props: {
    about: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      activeTab: this.about.tabs[0]?.id || 'skills',
    };
  },
  methods: {
    selectTab(tabId) {
      this.activeTab = tabId;
    },
    handleTabKeydown(event, currentIndex) {
      const total = this.about.tabs.length;
      let nextIndex = null;

      if (event.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % total;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = total - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        const nextTab = this.about.tabs[nextIndex];
        this.activeTab = nextTab.id;
        this.$nextTick(() => {
          const buttons = this.$refs.tabButtons;
          if (Array.isArray(buttons) && buttons[nextIndex]) {
            buttons[nextIndex].focus();
          }
        });
      }
    },
  },
};
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: minmax(260px, 36%) 1fr;
  gap: 3.5rem;
  align-items: start;
}

.portrait-frame {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.portrait-img {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.about-content {
  text-align: left;
}

.about-bio {
  margin-top: 1.15rem;
  color: var(--text-secondary);
  font-size: 1.02rem;
  line-height: 1.75;
}

.tab-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
  margin: 2rem 0 1.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.tab-button {
  position: relative;
  padding: 0.5rem 0 0.85rem;
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
}

.tab-button::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 0;
  height: 3px;
  background: var(--accent);
  border-radius: 2px;
  transition: width 0.25s ease;
}

.tab-button:hover {
  color: var(--text-primary);
}

.tab-button--active {
  color: var(--text-primary);
}

.tab-button--active::after {
  width: 100%;
}

.qualification-list {
  list-style: none;
  display: grid;
  gap: 1rem;
}

.qualification-item {
  padding: 1rem 1.2rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.qualification-highlight {
  display: inline-block;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--accent);
  margin-bottom: 0.25rem;
}

.qualification-desc {
  color: var(--text-primary);
  font-size: 0.98rem;
}

@media only screen and (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2.25rem;
  }

  .about-media {
    max-width: 380px;
    width: 100%;
    margin-inline: auto;
  }
}

@media only screen and (max-width: 480px) {
  .tab-list {
    gap: 0.5rem 1.25rem;
  }

  .tab-button {
    font-size: 0.95rem;
  }
}
</style>
