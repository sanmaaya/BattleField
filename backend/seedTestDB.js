const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Hackathon = require('./models/Hackathon');
const Team = require('./models/Team');
const Submission = require('./models/Submission');
const Review = require('./models/Review');

const seed = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to database.');

    // Clear existing data
    console.log('Clearing existing data...');
    await Review.deleteMany({});
    await Submission.deleteMany({});
    await Team.deleteMany({});
    await Hackathon.deleteMany({});
    await User.deleteMany({});
    console.log('Data cleared.');

    // ─── Users ───────────────────────────────────────────────────────────────
    console.log('Seeding users...');

    const admin = await User.create({
      name: 'Platform Administrator',
      email: 'admin@example.com',
      password: 'password123',
      role: 'Admin'
    });

    const organizer1 = await User.create({
      name: 'TechArena Events',
      email: 'organizer@example.com',
      password: 'password123',
      role: 'Organizer',
      isApproved: true
    });

    const organizer2 = await User.create({
      name: 'InnovateCon Host',
      email: 'organizer2@example.com',
      password: 'password123',
      role: 'Organizer',
      isApproved: true
    });

    const organizer3 = await User.create({
      name: 'Global Hack Foundation',
      email: 'organizer3@example.com',
      password: 'password123',
      role: 'Organizer',
      isApproved: true
    });

    const judge1 = await User.create({ name: 'Dr. Sarah Chen',       email: 'judge1@example.com', password: 'password123', role: 'Judge' });
    const judge2 = await User.create({ name: 'Prof. Marcus Wright',  email: 'judge2@example.com', password: 'password123', role: 'Judge' });
    const judge3 = await User.create({ name: 'Aisha Patel',          email: 'judge3@example.com', password: 'password123', role: 'Judge' });
    const judge4 = await User.create({ name: 'Liam O\'Connor',       email: 'judge4@example.com', password: 'password123', role: 'Judge' });
    const judge5 = await User.create({ name: 'Yuki Tanaka',          email: 'judge5@example.com', password: 'password123', role: 'Judge' });

    const alice   = await User.create({ name: 'Alice Zhao',      email: 'alice@example.com',   password: 'password123', role: 'Participant' });
    const bob     = await User.create({ name: 'Bob Nguyen',      email: 'bob@example.com',     password: 'password123', role: 'Participant' });
    const charlie = await User.create({ name: 'Charlie Rao',     email: 'charlie@example.com', password: 'password123', role: 'Participant' });
    const diana   = await User.create({ name: 'Diana Müller',    email: 'diana@example.com',   password: 'password123', role: 'Participant' });
    const evan    = await User.create({ name: 'Evan Park',       email: 'evan@example.com',    password: 'password123', role: 'Participant' });

    console.log('Users seeded.');

    // ─── Helper ───────────────────────────────────────────────────────────────
    const d = (iso) => new Date(iso);
    const allJudges = [judge1._id, judge2._id, judge3._id, judge4._id, judge5._id];

    // ─── Hackathons ───────────────────────────────────────────────────────────
    console.log('Seeding hackathons...');

    // ---- 2024 COMPLETED -------------------------------------------------------
    const h1 = await Hackathon.create({
      title: 'Genesis Hack 2024',
      description: 'The very first Battlefield hackathon — 48 hours of pure innovation, kicking off our journey in January 2024.',
      theme: 'Open Innovation',
      startDate:            d('2024-01-15T09:00:00Z'),
      endDate:              d('2024-01-17T18:00:00Z'),
      registrationDeadline: d('2024-01-10T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['DevBoost Inc.', 'CodeCraft Labs'],
      grandPrize: '$2,500 Cash + Pioneer NFT Badge',
      rules: 'All code must be written during the hackathon. Open-source libraries allowed.',
      problemStatements: [
        { title: 'Smart City Dashboard', description: 'Build a real-time dashboard for city-wide IoT sensor data.' },
        { title: 'Accessibility Toolkit', description: 'Create tools that improve web accessibility for visually impaired users.' }
      ]
    });

    const h2 = await Hackathon.create({
      title: 'AI Spring Sprint 2024',
      description: 'Battle of machine learning models — NLP, vision, and reinforcement learning challenges across 3 days.',
      theme: 'AI / ML',
      startDate:            d('2024-03-10T09:00:00Z'),
      endDate:              d('2024-03-13T18:00:00Z'),
      registrationDeadline: d('2024-03-05T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 2, maxTeamSize: 5,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge2._id, judge3._id],
      sponsors: ['NeuralNest', 'DataPulse Analytics'],
      grandPrize: '$5,000 NVIDIA API Credits + RTX 4090 GPU',
      rules: 'Use any ML framework. Models must be original work.',
      problemStatements: [
        { title: 'Medical Image Segmentation', description: 'Detect anomalies in chest X-ray scans using deep learning.' },
        { title: 'Fake News Classifier', description: 'Build an NLP model to classify news articles as real or fake.' }
      ]
    });

    const h3 = await Hackathon.create({
      title: 'FinTech Forge 2024',
      description: 'Design the future of digital finance — DeFi wallets, fraud detection, and micro-lending platforms.',
      theme: 'FinTech',
      startDate:            d('2024-04-20T09:00:00Z'),
      endDate:              d('2024-04-22T18:00:00Z'),
      registrationDeadline: d('2024-04-15T23:59:59Z'),
      mode: 'Offline',
      location: 'Mumbai, India',
      organizer: organizer3._id,
      minTeamSize: 2, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge2._id, judge4._id, judge5._id],
      sponsors: ['BlockChainX', 'PaySpark'],
      entryFee: 500,
      grandPrize: '₹3,00,000 INR + BlockChainX Incubator Access',
      problemStatements: [
        { title: 'UPI Fraud Detection', description: 'Build a real-time system to detect fraudulent UPI transactions.' },
        { title: 'Micro-lending Platform', description: 'Create a platform to connect rural borrowers with lenders.' }
      ]
    });

    const h4 = await Hackathon.create({
      title: 'GreenCode Earth Hack 2024',
      description: 'Code for the planet — sustainability tracking, carbon footprint calculators, and eco-routing apps.',
      theme: 'ClimaTech',
      startDate:            d('2024-06-05T09:00:00Z'),
      endDate:              d('2024-06-08T18:00:00Z'),
      registrationDeadline: d('2024-05-30T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 3,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge3._id, judge5._id],
      sponsors: ['EcoVerse Foundation', 'Green API'],
      grandPrize: '$3,500 Carbon Offset Fund Donation in Team Name',
      problemStatements: [
        { title: 'Carbon Tracker App', description: 'Build a mobile-first app to track and offset personal carbon emissions.' },
        { title: 'Smart Waste Sorting', description: 'Use computer vision to automate household waste classification.' }
      ]
    });

    const h5 = await Hackathon.create({
      title: 'Cyber Siege 2024',
      description: 'Capture-the-flag meets hackathon — break defenses, patch vulnerabilities, and build hardened systems.',
      theme: 'Cybersecurity',
      startDate:            d('2024-07-14T09:00:00Z'),
      endDate:              d('2024-07-16T18:00:00Z'),
      registrationDeadline: d('2024-07-10T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 1, maxTeamSize: 3,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge2._id, judge3._id, judge4._id],
      sponsors: ['SecureShield Corp', 'VaultNet'],
      grandPrize: '$4,000 Bug Bounty Vouchers + OSCP Exam Vouchers',
      problemStatements: [
        { title: 'Zero-Day Simulator', description: 'Simulate and patch a zero-day vulnerability in a given web app.' },
        { title: 'Phishing Detector', description: 'Develop a browser extension that detects phishing URLs in real time.' }
      ]
    });

    const h6 = await Hackathon.create({
      title: 'HealthByte Summit 2024',
      description: 'Merging healthcare and technology — telemedicine, patient data analytics, and AI diagnostics.',
      theme: 'HealthTech',
      startDate:            d('2024-08-20T09:00:00Z'),
      endDate:              d('2024-08-23T18:00:00Z'),
      registrationDeadline: d('2024-08-15T23:59:59Z'),
      mode: 'Offline',
      location: 'Bengaluru, India',
      organizer: organizer3._id,
      minTeamSize: 2, maxTeamSize: 5,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['MedLogic', 'CareAI Labs'],
      grandPrize: '₹4,50,000 INR + 1 Year MedLogic Cloud Hosting',
      problemStatements: [
        { title: 'Remote Patient Monitor', description: 'Build a wearable-integrated dashboard for real-time patient vitals.' },
        { title: 'Symptom Checker Bot', description: 'Create an LLM-powered chatbot for preliminary symptom analysis.' }
      ]
    });

    const h7 = await Hackathon.create({
      title: 'EdTech Breakthrough 2024',
      description: 'Reimagine education — adaptive learning engines, AI tutors, and peer-learning gamification.',
      theme: 'EdTech',
      startDate:            d('2024-09-14T09:00:00Z'),
      endDate:              d('2024-09-16T18:00:00Z'),
      registrationDeadline: d('2024-09-10T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge2._id, judge5._id],
      sponsors: ['LearnSpark', 'EduTech Global'],
      grandPrize: '$3,000 EdTech Accelerator Grant',
      problemStatements: [
        { title: 'Adaptive Quiz Engine', description: 'Build an AI-powered quiz system that adapts difficulty to the student.' },
        { title: 'Peer Mentorship App', description: 'Design a platform connecting college students with industry mentors.' }
      ]
    });

    const h8 = await Hackathon.create({
      title: 'Web3 Genesis Bowl 2024',
      description: 'Decentralize everything — smart contracts, NFT utilities, and DAO governance tooling.',
      theme: 'Web3 / Blockchain',
      startDate:            d('2024-10-18T09:00:00Z'),
      endDate:              d('2024-10-21T18:00:00Z'),
      registrationDeadline: d('2024-10-12T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 2, maxTeamSize: 5,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge3._id, judge4._id, judge5._id],
      sponsors: ['ChainLabs', 'EtherBuild'],
      grandPrize: '2.5 ETH + ChainLabs Mentorship Program',
      problemStatements: [
        { title: 'Decentralized Identity', description: 'Build a self-sovereign identity system using blockchain.' },
        { title: 'DAO Voting Platform', description: 'Create a transparent, tamper-proof DAO voting mechanism.' }
      ]
    });

    const h9 = await Hackathon.create({
      title: 'RoboWars Autumn 2024',
      description: 'Robots vs algorithms — autonomous navigation, swarm intelligence, and computer vision pipelines.',
      theme: 'Robotics / Embedded',
      startDate:            d('2024-11-10T09:00:00Z'),
      endDate:              d('2024-11-13T18:00:00Z'),
      registrationDeadline: d('2024-11-05T23:59:59Z'),
      mode: 'Offline',
      location: 'Chennai, India',
      organizer: organizer3._id,
      minTeamSize: 2, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge2._id, judge4._id],
      sponsors: ['BotForge', 'SiliconWave'],
      entryFee: 1000,
      grandPrize: '₹5,00,000 INR + RoboKit Pro hardware packages',
      problemStatements: [
        { title: 'Warehouse Bot', description: 'Program a bot to autonomously sort and shelve packages in a warehouse sim.' },
        { title: 'Swarm Coordination', description: 'Demonstrate emergent swarm behavior for search-and-rescue scenarios.' }
      ]
    });

    const h10 = await Hackathon.create({
      title: 'Year-End Code Clash 2024',
      description: 'The grand finale of 2024 — a 72-hour marathon across all tracks: AI, Web, Security, and FinTech.',
      theme: 'Open Innovation',
      startDate:            d('2024-12-20T09:00:00Z'),
      endDate:              d('2024-12-23T18:00:00Z'),
      registrationDeadline: d('2024-12-15T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 5,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['TechArena Corp', 'HackVerse Foundation', 'DevBoost Inc.'],
      grandPrize: '$10,000 USD Cash + Battlefield Champions trophy',
      problemStatements: [
        { title: 'AI Agent Marketplace', description: 'Build a marketplace where users can discover and deploy AI agents.' },
        { title: 'Unified Auth SDK', description: 'Create a single SDK for multi-provider SSO and biometric login.' }
      ]
    });

    // ---- 2025 COMPLETED -------------------------------------------------------
    const h11 = await Hackathon.create({
      title: 'New Horizons Hack 2025',
      description: 'Kick off 2025 with a bang — the first major hackathon of the year welcoming over 500 participants.',
      theme: 'Open Innovation',
      startDate:            d('2025-01-18T09:00:00Z'),
      endDate:              d('2025-01-20T18:00:00Z'),
      registrationDeadline: d('2025-01-12T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 1, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge3._id, judge5._id],
      sponsors: ['BootstrapAI', 'StartKit Labs'],
      grandPrize: '$5,000 AWS Credits + BootstrapAI Incubation',
      problemStatements: [
        { title: 'Personal Finance Bot', description: 'AI bot that categorizes expenses and suggests savings goals.' },
        { title: 'Event Discovery App', description: 'Hyperlocal event aggregator with personalized recommendations.' }
      ]
    });

    const h12 = await Hackathon.create({
      title: 'AgriHack Spring 2025',
      description: 'Technology meets agriculture — precision farming, crop disease detection, and yield prediction.',
      theme: 'AgriTech',
      startDate:            d('2025-03-05T09:00:00Z'),
      endDate:              d('2025-03-08T18:00:00Z'),
      registrationDeadline: d('2025-02-28T23:59:59Z'),
      mode: 'Offline',
      location: 'Pune, India',
      organizer: organizer3._id,
      minTeamSize: 2, maxTeamSize: 4,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge2._id, judge4._id, judge5._id],
      sponsors: ['KisanTech', 'FarmAI Foundation'],
      grandPrize: '₹3,50,000 INR + FarmAI Smart Device Kits',
      problemStatements: [
        { title: 'Crop Disease Detector', description: 'Identify plant diseases from leaf images using transfer learning.' },
        { title: 'Yield Predictor', description: 'Predict farm yield using satellite data and weather APIs.' }
      ]
    });

    const h13 = await Hackathon.create({
      title: 'QuantumLeap Hackfest 2025',
      description: 'Push the boundaries of quantum computing — variational algorithms, quantum ML, and circuit optimization.',
      theme: 'Quantum Computing',
      startDate:            d('2025-04-12T09:00:00Z'),
      endDate:              d('2025-04-15T18:00:00Z'),
      registrationDeadline: d('2025-04-07T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 3,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['QuantumWave', 'IBMq Partner'],
      grandPrize: '$6,000 Cash + Access to IBM Quantum Computations',
      problemStatements: [
        { title: 'Quantum Route Optimizer', description: 'Use QAOA to solve vehicle routing on a quantum simulator.' },
        { title: 'Quantum Sentiment Model', description: 'Implement a quantum-classical hybrid NLP model.' }
      ]
    });

    const h14 = await Hackathon.create({
      title: 'Space & Satellite Hack 2025',
      description: 'Code for the cosmos — satellite imagery analysis, orbit simulation, and space debris tracking.',
      theme: 'SpaceTech',
      startDate:            d('2025-05-24T09:00:00Z'),
      endDate:              d('2025-05-27T18:00:00Z'),
      registrationDeadline: d('2025-05-18T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 1, maxTeamSize: 5,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge1._id, judge2._id, judge3._id],
      sponsors: ['ISRO Partners', 'OrbitalData Inc.'],
      grandPrize: '$8,000 Cash + Satellite Access Time Allocation',
      problemStatements: [
        { title: 'Debris Avoidance System', description: 'Model and detect near-miss events using TLE orbital data.' },
        { title: 'Flood Mapping Tool', description: 'Use Sentinel-2 imagery to map flood-affected regions in real time.' }
      ]
    });

    const h15 = await Hackathon.create({
      title: 'Mobile Mayhem 2025',
      description: 'Flutter vs React Native — build cross-platform apps that push the limits of mobile UX.',
      theme: 'Mobile Dev',
      startDate:            d('2025-06-14T09:00:00Z'),
      endDate:              d('2025-06-16T18:00:00Z'),
      registrationDeadline: d('2025-06-08T23:59:59Z'),
      mode: 'Online',
      organizer: organizer3._id,
      minTeamSize: 1, maxTeamSize: 3,
      isRegistrationOpen: false,
      isDraft: false, publishingFeePaid: true,
      judges: [judge3._id, judge4._id, judge5._id],
      sponsors: ['AppForge', 'MobileFirst Labs'],
      grandPrize: '$4,000 USD + Google Play & App Store Publishing packages',
      problemStatements: [
        { title: 'Offline-First Fitness App', description: 'Build a fitness tracker that works fully offline with background sync.' },
        { title: 'AR Navigation App', description: 'Implement indoor AR navigation using phone camera and sensors.' }
      ]
    });

    // ---- ONGOING (August 2026) -----------------------------------------------
    const h16 = await Hackathon.create({
      title: 'Mega Hackathon 2026',
      description: 'The ultimate battlefield for AI developers. Showcase your autonomous agents, RAG pipelines, and deep learning systems.',
      theme: 'AI / Agents',
      startDate:            d('2026-07-20T09:00:00Z'),
      endDate:              d('2026-08-25T18:00:00Z'),
      registrationDeadline: d('2026-08-19T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 4,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['NeuralNest', 'DataPulse Analytics', 'TechArena Corp'],
      grandPrize: '$15,000 USD + H100 GPU Hosting for 6 Months',
      rules: 'All code must be written during the hackathon. APIs and open-source models are allowed.',
      problemStatements: [
        { title: 'Multi-Agent Orchestrator', description: 'Build a system where multiple LLM agents collaborate to solve complex tasks.' },
        { title: 'RAG Knowledge Base', description: 'Create a production-ready RAG pipeline over a large document corpus.' }
      ]
    });

    const h17 = await Hackathon.create({
      title: 'Cyber Defend Arena 2026',
      description: 'Test your security instincts — identify vulnerabilities, build defense agents, and harden live systems.',
      theme: 'Cybersecurity',
      startDate:            d('2026-08-01T09:00:00Z'),
      endDate:              d('2026-09-05T18:00:00Z'),
      registrationDeadline: d('2026-08-28T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 2, maxTeamSize: 4,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge2._id, judge3._id, judge4._id],
      sponsors: ['SecureShield Corp', 'VaultNet', 'CipherX'],
      grandPrize: '$12,000 USD + SecureShield security consulting contract',
      rules: 'No attacks on real external systems. Use only provided sandbox environments.',
      problemStatements: [
        { title: 'API Rate Limit Bypass', description: 'Find and patch a rate-limit bypass in a provided REST API.' },
        { title: 'Malware Sandbox', description: 'Build a safe execution environment to analyze malware behavior.' }
      ]
    });

    const h18 = await Hackathon.create({
      title: 'EcoWeb HackVerse 2026',
      description: 'Build carbon-conscious web applications, design energy-efficient pipelines, and calculate digital footprints.',
      theme: 'ClimaTech / Web3',
      startDate:            d('2026-08-10T09:00:00Z'),
      endDate:              d('2026-09-15T18:00:00Z'),
      registrationDeadline: d('2026-09-05T23:59:59Z'),
      mode: 'Offline',
      location: 'San Francisco, CA',
      organizer: organizer3._id,
      minTeamSize: 1, maxTeamSize: 3,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge1._id, judge4._id, judge5._id],
      sponsors: ['EcoVerse Foundation', 'GreenAPI', 'ChainLabs'],
      grandPrize: '$10,000 USD + GreenAPI platform credits',
      problemStatements: [
        { title: 'Carbon Offset Marketplace', description: 'Build a Web3 marketplace for verified carbon offset credits.' },
        { title: 'Green CDN Monitor', description: 'Track and reduce the carbon cost of CDN asset delivery.' }
      ]
    });

    // ---- UPCOMING (Sep 2026 onward) ------------------------------------------
    const h19 = await Hackathon.create({
      title: 'HealthAI Grand Prix 2026',
      description: 'AI meets medicine at scale — diagnostic models, clinical NLP, and patient outcome prediction systems.',
      theme: 'HealthTech / AI',
      startDate:            d('2026-09-20T09:00:00Z'),
      endDate:              d('2026-09-23T18:00:00Z'),
      registrationDeadline: d('2026-09-14T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 5,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['MedLogic', 'CareAI Labs', 'BioData Corp'],
      grandPrize: '$18,000 USD + MedLogic incubation program opportunity',
      problemStatements: [
        { title: 'Clinical Note Summarizer', description: 'Summarize long clinical notes into structured patient summaries using LLMs.' },
        { title: 'Drug Interaction Checker', description: 'Build an AI model to flag dangerous drug-drug interactions.' }
      ]
    });

    const h20 = await Hackathon.create({
      title: 'DevOps & Cloud Rumble 2026',
      description: 'CI/CD pipelines, infrastructure-as-code, and cloud-native architectures — automate everything.',
      theme: 'DevOps / Cloud',
      startDate:            d('2026-10-10T09:00:00Z'),
      endDate:              d('2026-10-13T18:00:00Z'),
      registrationDeadline: d('2026-10-05T23:59:59Z'),
      mode: 'Online',
      organizer: organizer2._id,
      minTeamSize: 1, maxTeamSize: 4,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge1._id, judge2._id, judge3._id],
      sponsors: ['CloudNova', 'K8sFusion', 'PipelineAI'],
      grandPrize: '$10,000 USD + 1 Year Free K8sFusion Cluster Support',
      problemStatements: [
        { title: 'Self-Healing Infra', description: 'Build a Kubernetes operator that auto-remediates pod failures.' },
        { title: 'Cost Optimizer Bot', description: 'Create a bot that analyzes cloud bills and recommends cost-saving actions.' }
      ]
    });

    const h21 = await Hackathon.create({
      title: 'Winter Code Slam 2026',
      description: 'The season finale — 72 hours, all tracks, biggest prizes of the year. Defend your Battlefield title.',
      theme: 'Open Innovation',
      startDate:            d('2026-12-19T09:00:00Z'),
      endDate:              d('2026-12-22T18:00:00Z'),
      registrationDeadline: d('2026-12-13T23:59:59Z'),
      mode: 'Online',
      organizer: organizer1._id,
      minTeamSize: 1, maxTeamSize: 5,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: allJudges,
      sponsors: ['TechArena Corp', 'HackVerse Foundation', 'NeuralNest', 'DevBoost Inc.'],
      grandPrize: '$25,000 USD Cash + Elite Champions Pass',
      problemStatements: [
        { title: 'Autonomous Code Review Bot', description: 'An AI agent that reviews PRs, suggests fixes, and enforces style guides.' },
        { title: 'Unified Observability Platform', description: 'Aggregate logs, metrics, and traces from microservices into one UI.' }
      ]
    });

    const h22 = await Hackathon.create({
      title: 'AR/VR Frontier Hack 2027',
      description: 'Spatial computing is here — build immersive AR experiences, VR workspaces, and mixed-reality games.',
      theme: 'AR / VR',
      startDate:            d('2027-02-14T09:00:00Z'),
      endDate:              d('2027-02-17T18:00:00Z'),
      registrationDeadline: d('2027-02-08T23:59:59Z'),
      mode: 'Offline',
      location: 'Hyderabad, India',
      organizer: organizer3._id,
      minTeamSize: 2, maxTeamSize: 4,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge3._id, judge4._id, judge5._id],
      sponsors: ['MetaForge Labs', 'SpatialAI'],
      grandPrize: '₹10,000,000 INR + MetaQuest 3 Developer Edition headsets',
      problemStatements: [
        { title: 'Virtual Classroom', description: 'Build a VR-based classroom with real-time collaboration tools.' },
        { title: 'AR Navigation Layer', description: 'Design an AR overlay for real-world pedestrian navigation.' }
      ]
    });

    console.log('Hackathons seeded. Total:', 22);

    // ─── Teams ────────────────────────────────────────────────────────────────
    console.log('Seeding teams...');

    const team1 = await Team.create({
      name: 'Alpha Coders',
      hackathon: h16._id,
      leader: alice._id,
      members: [alice._id, bob._id],
      status: 'Approved'
    });

    const team2 = await Team.create({
      name: 'Neural Knights',
      hackathon: h1._id,
      leader: charlie._id,
      members: [charlie._id, diana._id, evan._id],
      status: 'Approved'
    });

    const team3 = await Team.create({
      name: 'ByteStorm',
      hackathon: h2._id,
      leader: diana._id,
      members: [diana._id, evan._id],
      status: 'Approved'
    });

    console.log('Teams seeded.');

    // ─── Submissions ──────────────────────────────────────────────────────────
    console.log('Seeding submissions...');

    await Submission.create({
      projectName: 'Alpha HealthAI Agent',
      problemStatement: 'Difficulty tracking health diagnostics locally in real-time.',
      solution: 'A secure MERN-based LLM diagnostics coordinator dashboard.',
      description: 'Full stack LLM coordinator using localized models and patient profiles.',
      githubUrl: 'https://github.com/sanmaaya/BattleField',
      liveDemoUrl: 'https://battlefield-demo.vercel.app',
      techStack: ['React', 'Express', 'MongoDB', 'Tailwind', 'LangChain'],
      team: team1._id,
      hackathon: h16._id,
      submittedBy: alice._id,
      status: 'Submitted'
    });

    await Submission.create({
      projectName: 'SmartCity Pulse',
      problemStatement: 'Fragmented city IoT sensor data makes urban planning difficult.',
      solution: 'Unified real-time IoT dashboard aggregating all city sensors.',
      description: 'Node.js + WebSocket backend streaming sensor data into a React dashboard with animated charts.',
      githubUrl: 'https://github.com/example/smartcity-pulse',
      liveDemoUrl: 'https://smartcity-pulse.netlify.app',
      techStack: ['React', 'Node.js', 'WebSocket', 'Chart.js', 'MongoDB'],
      team: team2._id,
      hackathon: h1._id,
      submittedBy: charlie._id,
      status: 'Under Review'
    });

    await Submission.create({
      projectName: 'FakeScope NLP',
      problemStatement: 'Misinformation spreading faster than fact-checking.',
      solution: 'Fine-tuned BERT classifier with 94% accuracy on fake news detection.',
      description: 'FastAPI backend serving a fine-tuned BERT model with a React explanation UI.',
      githubUrl: 'https://github.com/example/fakescope',
      liveDemoUrl: 'https://fakescope.vercel.app',
      techStack: ['Python', 'FastAPI', 'BERT', 'HuggingFace', 'React'],
      team: team3._id,
      hackathon: h2._id,
      submittedBy: diana._id,
      status: 'Under Review'
    });

    console.log('Submissions seeded.');

    console.log('\n✅ Seeding complete!');
    console.log('─────────────────────────────────────────────');
    console.log('  Organizers : 3  |  Judges : 5  |  Participants : 5');
    console.log('  Hackathons : 22 (15 Completed, 3 Ongoing, 4 Upcoming)');
    console.log('  Teams : 3  |  Submissions : 3');
    console.log('─────────────────────────────────────────────');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
