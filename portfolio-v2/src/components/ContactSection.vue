<template>
  <section id="contact" class="section contact-section" aria-labelledby="contact-heading">
    <div class="container">
      <div class="section-header contact-header">
        <span class="section-eyebrow">Get In Touch</span>
        <h2 id="contact-heading" class="section-title">Contact Me</h2>
      </div>

      <div class="contact-grid">
        <div class="contact-left">
          <p class="contact-intro">
            Have a question, internship or developer opportunity, or project in mind? Reach out directly or send a message using the form.
          </p>

          <ul class="contact-details">
            <li class="contact-detail-item">
              <a :href="`mailto:${contact.email}`" id="contact-email-link" class="contact-detail-link">
                <span class="contact-icon" aria-hidden="true">
                  <i class="fa-solid fa-paper-plane"></i>
                </span>
                <span>{{ contact.email }}</span>
              </a>
            </li>
            <li class="contact-detail-item">
              <a :href="`tel:${contact.phoneHref}`" id="contact-phone-link" class="contact-detail-link">
                <span class="contact-icon" aria-hidden="true">
                  <i class="fa-solid fa-phone"></i>
                </span>
                <span>{{ contact.phoneDisplay }}</span>
              </a>
            </li>
          </ul>

          <div class="social-links">
            <a
              v-for="social in contact.socials"
              :id="`contact-social-${social.id}`"
              :key="social.id"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-pill"
            >
              <i :class="social.icon" aria-hidden="true"></i>
              <span>{{ social.label }}</span>
            </a>
          </div>

          <div class="cv-action">
            <a
              id="download-cv-btn"
              :href="contact.cvUrl"
              :download="contact.cvDownloadName"
              class="btn btn-outline"
            >
              <i class="fa-solid fa-download" aria-hidden="true"></i>
              <span>Download CV</span>
            </a>
          </div>
        </div>

        <div class="contact-right">
          <form id="contact-form" class="contact-form" @submit.prevent="handleSubmit" novalidate>
            <div class="form-field">
              <label for="contact-name" class="form-label">Your Name</label>
              <input
                id="contact-name"
                v-model.trim="name"
                type="text"
                name="name"
                autocomplete="name"
                placeholder="Enter your name"
                required
                class="form-input"
              >
            </div>

            <div class="form-field">
              <label for="contact-email" class="form-label">Your Email</label>
              <input
                id="contact-email"
                v-model.trim="email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="name@example.com"
                required
                class="form-input"
              >
            </div>

            <div class="form-field">
              <label for="contact-message" class="form-label">Your Message</label>
              <textarea
                id="contact-message"
                v-model.trim="message"
                name="message"
                rows="5"
                placeholder="How can I help you?"
                required
                class="form-input form-textarea"
              ></textarea>
            </div>

            <div class="form-footer">
              <button
                id="contact-submit-btn"
                type="submit"
                class="btn btn-primary submit-btn"
                :disabled="isSubmitting"
              >
                <span>{{ isSubmitting ? 'Sending...' : 'Send Message' }}</span>
                <i
                  :class="isSubmitting ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'"
                  aria-hidden="true"
                ></i>
              </button>

              <p
                v-if="submitMessage"
                id="contact-status-msg"
                class="status-message"
                :class="`status-message--${submitStatus}`"
                role="status"
                aria-live="polite"
              >
                {{ submitMessage }}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { projectFirestore } from '../firebase/config';

const RECAPTCHA_SITE_KEY =
  process.env.VUE_APP_RECAPTCHA_SITE_KEY || '6LeOrG8pAAAAAEMBCWRhTBazsilQD_jbP4CAoJLl';
const RECAPTCHA_SCRIPT_ID = 'google-recaptcha-v3-script';
// HeroTofu forwards each submission to my inbox. The form ID is public by design.
const HEROTOFU_ENDPOINT =
  process.env.VUE_APP_HEROTOFU_ENDPOINT ||
  'https://public.herotofu.com/v1/136cffa0-ca57-11ee-a1c1-7755cb567bfd';

