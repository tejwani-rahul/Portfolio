export const projectsData = [
  {
    id: 'nextorbit',
    title: 'NextOrbit — Career & Skill Learning Platform',
    summary: 'Multi-agent MERN career platform that generates structured learning roadmaps using live market data and semantic vector search.',
    flow: ['Counselor', 'Architect', 'Builder', 'Integrator'],
    highlights: [
      'Architected a multi-agent LLM pipeline (Architect, Builder, Integrator) ingesting live market data via the Tavily API.',
      'Engineered semantic caching and intent matching using MongoDB Atlas Vector Search and BGE embeddings.',
      'Optimized real-time streaming responses with context windowing to reduce perceived latency.',
      'Implemented Clerk authentication, Cloudinary media uploads, and Redux Toolkit state management.'
    ],
    description: 'Architected a multi-agent LLM system (Architect, Builder, Integrator) ingesting live market data via Tavily API to autonomously generate structured learning roadmaps. Engineered a semantic search pipeline (MongoDB Atlas Vector Index + BGE embeddings) to match user intent to relevant paths, optimized real-time streaming responses with context windowing to reduce latency, and implemented Clerk authentication, Cloudinary uploads, and Redux state management.',
    image: '/assets/images/nextorbit.webp',
    imagePosition: 'object-top',
    status: 'May 2026',
    categories: ['full-stack', 'ai-ml'],
    metrics: ['Multi-agent LLM System', 'MongoDB Atlas Vector Search', 'LLMs', 'AI Orchestration'],
    tech: ['MERN Stack', 'MongoDB Atlas Vector', 'LLM Orchestration', 'Tavily API', 'Redux Toolkit'],
    repoUrl: 'https://github.com/tejwani-rahul/nextorbit',
    liveUrl: null
  },
  {
    id: 'multimodal-commentary',
    title: 'Multimodal Commentary System',
    summary: 'Automated cricket commentary pipeline combining ViT-GPT2 captioning, CLIP shot disambiguation, and gTTS speech synthesis.',
    flow: ['Cricket Image', 'ViT-GPT2', 'CLIP Check', 'gTTS Audio'],
    highlights: [
      'Fine-tuned ViT-GPT2 with PyTorch and Transformers using data augmentation to generate play-by-play shot commentary.',
      'Used OpenAI CLIP to disambiguate visually similar strokes such as Cover Drive vs. Straight Drive.',
      'Synthesized British-accent spoken commentary via gTTS and shipped an interactive Gradio demo.'
    ],
    description: 'Built an automated cricket commentary pipeline in PyTorch and Transformers that fine-tunes ViT-GPT2 with data augmentation to generate play-by-play shot commentary. Used OpenAI CLIP to disambiguate similar strokes (Cover Drive vs. Straight Drive), converted commentary to British-accent audio via gTTS, and shipped an interactive Gradio demo.',
    image: '/assets/images/multimodal-Commentary-System.webp',
    status: 'Dec 2025',
    categories: ['ai-ml'],
    metrics: ['ViT-GPT2 Fine-Tuning', 'CLIP Shot Classification', 'gTTS Audio + Gradio UI'],
    tech: ['PyTorch', 'Transformers', 'ViT-GPT2', 'CLIP', 'Gradio'],
    repoUrl: null,
    liveUrl: null
  },
  {
    id: 'invoice-automation',
    title: 'Invoice Intake & Approval Automation',
    summary: 'Self-hosted n8n workflow in Docker converting PDF invoices into validated ClickUp tasks and multi-tier email approvals.',
    flow: ['PDF Intake', 'LLM JSON', 'Math & Limits', 'ClickUp + Review'],
    highlights: [
      'Extracted vendor, dates, line items, and totals into structured JSON via LLM JSON Mode.',
      'Validated line-item arithmetic, tax totals, and approval thresholds before routing decisions.',
      'Auto-approved low-value invoices or dispatched 3-button Gmail approval emails synced back to ClickUp tasks.',
      'Backed by API retries, non-fatal PDF attachments, a Config node, and a dedicated error-alert workflow.'
    ],
    description: 'Built an end-to-end n8n invoice workflow (self-hosted in Docker) turning uploaded PDFs into tracked ClickUp tasks. A structured LLM extracts vendor, dates, line items, and totals into JSON; rules verify line-item math, tax totals, and approval limits to auto-approve low-value invoices or send a three-button review email. Syncs task states with decision comments, backed by API retries, non-fatal PDF attachment, a Config node, and an error-alert workflow.',
    image: '/assets/images/invoice-automation.webp',
    status: 'Oct 2026',
    categories: ['ai-ml'],
    metrics: ['Structured LLM JSON', 'Math & Limit Validation', '3-Button Email Review', 'Error Alert Workflow'],
    tech: ['n8n', 'Docker', 'ClickUp API', 'LLM JSON Mode', 'Gmail'],
    repoUrl: 'https://github.com/tejwani-rahul/n8n-invoice-approval-automation',
    liveUrl: null
  },
  {
    id: 'waypoint',
    title: 'Waypoint: Advanced Browser Session Manager',
    summary: 'Privacy-first, zero-dependency Manifest V3 Chrome extension for saving, organizing, and recovering multi-window tab workspaces.',
    flow: ['Snapshot', 'Workspaces', 'Local Storage', 'Auto-Recover'],
    highlights: [
      'Organizes hundreds of tabs across multiple browser windows into instant-switch Workspaces.',
      'Runs a continuous background tracking service worker to gracefully recover lost sessions.',
      'Built zero-dependency with JavaScript (ES6+) and Chrome Extension Manifest V3 APIs.'
    ],
    description: 'Waypoint is a privacy-first, zero-dependency Chrome extension built to solve the complex problem of browser session management and data loss. It allows users to tame tab-clutter by saving, organizing, and instantly context-switching between distinct "Workspaces" containing hundreds of tabs across multiple windows. Beyond manual workspace management, Waypoint features a continuous background tracking system designed to gracefully recover lost sessions.',
    image: '/assets/images/waypoint-extension.webp',
    status: 'Sep 2026',
    categories: ['full-stack'],
    metrics: ['Browser Session Management', 'Automated Recovery Engine', 'Chrome Extension API (Manifest V3)'],
    tech: ['JavaScript (ES6+)', 'Chrome Extension API', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/tejwani-rahul/waypoint-extension',
    liveUrl: null
  },
  {
    id: 'aerial-detection',
    title: 'Aerial Object Detection from Drone Footage',
    summary: 'YOLOv8 multi-class aerial detector trained on VisDrone for 10 vehicle and pedestrian categories from drone imagery.',
    flow: ['Drone Frames', 'Mosaic Aug', 'YOLOv8', '10 Classes'],
    highlights: [
      'Trained YOLOv8 in PyTorch across VisDrone classes including pedestrians, cars, buses, trucks, vans, and motorcycles.',
      'Applied mosaic and mixup augmentations alongside multi-scale training strategies.',
      'Conducted ablation studies across dataset variants and hyperparameters to optimize low-altitude detection accuracy.'
    ],
    description: 'Trained YOLOv8 on the VisDrone dataset for real-time multi-class detection (pedestrians, cars, buses, trucks, vans, motorcycles, bicycles, tricycles) from drone/aerial imagery. Iteratively improving model performance through extended training epochs, mosaic augmentation, and multi-scale training strategies. Conducting ablation studies across dataset variants and hyperparameter configurations to optimize detection accuracy for low altitude aerial scenes.',
    image: '/assets/images/aerial-detection.webp',
    status: 'Jun 2026',
    categories: ['ai-ml'],
    metrics: ['YOLOv8', 'Dataset: VisDrone', 'Augmentations: Mosaic & Mixup'],
    tech: ['YOLOv8', 'PyTorch', 'Python', 'VisDrone Dataset'],
    repoUrl: 'https://github.com/tejwani-rahul/aerial-object-detection',
    liveUrl: null
  },
  {
    id: 'quiz-flashcards',
    title: 'Quiz-Flashcards Platform',
    summary: 'Full-stack MERN learning platform with timed quizzes, flashcards, review reports, leaderboards, and an Admin CRUD dashboard.',
    flow: ['JWT + bcrypt', 'Quizzes & Cards', 'Leaderboards', 'Admin CRUD'],
    highlights: [
      'Built timed quizzes, flashcards mode, attempt review reports, and topic/global leaderboards with React, Express, and Mongoose.',
      'Secured role-based routes for learners and admins using JWT authentication and bcrypt password hashing.',
      'Added Cloudinary image delivery and an Admin dashboard to manage users, topics, quizzes, flashcards, and analytics.'
    ],
    description: 'Built a full-stack MERN learning platform with React, Node.js/Express, and Mongoose featuring timed quizzes, flashcards mode, attempt review reports, and topic/global leaderboards. Secured routes with JWT and bcrypt role-based auth alongside Cloudinary image storage and an Admin dashboard for managing users, topics, quizzes, and analytics.',
    image: '/assets/images/quiz-flashcards-app.webp',
    imagePosition: 'object-top',
    status: 'Oct 2025',
    categories: ['full-stack'],
    metrics: ['JWT + bcrypt RBAC', 'Timed Quizzes & Leaderboards', 'Admin CRUD Dashboard'],
    tech: ['React.js', 'Node.js / Express', 'MongoDB', 'JWT / bcrypt', 'Cloudinary'],
    repoUrl: 'https://github.com/tejwani-rahul/mern-quiz-flashcards-app',
    liveUrl: 'https://mern-quiz-flashcards-app.vercel.app'
  },
  {
    id: 'skin-cancer',
    title: 'Skin Cancer Classifier',
    summary: 'ResNet50 transfer learning CNN trained on 10,015 HAM10000 dermatoscopic images across 7 classes, hitting 81.7% test accuracy.',
    flow: ['HAM10000', 'ResNet50 CNN', '81.7% Acc', 'Gradio UI'],
    highlights: [
      'Fine-tuned an ImageNet-pretrained ResNet50 backbone in TensorFlow/Keras across 10,015 images and 7 skin lesion classes.',
      'Added Conv2D, Dropout (0.4), Dense layers, data augmentation, ReduceLROnPlateau, and EarlyStopping callbacks.',
      'Achieved 81.7% test accuracy (~0.82 weighted F1) and published a Gradio UI returning prediction confidence scores.'
    ],
    description: 'Fine-tuned an ImageNet-pretrained ResNet50 CNN on 10,015 dermatoscopic images (HAM10000) to classify 7 skin lesion types. Built with TensorFlow/Keras using Conv2D, Dropout (0.4), and Dense layers alongside data augmentation, ReduceLROnPlateau, and EarlyStopping, achieving 81.7% test accuracy (~0.82 weighted F1) with an interactive Gradio UI.',
    image: '/assets/images/skin-cancer-classifier.webp',
    imagePosition: 'object-[center_28%]',
    status: 'Jul 2025',
    categories: ['ai-ml'],
    metrics: ['ResNet50 (81.7% Acc / 0.82 F1)', 'HAM10000 (7 Classes)', 'Gradio Inference UI'],
    tech: ['TensorFlow / Keras', 'Python', 'ResNet50', 'Gradio App'],
    repoUrl: 'https://github.com/tejwani-rahul/skin_cancer_classifier',
    liveUrl: null
  },
  {
    id: 'chatbot',
    title: 'Java Chatbot App',
    summary: 'Java SE and Swing desktop AI assistant with MySQL/JDBC authentication and OpenAI API completions.',
    flow: ['Swing Auth', 'JDBC + MySQL', 'SwingWorker', 'OpenAI API'],
    highlights: [
      'Built Login, Signup, and interactive Chat views in Java Swing with structured separation between UI, DB, and API layers.',
      'Stored and validated user credentials in MySQL via JDBC alongside clear-chat and logout controls.',
      'Executed OpenAI API completions on background SwingWorker threads to keep the desktop UI responsive.'
    ],
    description: 'Built a desktop AI assistant in Java SE and Swing featuring Login, Signup, and interactive Chat views backed by a MySQL database via JDBC. Integrated OpenAI API completions with structured component separation, credential validation, clear-chat controls, and background SwingWorker execution to keep the desktop UI responsive.',
    image: '/assets/images/ai-chatbot.webp',
    status: 'Mar 2023',
    categories: ['desktop', 'ai-ml'],
    metrics: ['Swing Auth & Chat GUI', 'MySQL + JDBC Storage', 'OpenAI API Integration'],
    tech: ['Java SE', 'Java Swing', 'OpenAI API', 'JDBC / MySQL'],
    repoUrl: 'https://github.com/tejwani-rahul/ai-chatbot-java',
    liveUrl: null
  },
  {
    id: 'bookstore',
    title: 'Bookstore Management',
    summary: 'Java Swing desktop bookstore client with dual Customer and Admin workflows backed by MySQL via JDBC.',
    flow: ['Swing UI', 'DAO Layer', 'JDBC Pool', 'MySQL DB'],
    highlights: [
      'Supported customer browsing, book search, and order purchasing alongside admin inventory management panels.',
      'Implemented Data Access Object (DAO) architecture with JDBC connectivity and SQL schema persistence in MySQL.'
    ],
    description: 'Built an online bookstore desktop client in Java SE and Swing with dual Customer and Admin workflows backed by MySQL via JDBC. Supports customer browsing, book search, and purchasing alongside admin inventory management using Data Access Object (DAO) architecture and SQL schema integration.',
    image: '/assets/images/bookstore-management.webp',
    status: 'May 2024',
    categories: ['desktop'],
    metrics: ['Customer & Admin Roles', 'DAO + JDBC Architecture', 'MySQL Database'],
    tech: ['Java SE', 'Java Swing', 'JDBC', 'MySQL Database'],
    repoUrl: 'https://github.com/tejwani-rahul/book-store-app-jdbc',
    liveUrl: null
  }
];
