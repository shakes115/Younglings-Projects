<template>
  <section id="portfolio" class="section projects-section" aria-labelledby="projects-heading">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Featured Engineering Work</span>
        <h2 id="projects-heading" class="section-title">Projects</h2>
      </div>

      <!-- Featured flagship case studies -->
      <div v-if="featuredProjects.length" class="featured-list">
        <article
          v-for="project in featuredProjects"
          :key="project.id"
          class="featured-card"
        >
          <div class="featured-gallery">
            <div
              v-if="project.screenshots && project.screenshots.length > 1"
              class="gallery-toolbar"
              role="group"
              :aria-label="`${project.title} screenshot views`"
            >
              <div class="gallery-tabs">
                <button
                  v-for="(shot, idx) in project.screenshots"
                  :id="`shot-tab-${project.id}-${shot.id}`"
                  :key="shot.id"
                  type="button"
                  class="gallery-tab"
                  :class="{ 'gallery-tab--active': getActiveIndex(project.id) === idx }"
                  :aria-pressed="getActiveIndex(project.id) === idx ? 'true' : 'false'"
                  @click="setActiveScreenshot(project.id, idx)"
                >
                  {{ shot.label }}
                </button>
              </div>

              <div class="gallery-arrows">
                <button
                  :id="`shot-prev-${project.id}`"
                  type="button"
                  class="gallery-arrow"
                  aria-label="Previous screenshot"
                  @click="stepScreenshot(project, -1)"
                >
                  <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
                </button>
                <button
                  :id="`shot-next-${project.id}`"
                  type="button"
                  class="gallery-arrow"
                  aria-label="Next screenshot"
                  @click="stepScreenshot(project, 1)"
                >
                  <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>

            <div class="gallery-stage">
              <img
                :src="getActiveScreenshot(project).src"
                :alt="getActiveScreenshot(project).alt"
                class="gallery-img"
              >
            </div>

            <p v-if="getActiveScreenshot(project).caption" class="gallery-caption">
              <span
                v-if="project.screenshots && project.screenshots.length > 1"
                class="gallery-counter"
              >
                {{ getActiveIndex(project.id) + 1 }} / {{ project.screenshots.length }}
              </span>
              <span>{{ getActiveScreenshot(project).caption }}</span>
            </p>
          </div>

          <div class="featured-details">
            <span v-if="project.category" class="project-category">
              {{ project.category }}
            </span>
            <h3 class="featured-title">{{ project.title }}</h3>
            <p class="featured-description">{{ project.description }}</p>

            <ul
              v-if="project.highlights && project.highlights.length"
              class="highlights-list"
              aria-label="Key technical highlights"
            >
              <li
                v-for="(item, idx) in project.highlights"
                :key="`${project.id}-hl-${idx}`"
                class="highlight-item"
              >
                <i class="fa-solid fa-check highlight-icon" aria-hidden="true"></i>
                <span>{{ item }}</span>
              </li>
            </ul>

            <ul
              v-if="project.tags && project.tags.length"
              class="project-tags"
              aria-label="Technologies used"
            >
              <li v-for="tag in project.tags" :key="tag" class="project-tag">
                {{ tag }}
              </li>
            </ul>

            <div class="project-links">
              <a
                v-if="project.liveUrl"
                :id="`project-live-${project.id}`"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
                :aria-label="`Open live demo of ${project.title} in a new tab`"
              >
                <span>Live Demo</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>

              <a
                v-if="project.repoUrl"
                :id="`project-repo-${project.id}`"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                :class="project.liveUrl ? 'btn btn-outline' : 'btn btn-primary'"
                :aria-label="`View ${project.title} repository on GitHub`"
              >
                <i class="fa-brands fa-github" aria-hidden="true"></i>
                <span>View on GitHub</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>

              <a
                v-if="project.ciUrl"
                :id="`project-ci-${project.id}`"
                :href="project.ciUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline"
                :aria-label="`View ${project.title} GitHub Actions CI workflow`"
              >
                <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
                <span>CI Workflow</span>
              </a>
            </div>
          </div>
        </article>
      </div>

      <!-- Optional standard project cards for future additions -->
      <div v-if="standardProjects.length" class="projects-grid">
        <article
          v-for="project in standardProjects"
          :key="project.id"
          class="project-card"
        >
          <div class="project-media">
            <img
              :src="project.image"
              :alt="project.imageAlt"
              class="project-img"
              loading="lazy"
            >
          </div>

          <div class="project-body">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>

            <ul
              v-if="project.tags && project.tags.length"
              class="project-tags"
              aria-label="Technologies used"
            >
              <li v-for="tag in project.tags" :key="tag" class="project-tag">
                {{ tag }}
              </li>
            </ul>

            <div class="project-links">
              <a
                v-if="project.liveUrl"
                :id="`project-live-${project.id}`"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link project-link--primary"
                :aria-label="`Open live demo of ${project.title} in a new tab`"
              >
                <span>Live Demo</span>
                <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              </a>
              <a
                v-if="project.repoUrl"
                :id="`project-repo-${project.id}`"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
                :aria-label="`View source code for ${project.title} on GitHub`"
              >
                <i class="fa-brands fa-github" aria-hidden="true"></i>
                <span>Source</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  props: {
    projects: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      activeScreenshotByProject: {},
    };
  },
  computed: {
    featuredProjects() {
      return this.projects.filter((project) => project.featured);
    },
    standardProjects() {
      return this.projects.filter((project) => !project.featured);
    },
  },
  methods: {
    getActiveIndex(projectId) {
      return this.activeScreenshotByProject[projectId] || 0;
    },
    setActiveScreenshot(projectId, index) {
      this.activeScreenshotByProject = {
        ...this.activeScreenshotByProject,
        [projectId]: index,
      };
    },
    stepScreenshot(project, delta) {
      const total = project.screenshots?.length || 1;
      const current = this.getActiveIndex(project.id);
      const next = (current + delta + total) % total;
      this.setActiveScreenshot(project.id, next);
    },
    getActiveScreenshot(project) {
      if (project.screenshots && project.screenshots.length) {
        const idx = this.getActiveIndex(project.id);
        return project.screenshots[idx] || project.screenshots[0];
      }
      return {
        src: project.image,
        alt: project.imageAlt || project.title,
        caption: '',
      };
    },
  },
};
</script>

