const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

/**
 * PLYM Games - Unified Backend Server
 * Combined models, routes, and logic into a single file.
 */

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors()); // Critical for frontend-backend communication

// --- DATABASE CONNECTION ---
// Update this URI if using MongoDB Atlas
const MONGODB_URI = 'mongodb://127.0.0.1:27017/plym_games';

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("✅ MongoDB connected successfully");
        seedDatabase(); // Seed initial data for the dashboard
    })
    .catch(err => console.error("❌ MongoDB connection error:", err));

// --- MODELS ---

// 1. Feature Card Model
const FeatureSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, required: true }
});
const Feature = mongoose.model('Feature', FeatureSchema);

// 2. Build Status Model
const BuildStatusSchema = new mongoose.Schema({
    progress: { type: Number, default: 82 },
    buildState: { type: String, default: "Under Development" }
});
const BuildStatus = mongoose.model('BuildStatus', BuildStatusSchema);

// 3. Early Access User Model
const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', UserSchema);

// --- API ENDPOINTS ---

/**
 * @route   GET /api/status
 * @desc    Returns current build progress and state
 */
app.get('/api/status', async (req, res) => {
    try {
        const status = await BuildStatus.findOne() || { progress: 82, buildState: "Under Development" };
        res.json(status);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch build status" });
    }
});

/**
 * @route   GET /api/features
 * @desc    Returns all planned/active feature cards
 */
app.get('/api/features', async (req, res) => {
    try {
        const features = await Feature.find();
        res.json(features);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch features" });
    }
});

/**
 * @route   POST /api/early-access
 * @desc    Saves user email to the waitlist
 */
app.post('/api/early-access', async (req, res) => {
    const { email } = req.body;
    if (!email || !email.includes('@')) {
        return res.status(400).json({ message: "Valid email address avasaram." });
    }

    try {
        const newUser = new User({ email });
        await newUser.save();
        res.status(201).json({ message: "Waitlist lo join ayyaru! Ma team mimmalni contact avtundi." });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ message: "Ee email munde register ayyi vundi." });
        }
        res.status(500).json({ message: "Registration fail ayindi. Malli try cheyandi." });
    }
});

// --- SEEDING LOGIC ---
/**
 * Populates the database with initial data if empty.
 */
async function seedDatabase() {
    try {
        const featureCount = await Feature.countDocuments();
        if (featureCount === 0) {
            console.log("🌱 Seeding initial features...");
            await Feature.insertMany([
                { title: "Café Owners", description: "Real-time hardware monitoring, staff logs, and profit analytics.", status: "Launching soon" },
                { title: "Players", description: "Integrated profile system with global rankings and loyalty rewards.", status: "Beta queue" },
                { title: "Real-time Bookings", description: "Live seat map with instant socket-driven availability updates.", status: "Socket enabled" },
                { title: "Payments", description: "Seamless automated billing with Razorpay Sandbox integration.", status: "Sandbox ready" }
            ]);
        }

        const statusCount = await BuildStatus.countDocuments();
        if (statusCount === 0) {
            console.log("🌱 Seeding initial build status...");
            await new BuildStatus({ progress: 82, buildState: "Finalizing Alpha" }).save();
        }
    } catch (err) {
        console.error("❌ Seeding error:", err);
    }
}

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 Frontend must connect to: http://localhost:${PORT}/api`);
});