const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const FILES = {
  stats: path.join(DATA_DIR, 'stats.json'),
  experiences: path.join(DATA_DIR, 'experiences.json'),
  resources: path.join(DATA_DIR, 'resources.json'),
  contacts: path.join(DATA_DIR, 'contacts.json')
};

let useMongoDB = false;

// --- MongoDB Schemas ---
const StatSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  data: mongoose.Schema.Types.Mixed
});
const Stat = mongoose.models.Stat || mongoose.model('Stat', StatSchema);

const ExperienceSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  email: { type: String, required: true },
  branch: { type: String, required: true },
  year: { type: Number, required: true },
  company: { type: String, required: true },
  role: { type: String, required: true },
  package: { type: Number, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
  category: { type: String, enum: ['On-Campus', 'Off-Campus'], required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  rounds: [{
    name: String,
    details: String
  }],
  tips: String,
  createdAt: { type: Date, default: Date.now }
});
const Experience = mongoose.models.Experience || mongoose.model('Experience', ExperienceSchema);

const ResourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  url: { type: String, required: true },
  description: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Resource = mongoose.models.Resource || mongoose.model('Resource', ResourceSchema);

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  role: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
const Contact = mongoose.models.Contact || mongoose.model('Contact', ContactSchema);

// --- Seed Data ---
const SEED_STATS = {
  packageDistribution: [
    { range: '3-5 LPA', count: 42 },
    { range: '5-7 LPA', count: 118 },
    { range: '7-10 LPA', count: 96 },
    { range: '10-15 LPA', count: 54 },
    { range: '15+ LPA', count: 29 }
  ],
  sectorWise: [
    { name: 'IT/Software', value: 52 },
    { name: 'Core Engg', value: 18 },
    { name: 'Consulting', value: 12 },
    { name: 'E-Commerce', value: 10 },
    { name: 'Finance', value: 5 },
    { name: 'Others', value: 3 }
  ],
  companies: [
    { company: 'Amazon', sector: 'E-Commerce / Tech', offersMade: 12, highestPackage: 18, averagePackage: 12 },
    { company: 'TCS', sector: 'IT Services', offersMade: 48, highestPackage: 7, averagePackage: 6.5 },
    { company: 'Infosys', sector: 'IT Services', offersMade: 35, highestPackage: 6.5, averagePackage: 6 },
    { company: 'Wipro', sector: 'IT Services', offersMade: 30, highestPackage: 6.5, averagePackage: 5.8 },
    { company: 'HCL Technologies', sector: 'IT Services', offersMade: 28, highestPackage: 6, averagePackage: 5.5 },
    { company: 'Accenture', sector: 'Consulting / IT', offersMade: 22, highestPackage: 8, averagePackage: 7 }
  ]
};

