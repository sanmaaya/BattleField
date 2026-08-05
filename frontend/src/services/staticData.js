export const STATIC_HACKATHONS = [
  // ── 2024 COMPLETED ──────────────────────────────────────────────────────────
  {
    _id: 'static-h1',
    title: 'Genesis Hack 2024',
    description: 'The very first Battlefield hackathon — 48 hours of pure innovation kicking off our journey.',
    theme: 'Open Innovation',
    mode: 'Online',
    startDate: '2024-01-15T09:00:00Z',
    endDate: '2024-01-17T18:00:00Z',
    registrationDeadline: '2024-01-10T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['DevBoost Inc.', 'CodeCraft Labs'],
    grandPrize: '$2,500 Cash + Pioneer NFT Badge',
    problemStatements: [
      { title: 'Smart City Dashboard', description: 'Build a real-time dashboard for city-wide IoT sensor data.' },
      { title: 'Accessibility Toolkit', description: 'Create tools that improve web accessibility for visually impaired users.' }
    ]
  },
  {
    _id: 'static-h2',
    title: 'AI Spring Sprint 2024',
    description: 'Battle of ML models — NLP, vision, and reinforcement learning challenges across 3 days.',
    theme: 'AI / ML',
    mode: 'Online',
    startDate: '2024-03-10T09:00:00Z',
    endDate: '2024-03-13T18:00:00Z',
    registrationDeadline: '2024-03-05T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 5,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['NeuralNest', 'DataPulse Analytics'],
    grandPrize: '$5,000 NVIDIA API Credits + RTX 4090 GPU',
    problemStatements: [
      { title: 'Medical Image Segmentation', description: 'Detect anomalies in chest X-ray scans using deep learning.' },
      { title: 'Fake News Classifier', description: 'Build an NLP model to classify news articles as real or fake.' }
    ]
  },
  {
    _id: 'static-h3',
    title: 'FinTech Forge 2024',
    description: 'Design the future of digital finance — DeFi wallets, fraud detection, and micro-lending platforms.',
    theme: 'FinTech',
    mode: 'Offline',
    location: 'Mumbai, India',
    startDate: '2024-04-20T09:00:00Z',
    endDate: '2024-04-22T18:00:00Z',
    registrationDeadline: '2024-04-15T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['BlockChainX', 'PaySpark'],
    entryFee: 500,
    grandPrize: '₹3,00,000 INR + BlockChainX Incubator Access',
    problemStatements: [
      { title: 'UPI Fraud Detection', description: 'Build a real-time system to detect fraudulent UPI transactions.' },
      { title: 'Micro-lending Platform', description: 'Create a platform to connect rural borrowers with lenders.' }
    ]
  },
  {
    _id: 'static-h4',
    title: 'GreenCode Earth Hack 2024',
    description: 'Code for the planet — sustainability tracking, carbon footprint calculators, and eco-routing apps.',
    theme: 'ClimaTech',
    mode: 'Online',
    startDate: '2024-06-05T09:00:00Z',
    endDate: '2024-06-08T18:00:00Z',
    registrationDeadline: '2024-05-30T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 3,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['EcoVerse Foundation', 'Green API'],
    grandPrize: '$3,500 Carbon Offset Fund Donation in Team Name',
    problemStatements: [
      { title: 'Carbon Tracker App', description: 'Build a mobile-first app to track and offset personal carbon emissions.' },
      { title: 'Smart Waste Sorting', description: 'Use computer vision to automate household waste classification.' }
    ]
  },
  {
    _id: 'static-h5',
    title: 'Cyber Siege 2024',
    description: 'Capture-the-flag meets hackathon — break defenses, patch vulnerabilities, and build hardened systems.',
    theme: 'Cybersecurity',
    mode: 'Online',
    startDate: '2024-07-14T09:00:00Z',
    endDate: '2024-07-16T18:00:00Z',
    registrationDeadline: '2024-07-10T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 3,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['SecureShield Corp', 'VaultNet'],
    grandPrize: '$4,000 Bug Bounty Vouchers + OSCP Exam Vouchers',
    problemStatements: [
      { title: 'Zero-Day Simulator', description: 'Simulate and patch a zero-day vulnerability in a given web app.' },
      { title: 'Phishing Detector', description: 'Develop a browser extension that detects phishing URLs in real time.' }
    ]
  },
  {
    _id: 'static-h6',
    title: 'HealthByte Summit 2024',
    description: 'Merging healthcare and technology — telemedicine, patient data analytics, and AI diagnostics.',
    theme: 'HealthTech',
    mode: 'Offline',
    location: 'Bengaluru, India',
    startDate: '2024-08-20T09:00:00Z',
    endDate: '2024-08-23T18:00:00Z',
    registrationDeadline: '2024-08-15T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 5,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['MedLogic', 'CareAI Labs'],
    grandPrize: '₹4,50,000 INR + 1 Year MedLogic Cloud Hosting',
    problemStatements: [
      { title: 'Remote Patient Monitor', description: 'Build a wearable-integrated dashboard for real-time patient vitals.' },
      { title: 'Symptom Checker Bot', description: 'Create an LLM-powered chatbot for preliminary symptom analysis.' }
    ]
  },
  {
    _id: 'static-h7',
    title: 'EdTech Breakthrough 2024',
    description: 'Reimagine education — adaptive learning engines, AI tutors, and peer-learning gamification.',
    theme: 'EdTech',
    mode: 'Online',
    startDate: '2024-09-14T09:00:00Z',
    endDate: '2024-09-16T18:00:00Z',
    registrationDeadline: '2024-09-10T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['LearnSpark', 'EduTech Global'],
    grandPrize: '$3,000 EdTech Accelerator Grant',
    problemStatements: [
      { title: 'Adaptive Quiz Engine', description: 'Build an AI-powered quiz system that adapts difficulty to the student.' },
      { title: 'Peer Mentorship App', description: 'Design a platform connecting college students with industry mentors.' }
    ]
  },
  {
    _id: 'static-h8',
    title: 'Web3 Genesis Bowl 2024',
    description: 'Decentralize everything — smart contracts, NFT utilities, and DAO governance tooling.',
    theme: 'Web3 / Blockchain',
    mode: 'Online',
    startDate: '2024-10-18T09:00:00Z',
    endDate: '2024-10-21T18:00:00Z',
    registrationDeadline: '2024-10-12T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 5,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['ChainLabs', 'EtherBuild'],
    grandPrize: '2.5 ETH + ChainLabs Mentorship Program',
    problemStatements: [
      { title: 'Decentralized Identity', description: 'Build a self-sovereign identity system using blockchain.' },
      { title: 'DAO Voting Platform', description: 'Create a transparent, tamper-proof DAO voting mechanism.' }
    ]
  },
  {
    _id: 'static-h9',
    title: 'RoboWars Autumn 2024',
    description: 'Robots vs algorithms — autonomous navigation, swarm intelligence, and computer vision pipelines.',
    theme: 'Robotics / Embedded',
    mode: 'Offline',
    location: 'Chennai, India',
    startDate: '2024-11-10T09:00:00Z',
    endDate: '2024-11-13T18:00:00Z',
    registrationDeadline: '2024-11-05T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['BotForge', 'SiliconWave'],
    entryFee: 1000,
    grandPrize: '₹5,00,000 INR + RoboKit Pro hardware packages',
    problemStatements: [
      { title: 'Warehouse Bot', description: 'Program a bot to autonomously sort and shelve packages in a warehouse sim.' },
      { title: 'Swarm Coordination', description: 'Demonstrate emergent swarm behavior for search-and-rescue scenarios.' }
    ]
  },
  {
    _id: 'static-h10',
    title: 'Year-End Code Clash 2024',
    description: 'The grand finale of 2024 — a 72-hour marathon across AI, Web, Security, and FinTech tracks.',
    theme: 'Open Innovation',
    mode: 'Online',
    startDate: '2024-12-20T09:00:00Z',
    endDate: '2024-12-23T18:00:00Z',
    registrationDeadline: '2024-12-15T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 5,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['TechArena Corp', 'HackVerse Foundation', 'DevBoost Inc.'],
    grandPrize: '$10,000 USD Cash + Battlefield Champions trophy',
    problemStatements: [
      { title: 'AI Agent Marketplace', description: 'Build a marketplace where users can discover and deploy AI agents.' },
      { title: 'Unified Auth SDK', description: 'Create a single SDK for multi-provider SSO and biometric login.' }
    ]
  },
  // ── 2025 COMPLETED ──────────────────────────────────────────────────────────
  {
    _id: 'static-h11',
    title: 'New Horizons Hack 2025',
    description: 'Kick off 2025 with a bang — welcoming over 500 participants in the biggest January hackathon yet.',
    theme: 'Open Innovation',
    mode: 'Online',
    startDate: '2025-01-18T09:00:00Z',
    endDate: '2025-01-20T18:00:00Z',
    registrationDeadline: '2025-01-12T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['BootstrapAI', 'StartKit Labs'],
    grandPrize: '$5,000 AWS Credits + BootstrapAI Incubation',
    problemStatements: [
      { title: 'Personal Finance Bot', description: 'AI bot that categorizes expenses and suggests savings goals.' },
      { title: 'Event Discovery App', description: 'Hyperlocal event aggregator with personalized recommendations.' }
    ]
  },
  {
    _id: 'static-h12',
    title: 'AgriHack Spring 2025',
    description: 'Technology meets agriculture — precision farming, crop disease detection, and yield prediction.',
    theme: 'AgriTech',
    mode: 'Offline',
    location: 'Pune, India',
    startDate: '2025-03-05T09:00:00Z',
    endDate: '2025-03-08T18:00:00Z',
    registrationDeadline: '2025-02-28T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['KisanTech', 'FarmAI Foundation'],
    grandPrize: '₹3,50,000 INR + FarmAI Smart Device Kits',
    problemStatements: [
      { title: 'Crop Disease Detector', description: 'Identify plant diseases from leaf images using transfer learning.' },
      { title: 'Yield Predictor', description: 'Predict farm yield using satellite data and weather APIs.' }
    ]
  },
  {
    _id: 'static-h13',
    title: 'QuantumLeap Hackfest 2025',
    description: 'Push the limits of quantum computing — variational algorithms, quantum ML, and circuit optimization.',
    theme: 'Quantum Computing',
    mode: 'Online',
    startDate: '2025-04-12T09:00:00Z',
    endDate: '2025-04-15T18:00:00Z',
    registrationDeadline: '2025-04-07T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 3,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['QuantumWave', 'IBMq Partner'],
    grandPrize: '$6,000 Cash + Access to IBM Quantum Computations',
    problemStatements: [
      { title: 'Quantum Route Optimizer', description: 'Use QAOA to solve vehicle routing on a quantum simulator.' },
      { title: 'Quantum Sentiment Model', description: 'Implement a quantum-classical hybrid NLP model.' }
    ]
  },
  {
    _id: 'static-h14',
    title: 'Space & Satellite Hack 2025',
    description: 'Code for the cosmos — satellite imagery analysis, orbit simulation, and space debris tracking.',
    theme: 'SpaceTech',
    mode: 'Online',
    startDate: '2025-05-24T09:00:00Z',
    endDate: '2025-05-27T18:00:00Z',
    registrationDeadline: '2025-05-18T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 5,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['ISRO Partners', 'OrbitalData Inc.'],
    grandPrize: '$8,000 Cash + Satellite Access Time Allocation',
    problemStatements: [
      { title: 'Debris Avoidance System', description: 'Model and detect near-miss events using TLE orbital data.' },
      { title: 'Flood Mapping Tool', description: 'Use Sentinel-2 imagery to map flood-affected regions in real time.' }
    ]
  },
  {
    _id: 'static-h15',
    title: 'Mobile Mayhem 2025',
    description: 'Flutter vs React Native — build cross-platform apps that push the limits of mobile UX.',
    theme: 'Mobile Dev',
    mode: 'Online',
    startDate: '2025-06-14T09:00:00Z',
    endDate: '2025-06-16T18:00:00Z',
    registrationDeadline: '2025-06-08T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 3,
    status: 'Completed',
    isRegistrationOpen: false,
    sponsors: ['AppForge', 'MobileFirst Labs'],
    grandPrize: '$4,000 USD + Google Play & App Store Publishing packages',
    problemStatements: [
      { title: 'Offline-First Fitness App', description: 'Build a fitness tracker that works fully offline with background sync.' },
      { title: 'AR Navigation App', description: 'Implement indoor AR navigation using phone camera and sensors.' }
    ]
  },
  // ── ONGOING (August 2026) ────────────────────────────────────────────────────
  {
    _id: 'static-h16',
    title: 'Mega Hackathon 2026',
    description: 'The ultimate battlefield for AI developers. Showcase your autonomous agents, RAG pipelines, and deep learning systems.',
    theme: 'AI / Agents',
    mode: 'Online',
    startDate: '2026-07-20T09:00:00Z',
    endDate: '2026-08-25T18:00:00Z',
    registrationDeadline: '2026-08-19T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 4,
    status: 'Ongoing',
    isRegistrationOpen: true,
    sponsors: ['NeuralNest', 'DataPulse Analytics', 'TechArena Corp'],
    grandPrize: '$15,000 USD + H100 GPU Hosting for 6 Months',
    problemStatements: [
      { title: 'Multi-Agent Orchestrator', description: 'Build a system where multiple LLM agents collaborate to solve complex tasks.' },
      { title: 'RAG Knowledge Base', description: 'Create a production-ready RAG pipeline over a large document corpus.' }
    ]
  },
  {
    _id: 'static-h17',
    title: 'Cyber Defend Arena 2026',
    description: 'Test your security instincts — identify vulnerabilities, build defense agents, and harden live systems.',
    theme: 'Cybersecurity',
    mode: 'Online',
    startDate: '2026-08-01T09:00:00Z',
    endDate: '2026-09-05T18:00:00Z',
    registrationDeadline: '2026-08-28T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Ongoing',
    isRegistrationOpen: true,
    sponsors: ['SecureShield Corp', 'VaultNet', 'CipherX'],
    grandPrize: '$12,000 USD + SecureShield security consulting contract',
    problemStatements: [
      { title: 'API Rate Limit Bypass', description: 'Find and patch a rate-limit bypass in a provided REST API.' },
      { title: 'Malware Sandbox', description: 'Build a safe execution environment to analyze malware behavior.' }
    ]
  },
  {
    _id: 'static-h18',
    title: 'EcoWeb HackVerse 2026',
    description: 'Build carbon-conscious web applications, design energy-efficient pipelines, and calculate digital footprints.',
    theme: 'ClimaTech / Web3',
    mode: 'Offline',
    location: 'San Francisco, CA',
    startDate: '2026-08-10T09:00:00Z',
    endDate: '2026-09-15T18:00:00Z',
    registrationDeadline: '2026-09-05T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 3,
    status: 'Ongoing',
    isRegistrationOpen: true,
    sponsors: ['EcoVerse Foundation', 'GreenAPI', 'ChainLabs'],
    grandPrize: '$10,000 USD + GreenAPI platform credits',
    problemStatements: [
      { title: 'Carbon Offset Marketplace', description: 'Build a Web3 marketplace for verified carbon offset credits.' },
      { title: 'Green CDN Monitor', description: 'Track and reduce the carbon cost of CDN asset delivery.' }
    ]
  },
  // ── UPCOMING ─────────────────────────────────────────────────────────────────
  {
    _id: 'static-h19',
    title: 'HealthAI Grand Prix 2026',
    description: 'AI meets medicine at scale — diagnostic models, clinical NLP, and patient outcome prediction systems.',
    theme: 'HealthTech / AI',
    mode: 'Online',
    startDate: '2026-09-20T09:00:00Z',
    endDate: '2026-09-23T18:00:00Z',
    registrationDeadline: '2026-09-14T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 5,
    status: 'Upcoming',
    isRegistrationOpen: true,
    sponsors: ['MedLogic', 'CareAI Labs', 'BioData Corp'],
    grandPrize: '$18,000 USD + MedLogic incubation program opportunity',
    problemStatements: [
      { title: 'Clinical Note Summarizer', description: 'Summarize long clinical notes into structured patient summaries using LLMs.' },
      { title: 'Drug Interaction Checker', description: 'Build an AI model to flag dangerous drug-drug interactions.' }
    ]
  },
  {
    _id: 'static-h20',
    title: 'DevOps & Cloud Rumble 2026',
    description: 'CI/CD pipelines, infrastructure-as-code, and cloud-native architectures — automate everything.',
    theme: 'DevOps / Cloud',
    mode: 'Online',
    startDate: '2026-10-10T09:00:00Z',
    endDate: '2026-10-13T18:00:00Z',
    registrationDeadline: '2026-10-05T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 4,
    status: 'Upcoming',
    isRegistrationOpen: true,
    sponsors: ['CloudNova', 'K8sFusion', 'PipelineAI'],
    grandPrize: '$10,000 USD + 1 Year Free K8sFusion Cluster Support',
    problemStatements: [
      { title: 'Self-Healing Infra', description: 'Build a Kubernetes operator that auto-remediates pod failures.' },
      { title: 'Cost Optimizer Bot', description: 'Create a bot that analyzes cloud bills and recommends cost-saving actions.' }
    ]
  },
  {
    _id: 'static-h21',
    title: 'Winter Code Slam 2026',
    description: 'The season finale — 72 hours, all tracks, biggest prizes of the year. Defend your Battlefield title.',
    theme: 'Open Innovation',
    mode: 'Online',
    startDate: '2026-12-19T09:00:00Z',
    endDate: '2026-12-22T18:00:00Z',
    registrationDeadline: '2026-12-13T23:59:59Z',
    minTeamSize: 1, maxTeamSize: 5,
    status: 'Upcoming',
    isRegistrationOpen: true,
    sponsors: ['TechArena Corp', 'HackVerse Foundation', 'NeuralNest', 'DevBoost Inc.'],
    grandPrize: '$25,000 USD Cash + Elite Champions Pass',
    problemStatements: [
      { title: 'Autonomous Code Review Bot', description: 'An AI agent that reviews PRs, suggests fixes, and enforces style guides.' },
      { title: 'Unified Observability Platform', description: 'Aggregate logs, metrics, and traces from microservices into one UI.' }
    ]
  },
  {
    _id: 'static-h22',
    title: 'AR/VR Frontier Hack 2027',
    description: 'Spatial computing is here — build immersive AR experiences, VR workspaces, and mixed-reality games.',
    theme: 'AR / VR',
    mode: 'Offline',
    location: 'Hyderabad, India',
    startDate: '2027-02-14T09:00:00Z',
    endDate: '2027-02-17T18:00:00Z',
    registrationDeadline: '2027-02-08T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Upcoming',
    isRegistrationOpen: true,
    sponsors: ['MetaForge Labs', 'SpatialAI'],
    grandPrize: '₹10,000,000 INR + MetaQuest 3 Developer Edition headsets',
    problemStatements: [
      { title: 'Virtual Classroom', description: 'Build a VR-based classroom with real-time collaboration tools.' },
      { title: 'AR Navigation Layer', description: 'Design an AR overlay for real-world pedestrian navigation.' }
    ]
  },
];
