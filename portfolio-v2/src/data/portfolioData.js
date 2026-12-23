import graduationImage from '@/assets/Graduation picture.jpg';
import tenantIssuesImage from '@/assets/issue-queue-view.png';
import tenantAuditImage from '@/assets/security-trail-view.png';
import tenantLoginImage from '@/assets/workspace-access-view.png';

export const navLinks = [
  { id: 'header', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const heroData = {
  role: 'Full-Stack Software Developer',
  greeting: "Hello, I'm",
  name: 'Shaakier Railoun',
  location: 'from South Africa.',
  tagline:
    'Building secure full-stack web applications, REST APIs, and relational database systems with C# / ASP.NET Core, Angular, Vue.js, and SQL Server.',
};

export const aboutData = {
  image: graduationImage,
  imageAlt: 'Shaakier Railoun in academic graduation attire at Varsity College',
  bio: "I'm Shaakier Railoun, a full-stack software developer from South Africa with a Bachelor's degree in Application Development from Varsity College. Backed by hands-on software development internships at Capaciti and Younglings Africa, I focus on engineering secure, maintainable web applications, backend APIs, and relational databases across .NET, modern TypeScript/JavaScript frameworks, and SQL Server.",
  tabs: [
    {
      id: 'skills',
      label: 'Skills',
      items: [
        {
          highlight: 'Backend & APIs',
          description:
            'C#, ASP.NET Core (.NET), Entity Framework Core, Node.js, Express, REST APIs, JWT Authentication & RBAC',
        },
        {
          highlight: 'Frontend Development',
          description:
            'Angular, Vue.js, TypeScript, JavaScript (ES6+), HTML5, CSS3 & SCSS',
        },
        {
          highlight: 'Databases & Cloud',
          description:
            'Microsoft SQL Server, MySQL, Oracle SQL, MongoDB, Firebase (Firestore & Hosting), Microsoft Azure',
        },
        {
          highlight: 'Testing, DevOps & Tooling',
          description:
            'Git, GitHub Actions CI, Docker, xUnit, Vitest, Visual Studio & Figma',
        },
      ],
    },
    {
      id: 'experience',
      label: 'Experience',
      items: [
        {
          highlight: '2024',
          description: 'Software Development Intern · Younglings Africa',
        },
        {
          highlight: '2023 – 2024',
          description: 'Software Development Intern · Capaciti',
        },
      ],
    },
    {
      id: 'education',
      label: 'Education',
      items: [
        {
          highlight: '2020 – 2022',
          description:
            'Bachelor of Computer and Information Sciences in Application Development · Varsity College',
        },
      ],
    },
  ],
};

export const projectsData = [
  {
    id: 'tenant-issue-tracker',
    featured: true,
    category: 'Full-Stack Multi-Tenant Web Application',
    title: 'Tenant Issue Tracker',
    description:
      'A security-focused multi-tenant issue and bug tracker built with ASP.NET Core (.NET 10), Entity Framework Core, SQL Server 2022, and Angular 22. Every request is authenticated with a tenant- and role-scoped JWT, ORM query filters enforce strict data isolation automatically, and sensitive mutations write to an append-only audit log.',
    highlights: [
      'Fail-closed tenant isolation via EF Core global query filters bound strictly to verified JWT tenant_id claims',
      'Server-side RBAC across Reporter, Maintainer, and Admin roles with cross-tenant 404 anti-enumeration',
      'Transactional append-only AuditLogs guard recording status changes, role updates, and failed login attempts',
      'DTO input hardening, per-IP and per-tenant rate limiting, Dockerized SQL Server, and GitHub Actions CI (xUnit + Vitest)',
    ],
    tags: [
      'ASP.NET Core (.NET 10)',
      'C#',
      'EF Core',
      'SQL Server 2022',
      'Angular 22',
      'TypeScript',
      'JWT & RBAC',
      'Docker',
      'xUnit & Vitest',
    ],
    screenshots: [
      {
        id: 'issues',
        label: 'Issue Queue',
        src: tenantIssuesImage,
        alt: 'Tenant Issue Tracker issue queue scoped to Tenant A with status filters and role-aware controls',
        caption:
          'Tenant-scoped issue queue with status filter pills, validated issue creation, and role-aware status updates.',
      },
      {
        id: 'audit-logs',
        label: 'Audit Logs',
        src: tenantAuditImage,
        alt: 'Tenant Issue Tracker append-only admin audit trail table',
        caption:
          'Admin append-only security trail capturing IssueStatusChanged, UserRoleChanged, and LoginFailed events.',
      },
      {
        id: 'login',
        label: 'Workspace Auth',
        src: tenantLoginImage,
        alt: 'Tenant Issue Tracker workspace login screen with multi-tenant demo account switcher',
        caption:
          'Multi-tenant login issuing signed tenant- and role-scoped JWTs with a quick-fill demo tenant switcher.',
      },
    ],
    image: tenantIssuesImage,
    imageAlt: 'Tenant Issue Tracker issue queue dashboard',
    liveUrl: '',
    repoUrl: 'https://github.com/shakes115/tenant-issue-tracker',
    ciUrl: 'https://github.com/shakes115/tenant-issue-tracker/actions/workflows/ci.yml',
  },
];

export const contactData = {
  email: 'shaakier.railoun115@gmail.com',
  phoneDisplay: '064 752 5222',
  phoneHref: '+27647525222',
  cvUrl: '/Shaakier Railoun CV.docx',
  cvDownloadName: 'Shaakier Railoun CV.docx',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shaakier-railoun-28902523b/',
      icon: 'fa-brands fa-linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/shakes115?tab=repositories',
      icon: 'fa-brands fa-github',
    },
  ],
};
