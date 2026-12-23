<template>
  <div class="portfolio-app">
    <a href="#main-content" class="skip-link">Skip to main content</a>

    <div class="scroll-track" aria-hidden="true"></div>
    <div
      class="scroll-progress"
      :style="{ height: `${scrollProgress}%` }"
      aria-hidden="true"
    ></div>

    <NavBar
      :links="navLinks"
      :active-section="activeSection"
      :is-scrolled="isScrolled"
      @navigate="scrollToSection"
    />

    <HeroSection :hero="heroData" @navigate="scrollToSection" />

    <main id="main-content">
      <AboutSection :about="aboutData" />
      <ProjectsSection :projects="projectsData" />
      <ContactSection :contact="contactData" />
    </main>

    <FooterSection :socials="contactData.socials" />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue';
import HeroSection from './components/HeroSection.vue';
import AboutSection from './components/AboutSection.vue';
import ProjectsSection from './components/ProjectsSection.vue';
import ContactSection from './components/ContactSection.vue';
import FooterSection from './components/FooterSection.vue';
import {
  navLinks,
  heroData,
  aboutData,
  projectsData,
  contactData,
} from './data/portfolioData';

export default {
  name: 'App',
  components: {
    NavBar,
    HeroSection,
    AboutSection,
    ProjectsSection,
    ContactSection,
    FooterSection,
  },
  data() {
    return {
      navLinks,
      heroData,
      aboutData,
      projectsData,
      contactData,
      scrollProgress: 0,
      isScrolled: false,
      activeSection: 'header',
    };
  },
  mounted() {
    window.addEventListener('scroll', this.updateScrollMetrics, { passive: true });
    window.addEventListener('resize', this.updateScrollMetrics, { passive: true });
    this.$nextTick(() => {
      this.updateScrollMetrics();
    });
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.updateScrollMetrics);
    window.removeEventListener('resize', this.updateScrollMetrics);
  },
  methods: {
    scrollToSection(sectionId) {
      const sectionElement = document.getElementById(sectionId);
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.activeSection = sectionId;
      }
    },
    updateScrollMetrics() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      this.isScrolled = scrollTop > 20;
      this.scrollProgress =
        maxScroll > 0
          ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100))
          : 0;

      const triggerLine = scrollTop + 140;
      let current = this.navLinks[0]?.id || 'header';

      for (const link of this.navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= triggerLine) {
          current = link.id;
        }
      }

      if (maxScroll > 0 && scrollTop >= maxScroll - 24) {
        current = this.navLinks[this.navLinks.length - 1]?.id || current;
      }

      this.activeSection = current;
    },
  },
};
</script>
