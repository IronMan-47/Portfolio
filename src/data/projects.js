export const FEATURED_PROJECTS = [
  {
    id: 'nova',
    title: 'N.O.V.A — Neural Orchestration and Virtual Assistant',
    shortTitle: 'N.O.V.A v2.0',
    tagline:
      'Local-first Windows AI assistant running Qwen3.5 4B (chat) and Qwen3-VL 8B (vision) over Ollama with a 5-layer multi-agent architecture.',
    category: 'Local-First AI System · Desktop Engineering',
    priority: 'flagship',
    statusBadge: 'v2.0 Released',
    technologies: ['Electron', 'React', 'Three.js', 'Python', 'Ollama', 'TypeScript', 'faster-whisper', 'Piper TTS'],
    problem:
      'Desktop AI assistants typically stream user context to cloud APIs, run unverified background screen capture, or execute unconstrained OS actions without clear failure boundaries.',
    objective:
      'Build and ship a privacy-first Windows desktop assistant executing local chat, screen vision, speech I/O, and OS control under strict loopback inference and fail-closed safety guarantees.',
    architecture: [
      'Five-layer decoupled stack: Presentation & 3D Surface (Electron sandbox, React 19, Three.js GLB orbital core) -> Orchestration & Planning Engine -> Domain Specialists & Permission Gates -> Local Intelligence & Speech Runtime -> Security & Credential Boundary.',
      'Strict loopback Ollama boundary (127.0.0.1:11434) routing reasoning to Qwen3.5 4B and user-authorized visual analysis to Qwen3-VL 8B.',
      'Isolated Python 3.11+ JSON-stdio speech worker running faster-whisper (INT8 STT) and Piper TTS outside the Electron UI thread.',
    ],
    implementation: [
      'Designed MasterOrchestrator coordinating IntentClassifier, TaskPlanner, SequentialPlanExecutor, and ResponseSynthesizer across Vision, DesktopContext, and Research specialist agents.',
      'Implemented request-scoped cancellation via AbortController so long-running local CPU/vision tasks abort cleanly without orphan state.',
      'Built user-authorized screen perception (ephemeral single-use captureId tokens, Windows WinRT OCR, UI Automation), confirmation-gated app launch/close (WM_CLOSE only), and Windows DPAPI safeStorage credential encryption.',
    ],
    challenges: [
      'Preventing local CPU/vision latency (often 120–230s on CPU for 8B vision models) from freezing the desktop UI or leaving stale async completions.',
      'Ensuring screen perception and Windows application termination could never trigger silently or terminate unintended processes.',
    ],
    decisions: [
      'Bounded TaskPlanner to 1–4 sequential steps and kept unconstrained code-execution automation disabled in v2.0 releases for deterministic, predictable behavior.',
      'Isolated faster-whisper and Piper TTS into a dedicated Python stdio subprocess and enforced exact executable path verification on app actions.',
    ],
    results:
      'Released v2.0.0 with Windows NSIS & Portable installers, automated Vitest verification suite, and a live Next.js distribution & documentation portal.',
    repoUrl: 'https://github.com/IronMan-47/NOVA',
    liveUrl: 'https://nova-one-bay.vercel.app/',
    liveLabel: 'Live Website & Portal',
    visualType: 'nova-gallery',
    screenshots: [
      {
        src: '/images/nova/05-assistant-gold-reactor.jpg',
        alt: 'N.O.V.A v2.0 main desktop workspace showing the Three.js 3D orbital core and local Qwen3.5 4B chat interface',
        caption: 'Fullscreen Assistant Workspace & Three.js Orbital Core (Qwen3.5 4B)',
      },
      {
        src: '/images/nova/04-system-diagnostics-health.jpg',
        alt: 'N.O.V.A System Diagnostics panel showing Ollama loopback connection, voice pipeline, desktop app index, and DPAPI vault',
        caption: 'Live System Diagnostics — Ollama, Voice Worker, MCP & DPAPI Vault',
      },
      {
        src: '/images/nova/03-theme-settings-gold-reactor.jpg',
        alt: 'N.O.V.A Settings view showing theme selection and 3D orb cursor reactivity modes',
        caption: 'Desktop Settings & 3D Orbital Core Reactivity Controls',
      },
      {
        src: '/images/nova/08-compact-assistant-window.jpg',
        alt: 'N.O.V.A compact split-mode assistant window on Windows',
        caption: 'Compact Split Mode & Quick Action Workspace',
      },
    ],
    metricsHighlights: [
      { label: 'Architecture', value: '5 Layers' },
      { label: 'Plan Bound', value: '1–4 Steps' },
      { label: 'Local Models', value: 'Qwen3.5 4B / VL 8B' },
      { label: 'Release', value: 'v2.0.0' },
    ],
  },
  {
    id: 'jarvis',
    title: 'JARVIS — The Living Canvas',
    shortTitle: 'JARVIS — The Living Canvas',
    tagline:
      'Workspace-aware AI collaborator that renders suggestions as inspectable patches on a visual canvas with version branching, rollback, and human-in-the-loop approval.',
    category: 'Human-AI Collaboration · Safety Architecture',
    priority: 'high',
    statusBadge: 'IEEE Hackathon 2026',
    achievementBadge: '2nd Place — UI/UX Track',
    team: 'Team Syntax Syndicate',
    technologies: ['Electron', 'TypeScript', 'Python', 'FastAPI', 'Pydantic', 'Vitest', 'Pytest'],
    problem:
      'Chat-based AI assistants force manual copy-pasting onto visual workspaces, while autonomous agents risk silently overwriting user edits without recoverability.',
    objective:
      'Create a safety-first desktop AI layer ("AI proposes, the human decides, the system verifies") where suggestions appear as reviewable structured patches rather than direct state mutations.',
    architecture: [
      'Decoupled three-process design: Electron overlay shell -> TypeScript Domain Core (WorkspaceModel, ProposalValidator, ApprovalTokenManager, VersionGraph) -> Python FastAPI Agent Core.',
      'Dual-boundary validation using Pydantic schemas in Python and typed validators in TypeScript, plus an explicit _untrusted_data_boundary tag on active window context.',
    ],
    implementation: [
      'Architected the core state-management foundation modeling all workspace mutations as structured patches with inverse operations and closed-loop post-execution verification.',
      'Implemented the immutable Version Graph (DAG) with multi-branch management, deterministic state reconstruction, canonical SHA-256 hashing, and non-destructive rollback.',
      'Built human-in-the-loop controls (Accept / Modify / Reject), single-use ApprovalTokens, stale-revision detection, and unit tests for state, safety, and accessibility.',
    ],
    challenges: [
      'Preventing stale proposals from corrupting newer manual user edits made while the LLM was generating suggestions.',
      'Defending the reasoning layer against prompt injection embedded inside active third-party application titles or workspace content.',
    ],
    decisions: [
      'Bound every single-use ApprovalToken to the exact proposal ID and workspace revision, and appended non-destructive rollback nodes rather than deleting branch history.',
      'Stripped execution primitives from Phase 8 planning steps and gated everything behind an emergency stop barrier (Ctrl+Shift+F12).',
    ],
    results:
      'Awarded 2nd Place in the UI/UX Track at IEEE Hackathon 2026 (VIT Bhopal) with 80 passing unit tests (45 Vitest + 35 Pytest) verifying patch, version, and safety logic.',
    repoUrl: 'https://github.com/IronMan-47/IEEE-Hackathon',
    liveUrl: null,
    visualType: 'jarvis-canvas',
    metricsHighlights: [
      { label: 'Award', value: '2nd Place UI/UX' },
      { label: 'Test Suite', value: '80 Passing Tests' },
      { label: 'Control Model', value: 'Human-in-the-Loop' },
    ],
  },
  {
    id: 'healthbridge',
    title: 'HealthBridge AI — Preventive Healthcare Assistant',
    shortTitle: 'HealthBridge AI',
    tagline:
      'RAG-powered preventive healthcare assistant grounding answers in verified medical information with pre/post safety guardrails for rural and semi-urban users.',
    category: 'RAG Pipeline · Applied NLP & Safety',
    priority: 'high',
    statusBadge: 'Smart VIT Hackathon 2026',
    achievementBadge: 'Grand Finale Finalist',
    team: 'Team The Mavericks',
    technologies: ['Python', 'RAG', 'ChromaDB', 'Gemini API', 'Vector Retrieval', 'Safety Guardrails'],
    problem:
      'General-purpose LLMs frequently hallucinate clinical details or generate unsafe diagnostic/prescriptive advice when used for preventive health awareness in underserved communities.',
    objective:
      'Engineer an AI/ML intelligence layer that retrieves strictly from verified disease and vaccination records, escalates emergencies immediately, and abstains whenever verified evidence is absent.',
    architecture: [
      'Three-stage pipeline: Pre-check emergency & Unicode script detector -> ChromaDB vector retrieval via Gemini Embeddings (gemini-embedding-001) -> Grounded LLM response formatter & post-check safety filter.',
      'Persistent ChromaDB collection (healthbridge_knowledge) filtering retrieved chunks by a strict semantic distance threshold (d <= 0.70).',
    ],
    implementation: [
      'Built the RAG retrieval module using Gemini embeddings and ChromaDB distance filtering so answers rely exclusively on verified health documents.',
      'Implemented deterministic pre-check emergency pattern matching (breathing distress, chest pain, severe bleeding, unconsciousness) that short-circuits directly to urgent-care guidance.',
      'Engineered post-check output validation blocking diagnostic or prescriptive phrasing and prototyped script detection & localized fallback messages.',
    ],
    challenges: [
      'Ensuring the model refuses to answer out-of-corpus medical questions rather than falling back on parametric LLM knowledge.',
      'Maintaining consistent safety guardrails across English and prototype regional Indian script detectors under hackathon timelines.',
    ],
    decisions: [
      'Enforced an explicit distance threshold (d <= 0.70) that returns a verified-data abstention message whenever no retrieved chunk is sufficiently relevant.',
      'Separated verified English RAG execution from prototype multi-script detection/fallback templates while keeping full five-language production support clearly scoped as planned.',
    ],
    results:
      'Selected as a Grand Finale Finalist at Smart VIT Hackathon 2026 (MedTech track, Team The Mavericks) with a live deployed web prototype and modular RAG service.',
    implementedVsPlanned: {
      implemented: [
        'English RAG retrieval & Gemini embedding pipeline with ChromaDB threshold filtering',
        'Pre-check emergency triage & post-check non-diagnostic safety guardrails',
        'Prototype Unicode script detection & localized fallback templates in the AI service',
        'Deployed web interface prototype (Team The Mavericks)',
      ],
      planned: [
        'End-to-end validated five-language support (English, Hindi, Bengali, Odia, Telugu) across the full user journey',
        'Expanded verified regional public-health document corpus',
      ],
    },
    repoUrl: 'https://github.com/IronMan-47/Health-Bridge-AI-SVH',
    liveUrl: 'https://svh-the-mavericks.vercel.app/',
    liveLabel: 'Live Web Prototype',
    visualType: 'healthbridge-rag',
    metricsHighlights: [
      { label: 'Recognition', value: 'Grand Finalist' },
      { label: 'Retrieval', value: 'ChromaDB + Gemini' },
      { label: 'Languages', value: 'EN Core · 5 Planned' },
    ],
  },
  {
    id: 'desert-segmentation',
    title: 'Desert Semantic Segmentation',
    shortTitle: 'Desert Semantic Segmentation',
    tagline:
      'End-to-end PyTorch pixel-wise semantic segmentation pipeline on ~2,857 synthetic desert images (540×960) with class-wise and mean IoU evaluation.',
    category: 'Computer Vision · Deep Learning',
    priority: 'standard',
    statusBadge: 'Computer Vision Pipeline',
    technologies: ['Python', 'PyTorch', 'OpenCV', 'NumPy', 'Semantic Segmentation'],
    problem:
      'Off-road desert perception requires dense pixel-level classification across visually similar terrain textures rather than coarse bounding-box detection.',
    objective:
      'Build a reproducible end-to-end PyTorch segmentation training, evaluation, and visual prediction workflow on an organizer-provided synthetic desert dataset.',
    architecture: [
      'Modular PyTorch pipeline: Custom Dataset ingestion -> Deterministic mask-to-class-index mapping -> Training/validation loops -> Per-class & mean IoU evaluator -> Prediction overlay visualizer.',
    ],
    implementation: [
      'Implemented a custom PyTorch Dataset class and OpenCV/NumPy preprocessing pipeline for ~2,857 RGB frames and masks at 540×960 resolution.',
      'Built deterministic mask-to-class-index conversion, training and validation loops, and class-wise plus mean Intersection-over-Union (IoU) evaluation.',
      'Created prediction inspection workflows rendering input frames, ground-truth masks, and predicted segmentation maps side by side.',
    ],
    challenges: [
      'Maintaining exact pixel-to-class index alignment across mask loading and resizing without introducing interpolation label corruption.',
      'Evaluating minority terrain classes fairly where global pixel accuracy hides class imbalance.',
    ],
    decisions: [
      'Evaluated model outputs with class-wise IoU alongside mean IoU rather than relying on overall pixel accuracy.',
      'Reported exact verified pipeline scope without publishing unverified benchmark figures while the repository remains private/local.',
    ],
    results:
      'Completed end-to-end PyTorch training, class-wise/mean IoU evaluation, and qualitative visualization workflows across ~2,857 synthetic desert images (540×960).',
    repoUrl: null,
    repoNote: 'Private / local academic pipeline — repository link pending public upload.',
    liveUrl: null,
    visualType: 'desert-segmentation',
    metricsHighlights: [
      { label: 'Dataset Size', value: '~2,857 Images' },
      { label: 'Resolution', value: '540 × 960 px' },
      { label: 'Evaluation', value: 'Class & Mean IoU' },
    ],
  },
  {
    id: 'financial-spending',
    title: 'Financial Spending Behaviour Predictor',
    shortTitle: 'Financial Behaviour ML',
    tagline:
      'Controlled ML study on ~32,424 synthetic records comparing direct-feature target leakage (~98% accuracy) against realistic indirect-feature generalization (~51% accuracy).',
    category: 'Machine Learning · Data Science',
    priority: 'standard',
    statusBadge: 'Scikit-learn Study',
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Decision Trees'],
    problem:
      'Training tabular classifiers on raw features directly used to derive ground-truth labels inflates validation accuracy while masking poor real-world generalization.',
    objective:
      'Demonstrate target data leakage quantitatively by building and comparing two Decision Tree pipelines on ~32,424 synthetic financial records.',
    architecture: [
      'Dual-model Scikit-learn evaluation & CLI inference program: shared Pandas preprocessing/encoding -> Model 1 (16 features with direct income/expenses/savings) vs. Model 2 (12 indirect features).',
    ],
    implementation: [
      'Performed EDA, identifier column pruning, missing loan-type imputation, and categorical encoding across 32,424 records and 4 behavior classes (Saver, Balanced, Spender, OverSpender).',
      'Engineered expense_ratio, savings_ratio, and debt_to_income_ratio features and built an interactive CLI predictor running both models side by side.',
    ],
    challenges: [
      'Keeping categorical encoding and feature ordering synchronized across two models expecting different feature subsets (16 vs. 12 features).',
      'Diagnosing and documenting why ~98% accuracy was an artifact of target leakage rather than genuine predictive generalization.',
    ],
    decisions: [
      'Preserved both Model 1 (~98% accuracy, with leakage) and Model 2 (~51% accuracy, leakage-free) inside the CLI so users directly observe the accuracy-vs-realism trade-off.',
    ],
    results:
      'Published open-source repository and VIT Bhopal CSA2001 project report documenting the ~98% vs. ~51% controlled ablation across 32,424 records.',
    repoUrl: 'https://github.com/IronMan-47/Financial-Spending-Behaviour-Classifier',
    liveUrl: null,
    visualType: 'financial-ml',
    metricsHighlights: [
      { label: 'Records', value: '32,424 Rows' },
      { label: 'Model 1 (Leakage)', value: '~98% Acc' },
      { label: 'Model 2 (Realistic)', value: '~51% Acc' },
    ],
  },
];
