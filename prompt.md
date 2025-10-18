/* ========== GLOBAL STYLES ========== */

html {
  scroll-behavior: smooth;
  font-size: 100%;
}

body {
  font-family: var(--font-family-primary);
  line-height: var(--line-height-base);
  font-weight: var(--font-weight-body, 400);
  background-color: var(--color-bg);
  color: var(--color-text);
  font-size: var(--text-base);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

section {
  padding: var(--space-2xl) var(--space-lg);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-md);
}

h1, h2, h3, h4, h5, h6 {
  color: var(--color-heading, var(--color-text));
  line-height: 1.2;
  font-weight: var(--font-weight-heading, 600);
  margin-bottom: var(--space-md);
}

p {
  margin-bottom: var(--space-md);
}

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover {
  color: var(--color-secondary);
}

ul, ol {
  list-style: none;
  padding: 0;
  margin: 0;
}

img {
  border-radius: var(--radius-md);
  max-width: 100%;
  height: auto;
}

button {
  cursor: pointer;
  border: none;
  background: none;
  transition: var(--transition);
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

input, textarea, select {
  font-family: inherit;
  font-size: inherit;
  border: 1px solid var(--color-border, #ddd);
  border-radius: var(--radius-sm);
  padding: var(--space-sm);
  transition: border-color 0.3s ease;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: var(--color-primary);
}

.text-center { text-align: center; }
.hidden { display: none !important; }
/* ========== RESET CSS ========== */

/* Box sizing and margin reset */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Root elements */
html,
body {
  height: 100%;
  scroll-behavior: smooth;
}

/* Base body setup */
body {
  font-family: var(--font-body, "Inter", sans-serif);
  color: var(--color-text, #1a1a1a);
  background-color: var(--color-bg, #ffffff);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* Media elements */
img,
picture,
video,
canvas,
svg {
  display: block;
  max-width: 100%;
}

/* Form elements */
input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  outline: none;
}

/* Remove default focus outlines but allow accessible focus later */
:focus {
  outline: none;
}

/* Anchor tags */
a {
  color: inherit;
  text-decoration: none;
}

/* Lists */
ul,
ol {
  list-style: none;
}

/* Tables */
table {
  border-collapse: collapse;
  border-spacing: 0;
}

/* Strong and emphasis tags */
strong {
  font-weight: 600;
}

em {
  font-style: italic;
}

/* Buttons */
button {
  cursor: pointer;
  background: none;
  border: none;
}

/* Disable animations for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
/* ========== TYPOGRAPHY ========== */

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.2;
  margin-bottom: var(--space-md);
}

h1 { font-size: var(--text-5xl); }
h2 { font-size: var(--text-4xl); }
h3 { font-size: var(--text-3xl); }
h4 { font-size: var(--text-2xl); }
h5 { font-size: var(--text-xl); }
h6 { font-size: var(--text-lg); }

p {
  font-size: var(--text-base);
  margin-bottom: var(--space-md);
  color: var(--color-muted);
}

strong {
  font-weight: 600;
}

small {
  font-size: var(--text-sm);
  color: var(--color-muted);
}
/* ========== VARIABLES ========== */

:root {
  /* Colors */
  --color-primary: #7c3aed;
  --color-secondary: #9333ea;
  --color-accent: #5b21b6;
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-muted: #666666;
  --color-border: #e5e7eb;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #3b82f6;

  /* Fonts */
  --font-body: "Inter", sans-serif;
  --font-heading: "Poppins", sans-serif;

  /* Font Sizes */
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 32px;
  --text-4xl: 40px;
  --text-5xl: 56px;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 40px;
  --space-2xl: 64px;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 50%;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 30px -5px rgba(0, 0, 0, 0.2);

  /* Transitions */
  --transition: all 0.3s ease;
}
/* ========== VARIABLES ========== */

:root {
  /* Colors */
  --color-primary: #7c3aed;
  --color-secondary: #9333ea;
  --color-accent: #5b21b6;
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  --color-muted: #666666;
  --color-border: #e5e7eb;
  --color-success: #10b981;
  --color-error: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #3b82f6;

  /* Fonts */
  --font-body: "Inter", sans-serif;
  --font-heading: "Poppins", sans-serif;

  /* Font Sizes */
  --text-xs: 12px;
  --text-sm: 14px;
  --text-base: 16px;
  --text-lg: 18px;
  --text-xl: 20px;
  --text-2xl: 24px;
  --text-3xl: 32px;
  --text-4xl: 40px;
  --text-5xl: 56px;

  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 40px;
  --space-2xl: 64px;

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 50%;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 30px -5px rgba(0, 0, 0, 0.2);

  /* Transitions */
  --transition: all 0.3s ease;
}
/* ========== CARD COMPONENT ========== */

.card {
  background-color: var(--color-bg, #fff);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  padding: var(--space-lg);
  transition: var(--transition);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

/* === Image === */
.card img {
  width: 100%;
  height: auto;
  border-radius: var(--radius-md);
  margin-bottom: var(--space-md);
  object-fit: cover;
}

/* === Content === */
.card-content {
  flex: 1;
}

.card h3 {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  margin-bottom: var(--space-xs);
  color: var(--color-text);
}

.card p {
  font-size: var(--text-base);
  color: var(--color-muted);
  margin-bottom: var(--space-md);
  line-height: 1.5;
}

/* === Footer / Actions === */
.card-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

/* === Variants === */
.card--outlined {
  box-shadow: none;
  border: 1px solid var(--color-border);
}

.card--hoverable:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}

/* === Media Support === */
@media (max-width: 768px) {
  .card {
    padding: var(--space-md);
  }
}
/* ========== FORM COMPONENT ========== */

/* === Form Wrapper === */
form {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  width: 100%;
  max-width: 600px;
}

/* === Form Group === */
.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

/* === Labels === */
label {
  font-weight: 500;
  color: var(--color-text);
  font-size: var(--text-sm);
  margin-bottom: var(--space-xs);
}

/* === Inputs, Textareas, Selects === */
input,
textarea,
select {
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: var(--text-base);
  transition: var(--transition);
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  width: 100%;
  resize: vertical;
}

input:focus,
textarea:focus,
select:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
}

/* === Placeholder === */
::placeholder {
  color: var(--color-muted);
  opacity: 0.8;
}

/* === Checkbox and Radio === */
input[type="checkbox"],
input[type="radio"] {
  width: auto;
  accent-color: var(--color-primary);
  cursor: pointer;
}

/* === Validation States === */
input.error,
textarea.error,
select.error {
  border-color: var(--color-error);
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.15);
}

input.success,
textarea.success,
select.success {
  border-color: var(--color-success);
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.15);
}

/* === Disabled State === */
input:disabled,
textarea:disabled,
select:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background-color: #f9fafb;
}

