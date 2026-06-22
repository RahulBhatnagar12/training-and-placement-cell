require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { 
  initDatabase, 
  getStats, 
  getExperiences, 
  addExperience, 
  getResources, 
  addResource, 
  addContactMessage 
} = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend connection (typically running on Vite's default 5173 or custom ports)
app.use(cors());
app.use(express.json());

// Logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// 1. Placement Stats Endpoint
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to retrieve placement statistics' });
  }
});

// 2. Interview Experiences Endpoints
app.get('/api/experiences', async (req, res) => {
  try {
    const list = await getExperiences();
    res.json(list);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({ error: 'Failed to retrieve interview experiences' });
  }
});

app.post('/api/experiences', async (req, res) => {
  try {
    const { studentName, email, branch, year, company, role, package, difficulty, category, rating, rounds, tips } = req.body;
    
    // Quick validation
    if (!studentName || !email || !branch || !company || !role || !package || !difficulty || !category) {
      return res.status(400).json({ error: 'All primary fields are required' });
    }

    const saved = await addExperience(req.body);
    res.status(201).json({ message: 'Interview experience submitted successfully', data: saved });
  } catch (error) {
    console.error('Error adding experience:', error);
    res.status(500).json({ error: 'Failed to save interview experience' });
  }
});

// 3. Resources Endpoints
app.get('/api/resources', async (req, res) => {
  try {
    const list = await getResources();
    res.json(list);
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({ error: 'Failed to retrieve placement resources' });
  }
});

app.post('/api/resources', async (req, res) => {
  try {
    const { title, category, url, description } = req.body;
    
    if (!title || !category || !url || !description) {
      return res.status(400).json({ error: 'All fields (title, category, url, description) are required' });
    }

    const saved = await addResource(req.body);
    res.status(201).json({ message: 'Resource shared successfully', data: saved });
  } catch (error) {
    console.error('Error adding resource:', error);
    res.status(500).json({ error: 'Failed to save resource' });
  }
});

// 4. Contact Form Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, role, subject, message } = req.body;

    if (!name || !email || !role || !subject || !message) {
      return res.status(400).json({ error: 'All contact fields are required' });
    }

    const saved = await addContactMessage(req.body);
    res.status(201).json({ message: 'Message sent successfully. Thank you!', data: saved });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Start Express server after initializing database
async function startServer() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`T&P Cell backend server running on port ${PORT}`);
  });
}

startServer();
