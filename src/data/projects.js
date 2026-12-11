export const projectsData = [
  {
    id: 'nextorbit',
    title: 'NextOrbit — Career & Skill Learning Platform',
    summary: 'Full-stack AI career mentor combining a 3-phase multi-agent roadmap engine, hybrid semantic search, SSE streaming, and verifiable PDF credentials.',
    problem: 'Generic AI chat tools give unstructured career advice without prerequisite ordering, hands-on progression, or resilience under rate limits. NextOrbit pairs Ikigai discovery with dependency-ordered roadmaps, adaptive lessons, skill quizzes, community groups, and verifiable PDF certificates.',
    flow: ['PathFinder (SSE)', 'Curriculum Architect', 'Curriculum Builder', 'Integration Manager', 'Quizzes & PDFKit'],
    highlights: [
      'Ikigai-based PathFinder AI counselor backed by live Tavily search, SSE response streaming, and ~4k-token context memory.',
      '3-phase roadmap generator: Curriculum Architect orders dependencies, Curriculum Builder adds concepts/case studies/capstones, and Integration Manager injects missing links.',
      'Adaptive Beginner-to-Advanced paths with AI-expanded analogies and exercises, plus per-skill quizzes and attempt score analytics.',
      'Community forum supporting topic groups, posts, comments, likes, follows, notifications, and Multer/Cloudinary media uploads.',
      'Verifiable completion certificates and progress reports generated with PDFKit and public verification links.'
    ],
    engineering: [
      'Model Cascade Engine: detects 429 rate-limit errors, respects retry-after headers, and automatically falls over across Gemini -> Groq -> OpenRouter.',
      'Deterministic Cache Hashing: computes SHA256(careerName + sorted(categories + tools)) to reuse identical roadmaps and avoid duplicate LLM generation.',
      '3-Layer Hybrid Search: checks exact alias matches first, then HuggingFace BGE-large embedding similarity, with MongoDB Atlas Vector Search fallback.',
      'Auth & Request Deduplication: injects Clerk JWTs via Axios interceptors, deduplicates in-flight API calls, and auto-syncs users on first login.'
    ],
    outcomes: [
      'Maintains generation reliability across rate limits and provider failures via automated cascade failover and deterministic cache hits.',
      'Streams interactive mentoring over SSE while producing structured, verifiable skill progression and PDF credentials.'
    ],
    description: 'Full-stack AI career mentor combining multi-agent LLM orchestration, 3-layer hybrid search (aliases, BGE-large embeddings, MongoDB Atlas Vector Search), SSE streaming, fault-tolerant model cascade failover, and verifiable PDFKit certificates.',
    image: '/assets/images/nextorbit.webp',
    imageWidth: 800,
    imageHeight: 533,
    imagePosition: 'object-top',
    status: 'May 2026',
    categories: ['full-stack', 'ai-ml'],
    metrics: ['3-Phase Multi-Agent Engine', 'Model Cascade Failover', '3-Layer Hybrid Vector Search', 'Verifiable PDFKit Credentials'],
    tech: ['MERN Stack', 'Multi-Agent AI', 'MongoDB Vector Search', 'Gemini / Groq', 'Clerk Auth', 'React 19', 'Node.js / Express', 'Redux Toolkit', 'Tailwind CSS v4', 'OpenRouter', 'HF BGE-large', 'Tavily API', 'PDFKit', 'Cloudinary'],
    repoUrl: 'https://github.com/tejwani-rahul/nextorbit',
    liveUrl: null
  },
  {
    id: 'multimodal-commentary',
    title: 'Generative Cricket Commentary Bot',
    summary: 'Automated multimodal sports commentary pipeline combining ViT-GPT2 image captioning, OpenAI CLIP shot disambiguation, and British-accent gTTS audio.',
    problem: 'Still cricket match images carry no spoken narration, and generic image captioners struggle to tell closely related batting strokes apart. This pipeline pairs Vision Transformer feature extraction, CLIP stroke disambiguation, GPT-2 commentary generation, and gTTS speech synthesis in an interactive Gradio app.',
    flow: ['Cricket Image', 'ViT Encoder', 'CLIP Shot Check', 'GPT-2 Caption', 'gTTS Audio (UK)'],
    highlights: [
      'Image Understanding: extracts visual features from cricket shot photography (Kaggle Cricket Shot Dataset) using a Vision Transformer (ViT).',
      'Shot Classification: distinguishes visually similar strokes such as Cover Drive vs. Straight Drive with OpenAI CLIP.',
      'Caption Generation: produces context-aware play-by-play commentary lines via GPT-2 (e.g., "A glorious cover drive").',
      'Audio Synthesis & Demo: converts generated commentary into British-accent speech with gTTS inside an interactive Gradio interface.'
    ],
    engineering: [
      'Two-Model Visual Conditioning: combines ViT-GPT2 sequence captioning with OpenAI CLIP stroke discrimination to keep commentary accurate on near-identical shots.',
      'Self-Contained Inference App: wires PyTorch and HuggingFace Transformers models straight into gTTS audio generation through a Gradio UI.'
    ],
    outcomes: [
      'Delivers end-to-end text and British-accent audio play-by-play cricket commentary directly from uploaded shot images.'
    ],
    description: 'Automated deep learning sports commentary system built with Python, PyTorch, and Transformers combining ViT-GPT2 image captioning, OpenAI CLIP shot disambiguation (Cover Drive vs. Straight Drive), British-accent gTTS audio synthesis, and a Gradio interface.',
    image: '/assets/images/multimodal-Commentary-System.webp',
    imageWidth: 800,
    imageHeight: 534,
    status: 'Dec 2025',
    categories: ['ai-ml'],
    metrics: ['ViT-GPT2 Captioning', 'OpenAI CLIP Shot Check', 'gTTS (UK) + Gradio UI'],
    tech: ['PyTorch', 'Transformers', 'ViT-GPT2', 'OpenAI CLIP', 'gTTS', 'Gradio'],
    repoUrl: null,
    liveUrl: null
  },
  {
    id: 'invoice-automation',
    title: 'Invoice Intake & Approval Automation',
    summary: 'Self-hosted n8n workflow converting PDF invoices into validated ClickUp tasks with Groq JSON extraction and one-click Gmail approvals.',
    problem: 'Manual invoice processing requires reading unstructured PDFs, verifying line-item math, chasing approvals over email, and updating boards by hand. This n8n pipeline automates intake, validation, and human-in-the-loop review while keeping ClickUp synced at every stage.',
    flow: ['PDF Form Upload', 'Groq LLM (JSON)', 'Math & Date Rules', 'ClickUp (Submitted)', 'Gmail 3-Button Review'],
    highlights: [
      'Serves an n8n PDF upload form, extracts text, and calls Groq (JSON mode, temperature 0) to extract vendor, invoice number, date, currency, subtotal, tax, total, line items, and summary.',
      'Creates a ClickUp task in Submitted with the source PDF attached, auto-approving clean invoices under the configured limit (default 500).',
      'Moves flagged or over-limit invoices to Reviewing and pauses execution on a three-button Gmail email (Approve, Request changes, Reject) using single-use private resume URLs.',
      'Updates ClickUp to Approved, Changes Needed, or Rejected on button click, logs the decision comment, and emails confirmation with the task link.'
    ],
    engineering: [
      'Deterministic Validation Rules: verifies readable PDF text, positive total, vendor/invoice fields, line items summing to subtotal, subtotal + tax = total, non-future dates, and approval thresholds.',
      'Non-Fatal Attachment & Retries: retries Groq LLM calls and ClickUp task creation while isolating PDF attachment errors so failed file uploads never halt an invoice run.',
      'Timeout & Error Isolation: keeps timed-out reviews (default 120 min) safely in Reviewing with an explanatory comment, backed by a dedicated Gmail error-alert workflow.',
      'Centralized Config Node: stores Groq/ClickUp credentials, List ID, auto-approve threshold, and timeouts in one Config node.'
    ],
    outcomes: [
      'Ships as two Docker-hosted n8n workflows (main approval pipeline + Gmail error alert) integrating ClickUp API v2 and Gmail OAuth2.',
      'Tracks every invoice across five explicit ClickUp stages: Submitted, Reviewing, Changes Needed, Approved, and Rejected.'
    ],
    description: 'Self-hosted Docker n8n workflow turning uploaded PDF invoices into tracked ClickUp tasks with Groq JSON Mode extraction, deterministic math/limit validation, single-use 3-button Gmail approval links, and a dedicated error-alert workflow.',
    image: '/assets/images/invoice-automation.webp',
    imageWidth: 800,
    imageHeight: 500,
    status: 'Oct 2026',
    categories: ['ai-ml'],
    metrics: ['Groq JSON Mode', 'Math & Limit Rules', '3-Button Email Review', 'Error Alert Workflow'],
    tech: ['n8n', 'Docker', 'Groq LLM API', 'ClickUp API v2', 'Gmail OAuth2'],
    repoUrl: 'https://github.com/tejwani-rahul/n8n-invoice-approval-automation',
    liveUrl: null
  },
  {
    id: 'waypoint',
    title: 'Waypoint: Advanced Browser Session Manager',
    summary: 'Privacy-first, zero-dependency Manifest V3 extension (Chrome, Edge, Brave) for saving multi-window workspaces with automated crash recovery.',
    problem: 'Browser crashes, forced reboots, and multi-window tab clutter easily wipe active research contexts. Waypoint separates manual workspace organization from an automated background crash-recovery engine while storing everything locally in chrome.storage.local with zero tracking.',
    flow: ['Tab & Window Events', 'Coalescing Worker', 'sessionQueue (OCC)', 'chrome.storage.local', 'Popup & Dashboard'],
    highlights: [
      'Multi-window workspace management preserving window groupings, tab order, pinned tabs, inline edits, and automatic URL deduplication.',
      'Quick-access popup (popup.html) with real-time window/tab counters, one-click save/launch, expandable previews, and crash restore alerts.',
      'Full-page Workspace Manager (dashboard.html) with instant name/title/URL search, single-window launch, and ?workspace= / ?view= deep-linking.',
      'Dated JSON backup export/import plus Obsidian Dark and Daybreak Light themes with automatic system preference detection.'
    ],
    engineering: [
      'Sole Authoritative Writer & OCC: serializes writes through the service worker sessionQueue via IPC, rejecting stale updates with ERR_CONFLICT (expectedVersion) and deleted targets with ERR_NOT_FOUND.',
      'Event-Driven Coalescing Engine: tracks tab/window lifecycle events via a single-flight worker with shared drain promises, ignoring isolated window closures so multi-window exits never shrink state.',
      '3-Tier Recovery Lifecycle: maintains Current, Previous, and 5-day Safety Net history (enforced via alarms) alongside an isolated Crash Snapshot that cascades cleanly if ignored.',
      'Resilient Restore & Monotonic Sequencing: restoreBrowserWindows validates URL schemes and isolates individual tab failures, while popup/dashboard request IDs drop out-of-order async renders.'
    ],
    outcomes: [
      'Built zero-dependency with native ES modules and Promise APIs across Chrome, Edge, and Brave.',
      'Prevents session truncation using unlimitedStorage and eliminates cross-context race conditions between popup and dashboard.'
    ],
    description: 'Privacy-first, zero-dependency Manifest V3 extension across Chrome, Edge, and Brave combining multi-window workspace management, serialized OCC storage mutations, and a 3-tier event-driven crash recovery engine.',
    image: '/assets/images/waypoint-extension.webp',
    imageWidth: 800,
    imageHeight: 450,
    status: 'Sep 2026',
    categories: ['full-stack'],
    metrics: ['Manifest V3 (Zero Deps)', 'OCC Mutation Queue', '3-Tier Crash Recovery', 'chrome.storage.local'],
    tech: ['JavaScript (ES6+)', 'Manifest V3 APIs', 'Service Workers', 'chrome.storage.local', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/tejwani-rahul/waypoint-extension',
    liveUrl: null
  },
  {
    id: 'aerial-detection',
    title: 'VisDrone Object Detection using YOLOv8',
    summary: 'YOLOv8 aerial object detection pipeline on VisDrone2019 (~10,000+ images, ~343,000+ instances) with SAHI experiments for small, dense urban targets.',
    problem: 'Drone-captured urban scenes pack tiny, overlapping objects—pedestrians, bicycles, tricycles, and vehicles—into complex frames where standard detectors lose small-object recall. This ongoing project explores YOLOv8 training and sliced inference to improve detection on dense aerial imagery.',
    flow: ['VisDrone2019 (~10k+)', 'YOLO Annotations', 'Augmentation & Tuning', 'YOLOv8 + SAHI'],
    highlights: [
      'Prepared the VisDrone2019 dataset (~10,000+ drone images and ~343,000+ bounding-box instances) converted into YOLO-style annotations.',
      'Trained across all 10 dense urban categories: pedestrian, people, bicycle, car, van, truck, tricycle, awning-tricycle, bus, and motor.',
      'Ran baseline YOLOv8 training with data augmentation, resolution tuning, and standard evaluation benchmarks.',
      'Testing experimental SAHI (Slicing Aided Hyper Inference) to boost recall on small and occluded aerial targets.'
    ],
    engineering: [
      'Tunes data augmentation and input resolution against real-time aerial inference feasibility rather than heavy offline-only pipelines.',
      'Compares tiled SAHI inference against standard full-frame passes specifically to recover small vehicles like bicycles, tricycles, and awning-tricycles.'
    ],
    outcomes: [
      'Ongoing experimentation pipeline targeting higher small-object recall in dense urban drone footage.',
      'Established a reproducible YOLO-formatted VisDrone2019 baseline spanning all 10 aerial classes.'
    ],
    description: 'Ongoing YOLOv8 aerial object detection pipeline on VisDrone2019 (~10,000+ images, ~343,000+ annotations across 10 classes), exploring data augmentation, resolution tuning, and SAHI sliced inference for small, occluded urban objects.',
    image: '/assets/images/aerial-detection.webp',
    imageWidth: 800,
    imageHeight: 529,
    status: 'Jun 2026',
    categories: ['ai-ml'],
    metrics: ['YOLOv8 Baseline', 'VisDrone2019 (~343k+ Boxes)', '10 Urban Classes', 'SAHI Small-Object Tuning'],
    tech: ['YOLOv8', 'PyTorch', 'Python', 'VisDrone2019', 'SAHI'],
    repoUrl: 'https://github.com/tejwani-rahul/aerial-object-detection-drone-imagery',
    liveUrl: null
  },
  {
    id: 'quiz-flashcards',
    title: 'MERN Quiz & Flashcards App',
    summary: 'Full-stack MERN learning platform with timed topic quizzes, interactive flashcards, attempt review reports, leaderboards, and an Admin CRUD dashboard.',
    problem: 'Static study sheets lack timed practice, immediate attempt review, and centralized content administration. This platform combines interactive quizzes and flip flashcards for learners with full user and curriculum management for admins.',
    flow: ['JWT + bcrypt Auth', 'Quizzes & Flashcards', 'Review Reports', 'Leaderboards', 'Admin CRUD'],
    highlights: [
      'Topic-based timed quizzes with immediate scoring feedback plus interactive flip-card Flashcards mode for self-paced revision.',
      'Detailed Quiz Reports & Review showing attempt history, scores, and question-by-question right/wrong breakdowns.',
      'Topic-wise and global Leaderboards with achievement/progress tracking across completed assessments.',
      'Dedicated Admin Dashboard for managing users, topics, quizzes, flashcards, quiz reports, and platform engagement analytics.'
    ],
    engineering: [
      'Role-Based Auth & Route Protection: enforces learner and admin access boundaries via Express middleware, JWT tokens, and bcrypt password hashing.',
      'Modular Frontend State: coordinates quiz timers, auth sessions, and REST calls using React Hooks, Context API, React Router, and Axios.',
      'MongoDB/Mongoose + Cloudinary Storage: structures users, topics, quizzes, flashcards, and attempt reports with CDN-backed media uploads.'
    ],
    outcomes: [
      'Deployed live on Vercel with full learner testing, revision, ranking, and admin moderation flows.',
      'Supports end-to-end CRUD administration across content, users, and historical quiz reports.'
    ],
    description: 'Full-stack MERN learning platform built with React, Vite, Node.js/Express, and MongoDB featuring timed quizzes, flashcards mode, attempt review reports, topic/global leaderboards, JWT + bcrypt RBAC, Cloudinary media, and an Admin CRUD dashboard.',
    image: '/assets/images/quiz-flashcards-app.webp',
    imageWidth: 800,
    imageHeight: 534,
    imagePosition: 'object-top',
    status: 'Oct 2025',
    categories: ['full-stack'],
    metrics: ['JWT + bcrypt RBAC', 'Timed Quizzes & Flashcards', 'Leaderboards & Reports', 'Admin CRUD Dashboard'],
    tech: ['React.js', 'Node.js / Express', 'MongoDB / Mongoose', 'JWT / bcrypt', 'Cloudinary', 'Vite', 'Axios', 'Context API'],
    repoUrl: 'https://github.com/tejwani-rahul/mern-quiz-flashcards-app',
    liveUrl: 'https://mern-quiz-flashcards-app.vercel.app'
  },
  {
    id: 'skin-cancer',
    title: 'Skin Cancer Classifier',
    summary: 'Transfer-learning ResNet50 CNN trained on 10,015 HAM10000 dermatoscopic images across 7 skin lesion classes, hitting 81.7% test accuracy (~0.82 F1).',
    problem: 'Early screening across benign and malignant skin lesions requires reliable visual classification. This deep learning pipeline fine-tunes an ImageNet-pretrained ResNet50 backbone on the 10,015-image HAM10000 dataset across 7 diagnostic classes and serves predictions through an interactive Gradio demo.',
    flow: ['HAM10000 (10,015)', 'Data Augmentation', 'ResNet50 + Custom Head', 'Eval (81.7% Acc)', 'Gradio UI'],
    highlights: [
      'Prepared 10,015 dermatoscopic images from HAM10000 metadata across 7 diagnostic classes (akiec, bcc, bkl, df, mel, nv, vasc) split into train, validation, and test sets.',
      'Fine-tuned an ImageNet-pretrained ResNet50 base (top excluded) paired with Conv2D (64 filters, 3x3), MaxPooling2D, Dropout (0.4), Dense (128), Dropout (0.4), and 7-class Softmax.',
      'Generated confusion matrix, full classification report, and sample true-vs-predicted visualizations across test images.',
      'Built an interactive Gradio interface to upload lesion images and inspect class predictions with confidence scores.'
    ],
    engineering: [
      'Optimization & Regularization: compiled with Adam (lr = 0.0001) and categorical cross-entropy, combining training data augmentation with ReduceLROnPlateau and EarlyStopping callbacks.',
      'Transfer Head Refinement: layered an extra Conv2D + MaxPooling block and dual 0.4 dropout stages atop ResNet50 features to stabilize 7-class generalization.'
    ],
    outcomes: [
      'Achieved 81.7% accuracy and ~0.82 weighted F1-score on the HAM10000 test split.',
      'Packaged model inference into a usable Gradio web demo for single-image skin lesion classification.'
    ],
    description: 'Fine-tuned an ImageNet-pretrained ResNet50 CNN on 10,015 HAM10000 dermatoscopic images across 7 lesion classes in TensorFlow/Keras using Conv2D, Dropout (0.4), Dense layers, augmentation, ReduceLROnPlateau, and EarlyStopping, achieving 81.7% test accuracy (~0.82 weighted F1) with an interactive Gradio UI.',
    image: '/assets/images/skin-cancer-classifier.webp',
    imageWidth: 800,
    imageHeight: 533,
    imagePosition: 'object-[center_28%]',
    status: 'Jul 2025',
    categories: ['ai-ml'],
    metrics: ['ResNet50 (81.7% Acc / 0.82 F1)', 'HAM10000 (7 Classes)', 'Gradio Inference UI'],
    tech: ['TensorFlow / Keras', 'Python', 'ResNet50', 'Gradio', 'scikit-learn', 'pandas', 'NumPy', 'Seaborn'],
    repoUrl: 'https://github.com/tejwani-rahul/skin_cancer_classifier',
    liveUrl: null
  },
  {
    id: 'chatbot',
    title: 'Java Swing Chatbot',
    summary: 'Desktop AI chatbot built with Java SE, Java Swing GUI, JDBC/MySQL authentication, and OpenAI API integration.',
    problem: 'Combines account-gated user sessions and conversational AI responses inside a native Java desktop application without relying on a web frontend.',
    flow: ['Swing Login / Signup', 'JDBC Auth (MySQL)', 'OpenAI API', 'Desktop Chat UI'],
    highlights: [
      'Built a multi-screen Java Swing GUI supporting Login, Signup, and interactive Chat views.',
      'Implemented password-based login validation and user account persistence in MySQL using JDBC.',
      'Integrated the OpenAI API to generate AI chatbot responses directly inside the desktop interface.',
      'Added Clear Chat and Logout session controls with modular separation across UI, database, and API components.'
    ],
    engineering: [
      'Component Separation: divides Swing GUI panels, JDBC MySQL database connectivity, and OpenAI API integration into structured Java components.',
      'Database-Backed Sessions: validates user credentials via JDBC against MySQL before granting access to the chat view.'
    ],
    outcomes: [
      'Delivered a complete end-to-end Java desktop chatbot workflow spanning signup, login validation, OpenAI responses, chat clearing, and logout.'
    ],
    description: 'Desktop chatbot built with Java SE and Java Swing featuring Login, Signup, and Chat views, password-based MySQL authentication via JDBC, OpenAI API responses, Clear Chat and Logout controls, and clean separation between application components.',
    image: '/assets/images/ai-chatbot.webp',
    imageWidth: 800,
    imageHeight: 533,
    status: 'Mar 2023',
    categories: ['desktop', 'ai-ml'],
    metrics: ['Swing Auth & Chat GUI', 'MySQL + JDBC Storage', 'OpenAI API Integration'],
    tech: ['Java SE', 'Java Swing', 'JDBC', 'MySQL', 'OpenAI API'],
    repoUrl: 'https://github.com/tejwani-rahul/ai-chatbot-java',
    liveUrl: null
  },
  {
    id: 'bookstore',
    title: 'Book Store App',
    summary: 'Java Swing desktop bookstore with Login/Signup, customer catalog search, cart & checkout, and Admin inventory CRUD backed by MySQL via JDBC.',
    problem: 'Unifies customer book shopping and administrator catalog management inside a Java Swing desktop application backed by MySQL, replacing separate manual inventory and storefront tools.',
    flow: ['Swing Auth', 'Catalog & Search', 'Cart & Checkout', 'Admin CRUD', 'JDBC + MySQL'],
    highlights: [
      'Login and Signup flows separating customer storefront sessions from administrator catalog controls.',
      'Customer dashboard for browsing books, searching the catalog, inspecting book details and descriptions, adding to cart, and checking out.',
      'Administrator dashboard supporting full CRUD operations to add, update, and delete books with full metadata and descriptions.',
      'Relational persistence across users, books, and order workflows stored in MySQL via JDBC.'
    ],
    engineering: [
      'Dual-Role Desktop Architecture: isolates customer browsing/cart/checkout panels from administrator catalog editing inside Java Swing.',
      'JDBC + MySQL Integration: synchronizes catalog updates, searches, and checkout changes against relational MySQL tables.'
    ],
    outcomes: [
      'Delivered a complete desktop bookstore workflow spanning user onboarding, catalog search, shopping cart checkout, and admin CRUD management.'
    ],
    description: 'Desktop online bookstore application built with Java, Java Swing, JDBC, and MySQL featuring Login/Signup, a customer dashboard with browsing, search, book details, cart, and checkout, plus an admin dashboard to add, update, and delete books.',
    image: '/assets/images/bookstore-management.webp',
    imageWidth: 800,
    imageHeight: 416,
    status: 'May 2024',
    categories: ['desktop'],
    metrics: ['Customer & Admin Roles', 'Cart & Checkout Flow', 'Admin Catalog CRUD', 'JDBC + MySQL'],
    tech: ['Java', 'Java Swing', 'JDBC', 'MySQL'],
    repoUrl: 'https://github.com/tejwani-rahul/book-store-app-jdbc',
    liveUrl: null
  }
];
