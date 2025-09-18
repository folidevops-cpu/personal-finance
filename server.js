
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/profiledb')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

const profileSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
});

const Profile = mongoose.model('Profile', profileSchema);

// Get the latest profile
app.get('/api/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne().sort({ _id: -1 });
    if (profile) {
      res.json(profile);
    } else {
      res.status(404).json({ message: 'No profile found.' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching profile.' });
  }
});

// Upsert profile (update if exists, else create)
app.post('/api/profile', async (req, res) => {
  try {
    const { first_name, last_name, email, phone } = req.body;
    let profile = await Profile.findOne().sort({ _id: -1 });
    if (profile) {
      profile.first_name = first_name;
      profile.last_name = last_name;
      profile.email = email;
      profile.phone = phone;
      await profile.save();
      res.json({ message: 'Profile updated!' });
    } else {
      profile = new Profile({ first_name, last_name, email, phone });
      await profile.save();
      res.json({ message: 'Profile created!' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error saving profile.' });
  }
});

app.listen(3001, () => console.log('Server running on port 3001'));
