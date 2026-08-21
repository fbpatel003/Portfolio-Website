/* ============================================================
   RESUME DATA
   ------------------------------------------------------------
   This is the ONLY file you need to edit to update the site.
   Add, remove, or change entries in the arrays/objects below —
   the page re-renders itself from this data automatically.

   Adding a photo:
   - Profile photo  -> put a file at  assets/images/profile.jpg
   - Project photo  -> put a file at  assets/images/projects/<id>.jpg
                        where <id> matches the project's "id" field
   If a file isn't there yet, a clean fallback is shown instead,
   so it's safe to leave "image" pointing at a file you haven't
   added yet.
   ============================================================ */

const resumeData = {

  personal: {
    name: "Fenil Babariya",
    headline: "Full Stack Engineer — .NET Core · · Azure · SQL · Node.js · Next.js",
    location: "Rajkot, Gujarat, India",
    email: "fenilbabariya.fb@gmail.com",
    phone: "+91 96247 29396",
    rate: "$15.00 / hr",
    available: true, // toggles the "Available for work" status dot
    summary:
      "Full Stack Engineer experienced in building scalable web applications, REST APIs, and enterprise-grade systems for small and medium-sized businesses. Specializing in backend engineering using C# and .NET, delivering distributed systems on Azure, and implementing observability with Grafana and Kusto. Strong domain expertise in Finance, AML, and US Healthcare systems.",
    photo: "assets/images/profile.jpg",
    profiles: [
      { label: "Email", value: "fenilbabariya.fb@gmail.com", url: "mailto:fenilbabariya.fb@gmail.com", icon: "mail" },
      { label: "Phone", value: "+91 96247 29396", url: "tel:+919624729396", icon: "phone" },
      { label: "LinkedIn", value: "fenil-patel-a8545b197", url: "https://www.linkedin.com/in/fenil-patel-a8545b197/", icon: "linkedin" },
      { label: "GitHub", value: "fbpatel003", url: "https://github.com/fbpatel003", icon: "github" },
      { label: "LeetCode", value: "fb_patel", url: "https://leetcode.com/fb_patel/", icon: "leetcode" }
    ],
    badges: [
      "Finance & AML Domain Experience",
      "US Healthcare Systems",
      "Small & Medium Business Solutions"
    ]
  },

  experience: [
    {
      id: "evolent",
      company: "Evolent Health International",
      position: "Software Engineer",
      period: "Dec 2024 — Present",
      current: true,
      website: "https://www.evolent.com/",
      domain: "US Healthcare",
      responsibilities: [
        "Develop and maintain applications using .NET and Azure technologies to enhance the Identifi platform's capabilities.",
        "Collaborate with cross-functional teams to design and implement solutions that improve healthcare delivery and patient outcomes.",
        "Utilize SQL for efficient data management and integration, ensuring seamless interoperability within the platform.",
        "Apply best practices in software engineering to deliver high-quality, scalable, and secure solutions."
      ]
    },
    {
      id: "tss",
      company: "TSS Consultancy Pvt. Ltd.",
      position: "Associate Software Engineer",
      period: "Jan 2023 — Dec 2024",
      current: false,
      website: "https://www.trackwizz.com/",
      domain: "Finance & AML",
      responsibilities: [
        "Designed and developed high-performance AML and Screening software using .NET Core, Angular, NHibernate, and SQL Server, resulting in a 30% reduction in processing time for customer screening.",
        "Led the implementation of key features to detect and prevent financial crimes, contributing to the overall security of the system.",
        "Optimized database queries, improving overall system performance and reducing processing time by 30%.",
        "Improved code reliability by conducting regular code reviews and adhering to best coding practices, leading to 15% fewer bugs in production."
      ]
    },
    {
      id: "speedwell",
      company: "Speedwell Abrasive Pvt. Ltd.",
      position: "Sales & Marketing Executive",
      period: "Jan 2021 — Jan 2023",
      current: false,
      website: "https://speedwellabrasive.com/",
      domain: null,
      responsibilities: [
        "Established and expanded a nationwide distributor network, increasing sales revenue by around 14%.",
        "Led and mentored a team of 2 field marketing executives, driving marketing initiatives in the East zone."
      ]
    },
    {
      id: "maheer",
      company: "Maheer Technologies",
      position: "Sales & Marketing Executive",
      period: "Jun 2019 — Jan 2021",
      current: false,
      website: "https://www.maheertechnologies.com/",
      domain: null,
      responsibilities: [
        "Successfully managed sales of CNC Router and 3-Axis machines across India.",
        "Provided post-sales technical support to customers, enhancing customer satisfaction and retention."
      ]
    }
  ],

  projects: [
    {
      id: "CMS-Interoperability",
      name: "CMS Interoperability",
      tagline: "HealthCare Claims workflow of prior authorization",
      type: "Professional — Evolent Health",
      domain: "US Healthcare",
      confidential: true,
      // image: "assets/images/projects/utilization-management.jpg",
      techStack: [".NET Core", "Azure", "MSSQL", "FHIR R4", "HL7", "Git", "Azure Devops"],
      description:
        "CMS Interoperability is a part of compliance by FHIR/HL7 for prior auth workflow through EMR systems.",
      highlights: [
        "Designed and developed CMS Interoperability APIs compliant with FHIR R4 standards, enabling seamless exchange of patient health data between payers and providers as mandated by CMS regulations.",
        "Integrated with Azure API Management for secure, scalable API hosting and monitoring",
        "Collaborated with cross-functional teams including clinical and compliance stakeholders to align technical implementation with regulatory requirements.",
      ]
    },
    {
      id: "utilization-management",
      name: "Utilization Management",
      tagline: "Healthcare prior-authorization & care coordination platform",
      type: "Professional — Evolent Health",
      domain: "US Healthcare",
      confidential: true,
      // image: "assets/images/projects/utilization-management.jpg",
      techStack: [".NET Core", "Azure", "MSSQL", "Docker", "RabbitMQ", "Redis", "Git", "Azure Devops"],
      description:
        "A utilization management platform used in the US healthcare system to streamline prior authorization, medical necessity review, and care coordination processes.",
      highlights: [
        "Contributed to improving workflow automation, data accuracy, and compliance with healthcare standards.",
        "Enabled efficient decision-making for providers and payers.",
        "Used distributed systems and message queuing via RabbitMQ.",
        "Secured configurations using Azure App Config and Key Vault."
      ]
    },
    {
      id: "transaction-monitoring",
      name: "Transaction Monitoring",
      tagline: "Real-time AML detection across share-market transactions",
      type: "Professional — TSS Consultancy",
      domain: "Finance & AML",
      confidential: true,
      // image: "assets/images/projects/transaction-monitoring.jpg",
      techStack: [".NET Core", "SQL Server", "Angular", "Azure Devops", "Git"],
      description:
        "Real-time transaction monitoring system to detect suspicious activities and potential money laundering across share market transactions.",
      highlights: [
        "Developed real-time monitoring to detect suspicious activity and potential money laundering.",
        "Built optimized AML scenarios for large-scale share market transactions, reducing fraudulent activity by 15%.",
        "Automated generation of alerts and reports, streamlining compliance reporting to the Financial Intelligence Unit (FIU)."
      ]
    },
    {
      id: "customer-screening",
      name: "Customer Screening",
      tagline: "Watchlist matching across millions of records",
      type: "Professional — TSS Consultancy",
      domain: "Finance & AML",
      confidential: true,
      // image: "assets/images/projects/customer-screening.jpg",
      techStack: [".NET Core", "Angular", "NHibernate", "SQL Server", "Azure Devops", "Git"],
      description:
        "Customer screening solution that matches millions of blacklisted individuals and entities from a watchlist.",
      highlights: [
        "Designed and developed a screening solution matching millions of blacklisted individuals and entities.",
        "Integrated features to match customer details like PAN, CIN, and passport information.",
        "Implemented advanced matching algorithms, reducing false positives by 20%."
      ]
    },
    {
      id: "dynamic-transactions",
      name: "Dynamic Transactions",
      tagline: "Full-stack financial management platform",
      type: "Personal / Freelance",
      domain: "Finance",
      confidential: false,
      // image: "assets/images/projects/dynamic-transactions.jpg",
      techStack: [".NET 10", "ASP.NET Core Web API", "Next.js 16", "React Native", "Expo SDK 55", "PostgreSQL", "EF Core", "Firebase Cloud Messaging", "Docker", "Render", "Tailwind CSS"],
      description:
        "A cross-platform financial transactions management system with a React Native mobile app, Next.js web app, and .NET 10 REST API — featuring double-entry ledger accounting, real-time push notifications, and a shared business logic layer across all platforms.",
      highlights: [
        "Monorepo structure with a shared common/ layer eliminating duplication between frontends.",
        "Backend organized across four projects using CQRS-style handlers and EF Core with PostgreSQL, including row-level locking for concurrent transactions.",
        "Unit of Work pattern for data consistency.",
        "Double-entry ledger accounting with automatic balance recalculation.",
        "Deposit/withdrawal workflows, bank account management, commission profiles.",
        "Transaction export to Excel and PDF.",
        "Task assignment workflow system.",
        "Firebase Cloud Messaging (FCM HTTP v1 API) for cross-platform push notifications.",
        "Photo storage feature backed by PostgreSQL binary data.",
        "JWT-based authentication with role-based access control.",
        "Mobile app deployed via EAS Build; web app containerized with Docker and deployed on Render."
      ]
    },
    {
      id: "dynamic-enterprise-web-app",
      name: "Dynamic Enterprise Web App",
      tagline: "Money-flow tracking for customers, agents & banks",
      type: "Freelance",
      domain: "Finance",
      confidential: false,
      // image: "assets/images/projects/dynamic-enterprise-web-app.jpg",
      techStack: ["Next.js 14", "Node.js", "PostgreSQL"],
      description:
        "Web-based solution for a company to manage and track financial transactions involving customers, agents, and banks.",
      highlights: [
        "Structured money-flow workflow system.",
        "Centralized dashboard for data visualization.",
        "Alert generation and monitoring features.",
        "Complete solution deployed on-premises at client's infrastructure."
      ]
    }
  ],

  /* Each group renders as its own labelled cluster of tags. */
  skills: [
    {
      group: "Backend",
      items: ["C#", "ASP.NET Core", "TypeScript", "ASP.NET MVC", "Node.js", "REST APIs", "OOPS", "MVC", "Dependency Injection", "CORS", "Unit of Work Pattern", "Entity Framework Core", "NHibernate", "RabbitMQ"]
    },
    {
      group: "Frontend",
      items: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "React Native (Expo)", "Bootstrap", "Tailwind CSS", "DaisyUI"]
    },
    {
      group: "Cloud & DevOps",
      items: ["Azure App Services", "Azure Functions", "Azure Key Vault", "Azure App Configurations", "Azure Storage Accounts", "Azure Blob Storage", "Azure File Storage", "Application Insights", "Azure DevOps CI/CD", "GitHub Actions", "Docker", "Git"]
    },
    {
      group: "Database",
      items: ["SQL Server (MSSQL)", "PostgreSQL", "Entity Framework Core", "NHibernate"]
    },
    {
      group: "Observability",
      items: ["Grafana", "Kusto Query Language (KQL)", "Azure Application Insights"]
    },
    {
      group: "Process & Tools",
      items: ["Agile", "Scrum", "JIRA", "Visual Studio", "VS Code", "Postman", "Firebase Cloud Messaging", "JWT Authentication", "Role-Based Access Control"]
    }
  ],

  domainExpertise: [
    "Finance Systems",
    "Anti-Money Laundering (AML)",
    "Customer Screening & Watchlist Matching",
    "US Healthcare (Prior Authorization, Utilization Management, Care Coordination)",
    "Small & Medium Business Solutions"
  ],

  education: [
    {
      institution: "VVP Engineering College, Rajkot",
      degree: "Bachelor of Electrical Engineering",
      period: "Aug 2015 — Apr 2019"
    },
    {
      institution: "Shree PV Modi School, Jamnagar",
      degree: "11th & 12th Science",
      period: "Apr 2015"
    }
  ],

  certifications: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      provider: "Microsoft",
      issued: "January 2025",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/FenilBabariya-4049/EAC027BD88CFA3ED?sharingId=2BC3BD54FAE7A42E"
    },
    {
      name: "Dapr for Azure Developers with .NET — Part 1",
      provider: "LinkedIn Learning",
      issued: "March 2025",
      url: "https://www.linkedin.com/learning/certificates/a5f0a26e65184deecb7c2acb56b409b5f16189c7d61ace52e4c3725027400ca9"
    },
    {
      name: "Dapr for Azure Developers with .NET — Part 2",
      provider: "LinkedIn Learning",
      issued: "March 2025",
      url: "https://www.linkedin.com/learning/certificates/a5f0a26e65184deecb7c2acb56b409b5f16189c7d61ace52e4c3725027400ca9"
    },
    {
      name: "Introduction to Prompt Engineering for Generative AI",
      provider: "LinkedIn Learning",
      issued: "Nov 2025",
      url: "https://www.linkedin.com/learning/certificates/d73384e8da29a98e0fc753adedd5d842e2055da5d243e65178a9b56d73317f50"
    }
  ],

  languages: [
    { language: "English", proficiency: "Full Professional Proficiency" },
    { language: "Gujarati", proficiency: "Native or Bilingual Proficiency" },
    { language: "Hindi", proficiency: "Professional Working Proficiency" }
  ],

  workingApproach: ["Requirement Analysis", "Architecture Design", "Development", "Testing", "Deployment", "Monitoring"]
};
