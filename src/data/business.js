export default {
  systems: [
    {
      id: 1,
      period: "2023 – 2026",
      // TODO(result): SISPPPG has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SISPPPG",
      status: "legacy",
      description: "System for managing graduate programs and research projects, similar to SISTEX but focused on academic programs and project tracking.",
      role: "System Architect / Senior Software Engineer / DevOps",
      tech: "Laravel, Vue 3, PostgreSQL, Redis",
      reference: "sispppg.uefs.br"
    },
    {
      id: 2,
      period: "2023 – 2026",
      title: "SISTEX",
      description: "University Extension System. Manages projects, plans and activity reports.",
      role: "System Architect / Senior Software Engineer / DevOps",
      tech: "Laravel, Vue 3, PostgreSQL, Redis",
      reference: "sistex.uefs.br"
    },
    {
      id: 3,
      period: "2023 – 2026",
      // TODO(result): SIPAE has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SIPAE",
      description: "Integrated Student Aid System. Manages scholarships and student benefits.",
      role: "System Architect / Senior Software Engineer / DevOps",
      tech: "Laravel, Vue 3, PostgreSQL, Redis, Docker",
      reference: "sipae.uefs.br"
    },
    {
      id: 4,
      period: "2023 – 2026",
      // TODO(result): SIDOC has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SIDOC",
      description: "Document management and administrative workflow system.",
      role: "Senior Software Engineer / DevOps",
      tech: "Laravel, Vue 3, PostgreSQL",
      reference: "sidoc.uefs.br"
    },
    {
      id: 5,
      period: "2023 – 2026",
      // TODO(result): SIGRH has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SIGRH",
      description: "Human Resources Management System for academic and technical staff.",
      role: "Senior Software Engineer / DevOps",
      tech: "Laravel, Vue 3, PostgreSQL",
      reference: "sigrh.uefs.br"
    },
    {
      id: 6,
      period: "2023 – 2026",
      // TODO(result): SIAC has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SIAC",
      description: "Academic and Cultural Activities System. Manages public courses, workshops and events offered by the university.",
      role: "Senior Software Engineer / DevOps",
      tech: "Laravel, Blade, SQL Server",
      reference: "siac.uefs.br"
    },
    {
      id: 7,
      period: "2023 – 2026",
      // TODO(result): SGP has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "SGP",
      description: "Institutional Project Management System.",
      role: "Senior Software Engineer / DevOps",
      tech: "Laravel, Blade, SQL Server",
      reference: "Internal system (no public URL)"
    },
    {
      id: 9,
      period: "2022 – 2023",
      title: "SAEB",
      status: "legacy",
      description: "Statewide education and citizen-service platforms for the Bahia State Government: SAC Digital service orchestration, FUNDEF court-ordered payments and Atende scheduling.",
      role: "Backend Engineer",
      tech: "Laravel, Octane, PostgreSQL, Redis, Docker, Kubernetes, GitLab CI",
      reference: "Internal system (no public URL)"
    },
    {
      id: 8,
      period: "2026",
      title: "SIIC v2",
      description: "Cultural information and indicators system for Bahia's SECULT",
      role: "Senior Software Engineer",
      tech: "Laravel 13, TypeScript, Vue",
      reference: "Internal system (no public URL)",
      status: "in-development"
    }
  ],
  // TODO(relationship): the site never states who employed whom between UEFS and
  // Netra Tecnologia, nor that UEFS was Netra's client. The UEFS cards are dated
  // 2023 – 2026 and the Netra stint Sep 2023 – Jun 2026, so neither order nor
  // client status is asserted in the copy. Confirm and write it here first.
  infra: [
    {
      id: 1,
      period: "2023 – 2026",
      // TODO(result): Institutional Login Platform has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "Institutional Login Platform",
      description: "Implemented the university's unified authentication service, enabling login through institutional credentials and centralized access control across all systems.",
      role: "System Architect / Senior Software Engineer",
      tech: "OAuth2, Laravel, Vue 3, SSO, Keycloak",
      reference: "Internal system (no public URL)",
    },
    {
      id: 2,
      period: "2022 – 2023",
      title: "SAC Bahia API Orchestration",
      description: "Participated in the development of APIs and orchestration layer that manage appointments and services for the SAC Bahia network (Prodeb).",
      role: "Backend Engineer / API Specialist",
      tech: "Laravel, Laravel Octane, PostgreSQL, Redis",
      reference: "Internal system (no public URL)",
    },
    {
      id: 3,
      period: "2022 – 2023",
      // TODO(result): FUNDEF Court-Ordered Payments System has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "FUNDEF Court-Ordered Payments System",
      description: "Developed and supported the management of FUNDEF precatory payments for the State of Bahia, ensuring transparency and compliance in resource allocation.",
      role: "Backend Engineer / Data Integration Specialist",
      tech: "Laravel, PostgreSQL, REST APIs, Data Pipelines",
      reference: "Internal system (no public URL)",
    },
    {
      id: 4,
      period: "2022 – 2026",
      title: "CI/CD Pipelines Modernization",
      description: "Created and modernized Jenkins and GitLab CI pipelines to automate deployment, testing, and code quality checks across multiple projects.",
      role: "DevOps Engineer",
      tech: "Jenkins, GitLab CI, Docker, SonarQube, Shell scripting",
      reference: "Internal system (no public URL)",
    },
    {
      id: 5,
      period: "2023 – 2026",
      // TODO(result): Internal Container Registry Implementation has no per-card result on the site. The only
      // suite-level figure is "deployment time down 80%"; confirm before stating it here.
      title: "Internal Container Registry Implementation",
      description: "Designed and deployed internal container registries using Harbor to manage and secure Docker images within the organization’s infrastructure.",
      role: "DevOps Engineer / System Administrator",
      tech: "Harbor, Docker, Nginx, LDAP, SSL",
      reference: "Internal system (no public URL)",
    }
  ]
};
