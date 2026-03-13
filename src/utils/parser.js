const fs = require('fs');
const pdf = require('pdf-parse');
const natural = require('natural');

// Predefined set of skills (to be expanded)
const SKILLS_DB = [
    'Java', 'Spring Boot', 'Kafka', 'MySQL', 'Python', 'React', 'Docker', 'Kubernetes',
    'C', 'C++', 'Fortran', 'Linux', 'Unix', 'Shell scripting', 'MPI', 'OpenMP',
    'Windows', 'Linear algebra', 'Numerical algorithms', 'Angular', 'Node.js',
    'PostgreSQL', 'NoSQL', 'Microsoft SQL Server', 'REST API', 'Microservices',
    'CI/CD', 'Jenkins', 'Terraform', 'AWS', 'Azure', 'GCP', 'HTML', 'CSS',
    'JavaScript', 'TypeScript', 'AngularJS', 'Git', 'Machine Learning', 'AI', 'NLP',
    'Flask', 'Django', 'Redis', 'MongoDB', 'GraphQL', 'Express', 'SQL', 'C#', '.NET'
];

/**
 * Extracts skills from text by matching against a predefined list.
 */
function extractSkills(text) {
    const foundSkills = new Set();
    const tokens = text.toLowerCase().split(/[\s,().]+/);
    
    SKILLS_DB.forEach(skill => {
        const skillLower = skill.toLowerCase();
        // Check if skill is a single word or multiple words
        if (skillLower.includes(' ')) {
            if (text.toLowerCase().includes(skillLower)) {
                foundSkills.add(skill);
            }
        } else {
            if (tokens.includes(skillLower)) {
                foundSkills.add(skill);
            }
        }
    });
    return Array.from(foundSkills);
}

/**
 * Extracts experience in years using regex.
 */
function extractExperience(text) {
    const expPatterns = [
        /(\d+(\.\d+)?)\s*\+?\s*years?\s*of\s*experience/i,
        /(\d+(\.\d+)?)\s*years?/i,
        /exp:\s*(\d+(\.\d+)?)/i
    ];

    for (const pattern of expPatterns) {
        const match = text.match(pattern);
        if (match) {
            return parseFloat(match[1]);
        }
    }

    // Handle "Fresher" or "Entry-Level"
    if (/fresher|entry-level/i.test(text)) {
        return 0;
    }

    return 0;
}

/**
 * Extracts salary from text using regex.
 */
function extractSalary(text) {
    const salaryPatterns = [
        /salary:\s*(.*?)(?=\n|$)/i,
        /ctc:\s*(.*?)(?=\n|$)/i,
        /compensation:\s*(.*?)(?=\n|$)/i,
        /([₹$]\d+[\d,]*(\s*-\s*\d+[\d,]*)?(\s*(lpa|per annum|annually|k))?)/i,
        /(\d+[\d,]*\s*(lpa|per annum|annually|k))/i
    ];

    for (const pattern of salaryPatterns) {
        const match = text.match(pattern);
        if (match) {
            return match[1] || match[0];
        }
    }
    return "Not mentioned";
}

/**
 * Basic name extraction (highly fallback-prone without NLP).
 */
function extractName(text) {
    // Usually the first line or a line with common name patterns
    const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length > 0) {
        // Exclude common headers
        const headerFilter = /resume|curriculum vitae|cv|profile/i;
        for (let i = 0; i < Math.min(3, lines.length); i++) {
            if (!headerFilter.test(lines[i]) && lines[i].split(' ').length <= 4) {
                return lines[i];
            }
        }
    }
    return "Unknown Candidate";
}

async function parseResume(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    try {
        const data = await pdf(dataBuffer);
        const text = data.text;
        return {
            name: extractName(text),
            skills: extractSkills(text),
            experience: extractExperience(text),
            rawText: text
        };
    } catch (error) {
        // Fallback for non-PDF or text files
        const text = dataBuffer.toString();
        return {
            name: extractName(text),
            skills: extractSkills(text),
            experience: extractExperience(text),
            rawText: text
        };
    }
}

function parseJD(text) {
    return {
        skills: extractSkills(text),
        experience: extractExperience(text),
        salary: extractSalary(text),
        summary: text.split('\n').slice(0, 3).join(' ') // Dummy summary
    };
}

module.exports = {
    parseResume,
    parseJD,
    extractSkills,
    extractExperience,
    extractSalary
};
