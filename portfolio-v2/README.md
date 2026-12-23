# Personal Portfolio v2 — Shaakier Railoun

Updated personal developer portfolio built with **Vue 3**, **Firebase Firestore**, and **Firebase Hosting**.

- **Live Site:** [https://portfolio-v2-a12fd.web.app](https://portfolio-v2-a12fd.web.app)

## Tech Stack

- **Frontend:** Vue 3, Vanilla CSS, Font Awesome 6, Google Fonts (`Poppins`)
- **Backend / Services:** Firebase Firestore (`userMessages` contact submissions) & Google reCAPTCHA v3
- **Hosting:** Firebase Hosting

## Project Structure

- `public/index.html` — HTML shell, metadata, and Google Fonts
- `src/assets/main.css` — Shared design tokens, layout utilities, buttons, and custom scroll progress styles
- `src/data/portfolioData.js` — Centralised portfolio data (navigation, bio, skills, experience, education, projects, contact links)
- `src/components/`
  - `NavBar.vue` — Fixed responsive navigation bar with mobile menu drawer
  - `HeroSection.vue` — Hero introduction and quick calls-to-action
  - `AboutSection.vue` — Bio and accessible interactive tabs (Skills, Experience, Education)
  - `ProjectsSection.vue` — Data-driven project showcase cards
  - `ContactSection.vue` — Direct contact links, CV download, and Firestore contact form
  - `FooterSection.vue` — Page footer
- `src/firebase/config.js` — Modular Firebase v10 Firestore configuration

## Development

```bash
# Install dependencies
npm install

# Run local dev server with hot-reload
npm run serve

# Lint source files
npm run lint

# Build production bundle into dist/
npm run build
```
