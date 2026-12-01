/**
 * Single source of truth for year-based project collections.
 *
 * Every year card count, every collection page, and every project detail
 * page is rendered from this file. To add a project, add an object to
 * PROJECTS with the matching `year` — the counts update automatically.
 *
 * Link fields:
 *   links: [{ label, href, style: 'primary' | 'outline', external }]
 *   detailUrl: optional custom detail page (falls back to project.html?id=<id>)
 */
(function () {
  const YEARS = [
    {
      year: 2,
      slug: 'second-year',
      label: 'Second Year',
      icon: 'fa-solid fa-layer-group',
      page: 'second-year.html',
      eyebrow: 'Second Year',
      heading: 'Web projects and management apps.',
      intro: 'Responsive websites, business systems, and data-driven solutions built for client-style environments.',
    },
    {
      year: 3,
      slug: 'third-year',
      label: 'Third Year',
      icon: 'fa-solid fa-rocket',
      page: 'third-year.html',
      eyebrow: 'Third Year',
      heading: 'Advanced capstone and game-focused apps.',
      intro: 'Discover interactive systems, browser games, portfolio design, and capstone-grade projects.',
    },
    {
      year: 4,
      slug: 'fourth-year',
      label: 'Fourth Year',
      icon: 'fa-solid fa-graduation-cap',
      page: 'fourth-year.html',
      eyebrow: 'Fourth Year',
      heading: 'Capstone systems and full-stack platforms.',
      intro: 'Final-year work: cross-platform applications with real backends, role-based workflows, and AI-assisted features.',
    },
  ];

  const PROJECTS = [
    // ── Second Year ────────────────────────────────────────────
    {
      id: 'agroweb',
      year: 2,
      title: 'Agroweb',
      image: 'images/agroweb-thumb.svg',
      description: 'Custom website for modern agriculture services with product showcase and contact forms.',
      category: 'Web Design',
      subject: 'Web Design',
      tech: ['HTML', 'CSS', 'JavaScript'],
      date: 'March 2024',
      detailUrl: 'agroweb.html',
      links: [{ label: 'View Website', href: 'agroweb/agroweb.html', style: 'primary' }],
    },
    {
      id: 'school-inventory',
      year: 2,
      title: 'School Property Equipment Inventory Management System',
      image: 'images/inventory-system.svg',
      description: 'System documentation for tracking and managing school property and equipment inventory.',
      category: 'Information Management',
      subject: 'Information Management',
      tech: ['WPS', 'draw.io'],
      date: 'May 2024',
      links: [{
        label: 'View Document',
        href: 'documents/School%20Property%20Equipment%20Inventory%20Management%20Sys(1).pdf',
        style: 'outline',
        external: true,
      }],
    },

    // ── Third Year ─────────────────────────────────────────────
    {
      id: 'ajis-car-rental',
      year: 3,
      title: 'Ajis Car Rental',
      image: 'images/car-showroom.jpg',
      description: 'Car rental management system with booking and vehicle tracking.',
      category: 'Web System',
      subject: 'ITE306 INTEGRATIVE PROGRAMMING AND TECHNOLOGIES 2',
      tech: ['CodeIgniter'],
      date: 'School Year 2025-2026',
      links: [
        { label: 'View GitHub', href: 'https://github.com/leyrah/Ajis-Car-Rental-System.git', style: 'outline', external: true },
      ],
    },
    {
      id: 'dragon-slither-game',
      year: 3,
      title: 'Dragon Slither Game',
      image: 'images/menu_background.jpg',
      description: 'Action game with dynamic movement, scoring, and animated feedback.',
      category: 'Game',
      subject: 'ITE312 EVENT DRIVEN PROGRAMMING',
      tech: ['Python'],
      date: 'School Year 2025-2026',
      detailUrl: 'dragon-slither-game.html',
      links: [{ label: 'View Details', href: 'dragon-slither-game.html', style: 'outline' }],
    },
    {
      id: 'shortfilm-movie',
      year: 3,
      title: 'Short Film, Movie Trailer & Movie Poster',
      image: 'images/shortfilm.png',
      description: 'A cinematic short film project featuring professional video editing, storytelling, color grading, motion graphics, sound design, and an official movie trailer.',
      category: 'Multimedia',
      subject: 'IT ELECTIVE 2 - MULTIMEDIA',
      tech: ['Photoshop', 'CapCut'],
      date: 'School Year 2025-2026',
      detailUrl: 'shortfilm-movie.html',
      links: [{ label: 'View Details', href: 'shortfilm-movie.html', style: 'outline' }],
    },
    {
      id: 'photoshop-projects',
      year: 3,
      title: 'Photoshop Projects',
      image: 'images/photoshoplogo-removebg-preview.png',
      description: 'Thoughtful portfolio of Photoshop works: posters, logos, manipulations, and print.',
      category: 'Multimedia',
      subject: 'IT ELECTIVE 2 - MULTIMEDIA',
      tech: ['Adobe Photoshop'],
      date: 'School Year 2025-2026',
      detailUrl: 'photoshop-projects.html',
      links: [{ label: 'View Details', href: 'photoshop-projects.html', style: 'outline' }],
    },
    {
      id: 'zeus-car-rental',
      year: 3,
      title: 'Zeus Car Rental',
      image: 'images/360_F_738044728_WQl8AC5gUiU2BIG65afjeq7fnQQYUaxk.jpg',
      description: 'Full-featured car rental system with booking, driver assignment, and payment tracking.',
      category: 'Web System',
      subject: 'ITE307 SYSTEM INTEGRATION AND ARCHITECTURE 1',
      tech: ['Laravel', 'MySQL'],
      date: 'School Year 2025-2026',
      links: [],
      linkNote: 'No public repository or live demo is available.',
    },

    // ── Fourth Year ────────────────────────────────────────────
    // Source: local FUNERALIONIC folder (frontend/ Ionic React app, backend/ Laravel API, docs/).
    // No public repository or live deployment exists, so no external links are listed.
    {
      id: 'funeralionic',
      year: 4,
      title: 'FUNERALIONIC — Funeral Service Planning & Casket Customization System',
      shortTitle: 'FUNERALIONIC',
      brand: 'Cosmopolitan Funeral Homes',
      image: 'images/funeralionic/casket-classic-wood.png',
      imageFit: 'contain',
      description: 'An Ionic-based, AI-assisted funeral service planning and casket customization platform with separate customer, staff, and admin portals.',
      category: 'Full-Stack System',
      subject: 'Capstone Project',
      tech: ['Ionic React', 'React 19', 'TypeScript', 'Vite', 'Capacitor', 'Laravel 12', 'Laravel Sanctum', 'MySQL', 'REST API', 'AI Integration'],
      date: 'Fourth Year',
      overview: 'FUNERALIONIC is the capstone build of Cosmopolitan Funeral Homes\' planning platform. It helps families arrange, customize, and confirm a funeral plan from one app — from choosing a casket to seeing the final price — while staff and administrators manage the requests, catalog, and payments behind it.',
      details: [
        'The frontend is an Ionic React + TypeScript app built with Vite and packaged with Capacitor, so the same codebase runs in the browser and on mobile. It talks to a Laravel 12 REST API secured with Sanctum bearer tokens and role middleware (admin, staff, customer).',
        'Prices are always computed on the server from the database. AI features run only through the backend, recommendations are validated against real catalog records, and every AI path has a manual fallback.',
      ],
      objectives: [
        'Make funeral planning clear, respectful, and easy to follow for grieving families.',
        'Let customers customize a casket visually and see a price computed by the server, never by the client.',
        'Give staff a structured workflow to review, schedule, and track funeral plans.',
        'Use AI to assist with recommendations and design previews without letting it set prices or invent products.',
      ],
      features: [
        'Role-based access for customers, staff, and administrators (Laravel Sanctum + role middleware)',
        'Casket and coffin catalog with sizes, materials, and availability',
        'Layer-based casket customizer with decorations, name plates, and memorial photos',
        'Saved designs with previews and size confirmation by staff',
        'AI casket recommendations, validated against catalog records',
        'AI design generation and an AI planning assistant',
        'Funeral packages, services, and urn catalog',
        'Multi-step funeral plan builder with status tracking',
        'Payment schedules, proof-of-payment upload, and staff verification',
        'In-app notifications',
        'Staff dashboard, task list, calendar, and assigned requests',
        'Admin dashboard, reports, catalog management, staff management, payment settings, and theme management',
      ],
      gallery: [
        { src: 'images/funeralionic/casket-classic-wood.png', caption: 'Classic wood casket asset used by the customizer', fit: 'contain' },
        { src: 'images/funeralionic/coffin-wood.png', caption: 'Wood coffin catalog asset', fit: 'contain' },
        { src: 'images/funeralionic/urn-ivory-marble.png', caption: 'Ivory marble urn from the urn catalog', fit: 'contain' },
        { src: 'images/funeralionic/memorial-garden.jpg', caption: 'Login screen hero artwork', fit: 'cover' },
      ],
      links: [],
      linkNote: 'No public repository or live demo is available.',
    },
  ];

  window.PORTFOLIO_DATA = { YEARS, PROJECTS };
})();
