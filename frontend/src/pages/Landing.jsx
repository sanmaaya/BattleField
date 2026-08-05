import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

// ─── Static fallback hackathon data (shown even if backend is offline) ────────
const STATIC_HACKATHONS = [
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
    mode: 'Hybrid',
    location: 'Hyderabad, India',
    startDate: '2027-02-14T09:00:00Z',
    endDate: '2027-02-17T18:00:00Z',
    registrationDeadline: '2027-02-08T23:59:59Z',
    minTeamSize: 2, maxTeamSize: 4,
    status: 'Upcoming',
    isRegistrationOpen: true,
    sponsors: ['MetaForge Labs', 'SpatialAI'],
    problemStatements: [
      { title: 'Virtual Classroom', description: 'Build a VR-based classroom with real-time collaboration tools.' },
      { title: 'AR Navigation Layer', description: 'Design an AR overlay for real-world pedestrian navigation.' }
    ]
  },
];

// ─── Theme → color config ─────────────────────────────────────────────────────
const THEME_COLORS = {
  'AI / ML':           { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/20' },
  'AI / Agents':       { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/20' },
  'FinTech':           { bg: 'bg-yellow-500/10', text: 'text-yellow-300', border: 'border-yellow-500/20' },
  'ClimaTech':         { bg: 'bg-green-500/10',  text: 'text-green-300',  border: 'border-green-500/20'  },
  'ClimaTech / Web3':  { bg: 'bg-green-500/10',  text: 'text-green-300',  border: 'border-green-500/20'  },
  'Cybersecurity':     { bg: 'bg-red-500/10',    text: 'text-red-300',    border: 'border-red-500/20'    },
  'HealthTech':        { bg: 'bg-pink-500/10',   text: 'text-pink-300',   border: 'border-pink-500/20'   },
  'HealthTech / AI':   { bg: 'bg-pink-500/10',   text: 'text-pink-300',   border: 'border-pink-500/20'   },
  'EdTech':            { bg: 'bg-sky-500/10',    text: 'text-sky-300',    border: 'border-sky-500/20'    },
  'Web3 / Blockchain': { bg: 'bg-orange-500/10', text: 'text-orange-300', border: 'border-orange-500/20' },
  'Robotics / Embedded':{ bg: 'bg-cyan-500/10',  text: 'text-cyan-300',   border: 'border-cyan-500/20'   },
  'AgriTech':          { bg: 'bg-lime-500/10',   text: 'text-lime-300',   border: 'border-lime-500/20'   },
  'Quantum Computing': { bg: 'bg-fuchsia-500/10',text: 'text-fuchsia-300',border: 'border-fuchsia-500/20'},
  'SpaceTech':         { bg: 'bg-indigo-500/10', text: 'text-indigo-300', border: 'border-indigo-500/20' },
  'Mobile Dev':        { bg: 'bg-teal-500/10',   text: 'text-teal-300',   border: 'border-teal-500/20'   },
  'DevOps / Cloud':    { bg: 'bg-blue-500/10',   text: 'text-blue-300',   border: 'border-blue-500/20'   },
  'AR / VR':           { bg: 'bg-rose-500/10',   text: 'text-rose-300',   border: 'border-rose-500/20'   },
  'Open Innovation':   { bg: 'bg-emerald-500/10',text: 'text-emerald-300',border: 'border-emerald-500/20'},
};
const themeColor = (theme) =>
  THEME_COLORS[theme] || { bg: 'bg-white/5', text: 'text-slate-300', border: 'border-white/10' };

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const statusConfig = {
  Completed: { dot: 'bg-slate-500',   badge: 'bg-slate-800 text-slate-400 border-slate-700',     label: 'Completed'   },
  Ongoing:   { dot: 'bg-emerald-400 animate-ping', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', label: '● Live Now'  },
  Upcoming:  { dot: 'bg-yellow-400',  badge: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20', label: 'Upcoming'    },
};

// ─── Single hackathon card ─────────────────────────────────────────────────────
const HackCard = ({ h, isStatic }) => {
  const tc = themeColor(h.theme);
  const sc = statusConfig[h.status] || statusConfig['Upcoming'];
  const isLive = h.status === 'Ongoing';
  const isDone = h.status === 'Completed';

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border transition-all duration-300 overflow-hidden
        ${isLive
          ? 'bg-gradient-to-br from-emerald-950/60 to-slate-900 border-emerald-500/30 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20'
          : isDone
          ? 'bg-slate-900/30 border-white/5 hover:border-white/10'
          : 'bg-slate-900/50 border-white/5 hover:border-yellow-500/25 hover:shadow-md hover:shadow-yellow-500/5'
        }
        hover:-translate-y-1`}
    >
      {/* Top accent bar */}
      {isLive && (
        <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500 opacity-60" />
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded font-mono border ${tc.bg} ${tc.text} ${tc.border}`}>
            {h.theme}
          </span>
          <span className={`text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border font-mono ${sc.badge}`}>
            {sc.label}
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-extrabold uppercase tracking-tight leading-tight mb-2 line-clamp-2
          ${isLive ? 'text-white text-xl' : isDone ? 'text-slate-300 text-lg' : 'text-white text-xl'}`}>
          {h.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 mb-4 flex-1">
          {h.description}
        </p>

        {/* Problem statements preview */}
        {h.problemStatements?.length > 0 && (
          <div className="mb-4 space-y-1.5">
            {h.problemStatements.slice(0, 2).map((ps, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className={`mt-0.5 text-[10px] ${isLive ? 'text-emerald-400' : 'text-slate-500'}`}>◆</span>
                <span className="text-[10px] text-slate-400 leading-snug line-clamp-1">{ps.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Sponsors */}
        {h.sponsors?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {h.sponsors.map((s, i) => (
              <span key={i} className="text-[9px] font-mono text-slate-500 px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Date / mode row */}
        <div className={`border-t pt-4 mt-auto flex justify-between items-center text-[10px] font-mono
          ${isLive ? 'border-emerald-500/20' : 'border-white/5'}`}>
          <div>
            <div className={`text-[8px] uppercase tracking-wider mb-0.5 ${isLive ? 'text-emerald-500' : 'text-slate-600'}`}>
              {isDone ? 'Held' : isLive ? 'Ends' : 'Starts'}
            </div>
            <div className={`font-bold ${isLive ? 'text-emerald-300' : isDone ? 'text-slate-400' : 'text-yellow-300'}`}>
              {isDone ? fmtDate(h.endDate) : isLive ? fmtDate(h.endDate) : fmtDate(h.startDate)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[8px] uppercase tracking-wider mb-0.5 text-slate-600">Mode</div>
            <div className="text-slate-300 font-bold">{h.mode}</div>
            {h.location && <div className="text-slate-500 text-[9px]">{h.location}</div>}
          </div>
          <div className="text-right">
            <div className="text-[8px] uppercase tracking-wider mb-0.5 text-slate-600">Team</div>
            <div className="text-slate-300 font-bold">{h.minTeamSize}–{h.maxTeamSize}</div>
          </div>
        </div>

        {/* CTA */}
        {!isDone && (
          <Link
            to={isStatic ? '/hackathons' : `/hackathons/${h._id}`}
            className={`mt-4 block text-center rounded-xl py-2.5 text-[11px] font-bold transition-all active:scale-[0.98]
              ${isLive
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300 border border-yellow-500/20'
              }`}
          >
            {isLive ? '⚡ Enter Tournament' : '🔔 Register Now'}
          </Link>
        )}
        {isDone && (
          <div className="mt-4 text-center text-[10px] text-slate-600 font-mono py-2">
            TOURNAMENT CONCLUDED
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main Landing component ───────────────────────────────────────────────────
const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [hackathons, setHackathons] = useState(STATIC_HACKATHONS);
  const [isFromAPI, setIsFromAPI] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [activeOverviewTab, setActiveOverviewTab] = useState('participant');

  // Live prize pool counter
  const [livePrize, setLivePrize] = useState(284250);

  useEffect(() => {
    if (user) { navigate('/dashboard', { replace: true }); return; }

    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        if (res.data.success && res.data.data?.length > 0) {
          setHackathons(res.data.data);
          setIsFromAPI(true);
        }
      } catch {
        // silent — static data already set
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, [user, navigate]);

  useEffect(() => {
    const t = setInterval(() => setLivePrize(p => p + Math.floor(Math.random() * 12) + 3), 2800);
    return () => clearInterval(t);
  }, []);

  // Derived lists
  const now = new Date();
  const computeStatus = (h) => {
    if (h.status) return h.status;
    const s = new Date(h.startDate), e = new Date(h.endDate);
    if (now < s) return 'Upcoming';
    if (now >= s && now <= e) return 'Ongoing';
    return 'Completed';
  };

  const enriched = hackathons.map(h => ({ ...h, _status: computeStatus(h) }));

  const tabs = [
    { id: 'all',       label: 'All Tournaments', count: enriched.length },
    { id: 'Ongoing',   label: '⚡ Live Now',      count: enriched.filter(h => h._status === 'Ongoing').length },
    { id: 'Upcoming',  label: '🔔 Upcoming',      count: enriched.filter(h => h._status === 'Upcoming').length },
    { id: 'Completed', label: '🏆 Past Events',   count: enriched.filter(h => h._status === 'Completed').length },
  ];

  const filtered = enriched
    .filter(h => activeTab === 'all' || h._status === activeTab)
    .filter(h =>
      !search ||
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.theme.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      // Live first, then upcoming soonest, then completed latest
      const order = { Ongoing: 0, Upcoming: 1, Completed: 2 };
      if (order[a._status] !== order[b._status]) return order[a._status] - order[b._status];
      return new Date(a.startDate) - new Date(b.startDate);
    });

  const featuredOngoing = enriched.filter(h => h._status === 'Ongoing').slice(0, 3);
  const statsCompleted = enriched.filter(h => h._status === 'Completed').length;
  const statsOngoing   = enriched.filter(h => h._status === 'Ongoing').length;
  const statsUpcoming  = enriched.filter(h => h._status === 'Upcoming').length;

  return (
    <div className="min-h-screen bg-slate-950 text-white relative flex flex-col justify-between overflow-x-hidden">
      {/* Background Image with Radial Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-[800px] bg-cover bg-top bg-no-repeat opacity-15 pointer-events-none mix-blend-lighten"
        style={{ backgroundImage: 'url("/hackathon_battlefield.png")' }}
      />
      <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-transparent via-slate-950/70 to-slate-950 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(ellipse_at_top,transparent_20%,#020617_90%)] pointer-events-none" />

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] bg-gradient-to-b from-indigo-500/8 via-purple-500/4 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-60 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div>
        <Header />

        <main className="max-w-7xl mx-auto px-6 py-16 relative">

          {/* ── Hero ───────────────────────────────────────────────── */}
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              Running Since 2024 · {enriched.length} Tournaments Hosted
            </div>

            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight uppercase">
              WE ARE <br />
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                BATTLEFIELD
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
              Two years of elite developer tournaments. Assemble your squad, compete in AI, security, FinTech, and more — and leave your mark on the leaderboard.
            </p>

            {/* Stats bar */}
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              {[
                { label: 'Tournaments Held', value: statsCompleted, color: 'text-slate-300' },
                { label: 'Live Right Now',   value: statsOngoing,   color: 'text-emerald-400' },
                { label: 'Coming Soon',      value: statsUpcoming,  color: 'text-yellow-400'  },
                { label: 'Prize Pool ($)',   value: `${livePrize.toLocaleString()}+`, color: 'text-indigo-300' },
              ].map(s => (
                <div key={s.label} className="text-center px-6 py-3 rounded-2xl bg-white/5 border border-white/5">
                  <div className={`text-2xl font-black font-mono ${s.color}`}>{s.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Featured Live Tournaments ────────────────────────── */}
          {featuredOngoing.length > 0 && (
            <section className="mb-20">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-400 font-mono">
                  LIVE TOURNAMENTS — REGISTER NOW
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredOngoing.map(h => (
                  <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                ))}
              </div>
            </section>
          )}

          {/* ── Hero CTA buttons ─────────────────────────────────── */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <Link to="/hackathons" className="rounded-xl bg-emerald-500 hover:bg-emerald-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/10 transition-all hover:-translate-y-0.5 active:scale-[0.98]">
              Explore Full Arena
            </Link>
            <Link to="/signup" className="rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 px-8 py-4 text-sm font-bold text-slate-200 transition-all hover:-translate-y-0.5">
              Create Account →
            </Link>
          </div>

          {/* ── Tournament Browser ───────────────────────────────── */}
          <section className="mb-24">
            <div className="text-center mb-10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">ARENA ARCHIVES</span>
              <h2 className="text-3xl font-black uppercase text-white mt-2">ALL TOURNAMENTS</h2>
              <p className="text-slate-400 text-sm mt-2">
                Every hackathon ever hosted on Battlefield — past, present, and future.
                {!isFromAPI && (
                  <span className="ml-2 text-yellow-400 text-xs font-mono">[OFFLINE MODE — showing cached data]</span>
                )}
              </p>
            </div>

            {/* Tab + Search bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
              <div className="flex flex-wrap gap-2">
                {tabs.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border
                      ${activeTab === t.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/15 hover:text-slate-200'
                      }`}
                  >
                    {t.label}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono
                      ${activeTab === t.id ? 'bg-slate-950/30 text-slate-950' : 'bg-white/5 text-slate-500'}`}>
                      {t.count}
                    </span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Search by title or theme…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-500/40 w-full sm:w-64 font-mono"
              />
            </div>

            {/* Cards grid */}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="h-10 w-10 animate-spin rounded-full border-t-2 border-emerald-500" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-white/5 rounded-3xl">
                <p className="text-slate-500 font-mono">No tournaments found for this filter.</p>
              </div>
            ) : (
              <>
                {/* Group by status when showing all */}
                {activeTab === 'all' ? (
                  ['Ongoing', 'Upcoming', 'Completed'].map(status => {
                    const group = filtered.filter(h => h._status === status);
                    if (!group.length) return null;
                    const labels = { Ongoing: '⚡ Live Now', Upcoming: '🔔 Upcoming', Completed: '🏆 Past Events' };
                    return (
                      <div key={status} className="mb-12">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5 font-mono border-b border-white/5 pb-3">
                          {labels[status]} <span className="text-slate-600">({group.length})</span>
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                          {group.map(h => (
                            <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                          ))}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map(h => (
                      <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

          {/* ── Platform OS Section ─────────────────────────────── */}
          <section className="border-t border-white/5 pt-20 mb-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">CLASSIFICATION DIRECTORY</span>
              <h2 className="text-3xl font-black uppercase text-white mt-2">THE ARENA OPERATING SYSTEM</h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                An all-in-one tournament platform configured for every role. Click to view custom terminals.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[
                { id: 'participant', name: 'Participant (Hacker)', icon: '💻' },
                { id: 'organizer',   name: 'Organizer (Host)',     icon: '🛡️' },
                { id: 'judge',       name: 'Judge (Reviewer)',     icon: '⚖️' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveOverviewTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold transition-all duration-300
                    ${activeOverviewTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10 scale-[1.03]'
                      : 'bg-slate-900/40 text-slate-300 border-white/5 hover:border-white/15'
                    }`}
                >
                  <span>{tab.icon}</span><span>{tab.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-900/10 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-3xl pointer-events-none" />

              <div className="space-y-5">
                {activeOverviewTab === 'participant' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // PARTICIPANT
                    </div>
                    <h3 className="text-2xl font-bold text-white">BUILD SQUADS & SUBMIT SOLUTIONS</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Hone your skills in high-fidelity developer tournaments. Assemble your squad using secure 6-character decrypt keys and submit repository URLs for instant evaluation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Register or join squads with unique decrypt keys</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Track milestones and coordinate with teammates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Securely submit project details and GitHub links</li>
                    </ul>
                  </>
                )}
                {activeOverviewTab === 'organizer' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // ORGANIZER
                    </div>
                    <h3 className="text-2xl font-bold text-white">MANAGE THE TOURNAMENT ARENA</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Host elite hackathons with custom parameters — team limits, deadlines, judging criteria, and venues. Approve squads and control registration in real-time.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Launch and modify hackathon rules and dates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Approve / reject registered hacker squads</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Assign expert judges and monitor scoring</li>
                    </ul>
                  </>
                )}
                {activeOverviewTab === 'judge' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // JUDGE
                    </div>
                    <h3 className="text-2xl font-bold text-white">EVALUATE AND ASSIGN RATINGS</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Access the interactive judging dashboard. Review deliverables and grade submissions across custom parameters like Innovation, UI/UX, Scalability, and Presentation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Review project repositories and demo links</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Use precision sliders to score each criterion</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> View live leaderboard updates as you submit ratings</li>
                    </ul>
                  </>
                )}
              </div>

              {/* Terminal preview */}
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6 flex flex-col font-mono text-[11px] min-h-[220px] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-2xl pointer-events-none" />
                {activeOverviewTab === 'participant' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ALPHA_SQUAD // DECRYPTED</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded">3/4 MEMBERS</span>
                    </div>
                    {[['Alice (Leader)', 'READY'], ['Bob (Hacker)', 'READY'], ['Charlie (Hacker)', 'PENDING_APPROVAL']].map(([name, status]) => (
                      <div key={name} className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span>{name}</span>
                        <span className={status === 'READY' ? 'text-emerald-400' : 'text-slate-500'}>{status}</span>
                      </div>
                    ))}
                    <div className="p-2 border border-dashed border-emerald-500/20 bg-emerald-500/5 text-center text-emerald-300 rounded text-[10px]">
                      INVITE_KEY: <span className="font-extrabold select-all tracking-wider bg-slate-900 px-1 py-0.5 rounded text-white ml-1">F17D9A</span>
                    </div>
                  </div>
                )}
                {activeOverviewTab === 'organizer' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ORGANIZER CONSOLE</span>
                      <span className="text-[9px] bg-yellow-500/20 text-yellow-400 px-1 py-0.5 rounded">ACTION_REQUIRED</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                      <div>
                        <span className="block font-bold">SQUAD: ByteStorm</span>
                        <span className="text-[9px] text-slate-400">Mega Hackathon 2026</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button className="px-2 py-1 bg-emerald-500 text-slate-950 rounded font-bold text-[9px]">APPROVE</button>
                        <button className="px-2 py-1 bg-red-950 text-red-400 border border-red-900 rounded font-bold text-[9px]">REJECT</button>
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>REGISTRATIONS: OPEN</span>
                      <span>TOTAL_TEAMS: 27</span>
                    </div>
                  </div>
                )}
                {activeOverviewTab === 'judge' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">JUDGING TERM // ALPHA_SQUAD</span>
                      <span className="text-slate-500 text-[9px]">CRITERIA_VERIFICATION</span>
                    </div>
                    {[['INNOVATION', 80], ['UI / UX DESIGN', 90], ['SCALABILITY', 70]].map(([label, pct]) => (
                      <div key={label}>
                        <div className="flex justify-between mb-1">
                          <span>{label}:</span>
                          <span className="text-emerald-400 font-bold">{pct / 10} / 10</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="text-[9px] text-slate-500 text-center animate-pulse pt-1">[SUBMIT_GRADE] // LIVE_UPDATING_LEADERBOARD</div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Landing;
