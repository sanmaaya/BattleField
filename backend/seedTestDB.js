const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Hackathon = require('./models/Hackathon');
const Team = require('./models/Team');

const seed = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to database.');

    // Clear existing data
    console.log('Clearing existing data...');
    await Team.deleteMany({});
    await Hackathon.deleteMany({});
    await User.deleteMany({});
    console.log('Data cleared.');

    // Create Organizer
    console.log('Seeding users...');
    const organizer = await User.create({
      name: 'Event Organizer',
      email: 'organizer@example.com',
      password: 'password123',
      role: 'Organizer'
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

    // Create Hackathon
    console.log('Seeding Hackathon...');
    const hackathon = await Hackathon.create({
      title: 'Mega Hackathon 2026',
      description: 'The ultimate battlefield for AI developers. Showcase your agents and deep learning pipelines.',
      theme: 'AI',
      startDate: new Date('2026-07-20T09:00:00Z'),
      endDate: new Date('2026-07-25T18:00:00Z'),
      registrationDeadline: new Date('2026-07-19T23:59:59Z'),
      mode: 'Online',
      organizer: organizer._id,
      minTeamSize: 1,
      maxTeamSize: 2, // Limit team size to 2 to test capacity error handling
      isRegistrationOpen: true
    });
    console.log('Hackathon seeded:', hackathon.title);

    console.log('Seeding complete. Exiting.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seed();