/* === Responsive Forms === */
@media (max-width: 768px) {
  form {
    gap: var(--space-sm);
  }
}
/* ========== HERO SECTION ========== */

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  padding: var(--space-2xl) var(--space-lg);
  background-color: #fafafa;
}

.hero-content {
  flex: 1;
}

.hero-content h1 {
  font-size: var(--text-5xl);
  color: var(--color-text);
  margin-bottom: var(--space-md);
}

.hero-content p {
  font-size: var(--text-lg);
  color: var(--color-muted);
  margin-bottom: var(--space-lg);
  max-width: 500px;
}

.hero-content .btn {
  font-size: var(--text-base);
}

.hero-img {
  flex: 1;
}

.hero-img img {
  width: 100%;
  border-radius: var(--radius-md);
}

@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }
  .hero-content {
    order: 2;
  }
  .hero-img {
    order: 1;
  }
}
/* ========== MODAL COMPONENT ========== */

.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: none;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  z-index: 2000;
}

.modal.active {
  display: flex;
}

.modal-content {
  background-color: #fff;
  padding: var(--space-xl);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  max-width: 500px;
  width: 90%;
  animation: scaleUp 0.3s ease forwards;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-md);
}

.modal-close {
  font-size: var(--text-xl);
  cursor: pointer;
  color: var(--color-muted);
  transition: var(--transition);
}

.modal-close:hover {
  color: var(--color-primary);
}


@keyframes scaleUp {
  0% {
    transform: scale(0.9);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
/* ========== NAV COMPONENT ========== */

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: var(--color-bg);
  padding: var(--space-md) var(--space-lg);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(8px);
  background-color: rgba(255, 255, 255, 0.85);
}

.navbar-logo img {
  height: 40px;
  width: auto;
  display: block;
}

.navbar-links {
  display: flex;
  gap: var(--space-md);
  align-items: center;
  transition: all 0.3s ease;
}

.navbar-links a {
  font-weight: 500;
  color: var(--color-text);
  transition: var(--transition);
  position: relative;
}

/* Underline hover effect */
.navbar-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0%;
  height: 2px;
  background-color: var(--color-primary);
  transition: width 0.3s ease;
}

