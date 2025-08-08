document.addEventListener('DOMContentLoaded', () => {
    fetch('lkk.json')
        .then(response => response.json())
        .then(data => {
            // Personal Details
            document.getElementById('name').textContent = data.personal_details.name;
            const contactInfo = document.getElementById('contact-info');
            contactInfo.innerHTML = `
                <p>${data.personal_details.email} | ${data.personal_details.phone}</p>
                <p>${data.personal_details.location.city}, ${data.personal_details.location.country}</p>
            `;
            const links = document.getElementById('links');
            data.personal_details.links.forEach(link => {
                const a = document.createElement('a');
                a.href = link.url;
                a.textContent = link.type;
                a.target = '_blank';
                links.appendChild(a);
                links.append(' | ');
            });

            // Profile Summary
            document.getElementById('profile-summary').textContent = data.profile_summary;

            // Skills
            const skillsContainer = document.getElementById('skills-container');
            for (const category in data.skills) {
                const skillCategory = document.createElement('div');
                skillCategory.innerHTML = `<h3>${category.replace(/_/g, ' ')}</h3><ul>${data.skills[category].map(skill => `<li>${skill}</li>`).join('')}</ul>`;
                skillsContainer.appendChild(skillCategory);
            }

            // Experience
            const experienceContainer = document.getElementById('experience-container');
            data.experience.forEach(job => {
                const jobDiv = document.createElement('div');
                jobDiv.classList.add('job');
                jobDiv.innerHTML = `
                    <h3>${job.title} at ${job.company}</h3>
                    <p>${job.start_date} - ${job.end_date}</p>
                    <ul>${job.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
                `;
                experienceContainer.appendChild(jobDiv);
            });

            // Projects
            const projectsContainer = document.getElementById('projects-container');
            data.projects.forEach(project => {
                const projectDiv = document.createElement('div');
                projectDiv.classList.add('project');
                projectDiv.innerHTML = `
                    <h3>${project.name}</h3>
                    <p><strong>Type:</strong> ${project.type}</p>
                    <p>${project.description}</p>
                    <p><strong>Technologies:</strong> ${project.technologies_used.join(', ')}</p>
                    ${project.links.map(l => `<a href="${l.url}" target="_blank">${l.type}</a>`).join(' | ')}
                `;
                projectsContainer.appendChild(projectDiv);
            });

            // Education
            const educationContainer = document.getElementById('education-container');
            data.education.forEach(degree => {
                const degreeDiv = document.createElement('div');
                degreeDiv.classList.add('degree');
                degreeDiv.innerHTML = `
                    <h3>${degree.degree}</h3>
                    <p>${degree.institution}, ${degree.location}</p>
                    <p>${degree.start_date} - ${degree.end_date}</p>
                    <ul>${degree.highlights ? degree.highlights.map(h => `<li>${h}</li>`).join('') : ''}</ul>
                `;
                educationContainer.appendChild(degreeDiv);
            });

            // Hobbies
            const hobbiesList = document.getElementById('hobbies-list');
            data.hobbies.forEach(hobby => {
                const li = document.createElement('li');
                li.textContent = hobby;
                hobbiesList.appendChild(li);
            });
        });
});
