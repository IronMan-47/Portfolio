export const SKILL_GROUPS = [
  {
    id: 'programming',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    proficiencyNote:
      'Core languages used across systems orchestration, FastAPI backends, ML pipelines, and DSA.',
    evidence: 'N.O.V.A v2.0 · JARVIS · HealthBridge AI · Desert Segmentation · DSA',
    skills: [
      {
        name: 'Python',
        tier: 'verified',
        usedIn:
          'N.O.V.A isolated speech worker, JARVIS FastAPI agent core, HealthBridge RAG pipeline, Desert Segmentation, and Financial ML.',
        projectLink: '#projects',
      },
      {
        name: 'TypeScript',
        tier: 'verified',
        usedIn:
          'N.O.V.A MasterOrchestrator & IPC boundaries, plus JARVIS WorkspaceModel, VersionGraph, and Vitest domain suite.',
        projectLink: '#projects',
      },
      {
        name: 'JavaScript',
        tier: 'verified',
        usedIn:
          'Frontend applications including this React JS portfolio, HealthBridge AI (SVH-The-Mavericks), and web interfaces.',
        projectLink: '#projects',
      },
      {
        name: 'C++',
        tier: 'verified',
        usedIn: 'Data Structures & Algorithms coursework, OOP, and competitive problem solving.',
      },
      {
        name: 'C',
        tier: 'verified',
        usedIn: 'Systems programming fundamentals, memory layout, and algorithmic problem sets.',
      },
      {
        name: 'Java',
        tier: 'verified',
        usedIn: 'Object-Oriented Programming and core CSE coursework at VIT Bhopal.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortLabel: 'Backend',
    proficiencyNote:
      'Service APIs, strict schema validation, auth boundaries, and multi-process desktop IPC.',
    evidence: 'JARVIS (FastAPI + Pydantic) · N.O.V.A v2.0 (IPC & DPAPI) · HealthBridge AI',
    skills: [
      {
        name: 'FastAPI',
        tier: 'verified',
        usedIn:
          'JARVIS Python Agent Core HTTP daemon (/health, /agent/perceive, /agent/plan) and this portfolio Python API.',
        projectLink: '#projects',
      },
      {
        name: 'REST APIs',
        tier: 'verified',
        usedIn:
          'Service endpoints connecting frontend workspaces, RAG engines, and local inference runtimes.',
        projectLink: '#projects',
      },
      {
        name: 'Pydantic',
        tier: 'verified',
        usedIn: 'Strict request/response and structured patch schema validation inside JARVIS and FastAPI.',
        projectLink: '#projects',
      },
      {
        name: 'Authentication & Authorization',
        tier: 'verified',
        usedIn:
          'DPAPI credential vaulting, single-use ApprovalTokens (JARVIS), and single-use capture tokens (N.O.V.A).',
        projectLink: '#projects',
      },
      {
        name: 'Electron ContextBridge IPC',
        tier: 'verified',
        usedIn: 'Sandboxed renderer-to-main IPC validation boundaries in N.O.V.A v2.0 and JARVIS.',
        projectLink: '#projects',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    shortLabel: 'AI / ML',
    proficiencyNote:
      'Local LLM orchestration, distance-gated RAG, PyTorch segmentation, and foundational CV familiarity.',
    evidence: 'N.O.V.A v2.0 · HealthBridge AI · Desert Segmentation · Financial ML',
    skills: [
      {
        name: 'PyTorch',
        tier: 'verified',
        usedIn:
          'Custom Dataset, training/validation loops, and class-wise/mean IoU evaluation for Desert Semantic Segmentation.',
        projectLink: '#projects',
      },
      {
        name: 'Scikit-learn',
        tier: 'verified',
        usedIn:
          'Dual DecisionTreeClassifier ablation studying data leakage (~98% vs. ~51%) across 32,424 records.',
        projectLink: '#projects',
      },
      {
        name: 'RAG Pipelines',
        tier: 'verified',
        usedIn:
          'HealthBridge AI retrieval pipeline grounding preventive health answers strictly in verified records.',
        projectLink: '#projects',
      },
      {
        name: 'Ollama (Qwen3.5 4B / VL 8B)',
        tier: 'verified',
        usedIn: 'Loopback local chat and vision inference inside N.O.V.A v2.0 on 127.0.0.1:11434.',
        projectLink: '#projects',
      },
      {
        name: 'Gemini API',
        tier: 'verified',
        usedIn:
          'gemini-embedding-001 vector indexing and safety-constrained response formatting in HealthBridge AI.',
        projectLink: '#projects',
      },
      {
        name: 'Semantic Segmentation',
        tier: 'verified',
        usedIn: 'Pixel-wise terrain classification workflow across ~2,857 synthetic desert frames (540×960).',
        projectLink: '#projects',
      },
      {
        name: 'NLP & Prompt Guardrails',
        tier: 'verified',
        usedIn:
          'Intent classification, Unicode script detection, pre/post medical safety checks, and untrusted-data tagging.',
        projectLink: '#projects',
      },
      {
        name: 'OpenCV',
        tier: 'familiar',
        usedIn:
          'Image preprocessing and mask inspection in Desert Semantic Segmentation (working familiarity).',
        projectLink: '#projects',
      },
      {
        name: 'TensorFlow',
        tier: 'familiar',
        usedIn: 'Foundational deep learning coursework and experimentation (working familiarity).',
      },
      {
        name: 'DeepFace',
        tier: 'familiar',
        usedIn:
          'Applied computer-vision experimentation in facial emotion/attribute prototyping (working familiarity).',
      },
    ],
  },
  {
    id: 'databases-data',
    title: 'Databases & Data Processing',
    shortLabel: 'Data & DB',
    proficiencyNote:
      'Vector similarity retrieval, relational SQL schemas, and tabular feature engineering.',
    evidence: 'HealthBridge AI (ChromaDB) · Financial ML (32,424 rows) · DBMS Coursework',
    skills: [
      {
        name: 'ChromaDB',
        tier: 'verified',
        usedIn:
          'Persistent vector store querying healthbridge_knowledge with a 0.70 distance gate in HealthBridge AI.',
        projectLink: '#projects',
      },
      {
        name: 'MySQL',
        tier: 'verified',
        usedIn: 'Relational schema design, joins, and query optimization in DBMS projects and coursework.',
      },
      {
        name: 'SQL',
        tier: 'verified',
        usedIn: 'Structured querying, constraints, and relational modeling across backend exercises.',
      },
      {
        name: 'Pandas',
        tier: 'verified',
        usedIn: 'EDA, imputation, encoding, and ratio engineering on 32,424 synthetic financial records.',
        projectLink: '#projects',
      },
      {
        name: 'NumPy',
        tier: 'verified',
        usedIn: 'Array preprocessing, IoU computation, and numerical pipelines in CV and ML builds.',
        projectLink: '#projects',
      },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Developer Tools & Platforms',
    shortLabel: 'Tools',
    proficiencyNote:
      'Version control, Linux workflows, containers, media processing, and AI-assisted development.',
    evidence: 'Used across N.O.V.A packaging, Vitest/Pytest suites, and daily engineering',
    skills: [
      {
        name: 'Git & GitHub',
        tier: 'verified',
        usedIn:
          'Branching, release tagging, and multi-contributor hackathon collaboration across public repositories.',
      },
      {
        name: 'Linux',
        tier: 'verified',
        usedIn: 'CLI tooling, environment management, and OS/networking coursework.',
      },
      {
        name: 'Docker',
        tier: 'verified',
        usedIn: 'Containerizing backend services and maintaining reproducible development environments.',
      },
      {
        name: 'VS Code & PyCharm',
        tier: 'verified',
        usedIn: 'Primary IDEs for React/Electron systems and Python ML/FastAPI debugging.',
      },
      {
        name: 'FFmpeg',
        tier: 'verified',
        usedIn: 'Audio stream handling and local voice runtime tooling.',
      },
      {
        name: 'Google Antigravity Workflows',
        tier: 'verified',
        usedIn:
          'Extensive hands-on AI-assisted implementation, testing, and iteration with full code and architecture ownership.',
      },
    ],
  },
];
