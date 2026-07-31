/**
 * Builds modern case-study project pages (shared layout).
 * Run: node scripts/build-project-pages.js
 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

const projects = [
  {
    file: 'bmhc.html',
    title: 'EBHW Management System',
    crumb: 'EBHW',
    eyebrow: 'Health records · SMS · Analytics',
    heroTitle: 'EBHW Management System',
    heroLead:
      'A barangay health platform that digitizes records, sends program SMS alerts, and surfaces descriptive analytics for Barangay Managpi.',
    heroBg: 'images/bmhc/intro.jpg',
    heroTags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    meta: [
      ['Client', 'Barangay Managpi Health Center'],
      ['Focus', 'Records · SMS · Reporting'],
      ['Stack', 'PHP · MySQL · Bootstrap'],
      ['Access', 'Local barangay network'],
    ],
    overview: [
      'The system improves health-center operations with SMS notifications and digital record-keeping. Staff can manage baseline weight, immunization, prenatal, senior citizen, family, and death records while communicating program updates to residents.',
      'Built for secure local use by the barangay secretary and captain, with SSL, login history, PDF reports, and year-based descriptive analytics from 2019 onward.',
    ],
    overviewShot: { src: 'images/bmhc/login.JPG', label: 'Sign-in experience' },
    featuresHead: 'Core modules that keep health data organized and communication reliable.',
    features: [
      ['SMS Notification', 'Broadcast program-related messages to citizens. Replies are disabled for controlled outreach.'],
      ['Health Records', 'Maintain immunization, prenatal, senior citizen, family profiles, baseline weight, and death records in one place.'],
      ['Dashboard & Analytics', 'Interactive charts for yearly comparisons, health summaries, and registered admin counts.'],
      ['Auth & Security', 'Role-based login for secretary and captain, SSL protection, and login history tracking.'],
      ['Reporting', 'Generate printable PDF reports and review data by year with descriptive analytics from 2019 to present.'],
      ['Local Access', 'Operates on the barangay network. No public citizen portal; SMS delivery depends on coverage.'],
    ],
    galleryHero: { src: 'images/bmhc/dashboard.JPG', label: 'Dashboard' },
    galleryStack: [
      { src: 'images/bmhc/analytics.JPG', label: 'Analytics' },
      { src: 'images/bmhc/forms.JPG', label: 'Records' },
    ],
    galleryRail: [
      { src: 'images/bmhc/sms.JPG', label: 'SMS' },
      { src: 'images/bmhc/pregnant.JPG', label: 'Prenatal' },
      { src: 'images/bmhc/print.JPG', label: 'Reports' },
      { src: 'images/bmhc/admin.JPG', label: 'Admin' },
      { src: 'images/bmhc/consultation.JPG', label: 'Consultation' },
      { src: 'images/bmhc/login.JPG', label: 'Sign in' },
    ],
    ctaTitle: 'Streamlined health ops, clearer communication',
    ctaText: 'EBHW keeps records secure, reports printable, and barangay outreach on schedule.',
  },
  {
    file: 'inventory.html',
    title: 'MSGNI Inventory Management System',
    crumb: 'Inventory',
    eyebrow: 'Assets · Tracking · Reports',
    heroTitle: 'MSGNI Inventory Management System',
    heroLead:
      'A BPO inventory platform for tracking computers, keyboards, and tools with unique asset codes, role-based access, and exportable reports.',
    heroBg: 'images/Inventory/intro.jpg',
    heroTags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    meta: [
      ['Client', 'BPO / IT Operations'],
      ['Focus', 'Assets · Roles · Reporting'],
      ['Stack', 'PHP · MySQL · Bootstrap'],
      ['Access', 'Local BPO network'],
    ],
    overview: [
      'The Inventory Management System tracks IT assets across a BPO environment, assigning unique codes to each computer set for easy identification and control.',
      'Admins manage inventory, transfers, notifications, and reports, while Super Admins handle accounts, backups, and full system control.',
    ],
    overviewShot: { src: 'images/Inventory/login.JPG', label: 'Sign-in experience' },
    featuresHead: 'Built for accurate inventory control and accountable asset ownership.',
    features: [
      ['Asset Tracking', 'Detailed inventory for computers, keyboards, and tools with unique codes and status tracking.'],
      ['Email Workflows', 'Registration verification, password reset, and admin alerts for new accounts.'],
      ['Roles & Access', 'Super Admin and Admin roles with scoped permissions for inventory and system control.'],
      ['Inventory Ops', 'Add, edit, transfer, and monitor assets with maintenance and low-stock notifications.'],
      ['Reporting', 'Real-time reports and dashboards with PDF/Excel export for available and assigned assets.'],
      ['Security', 'Role-based authentication, change logs, and database backup/recovery on a local server.'],
    ],
    galleryHero: { src: 'images/Inventory/inventory.PNG', label: 'Inventory' },
    galleryStack: [
      { src: 'images/Inventory/equipment_profile.PNG', label: 'Equipment' },
      { src: 'images/Inventory/acc_list.PNG', label: 'Accounts' },
    ],
    galleryRail: [
      { src: 'images/Inventory/login.JPG', label: 'Sign in' },
      { src: 'images/Inventory/register.PNG', label: 'Register' },
      { src: 'images/Inventory/forgot-password.PNG', label: 'Reset password' },
      { src: 'images/Inventory/notification.PNG', label: 'Notifications' },
      { src: 'images/Inventory/systems_setting.PNG', label: 'Settings' },
      { src: 'images/Inventory/send_email.PNG', label: 'Email' },
    ],
    ctaTitle: 'Organized assets, clearer accountability',
    ctaText: 'MSGNI keeps IT inventory searchable, assignable, and ready for reporting.',
  },
  {
    file: 'roem.html',
    title: 'ROEM Catering Booking System',
    crumb: 'ROEM Booking',
    eyebrow: 'Bookings · Packages · Email',
    heroTitle: 'ROEM Catering Services Booking',
    heroLead:
      'An online catering platform for browsing packages, booking events, confirming by email, and tracking reservations with admin analytics.',
    heroBg: 'images/booking/intro.jpg',
    heroTags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    meta: [
      ['Client', 'ROEM Catering Services'],
      ['Focus', 'Booking · Packages · Reports'],
      ['Stack', 'PHP · MySQL · Bootstrap'],
      ['Access', 'Web · Desktop & mobile'],
    ],
    overview: [
      'ROEM streamlines catering bookings so customers can view packages, reserve services, and receive email confirmation without manual back-and-forth.',
      'Admins manage packages, pricing, reservations, and performance reports while Super Admins oversee accounts and overall system activity.',
    ],
    overviewShot: { src: 'images/booking/home.JPG', label: 'Customer homepage' },
    featuresHead: 'End-to-end booking flow from package discovery to confirmation.',
    features: [
      ['Roles & Access', 'Super Admin, Admin, and User roles with clear booking and management permissions.'],
      ['Online Booking', 'Browse menus and pricing, book packages with add-ons, and track reservation status.'],
      ['Email Automation', 'Verification, password reset, booking confirmations, reminders, and admin alerts.'],
      ['Reports & Analytics', 'Dashboards, monthly/yearly reports, booking trends, and PDF/Excel exports.'],
      ['Package Management', 'Create and update catering packages with meals, pricing, availability, and images.'],
      ['Customer Experience', 'History tracking, cancellations with approval, and a mobile-friendly booking flow.'],
    ],
    galleryHero: { src: 'images/booking/dashboard.JPG', label: 'Dashboard' },
    galleryStack: [
      { src: 'images/booking/package.JPG', label: 'Packages' },
      { src: 'images/booking/reservation.JPG', label: 'Reservations' },
    ],
    galleryRail: [
      { src: 'images/booking/login.JPG', label: 'Sign in' },
      { src: 'images/booking/about.JPG', label: 'About' },
      { src: 'images/booking/package2.JPG', label: 'Menus' },
      { src: 'images/booking/reserve.JPG', label: 'Book now' },
      { src: 'images/booking/pic.JPG', label: 'Gallery' },
      { src: 'images/booking/notreservation.JPG', label: 'Status' },
    ],
    ctaTitle: 'Faster bookings, smoother catering ops',
    ctaText: 'ROEM connects customer reservations with admin tools for packages, reports, and email updates.',
  },
  {
    file: 'adaTS.html',
    title: 'ADA Transformer System',
    crumb: 'ADA-TS',
    eyebrow: 'Monitoring · MQTT · Analytics',
    heroTitle: 'ADA Transformer System',
    heroLead:
      'A real-time monitoring platform for power distribution transformers with maps, alerts, MQTT device data, and predictive maintenance insights.',
    heroBg: 'images/digital_grid_banner_2.jpg',
    heroTags: ['PHP', 'MongoDB', 'MQTT', 'Apex Charts'],
    meta: [
      ['Domain', 'Electric utilities'],
      ['Focus', 'Realtime · Alerts · Maps'],
      ['Stack', 'PHP · MongoDB · MQTT'],
      ['Data', 'JSON · Apex Charts'],
    ],
    overview: [
      'ADA-TS helps utilities track transformer load, temperature, current, and fault indicators so issues can be detected before they become outages.',
      'The platform combines device communication over MQTT with interactive maps, dashboards, notifications, and exportable analytics for operations teams.',
    ],
    overviewShot: { src: 'images/ADA-TS/map.JPG', label: 'Live transformer map' },
    featuresHead: 'Realtime visibility across installations, devices, and critical events.',
    features: [
      ['Live Map', 'Interactive map of transformers with condition-based pins and detailed modal views.'],
      ['Dashboard', 'Realtime charts, date filters, data correlation tools, and dynamic tables.'],
      ['Alerts', 'Instant email and text notifications for critical or fault statuses.'],
      ['Roles & Access', 'Super Admin, Admin, and User access scoped by company with activity logs.'],
      ['Reporting', 'Event/parameter reports with Apex Charts and PDF/Excel export.'],
      ['Integrations', 'MQTT communication, JSON processing, MongoDB storage, and SSL-secured access.'],
    ],
    galleryHero: { src: 'images/ADA-TS/map.JPG', label: 'Map overview' },
    galleryStack: [
      { src: 'images/ADA-TS/dashboard2.JPG', label: 'Dashboard' },
      { src: 'images/ADA-TS/DataCorr2.JPG', label: 'Correlation' },
    ],
    galleryRail: [
      { src: 'images/ADA-TS/adaLogin.JPG', label: 'Sign in' },
      { src: 'images/ADA-TS/portal.JPG', label: 'Portal' },
      { src: 'images/ADA-TS/Events1.JPG', label: 'Events' },
      { src: 'images/ADA-TS/tankTemp.JPG', label: 'Temperature' },
      { src: 'images/ADA-TS/datatable.JPG', label: 'Data table' },
      { src: 'images/ADA-TS/eventsPDF.JPG', label: 'PDF export' },
    ],
    ctaTitle: 'See transformer health before outages happen',
    ctaText: 'ADA-TS turns device telemetry into maps, alerts, and actionable utility reports.',
  },
  {
    file: 'school.html',
    title: 'SMARTII Grading & Enrollment',
    crumb: 'SMARTII',
    eyebrow: 'Enrollment · Grades · Parents',
    heroTitle: 'SMARTII Online Grading & Enrollment',
    heroLead:
      'A school platform for senior high enrollment, grading, and academic records shared securely across admins, teachers, students, and parents.',
    heroBg: 'images/enrollment/intro.jpg',
    heroTags: ['PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    meta: [
      ['Client', 'SMARTII Senior High School'],
      ['Focus', 'Enrollment · Grades · Reports'],
      ['Stack', 'PHP · MySQL · Bootstrap'],
      ['Users', 'Admin · Teacher · Student · Parent'],
    ],
    overview: [
      'SMARTII digitizes enrollment applications and grading so academic records stay accurate and accessible to the right people in real time.',
      'Teachers enter grades, admins oversee enrollment and analytics, while students and parents track progress with email notifications.',
    ],
    overviewShot: { src: 'images/enrollment/home5.JPG', label: 'School portal' },
    featuresHead: 'One system for enrollment, grades, and school-wide communication.',
    features: [
      ['Roles & Access', 'Super Admin, Admin, Teachers, Students, and Parents with role-based permissions.'],
      ['Online Enrollment', 'Digital applications with email confirmation and admin approval.'],
      ['Grading Records', 'Teacher grade entry, automated computation, and realtime student/parent access.'],
      ['Reports', 'Performance and enrollment analytics with PDF/Excel export.'],
      ['Email Updates', 'Verification, password reset, enrollment notices, and announcements.'],
      ['Security', 'SSL encryption, activity logs, and controlled access to academic data.'],
    ],
    galleryHero: { src: 'images/enrollment/enrollment.JPG', label: 'Enrollment' },
    galleryStack: [
      { src: 'images/enrollment/admin1.JPG', label: 'Admin' },
      { src: 'images/enrollment/select_strand.JPG', label: 'Strands' },
    ],
    galleryRail: [
      { src: 'images/enrollment/login.JPG', label: 'Sign in' },
      { src: 'images/enrollment/forgot_pass.JPG', label: 'Reset password' },
      { src: 'images/enrollment/admin2.JPG', label: 'Records' },
      { src: 'images/enrollment/home.JPG', label: 'Home' },
      { src: 'images/enrollment/home2.JPG', label: 'Portal' },
      { src: 'images/enrollment/about.JPG', label: 'About' },
    ],
    ctaTitle: 'Clearer academics from enrollment to grades',
    ctaText: 'SMARTII keeps school records organized for admins, teachers, students, and parents.',
  },
  {
    file: 'supplies.html',
    title: 'School Supplies Inventory System',
    crumb: 'Supplies',
    eyebrow: 'CRUD · Search · Desktop',
    heroTitle: 'School Supplies Inventory System',
    heroLead:
      'A Java Swing desktop inventory app for managing school supplies with CRUD operations, search, categorization, and role-based admin access.',
    heroBg: 'images/Supplies/intro.jpg',
    heroTags: ['Java', 'NetBeans', 'MySQL', 'Swing'],
    meta: [
      ['Type', 'Desktop application'],
      ['Focus', 'CRUD · Search · Roles'],
      ['Stack', 'Java · Swing · MySQL'],
      ['Access', 'Local / standalone'],
    ],
    overview: [
      'This NetBeans-based inventory system helps staff manage school supplies through create, read, update, and delete workflows with quick search.',
      'Items can be categorized and coded for easier tracking, while Super Admin and Admin roles control who can manage records.',
    ],
    overviewShot: { src: 'images/Supplies/login.JPG', label: 'Desktop sign-in' },
    featuresHead: 'Straightforward desktop tools for accurate supply tracking.',
    features: [
      ['CRUD Operations', 'Add, view, update, and delete inventory items from a desktop interface.'],
      ['Search', 'Find items by code, name, or category with dynamic filtering.'],
      ['Categorization', 'Organize supplies by type with unique item codes per set.'],
      ['User Roles', 'Super Admin manages users; Admin handles day-to-day inventory actions.'],
      ['Database', 'MySQL storage for structured records and reliable retrieval.'],
      ['Local Deploy', 'Runs on a local server or standalone PC with multi-admin support.'],
    ],
    galleryHero: { src: 'images/Supplies/items.JPG', label: 'Items list' },
    galleryStack: [
      { src: 'images/Supplies/menu.JPG', label: 'Menu' },
      { src: 'images/Supplies/supplies.JPG', label: 'Supplies' },
    ],
    galleryRail: [
      { src: 'images/Supplies/login.JPG', label: 'Sign in' },
      { src: 'images/Supplies/verification.JPG', label: 'Verification' },
      { src: 'images/Supplies/items.JPG', label: 'Inventory' },
      { src: 'images/Supplies/menu.JPG', label: 'Navigation' },
      { src: 'images/Supplies/supplies.JPG', label: 'Catalog' },
      { src: 'images/Supplies/login.JPG', label: 'Access' },
    ],
    ctaTitle: 'Simple desktop control for school supplies',
    ctaText: 'Search, update, and organize inventory with a focused Java Swing workflow.',
  },
];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shot(item, hero) {
  return `<a href="${esc(item.src)}" class="image-popup case-shot${hero ? ' case-shot--hero' : ''}" title="${esc(item.label)}">
              <span class="case-shot__media">
                <img src="${esc(item.src)}" alt="${esc(item.label)}">
              </span>
              <span class="case-shot__meta">
                <span class="case-shot__label">${esc(item.label)}</span>
                <span class="case-shot__hint">Enlarge</span>
              </span>
            </a>`;
}

function pageHtml(p) {
  const tags = p.heroTags.map((t) => `<span>${esc(t)}</span>`).join('');
  const meta = p.meta
    .map(
      ([label, value]) => `<div>
            <span class="case-meta__label">${esc(label)}</span>
            <strong>${esc(value)}</strong>
          </div>`
    )
    .join('\n          ');
  const overviewPs = p.overview.map((t) => `<p>${esc(t)}</p>`).join('\n            ');
  const features = p.features
    .map(
      ([title, desc], i) => `<article class="case-feature">
              <span class="case-feature__n">${String(i + 1).padStart(2, '0')}</span>
              <h3>${esc(title)}</h3>
              <p>${esc(desc)}</p>
            </article>`
    )
    .join('\n            ');
  const stack = p.galleryStack.map((g) => shot(g, false)).join('\n              ');
  const rail = p.galleryRail.map((g) => shot(g, false)).join('\n            ');

  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
  <head>
    <title>${esc(p.title)} — Petrenella Garcia</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <meta name="description" content="${esc(p.heroLead)}">
    <link rel="icon" type="image/png" href="images/myLogo.png">
    <link rel="shortcut icon" type="image/png" href="images/myLogo.png">
    <link rel="apple-touch-icon" href="images/myLogo.png">
    <script>
      (function () {
        try {
          var saved = localStorage.getItem('theme');
          var theme = saved === 'light' || saved === 'dark'
            ? saved
            : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
          document.documentElement.setAttribute('data-theme', theme);
        } catch (e) {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      })();
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Instrument+Serif:ital@0;1&family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

    <link rel="stylesheet" href="css/open-iconic-bootstrap.min.css">
    <link rel="stylesheet" href="css/animate.css">
    <link rel="stylesheet" href="css/owl.carousel.min.css">
    <link rel="stylesheet" href="css/owl.theme.default.min.css">
    <link rel="stylesheet" href="css/magnific-popup.css">
    <link rel="stylesheet" href="css/aos.css">
    <link rel="stylesheet" href="css/ionicons.min.css">
    <link rel="stylesheet" href="css/flaticon.css">
    <link rel="stylesheet" href="css/icomoon.css">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/custom.css?v=31">
  </head>
  <body class="case-page" data-spy="scroll" data-target=".site-navbar-target" data-offset="300">

    <nav class="navbar navbar-expand-lg navbar-dark ftco_navbar ftco-navbar-light site-navbar-target" id="ftco-navbar">
      <div class="container">
        <a class="navbar-brand" href="index.html">Peth<span class="brand-mark">.</span></a>
        <div class="navbar-actions">
          <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Switch to light mode" title="Toggle light / dark mode">
            <span class="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"/></svg>
            </span>
            <span class="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </span>
          </button>
          <button class="nav-burger" type="button" id="nav-burger" aria-controls="mobile-drawer" aria-expanded="false" aria-label="Open menu">
            <span class="nav-burger__lines" aria-hidden="true"></span>
            <span class="nav-burger__label"></span>
          </button>
        </div>
        <div class="collapse navbar-collapse d-none d-lg-flex" id="ftco-nav">
          <ul class="navbar-nav nav ml-auto">
            <li class="nav-item"><a href="index.html#home-section" class="nav-link"><span>Home</span></a></li>
            <li class="nav-item"><a href="index.html#about-section" class="nav-link"><span>About</span></a></li>
            <li class="nav-item"><a href="index.html#resume-section" class="nav-link"><span>Experience</span></a></li>
            <li class="nav-item"><a href="index.html#services-section" class="nav-link"><span>Services</span></a></li>
            <li class="nav-item"><a href="index.html#skills-section" class="nav-link"><span>Skills</span></a></li>
            <li class="nav-item"><a href="index.html#projects-section" class="nav-link"><span>Projects</span></a></li>
            <li class="nav-item"><a href="index.html#contact-section" class="nav-link"><span>Contact</span></a></li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="nav-overlay" id="nav-overlay" hidden></div>
    <aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile navigation">
      <div class="mobile-drawer__header">
        <a class="navbar-brand" href="index.html">Peth<span class="brand-mark">.</span></a>
        <button type="button" class="mobile-drawer__close" id="nav-close" aria-label="Close menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="mobile-drawer__intro">
        <p class="mobile-drawer__role">Full Stack Developer</p>
        <p class="mobile-drawer__tag">Building modern &amp; responsive web experiences.</p>
      </div>
      <ul class="mobile-drawer__nav">
        <li><a href="index.html#home-section" class="mobile-drawer__link"><span>Home</span></a></li>
        <li><a href="index.html#about-section" class="mobile-drawer__link"><span>About</span></a></li>
        <li><a href="index.html#resume-section" class="mobile-drawer__link"><span>Experience</span></a></li>
        <li><a href="index.html#services-section" class="mobile-drawer__link"><span>Services</span></a></li>
        <li><a href="index.html#skills-section" class="mobile-drawer__link"><span>Skills</span></a></li>
        <li><a href="index.html#projects-section" class="mobile-drawer__link is-active"><span>Projects</span></a></li>
        <li><a href="index.html#contact-section" class="mobile-drawer__link"><span>Contact</span></a></li>
      </ul>
      <a href="PetrenellaGarcia_CV.pdf" class="mobile-drawer__cv" download><span>Download CV</span></a>
      <div class="mobile-drawer__connect">
        <p class="mobile-drawer__connect-label">Let's connect</p>
        <div class="mobile-drawer__socials">
          <a href="https://github.com/PetrenellaGarcia" target="_blank" rel="noopener noreferrer" class="mobile-drawer__social"><span>GitHub</span></a>
          <a href="https://www.linkedin.com/in/petrenella-g-9b460b245" target="_blank" rel="noopener noreferrer" class="mobile-drawer__social"><span>LinkedIn</span></a>
          <a href="mailto:garciapetrenella@gmail.com" class="mobile-drawer__social"><span>Email</span></a>
        </div>
      </div>
      <div class="mobile-drawer__footer">
        <p class="mobile-drawer__status"><span class="mobile-drawer__pulse" aria-hidden="true"></span> Available for work</p>
        <p class="mobile-drawer__location">Philippines</p>
      </div>
    </aside>

    <section class="case-hero">
      <div class="case-hero__media" style="background-image: url('${esc(p.heroBg)}');" aria-hidden="true"></div>
      <div class="container case-hero__inner">
        <p class="case-hero__crumb">
          <a href="index.html">Home</a>
          <span>/</span>
          <a href="index.html#projects-section">Projects</a>
          <span>/</span>
          <span>${esc(p.crumb)}</span>
        </p>
        <p class="case-hero__eyebrow">${esc(p.eyebrow)}</p>
        <h1 class="case-hero__title">${esc(p.heroTitle)}</h1>
        <p class="case-hero__lead">${esc(p.heroLead)}</p>
        <div class="case-hero__row">
          <a href="index.html#projects-section" class="case-hero__back">← Back to projects</a>
          <div class="case-hero__tags">${tags}</div>
        </div>
      </div>
    </section>

    <section class="case-meta">
      <div class="container">
        <div class="case-meta__grid">
          ${meta}
        </div>
      </div>
    </section>

    <section class="case-body">
      <div class="container">
        <div class="case-overview">
          <div class="case-overview__copy">
            <h2>Overview</h2>
            ${overviewPs}
          </div>
          <a href="${esc(p.overviewShot.src)}" class="case-overview__shot image-popup">
            <img src="${esc(p.overviewShot.src)}" alt="${esc(p.overviewShot.label)}">
            <span>${esc(p.overviewShot.label)}</span>
          </a>
        </div>

        <div class="case-features">
          <div class="case-features__head">
            <h2>Key features</h2>
            <p>${esc(p.featuresHead)}</p>
          </div>
          <div class="case-features__grid">
            ${features}
          </div>
        </div>

        <div class="case-gallery">
          <div class="case-gallery__head">
            <div>
              <p class="case-gallery__eyebrow">Product screens</p>
              <h2>Interface gallery</h2>
              <p>A clearer look at the modules — click any screen to enlarge.</p>
            </div>
          </div>

          <div class="case-gallery__stage">
            ${shot(p.galleryHero, true)}
            <div class="case-gallery__stack">
              ${stack}
            </div>
          </div>

          <div class="case-gallery__rail">
            ${rail}
          </div>
        </div>

        <div class="case-cta">
          <div>
            <h2>${esc(p.ctaTitle)}</h2>
            <p>${esc(p.ctaText)}</p>
          </div>
          <a href="index.html#projects-section" class="btn btn-primary py-3 px-4">View more projects</a>
        </div>
      </div>
    </section>

    <a href="PetrenellaGarcia_CV.pdf" class="cv-float" download aria-label="Download CV">
      <span class="cv-float__icon" aria-hidden="true"></span>
      <span class="cv-float__label">Download CV</span>
    </a>

    <footer class="site-footer" id="site-footer">
      <div class="container">
        <div class="site-footer__grid">
          <div class="site-footer__brand">
            <a href="index.html" class="site-footer__logo">Peth<span>.</span></a>
            <p class="site-footer__bio">Full Stack Developer &amp; UI/UX Designer building useful products with care for both interface and architecture.</p>
            <div class="site-footer__socials">
              <a href="https://github.com/PetrenellaGarcia" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 7.1c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/petrenella-g-9b460b245" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 6.5A2.44 2.44 0 1 1 6.94 1.6a2.44 2.44 0 0 1 0 4.9zM4.75 8.75h4.38V22H4.75V8.75zM13.03 8.75h4.2v1.8h.06c.58-1.1 2-2.26 4.12-2.26 4.4 0 5.21 2.9 5.21 6.67V22h-4.38v-5.9c0-1.41-.03-3.22-1.96-3.22-1.97 0-2.27 1.54-2.27 3.12V22h-4.38V8.75z"/></svg>
              </a>
              <a href="mailto:garciapetrenella@gmail.com" aria-label="Email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8l9 6 9-6"/></svg>
              </a>
            </div>
          </div>
          <div class="site-footer__col">
            <h3 class="site-footer__heading">Explore</h3>
            <ul class="site-footer__links">
              <li><a href="index.html#home-section">Home</a></li>
              <li><a href="index.html#about-section">About</a></li>
              <li><a href="index.html#services-section">Services</a></li>
              <li><a href="index.html#projects-section">Projects</a></li>
              <li><a href="index.html#contact-section">Contact</a></li>
            </ul>
          </div>
          <div class="site-footer__col">
            <h3 class="site-footer__heading">Services</h3>
            <ul class="site-footer__links">
              <li><a href="index.html#services-section">UI / UX Design</a></li>
              <li><a href="index.html#services-section">Frontend Development</a></li>
              <li><a href="index.html#services-section">Full Stack Apps</a></li>
              <li><a href="index.html#services-section">Web Design</a></li>
              <li><a href="index.html#services-section">Product Interfaces</a></li>
            </ul>
          </div>
          <div class="site-footer__col">
            <h3 class="site-footer__heading">Get in touch</h3>
            <ul class="site-footer__contact">
              <li>
                <span class="site-footer__ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>
                </span>
                <span>Calapan City, Oriental Mindoro</span>
              </li>
              <li>
                <span class="site-footer__ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v2a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 013.1 4.2 2 2 0 015 2h2a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.5a16 16 0 006.5 6.5l1.1-1.1a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0122 16.9z"/></svg>
                </span>
                <a href="tel:+639561365581">+63 956 136 5581</a>
              </li>
              <li>
                <span class="site-footer__ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8l9 6 9-6"/></svg>
                </span>
                <a href="mailto:garciapetrenella@gmail.com">garciapetrenella@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <p>© <span id="footer-year">2026</span> Petrenella Garcia. All rights reserved.</p>
          <a href="#ftco-navbar" class="site-footer__top">Back to top</a>
        </div>
      </div>
    </footer>

    <div id="ftco-loader" class="show fullscreen"><svg class="circular" width="48px" height="48px"><circle class="path-bg" cx="24" cy="24" r="22" fill="none" stroke-width="4" stroke="#eeeeee"/><circle class="path" cx="24" cy="24" r="22" fill="none" stroke-width="4" stroke-miterlimit="10" stroke="#F96D00"/></svg></div>

    <script src="js/jquery.min.js"></script>
    <script src="js/jquery-migrate-3.0.1.min.js"></script>
    <script src="js/popper.min.js"></script>
    <script src="js/bootstrap.min.js"></script>
    <script src="js/jquery.easing.1.3.js"></script>
    <script src="js/jquery.waypoints.min.js"></script>
    <script src="js/jquery.stellar.min.js"></script>
    <script src="js/owl.carousel.min.js"></script>
    <script src="js/jquery.magnific-popup.min.js"></script>
    <script src="js/aos.js"></script>
    <script src="js/jquery.animateNumber.min.js"></script>
    <script src="js/scrollax.min.js"></script>
    <script src="js/main.js?v=9"></script>
  </body>
</html>
`;
}

for (const p of projects) {
  fs.writeFileSync(path.join(root, p.file), pageHtml(p), 'utf8');
  console.log('Wrote', p.file);
}
console.log('Done.');
