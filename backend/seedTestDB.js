const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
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

    // Create Users
    console.log('Seeding users...');
    const organizer = await User.create({
      name: 'Event Organizer',
      email: 'organizer@example.com',
      password: 'password123',
      role: 'Organizer',
      isApproved: true
    });

    const admin = await User.create({
      name: 'Platform Administrator',
      email: 'admin@example.com',
      password: 'password123',
      role: 'Admin'
    });

    const judge = await User.create({
      name: 'Expert Judge',
      email: 'judge@example.com',
      password: 'password123',
      role: 'Judge'
    });

    const judge2 = await User.create({
      name: 'Dr. Sarah Chen',
      email: 'judge2@example.com',
      password: 'password123',
      role: 'Judge'
    });

    const judge3 = await User.create({
      name: 'Prof. Marcus Wright',
      email: 'judge3@example.com',
      password: 'password123',
      role: 'Judge'
    });

    const organizer2 = await User.create({
      name: 'Tech Conference Host',
      email: 'organizer2@example.com',
      password: 'password123',
      role: 'Organizer',
      isApproved: true
    });

    const alice = await User.create({
      name: 'Alice Participant',
      email: 'alice@example.com',
      password: 'password123',
      role: 'Participant'
    });

    const bob = await User.create({
      name: 'Bob Participant',
      email: 'bob@example.com',
      password: 'password123',
      role: 'Participant'
    });

    const charlie = await User.create({
      name: 'Charlie Participant',
      email: 'charlie@example.com',
      password: 'password123',
      role: 'Participant'
    });
    console.log('Users seeded.');

    // Create Hackathons
    console.log('Seeding Hackathons...');
    const hackathon = await Hackathon.create({
      title: 'Mega Hackathon 2026',
      description: 'The ultimate battlefield for AI developers. Showcase your agents and deep learning pipelines.',
      theme: 'AI',
      startDate: new Date('2026-07-20T09:00:00Z'),
      endDate: new Date('2026-08-25T18:00:00Z'), // Extend end date to allow submissions testing
      registrationDeadline: new Date('2026-08-19T23:59:59Z'),
      mode: 'Online',
      organizer: organizer._id,
      minTeamSize: 1,
      maxTeamSize: 2,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge._id, judge2._id, judge3._id] // Assign all judges
    });

    const hackathon2 = await Hackathon.create({
      title: 'Cyber Defend Arena',
      description: 'Test your security systems, identify system vulnerabilities, and implement robust defense agents.',
      theme: 'Security',
      startDate: new Date('2026-08-01T09:00:00Z'),
      endDate: new Date('2026-09-10T18:00:00Z'),
      registrationDeadline: new Date('2026-08-30T23:59:59Z'),
      mode: 'Online',
      organizer: organizer._id,
      minTeamSize: 2,
      maxTeamSize: 4,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge._id, judge2._id, judge3._id]
    });

    const hackathon3 = await Hackathon.create({
      title: 'EcoWeb HackVerse',
      description: 'Build carbon-conscious web applications, design energy-efficient frontend pipelines, and calculate digital foot-printing.',
      theme: 'Web3',
      startDate: new Date('2026-08-10T09:00:00Z'),
      endDate: new Date('2026-09-15T18:00:00Z'),
      registrationDeadline: new Date('2026-09-05T23:59:59Z'),
      mode: 'Offline',
      location: 'San Francisco, CA',
      organizer: organizer._id,
      minTeamSize: 1,
      maxTeamSize: 3,
      isRegistrationOpen: true,
      isDraft: false,
      publishingFeePaid: true,
      judges: [judge._id, judge2._id, judge3._id]
    });
    console.log('Hackathons seeded successfully.');

    // Create a seed team for Alice and Bob
    console.log('Seeding Team...');
    const team = await Team.create({
      name: 'Alpha Coders',
      hackathon: hackathon._id,
      leader: alice._id,
      members: [alice._id, bob._id],
      status: 'Approved'
    });
    console.log('Team seeded:', team.name);

    // Create a seed project submission for Alpha Coders
    console.log('Seeding Submission...');
    const submission = await Submission.create({
      projectName: 'Alpha HealthAI Agent',
      problemStatement: 'Difficulty tracking health diagnostics locally in real-time.',
      solution: 'A secure MERN-based LLM diagnostics coordinator dashboard.',
      description: 'Full stack LLM coordinator using localized models and client pass profiles.',
      githubUrl: 'https://github.com/sanmaaya/BattleField',
      liveDemoUrl: 'https://battlefield.com',
      techStack: ['React', 'Express', 'MongoDB', 'Tailwind', 'Recharts'],
      team: team._id,
      hackathon: hackathon._id,
      submittedBy: alice._id,
      status: 'Submitted'
    });
    console.log('Submission seeded:', submission.projectName);

    console.log('Seeding complete. Exiting.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