<style scoped>
.projects-section .section-header {
  text-align: left;
}

.featured-list {
  display: grid;
  gap: 2.5rem;
}

.featured-card {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 2.5rem;
  padding: 2rem;
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  text-align: left;
  align-items: start;
}

.featured-gallery {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.gallery-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.gallery-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.gallery-tab {
  padding: 0.45rem 0.85rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.gallery-tab:hover {
  color: var(--text-primary);
  border-color: var(--border-accent);
}

.gallery-tab--active {
  background: var(--accent-soft);
  border-color: var(--accent);
  color: var(--accent);
}

.gallery-arrows {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.gallery-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  color: var(--text-secondary);
  font-size: 0.85rem;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.gallery-arrow:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.gallery-stage {
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-md);
  background: #080a09;
  border: 1px solid var(--border-subtle);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 6px;
}

.gallery-caption {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.55;
}

.gallery-counter {
  flex-shrink: 0;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent);
  letter-spacing: 0.04em;
}

.featured-details {
  display: flex;
  flex-direction: column;
}

.project-category {
  display: inline-block;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.45rem;
}

.featured-title {
  font-size: clamp(1.5rem, 2.5vw, 1.95rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--text-primary);
  margin-bottom: 0.85rem;
}

.featured-description {
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.7;
  margin-bottom: 1.35rem;
}

.highlights-list {
  list-style: none;
  display: grid;
  gap: 0.7rem;
  margin-bottom: 1.5rem;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--text-primary);
}

.highlight-icon {
  color: var(--accent);
  font-size: 0.85rem;
  margin-top: 0.32rem;
  flex-shrink: 0;
}

.project-tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.65rem;
}

.project-tag {
  padding: 0.28rem 0.7rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

/* Standard multi-card grid for any future non-featured entries */
.projects-grid {
  margin-top: 2.5rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 2rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
  text-align: left;
  transition: transform 0.25s ease, border-color 0.25s ease, background-color 0.25s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-accent);
  background: var(--bg-surface-hover);
}

.project-media {
  aspect-ratio: 16 / 10;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #080a09;
  border-bottom: 1px solid var(--border-subtle);
  overflow: hidden;
}

.project-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: var(--radius-sm);
}

.project-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
}

.project-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.55rem;
}

.project-description {
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.65;
  margin-bottom: 1.25rem;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.project-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.project-link--primary {
  border-color: var(--border-accent);
  background: var(--accent-soft);
  color: var(--accent);
}

.project-link--primary:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--text-on-accent);
}

@media only screen and (max-width: 960px) {
  .featured-card {
    grid-template-columns: 1fr;
    gap: 1.85rem;
    padding: 1.5rem;
  }
}

@media only screen and (max-width: 540px) {
  .featured-card {
    padding: 1.2rem;
  }

  .project-links {
    flex-direction: column;
  }

  .project-links .btn {
    width: 100%;
  }
}
</style>