.navbar-links a:hover {
  color: var(--color-primary);
}

.navbar-links a:hover::after {
  width: 100%;
}

/* Toggle Button (for mobile) */
.navbar-toggle {
  display: none;
  cursor: pointer;
  font-size: var(--text-2xl);
  color: var(--color-text);
  transition: var(--transition);
}

.navbar-toggle:hover {
  color: var(--color-primary);
}

/* ========== MOBILE NAVIGATION ========== */
@media (max-width: 768px) {
  .navbar-links {
    position: absolute;
    top: 100%;
    right: 0;
    width: 100%;
    flex-direction: column;
    background-color: var(--color-bg);
    box-shadow: var(--shadow-md);
    padding: var(--space-md);
    display: none;
    transform-origin: top;
  }

  .navbar-links.active {
    display: flex;
    animation: dropdown 0.3s ease forwards;
  }

  .navbar-toggle {
    display: block;
  }
}

/* ========== ANIMATIONS ========== */
@keyframes dropdown {
  0% {
    opacity: 0;
    transform: scaleY(0.9);
  }
  100% {
    opacity: 1;
    transform: scaleY(1);
  }
}
/* ========== CONTAINER SYSTEM ========== */

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}

.container-sm {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 var(--space-md);
}

.container-fluid {
  width: 100%;
  padding: 0 var(--space-lg);
}

/* Make sure padding adjusts nicely on small screens */
@media (max-width: 768px) {
  .container,
  .container-sm,
  .container-fluid {
    padding: 0 var(--space-md);
  }
}
/* ========== FOOTER LAYOUT ========== */

footer {
  background-color: var(--color-bg);
  border-top: 1px solid var(--color-border);
  padding: var(--space-xl) 0;
}

.footer-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-md);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-lg);
}

.footer-column h4 {
  font-size: var(--text-lg);
  margin-bottom: var(--space-sm);
  color: var(--color-text);
}

.footer-column ul li a {
  color: var(--color-muted);
  font-size: var(--text-sm);
  display: inline-block;
  margin-bottom: var(--space-xs);
  transition: var(--transition);
}

.footer-column ul li a:hover {
  color: var(--color-primary);
}
/* ========== HEADER LAYOUT ========== */

header {
  width: 100%;
  background-color: var(--color-bg);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}

.header-logo img {
  height: 40px;
  width: auto;
}

.nav-links {
  display: flex;
  gap: var(--space-md);
}

.nav-links a {
  font-size: var(--text-sm);
  color: var(--color-text);
  font-weight: 500;
  position: relative;
  transition: var(--transition);
}

.nav-links a:hover {
  color: var(--color-primary);
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 2px;
  background-color: var(--color-primary);
  transition: var(--transition);
}

.nav-links a:hover::after {
  width: 100%;
}
/* ========== RESPONSIVE BREAKPOINTS ========== */

/* Mobile First Design */

/* ===== Small Mobile (max 480px) ===== */
@media (max-width: 480px) {
  .header-wrapper {
    flex-direction: column;
    height: auto;
    padding: var(--space-md);
  }

  .nav-links {
    flex-direction: column;
    gap: var(--space-sm);
    align-items: center;
  }

  .section-heading h2 {
    font-size: var(--text-2xl);
  }

  .container {
    padding: 0 var(--space-md);
  }
}

