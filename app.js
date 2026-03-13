const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { parseResume, parseJD } = require('./src/utils/parser');
const { calculateMatch } = require('./src/utils/matcher');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Routes
app.post('/api/match', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No resume file uploaded' });
        }

        const jdText = req.body.jdText;
        if (!jdText) {
            return res.status(400).json({ error: 'No job description provided' });
        }

        // Parse JD
        const jdData = parseJD(jdText);
        jdData.jobId = "JD-" + Math.floor(Math.random() * 1000);
        jdData.role = req.body.role || "Target Role";

        // Parse Resume
        const resumeData = await parseResume(req.file.path);

        // Calculate Match
        const matchResults = calculateMatch(resumeData, jdData);

        // Final Response Format
        const response = {
            name: resumeData.name,
            salary: jdData.salary,
            yearOfExperience: resumeData.experience,
            resumeSkills: resumeData.skills,
            matchingJobs: [
                {
                    jobId: jdData.jobId,
                    role: jdData.role,
                    aboutRole: jdText.substring(0, 200) + "...",
                    skillsAnalysis: matchResults.skillsAnalysis,
                    matchingScore: matchResults.matchingScore
                }
            ]
        };

        // Clean up uploaded file
        fs.unlinkSync(req.file.path);

        res.json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
