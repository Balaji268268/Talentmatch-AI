const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const userExists = await User.findOne({ email: 'admin@talentos.ai' });
        if (!userExists) {
            await User.create({
                name: 'System Admin',
                email: 'admin@talentos.ai',
                password: 'password123',
                role: 'recruiter',
                profile: {
                    skills: ['Management', 'Strategy'],
                    experience: '10 years'
                }
            });
            console.log('Seed user created');
        } else {
            console.log('Seed user already exists');
        }
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedUser();