const SEED_EXPERIENCES = [
  {
    studentName: 'Rahul Sharma',
    email: 'rahul.sharma.cse24@hbtu.ac.in',
    branch: 'Computer Science',
    year: 2024,
    company: 'TCS',
    role: 'System Engineer',
    package: 6.5,
    difficulty: 'Easy',
    category: 'On-Campus',
    rating: 4,
    rounds: [
      { name: 'Round 1: Online Test (TCS NQT)', details: 'Aptitude, logical reasoning, verbal ability, and two basic coding questions. Coding questions were based on array manipulation and string formatting.' },
      { name: 'Round 2: Technical Interview', details: 'Focued on core subjects (DBMS, OOPs, OS) and data structures. Explanations of projects listed in the resume. Also asked to write a SQL query for finding the second-highest salary.' },
      { name: 'Round 3: HR & MR Interview', details: 'Combined Managerial and HR round. Behavior questions, shift availability, and location preferences.' }
    ],
    tips: 'Practice coding basics and be very clear about projects mentioned in your resume. Knowing SQL basics is a must.'
  },
  {
    studentName: 'Priya Singh',
    email: 'priya.singh.cse24@hbtu.ac.in',
    branch: 'Computer Science',
    year: 2024,
    company: 'Amazon',
    role: 'SDE-1',
    package: 18.0,
    difficulty: 'Hard',
    category: 'Off-Campus',
    rating: 5,
    rounds: [
      { name: 'Round 1: Online Assessment', details: 'Two coding questions (medium and hard LeetCode level) on Trees and Dynamic Programming. Followed by a work-style simulation survey.' },
      { name: 'Round 2: Technical Phone Screen', details: 'Brief discussion on a web development project. Then solved a graph question (Find shortest path in grid) and discussed complexity analysis.' },
      { name: 'Round 3: Virtual Onsite - DSA', details: 'Deep dive into data structures. Question 1: LRU Cache implementation. Question 2: Binary tree path sum variant. Very strict on space/time complexity optimization.' },
      { name: 'Round 4: Virtual Onsite - System Design & Leadership', details: 'Low-Level Design of a parking lot system, explaining design patterns used. Extensive questions on Amazon Leadership Principles.' }
    ],
    tips: 'Prepare LeetCode medium-to-hard, especially graphs, trees, and DP. Understand Amazon Leadership Principles deeply and map your project experiences to them.'
  },
  {
    studentName: 'Amit Kumar',
    email: 'amit.kumar.ece24@hbtu.ac.in',
    branch: 'Electronics',
    year: 2024,
    company: 'Infosys',
    role: 'System Engineer',
    package: 6.0,
    difficulty: 'Easy',
    category: 'On-Campus',
    rating: 4,
    rounds: [
      { name: 'Round 1: Online Test', details: 'Aptitude questions, pseudocode debugging, and English communication test.' },
      { name: 'Round 2: Technical & HR Interview', details: 'Mainly focused on basic coding concepts, C++ OOPs concepts, basic electronics questions on microprocessors, and resume review.' }
    ],
    tips: 'Good communication skills and solid foundation of object-oriented programming are sufficient to clear the interview.'
  }
];

const SEED_RESOURCES = [
  {
    title: 'Cracking the Coding Interview',
    category: 'DSA',
    url: 'https://www.careercup.com/book',
    description: '189 programming questions and solutions. The bible for software engineering interview preparation.'
  },
  {
    title: 'LeetCode Placement Preparation Sheet',
    category: 'DSA',
    url: 'https://leetcode.com/discuss/general-discussion/4914/how-to-prepare-for-interviews',
    description: 'Curated list of standard coding interview problems covering Arrays, Dynamic Programming, Graphs, and Trees.'
  },
  {
    title: 'System Design Primer',
    category: 'System Design',
    url: 'https://github.com/donnemartin/system-design-primer',
    description: 'An open-source guide for learning how to design large-scale systems. Excellent resource for product companies.'
  },
  {
    title: 'NeetCode Roadmap',
    category: 'DSA',
    url: 'https://neetcode.io/roadmap',
    description: 'Interactive roadmap for learning data structures and algorithms with step-by-step video solutions.'
  },
  {
    title: 'Developer Roadmap (Roadmap.sh)',
    category: 'Web Development',
    url: 'https://roadmap.sh',
    description: 'Community-driven visual roadmaps, guides, and learning paths for frontend, backend, DevOps, and fullstack roles.'
  },
  {
    title: 'GeeksforGeeks Gate & Core Prep',
    category: 'Core Subjects',
    url: 'https://www.geeksforgeeks.org/dbms-tutorials/',
    description: 'Best theoretical articles and interview questions on database management systems (DBMS), Operating Systems (OS), and Computer Networks (CN).'
  }
];

// --- Database Helper Functions (Local Storage Fallback) ---
async function ensureDir(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function readJSONFile(filePath, defaultVal = []) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return defaultVal;
  }
}