/* ===== Tablet (max 768px) ===== */
@media (max-width: 768px) {
  .header-wrapper {
    padding: 0 var(--space-md);
  }

  .section-heading h2 {
    font-size: var(--text-2xl);
  }

  .footer-wrapper {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}

/* ===== Laptop (max 1024px) ===== */
@media (max-width: 1024px) {
  .header-wrapper {
    padding: 0 var(--space-lg);
  }

  .section {
    padding: var(--space-xl) 0;
  }
}

/* ===== Large Screen ===== */
@media (min-width: 1440px) {
  .container {
    max-width: 1340px;
  }
}
/* ========== SECTIONS LAYOUT ========== */

.section {
  padding: var(--space-2xl) 0;
}

.section-heading {
  text-align: center;
  margin-bottom: var(--space-xl);
}

.section-heading h2 {
  font-size: var(--text-3xl);
  color: var(--color-text);
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.section-heading p {
  font-size: var(--text-base);
  color: var(--color-muted);
  max-width: 600px;
  margin: 0 auto;
}

.section-dark {
  background-color: #f9fafb;
}
[data-theme="dark"] {
  --color-bg: #111827;
  --color-bg-alt: #1f2937;
  --color-text: #f9fafb;
  --color-text-muted: #9ca3af;
  --color-primary: #6366f1;
  --color-secondary: #a855f7;
  --color-border: #374151;
  --color-card-bg: #1f2937;
  --color-accent: #3b82f6;

  --shadow-sm: 0 1px 3px rgba(255, 255, 255, 0.05);
  --shadow-md: 0 4px 6px rgba(255, 255, 255, 0.05);
  --shadow-lg: 0 10px 15px rgba(255, 255, 255, 0.08);
}
:root {
  /* -----------------------------------
     🩶 Border Radii (Consistent Curves)
  ----------------------------------- */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px; /* Perfectly round */

  /* -----------------------------------
     📏 Border Styles
  ----------------------------------- */
  --border-thin: 1px solid var(--color-border);
  --border-medium: 2px solid var(--color-border);
  --border-thick: 3px solid var(--color-border);

  /* -----------------------------------
     🌑 Shadow Depths (Material Design Style)
  ----------------------------------- */
  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.15);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.2);
  --shadow-2xl: 0 25px 50px rgba(0, 0, 0, 0.25);

  /* -----------------------------------
     🌈 Light Glow / Accent Shadows
  ----------------------------------- */
  --shadow-glow-primary: 0 0 20px rgba(79, 70, 229, 0.4);
  --shadow-glow-accent: 0 0 25px rgba(147, 51, 234, 0.4);
  --shadow-glow-success: 0 0 25px rgba(16, 185, 129, 0.35);
  --shadow-glow-error: 0 0 25px rgba(239, 68, 68, 0.4);

  /* -----------------------------------
     🧊 Surface Elevation Backgrounds
  ----------------------------------- */
  --surface-0: var(--color-bg);
  --surface-1: var(--color-card-bg);
  --surface-2: var(--neutral-100);
  --surface-3: var(--neutral-200);
  --surface-4: var(--neutral-300);

  /* -----------------------------------
     🧩 Z-Index System (Layer Hierarchy)
  ----------------------------------- */
  --z-low: 10;
  --z-mid: 50;
  --z-high: 100;
  --z-overlay: 500;
  --z-modal: 1000;
  --z-tooltip: 2000;
}
:root {
  /* Light Theme Colors */
  --color-bg: #ffffff;
  --color-bg-alt: #f9fafb;
  --color-text: #1f2937;
  --color-text-muted: #6b7280;
  --color-primary: #4f46e5;
  --color-secondary: #9333ea;
  --color-border: #e5e7eb;
  --color-card-bg: #ffffff;
  --color-accent: #2563eb;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.15);
}
[data-theme="modern"] {
  --color-bg: linear-gradient(135deg, #4f46e5 0%, #9333ea 100%);
  --color-card-bg: rgba(255, 255, 255, 0.1);
  --color-text: #ffffff;
  --color-accent: #f472b6;
  --glass-bg: rgba(255, 255, 255, 0.15);
  --glass-border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(16px);
}
:root {
  /* -----------------------------------
     ⚙️ Transition Durations
     (Keep short for snappy UI)
  ----------------------------------- */
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --duration-extra-slow: 800ms;

  /* -----------------------------------
     🧭 Easing Curves (Material Design)
  ----------------------------------- */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);

  /* -----------------------------------
     💨 Motion Transforms
  ----------------------------------- */
  --motion-scale-sm: scale(0.98);
  --motion-scale-md: scale(1.05);
  --motion-scale-lg: scale(1.1);
  --motion-lift-sm: translateY(-2px);
  --motion-lift-md: translateY(-4px);
  --motion-lift-lg: translateY(-6px);

  /* -----------------------------------
     🌀 Default Animation Durations
  ----------------------------------- */
  --fade-duration: 0.3s;
  --slide-duration: 0.4s;
  --zoom-duration: 0.5s;
  --spin-duration: 1s;
}