export default {
  name: 'ContactSection',
  props: {
    contact: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      name: '',
      email: '',
      message: '',
      isSubmitting: false,
      submitMessage: '',
      submitStatus: 'idle',
      statusTimerId: null,
    };
  },
  mounted() {
    this.ensureRecaptchaScript();
  },
  beforeUnmount() {
    if (this.statusTimerId) {
      clearTimeout(this.statusTimerId);
    }
  },
  methods: {
    ensureRecaptchaScript() {
      const isLocalhost =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      if (isLocalhost && !process.env.VUE_APP_RECAPTCHA_SITE_KEY) {
        return;
      }
      if (typeof document === 'undefined' || document.getElementById(RECAPTCHA_SCRIPT_ID)) {
        return;
      }
      const script = document.createElement('script');
      script.id = RECAPTCHA_SCRIPT_ID;
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(
        RECAPTCHA_SITE_KEY
      )}`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    },
    isValidEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    },
    async sendEmailNotification(payload) {
      const response = await fetch(HEROTOFU_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error(`HeroTofu responded with HTTP ${response.status}`);
      }
      return response;
    },
    async getRecaptchaToken() {
      const isLocalhost =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

      if (!window.grecaptcha || typeof window.grecaptcha.ready !== 'function') {
        if (isLocalhost) {
          return null;
        }
        throw new Error('reCAPTCHA is not ready yet. Please wait a moment and try again.');
      }

      try {
        return await new Promise((resolve, reject) => {
          window.grecaptcha.ready(() => {
            window.grecaptcha
              .execute(RECAPTCHA_SITE_KEY, { action: 'submit' })
              .then(resolve)
              .catch(reject);
          });
        });
      } catch (err) {
        if (isLocalhost) {
          return null;
        }
        throw err;
      }
    },
    setFeedback(status, message, autoClearMs = 0) {
      if (this.statusTimerId) {
        clearTimeout(this.statusTimerId);
        this.statusTimerId = null;
      }
      this.submitStatus = status;
      this.submitMessage = message;

      if (autoClearMs > 0) {
        this.statusTimerId = setTimeout(() => {
          this.submitMessage = '';
          this.submitStatus = 'idle';
          this.statusTimerId = null;
        }, autoClearMs);
      }
    },
    async handleSubmit() {
      if (!this.name || !this.email || !this.message) {
        this.setFeedback('error', 'Please fill in your name, email, and message.');
        return;
      }

      if (!this.isValidEmail(this.email)) {
        this.setFeedback('error', 'Please enter a valid email address.');
        return;
      }

      this.isSubmitting = true;
      this.setFeedback('idle', '');

      try {
        const recaptchaResponse = await this.getRecaptchaToken();
        const payload = { name: this.name, email: this.email, message: this.message };

        // Save a copy in Firestore and email it via HeroTofu in parallel.
        // The submission counts as sent if at least one channel succeeds.
        const [firestoreResult, emailResult] = await Promise.allSettled([
          addDoc(collection(projectFirestore, 'userMessages'), {
            ...payload,
            recaptchaResponse,
            createdAt: serverTimestamp(),
          }),
          this.sendEmailNotification(payload),
        ]);

        if (firestoreResult.status === 'rejected') {
          console.error('Firestore save failed:', firestoreResult.reason);
        }
        if (emailResult.status === 'rejected') {
          console.error('Email notification failed:', emailResult.reason);
        }
        if (firestoreResult.status === 'rejected' && emailResult.status === 'rejected') {
          throw new Error('All contact channels failed.');
        }

        this.name = '';
        this.email = '';
        this.message = '';
        this.setFeedback('success', 'Message sent! Thank you for reaching out.', 6000);
      } catch (error) {
        console.error('Error submitting contact form:', error);
        this.setFeedback(
          'error',
          'Could not send your message right now. Please try again or email me directly.'
        );
      } finally {
        this.isSubmitting = false;
      }
    },
  },
};
</script>

<style scoped>
.contact-header {
  text-align: left;
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(280px, 40%) 1fr;
  gap: 3.5rem;
  align-items: start;
}

.contact-left {
  text-align: left;
}

.contact-intro {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 1.75rem;
}

.contact-details {
  list-style: none;
  display: grid;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.contact-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  color: var(--text-primary);
  text-decoration: none;
  font-size: 0.98rem;
  font-weight: 500;
  word-break: break-word;
  transition: color 0.2s ease;
}

.contact-detail-link:hover {
  color: var(--accent);
}

.contact-icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  border: 1px solid var(--border-accent);
  color: var(--accent);
  font-size: 1rem;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-bottom: 2rem;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 1.1rem;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.social-pill i {
  color: var(--accent);
  font-size: 1.15rem;
}

.social-pill:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}

.contact-right {
  width: 100%;
}

.contact-form {
  padding: 2rem;
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  text-align: left;
}

.form-field {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  margin-bottom: 0.45rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-input);
  color: var(--text-primary);
  font-size: 0.98rem;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.form-input::placeholder {
  color: var(--text-muted);
}

.form-input:focus {
  outline: none;
  border-color: var(--accent);
  background: #1c221e;
}

.form-textarea {
  resize: vertical;
  min-height: 130px;
}

.form-footer {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.status-message {
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.65rem 0.95rem;
  border-radius: var(--radius-sm);
  width: 100%;
}

.status-message--success {
  background: rgba(0, 255, 94, 0.12);
  border: 1px solid var(--border-accent);
  color: var(--accent);
}

.status-message--error {
  background: rgba(255, 107, 107, 0.12);
  border: 1px solid rgba(255, 107, 107, 0.4);
  color: var(--danger);
}

@media only screen and (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}

@media only screen and (max-width: 540px) {
  .contact-form {
    padding: 1.35rem;
  }

  .submit-btn,
  .cv-action .btn {
    width: 100%;
  }
}
</style>
