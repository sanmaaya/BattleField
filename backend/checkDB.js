const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Hackathon = require('./models/Hackathon');
const Team = require('./models/Team');

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const users = await User.find({});
    console.log('--- Users ---');
    users.forEach(u => console.log(`- ${u.name} (${u.email}) [Role: ${u.role}] ID: ${u._id}`));
    
    const hackathons = await Hackathon.find({});
    console.log('\n--- Hackathons ---');
    hackathons.forEach(h => console.log(`- ${h.title} [Max Team: ${h.maxTeamSize}] ID: ${h._id}`));

    const teams = await Team.find({}).populate('hackathon').populate('leader').populate('members');
    console.log('\n--- Teams ---');
    if (teams.length === 0) {
      console.log('No teams found in database.');
    } else {
      teams.forEach(t => {
        console.log(`- Team Name: ${t.name}`);
        console.log(`  Hackathon: ${t.hackathon?.title}`);
        console.log(`  Invite Code: ${t.inviteCode}`);
        console.log(`  Status: ${t.status}`);
        console.log(`  Leader: ${t.leader?.name} (${t.leader?.email})`);
        console.log(`  Members: ${t.members.map(m => `${m.name} (${m.email})`).join(', ')}`);
      });
    }

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

run();
