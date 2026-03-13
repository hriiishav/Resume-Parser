function calculateMatch(resumeData, jdData) {
    const jdSkills = jdData.skills;
    const resumeSkillsSet = new Set(resumeData.skills.map(s => s.toLowerCase()));
    
    const skillsAnalysis = jdSkills.map(skill => {
        return {
            skill: skill,
            presentInResume: resumeSkillsSet.has(skill.toLowerCase())
        };
    });

    const matchedCount = skillsAnalysis.filter(s => s.presentInResume).length;
    const totalSkills = jdSkills.length;
    const matchingScore = totalSkills > 0 ? Math.round((matchedCount / totalSkills) * 100) : 0;

    return {
        skillsAnalysis,
        matchingScore
    };
}

module.exports = {
    calculateMatch
};
