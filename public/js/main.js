document.getElementById('matchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const resultDiv = document.getElementById('result');
    const resultContent = document.getElementById('resultContent');
    const jsonOutput = document.getElementById('jsonOutput');
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    
    const formData = new FormData();
    formData.append('role', document.getElementById('role').value);
    formData.append('resume', document.getElementById('resume').files[0]);
    formData.append('jdText', document.getElementById('jdText').value);
    
    try {
        const response = await fetch('/api/match', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            resultDiv.style.display = 'block';
            
            // Render basic summary
            const job = data.matchingJobs[0];
            let html = `
                <p><strong>Candidate Name:</strong> ${data.name}</p>
                <p><strong>Years of Experience:</strong> ${data.yearOfExperience}</p>
                <p><strong>Salary:</strong> ${data.salary}</p>
                <p><strong>Matching Score:</strong> <span style="font-size: 1.5em; font-weight: bold; color: ${job.matchingScore > 50 ? '#27ae60' : '#e67e22'}">${job.matchingScore}%</span></p>
                <h3>Skill Analysis:</h3>
                <div class="skills-list">
            `;
            
            job.skillsAnalysis.forEach(s => {
                html += `<span class="skill-match ${s.presentInResume ? 'present' : 'absent'}">${s.skill}</span>`;
            });
            
            html += `</div>`;
            resultContent.innerHTML = html;
            
            // Render JSON
            jsonOutput.textContent = JSON.stringify(data, null, 2);
            
            // Scroll to results
            resultDiv.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Fetch error:', error);
        alert('An error occurred while processing the request.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Calculate Match Score';
    }
});