async function writeJSONFile(filePath, data) {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

// --- Public Interface ---
async function initDatabase() {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hbtu_placement';
  
  await ensureDir(DATA_DIR);

  try {
    console.log('Attempting to connect to MongoDB...');
    mongoose.set('strictQuery', false);
    
    // Set a short timeout so that the app doesn't hang if MongoDB isn't running
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000
    });
    
    useMongoDB = true;
    console.log('MongoDB connected successfully!');

    // Seed database if empty
    const statCount = await Stat.countDocuments();
    if (statCount === 0) {
      console.log('Seeding MongoDB Stats...');
      await Stat.create([
        { key: 'packageDistribution', data: SEED_STATS.packageDistribution },
        { key: 'sectorWise', data: SEED_STATS.sectorWise },
        { key: 'companies', data: SEED_STATS.companies }
      ]);
    }

    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      console.log('Seeding MongoDB Experiences...');
      await Experience.create(SEED_EXPERIENCES);
    }

    const resCount = await Resource.countDocuments();
    if (resCount === 0) {
      console.log('Seeding MongoDB Resources...');
      await Resource.create(SEED_RESOURCES);
    }

  } catch (error) {
    console.warn('MongoDB connection failed. Falling back to local JSON database.');
    console.warn('Error details:', error.message);
    useMongoDB = false;

    // Seed JSON files if they don't exist
    try {
      const statsExist = await fs.access(FILES.stats).then(() => true).catch(() => false);
      if (!statsExist) {
        console.log('Seeding Local JSON Stats...');
        await writeJSONFile(FILES.stats, SEED_STATS);
      }

      const expExist = await fs.access(FILES.experiences).then(() => true).catch(() => false);
      if (!expExist) {
        console.log('Seeding Local JSON Experiences...');
        await writeJSONFile(FILES.experiences, SEED_EXPERIENCES);
      }

      const resExist = await fs.access(FILES.resources).then(() => true).catch(() => false);
      if (!resExist) {
        console.log('Seeding Local JSON Resources...');
        await writeJSONFile(FILES.resources, SEED_RESOURCES);
      }
    } catch (fsErr) {
      console.error('Failed to seed local JSON files:', fsErr);
    }
  }
}

// --- Query Functions ---

async function getStats() {
  if (useMongoDB) {
    const statsList = await Stat.find({});
    const statsObj = {};
    statsList.forEach(s => {
      statsObj[s.key] = s.data;
    });
    return statsObj;
  } else {
    return await readJSONFile(FILES.stats, SEED_STATS);
  }
}

async function getExperiences() {
  if (useMongoDB) {
    return await Experience.find({}).sort({ createdAt: -1 });
  } else {
    const list = await readJSONFile(FILES.experiences, SEED_EXPERIENCES);
    // Sort by simulated date or keep order
    return list;
  }
}

async function addExperience(expData) {
  const formattedData = {
    studentName: expData.studentName,
    email: expData.email,
    branch: expData.branch,
    year: Number(expData.year) || new Date().getFullYear(),
    company: expData.company,
    role: expData.role,
    package: Number(expData.package),
    difficulty: expData.difficulty,
    category: expData.category,
    rating: Number(expData.rating) || 5,
    rounds: expData.rounds || [],
    tips: expData.tips || '',
    createdAt: new Date()
  };

  if (useMongoDB) {
    const newExp = new Experience(formattedData);
    await newExp.save();
    return newExp;
  } else {
    const list = await readJSONFile(FILES.experiences, SEED_EXPERIENCES);
    list.unshift(formattedData);
    await writeJSONFile(FILES.experiences, list);
    return formattedData;
  }
}

async function getResources() {
  if (useMongoDB) {
    return await Resource.find({}).sort({ createdAt: -1 });
  } else {
    return await readJSONFile(FILES.resources, SEED_RESOURCES);
  }
}

async function addResource(resData) {
  const formattedData = {
    title: resData.title,
    category: resData.category,
    url: resData.url,
    description: resData.description,
    createdAt: new Date()
  };

  if (useMongoDB) {
    const newRes = new Resource(formattedData);
    await newRes.save();
    return newRes;
  } else {
    const list = await readJSONFile(FILES.resources, SEED_RESOURCES);
    list.unshift(formattedData);
    await writeJSONFile(FILES.resources, list);
    return formattedData;
  }
}

async function addContactMessage(msgData) {
  const formattedData = {
    name: msgData.name,
    email: msgData.email,
    role: msgData.role,
    subject: msgData.subject,
    message: msgData.message,
    createdAt: new Date()
  };

  if (useMongoDB) {
    const newContact = new Contact(formattedData);
    await newContact.save();
    return newContact;
  } else {
    const list = await readJSONFile(FILES.contacts, []);
    list.unshift(formattedData);
    await writeJSONFile(FILES.contacts, list);
    return formattedData;
  }
}

module.exports = {
  initDatabase,
  getStats,
  getExperiences,
  addExperience,
  getResources,
  addResource,
  addContactMessage
};