/* Fade In */
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide Up */
@keyframes slide-up {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Zoom In */
@keyframes zoom-in {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

/* Rotate Spin */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
:root {
  /* -------------------------------
     🎯 Brand Identity Colors
  -------------------------------- */
  --brand-primary: #4f46e5; /* Deep Indigo */
  --brand-secondary: #9333ea; /* Purple Accent */
  --brand-accent: #f59e0b; /* Amber Glow */
  --brand-success: #10b981; /* Green */
  --brand-error: #ef4444; /* Red */
  --brand-warning: #fbbf24; /* Yellow */
  --brand-info: #3b82f6; /* Blue */

  /* -------------------------------
     🩶 Neutral Palette
  -------------------------------- */
  --neutral-50: #f9fafb;
  --neutral-100: #f3f4f6;
  --neutral-200: #e5e7eb;
  --neutral-300: #d1d5db;
  --neutral-400: #9ca3af;
  --neutral-500: #6b7280;
  --neutral-600: #4b5563;
  --neutral-700: #374151;
  --neutral-800: #1f2937;
  --neutral-900: #111827;

  /* -------------------------------
     🖌 Gradients
  -------------------------------- */
  --gradient-primary: linear-gradient(135deg, var(--brand-primary) 0%, var(--brand-secondary) 100%);
  --gradient-accent: linear-gradient(135deg, var(--brand-accent) 0%, var(--brand-secondary) 100%);
  --gradient-surface: linear-gradient(145deg, #ffffff 0%, #f3f4f6 100%);

  /* -------------------------------
     🧊 Glassmorphism Utilities
  -------------------------------- */
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: 1px solid rgba(255, 255, 255, 0.2);
  --glass-blur: blur(16px);
}
:root {
  /* -----------------------------------
     📦 Container Widths (Industry Standard)
  ----------------------------------- */
  --container-xs: 540px;
  --container-sm: 720px;
  --container-md: 960px;
  --container-lg: 1140px;
  --container-xl: 1320px;
  --container-xxl: 1440px;

  /* -----------------------------------
     📐 Section Paddings (Vertical)
  ----------------------------------- */
  --section-padding-xs: 2rem;   /* 32px */
  --section-padding-sm: 3rem;   /* 48px */
  --section-padding-md: 4rem;   /* 64px */
  --section-padding-lg: 6rem;   /* 96px */
  --section-padding-xl: 8rem;   /* 128px */

  /* -----------------------------------
     🧱 Spacing Scale (Like Tailwind)
  ----------------------------------- */
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-5: 1.25rem; /* 20px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-10: 2.5rem; /* 40px */
  --space-12: 3rem;   /* 48px */
  --space-16: 4rem;   /* 64px */
  --space-20: 5rem;   /* 80px */
  --space-24: 6rem;   /* 96px */

  /* -----------------------------------
     🧭 Gutters (Between Columns)
  ----------------------------------- */
  --gutter-xs: 8px;
  --gutter-sm: 16px;
  --gutter-md: 24px;
  --gutter-lg: 32px;

  /* -----------------------------------
     🧩 Responsive Scaling
  ----------------------------------- */
  @media (min-width: 768px) {
    :root {
      --section-padding-md: 6rem;
      --section-padding-lg: 8rem;
      --section-padding-xl: 10rem;
    }
  }
}
/* =========================================================
   🎨 THEME SWITCHER STYLES
   Description: Handles toggle UI for switching between themes
   Author: Usama Bashir (Royal Code)
   ========================================================= */

.theme-toggle {
  position: fixed;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--surface);
  color: var(--text);
  padding: 0.6rem 1rem;
  border-radius: 999px;
  box-shadow: var(--shadow-md);
  cursor: pointer;
  transition: background 0.3s, color 0.3s;
  font-size: 0.9rem;
  user-select: none;
}

.theme-toggle:hover {
  background: var(--surface-hover);
}

.theme-toggle svg {
  width: 18px;
  height: 18px;
}

/* Theme name label */
.theme-label {
  font-weight: 500;
  text-transform: capitalize;
}
/* Light Theme */
:root[data-theme="light"] {
  --bg: #ffffff;
  --text: #111;
  --surface: #f9f9f9;
  --surface-hover: #f1f1f1;
  --primary: #2563eb;
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Dark Theme */
:root[data-theme="dark"] {
  --bg: #111;
  --text: #f5f5f5;
  --surface: #1c1c1c;
  --surface-hover: #272727;
  --primary: #9333ea;
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.5);
}

/* Modern Neon */
:root[data-theme="modern"] {
  --bg: #0f172a;
  --text: #e2e8f0;
  --surface: #1e293b;
  --surface-hover: #334155;
  --primary: #00f5d4;
  --shadow-md: 0 0 20px rgba(0, 245, 212, 0.5);
}



/* <div class="theme-toggle">
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
      d="M12 3v1m0 16v1m8.485-8.485h1M3.515 12.515h1M16.95 7.05l.707-.707M6.343 17.657l.707-.707M16.95 16.95l.707.707M6.343 6.343l.707.707M12 5a7 7 0 000 14 7 7 0 000-14z" />
  </svg>
  <span class="theme-label">light</span>
</div> */

:root {
  /* -----------------------------------
     ✍️ Font Families
  ----------------------------------- */
  --font-sans: "Inter", "Poppins", "Roboto", sans-serif;
  --font-serif: "Merriweather", serif;
  --font-mono: "Fira Code", monospace;

  /* -----------------------------------
     🧱 Font Weights
  ----------------------------------- */
  --fw-thin: 100;
  --fw-light: 300;
  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
  --fw-extrabold: 800;

  /* -----------------------------------
     📏 Font Size Scale (Mobile-first)
     Modular Scale: 1.2 ratio
  ----------------------------------- */
  --fs-xs: 0.75rem;   /* 12px */
  --fs-sm: 0.875rem;  /* 14px */
  --fs-base: 1rem;    /* 16px */
  --fs-md: 1.125rem;  /* 18px */
  --fs-lg: 1.25rem;   /* 20px */
  --fs-xl: 1.5rem;    /* 24px */
  --fs-2xl: 2rem;     /* 32px */
  --fs-3xl: 2.5rem;   /* 40px */
  --fs-4xl: 3rem;     /* 48px */
  --fs-5xl: 3.5rem;   /* 56px */

  /* -----------------------------------
     🧭 Line Heights
  ----------------------------------- */
  --lh-tight: 1.1;
  --lh-normal: 1.5;
  --lh-loose: 1.75;

  /* -----------------------------------
     🎯 Letter Spacing
  ----------------------------------- */
  --ls-tight: -0.02em;
  --ls-normal: 0em;
  --ls-wide: 0.05em;

  /* -----------------------------------
     🧩 Responsive Typography Breakpoints
  ----------------------------------- */
  @media (min-width: 768px) {
    :root {
      --fs-xl: 1.75rem;  /* 28px */
      --fs-2xl: 2.25rem; /* 36px */
      --fs-3xl: 3rem;    /* 48px */
      --fs-4xl: 3.5rem;  /* 56px */
      --fs-5xl: 4.25rem; /* 68px */
    }
  }
}
/* ========== ALIGNMENT UTILITIES ========== */

.text-left { text-align: left; }
.text-center { text-align: center; }
.text-right { text-align: right; }

.v-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.center-block {
  display: block;
  margin-left: auto;
  margin-right: auto;
}
/* ========== ANIMATION UTILITIES ========== */

.fade-in {
  animation: fadeIn 0.6s ease forwards;
}

.slide-up {
  animation: slideUp 0.6s ease forwards;
}

.scale-up {
  animation: scaleUp 0.6s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

@keyframes scaleUp {
  from { transform: scale(0.9); opacity: 0.8; }
  to { transform: scale(1); opacity: 1; }
}
/* ========== BORDER UTILITIES ========== */

.border { border: 1px solid var(--color-border); }
.border-top { border-top: 1px solid var(--color-border); }
.border-bottom { border-bottom: 1px solid var(--color-border); }

.rounded-sm { border-radius: var(--radius-sm); }
.rounded-md { border-radius: var(--radius-md); }
.rounded-lg { border-radius: var(--radius-lg); }
.rounded-full { border-radius: var(--radius-full); }

.border-primary { border-color: var(--color-primary); }
.border-accent { border-color: var(--color-accent); }
.border-muted { border-color: var(--color-muted); }
/* ========== FLEX UTILITIES ========== */

.flex { display: flex; }
.inline-flex { display: inline-flex; }

.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }

.justify-start { justify-content: flex-start; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-end { justify-content: flex-end; }

.items-start { align-items: flex-start; }
.items-center { align-items: center; }
.items-end { align-items: flex-end; }

.flex-wrap { flex-wrap: wrap; }
.flex-nowrap { flex-wrap: nowrap; }

.flex-1 { flex: 1; }
.flex-auto { flex: auto; }
/* ========== GRID UTILITIES ========== */

.grid { display: grid; }

.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(4, 1fr); }

.grid-gap-sm { gap: var(--space-sm); }
.grid-gap-md { gap: var(--space-md); }
.grid-gap-lg { gap: var(--space-lg); }

.place-center { place-items: center; }
.place-start { place-items: start; }
.place-end { place-items: end; }
/* ========== SHADOW UTILITIES ========== */

.shadow-sm { box-shadow: var(--shadow-sm); }
.shadow-md { box-shadow: var(--shadow-md); }
.shadow-lg { box-shadow: var(--shadow-lg); }

.shadow-none { box-shadow: none; }
/* ========== SPACING UTILITIES ========== */

/* Margin Utilities */
.m-0 { margin: 0; }
.mt-1 { margin-top: var(--space-sm); }
.mt-2 { margin-top: var(--space-md); }
.mt-3 { margin-top: var(--space-lg); }
.mt-4 { margin-top: var(--space-xl); }

.mb-1 { margin-bottom: var(--space-sm); }
.mb-2 { margin-bottom: var(--space-md); }
.mb-3 { margin-bottom: var(--space-lg); }
.mb-4 { margin-bottom: var(--space-xl); }

/* Padding Utilities */
.p-0 { padding: 0; }
.p-1 { padding: var(--space-sm); }
.p-2 { padding: var(--space-md); }
.p-3 { padding: var(--space-lg); }
.p-4 { padding: var(--space-xl); }

.pt-1 { padding-top: var(--space-sm); }
.pt-2 { padding-top: var(--space-md); }
.pt-3 { padding-top: var(--space-lg); }
.pt-4 { padding-top: var(--space-xl); }

.pb-1 { padding-bottom: var(--space-sm); }
.pb-2 { padding-bottom: var(--space-md); }
.pb-3 { padding-bottom: var(--space-lg); }
.pb-4 { padding-bottom: var(--space-xl); }

/* Gap Utilities */
.gap-sm { gap: var(--space-sm); }
.gap-md { gap: var(--space-md); }
.gap-lg { gap: var(--space-lg); }
/* =========================
   MAIN STYLES IMPORT FILE
========================= */

/* ===== Base ===== */
@import url("base/_reset.css");
@import url("base/_variables.css");
@import url("base/_typography.css");
@import url("base/_global.css");

/* ===== Utilities ===== */
@import url("utilities/_spacing.css");
@import url("utilities/_flex.css");
@import url("utilities/_grid.css");
@import url("utilities/_alignment.css");
@import url("utilities/_borders.css");
@import url("utilities/_shadows.css");
@import url("utilities/_animations.css");

/* ===== Layout ===== */
@import url("layout/_header.css");
@import url("layout/_footer.css");
@import url("layout/_container.css");
@import url("layout/_sections.css");
@import url("layout/_responsive.css");

/* ===== Components ===== */
@import url("components/_buttons.css");
@import url("components/_cards.css");
@import url("components/_forms.css");
@import url("components/_modals.css");
@import url("components/_nav.css");
@import url("components/_hero.css");

/* ===== Themes ===== */
@import url("themes/_light.css");
@import url("themes/_dark.css");
const toggle = document.querySelector('.navbar-toggle');
const navLinks = document.querySelector('.navbar-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
/* =========================================================
   🌗 THEME SWITCHER SCRIPT
   Toggles between Light, Dark, and Modern Neon themes
   Author: Usama Bashir (Royal Code)
   ========================================================= */

const themes = ["light", "dark", "modern"];
let currentTheme = localStorage.getItem("theme") || "light";
const body = document.body;
const themeLabel = document.querySelector(".theme-label");
const themeButton = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  if (themeLabel) themeLabel.textContent = theme;
}

function toggleTheme() {
  const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
  currentTheme = themes[nextIndex];
  applyTheme(currentTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  if (themeButton) themeButton.addEventListener("click", toggleTheme);
});
now make a website that will use all things and we will learn how these things works so means basically website that will use these all things
so i want to know how all tings works ok