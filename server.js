import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import { title } from 'process'

const app = express()
app.use(cors())
app.use(express.json())

mongoose
  .connect('mongodb://mongo:27017/profiledb')
  // mongoose.connect('mongodb://user:password@localhost:27017/profiledb')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  })

const profileSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  sex: String,
  email: String,
  phone: String,
})

const Profile = mongoose.model('Profile', profileSchema)

app.get('/api/profile', async (req, res) => {
  try {
    const profile = await Profile.findOne({})
    if (!profile) {
      return res.status(404).json({ error: 'No profile found' })
    }
    res.json(profile)
  } catch (err) {
    handleError(res, err, 'Failed to fetch profile')
  }
})

// Get the latest profile
function handleError(res, err, message = 'Server error') {
  console.error(err)
  res.status(500).json({ error: message })
}

function getProfileUpdateFields(body) {
  return {
    first_name: body.first_name || '',
    last_name: body.last_name || '',
    sex: body.sex || '',
    email: body.email || '',
    phone: body.phone || '',
  }
}

app.post('/api/profile', async (req, res) => {
  try {
    const update = getProfileUpdateFields(req.body)
    const options = { upsert: true, new: true, setDefaultsOnInsert: true }
    const profile = await Profile.findOneAndUpdate({}, update, options)
    res.json(profile)
  } catch (err) {
    handleError(res, err, 'Failed to update profile')
  }
})

app.listen(3001, () => console.log('Server running on port 3001'))
