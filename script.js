var sidemenu = document.getElementById("sidemenu");
function openmenu() {
    sidemenu.style.right = "0";
}
function closemenu() {
    sidemenu.style.right = "-200px";
}


// Your skill lists
const technicalSkills = [
    "HTML", "CSS", "JavaScript", "React JS", "Java",
    "MySQL", "Spring Boot", "JDBC", "C", "Azure", "Git"
];

const coreSkills = [
    "Data Structures & Algorithms",
    "Operating System",
    "Software Engineering",
    "Computer Networks",
    "DBMS",
    "Linux"
];

// Function to add skills dynamically
function loadSkills() {
    const techList = document.getElementById("technical-skills");
    const coreList = document.getElementById("core-skills");

    technicalSkills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        techList.appendChild(li);
    });

    coreSkills.forEach(skill => {
        const li = document.createElement("li");
        li.textContent = skill;
        coreList.appendChild(li);
    });
}

loadSkills();



const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5
    });
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,0,90,0.6)";
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(animateParticles);
}

animateParticles();








document.addEventListener("DOMContentLoaded", () => {
    fetch('data.json')
        .then(res => res.json())
        .then(data => {

            // --- Header Section ---
            document.querySelector('.header-text p').textContent = data.home.job_title;
            document.querySelector('.header-text h1').innerHTML = `Hi, I'm <span>Parthiban</span><br><p class="para">${data.home.description}</p>`;

            // --- About Section ---
            document.querySelector('.about-col-1 img').src = data.home.profile_img;

            // About text
            document.querySelector('#about .about-col-2 p:first-of-type').innerHTML = data.home.about;

            // Education text
            document.querySelector('#about .education + p').innerHTML = data.home.education;

            // Fill Internship Section
            const internshipDiv = document.getElementById('internship-list');
            internshipDiv.innerHTML = ''; // clear old content
            data.home.internship.forEach(item => {
                const p = document.createElement('p');
                p.textContent = `- ${item}`;
                internshipDiv.appendChild(p);
            });

            // --- Skills Section ---
            const techSkills = document.getElementById('technical-skills');
            techSkills.innerHTML = ''; // clear old content
            data.skills.technical.forEach(skill => {
                const li = document.createElement('li');
                li.textContent = skill;
                techSkills.appendChild(li);
            });

            const coreSkills = document.getElementById('core-skills');
            coreSkills.innerHTML = ''; // clear old content
            data.skills.core.forEach(skill => {
                const li = document.createElement('li');
                li.textContent = skill;
                coreSkills.appendChild(li);
            });

            // --- Projects Section ---
            const projectCards = document.querySelectorAll('.projects-grid .project-card');
            data.projects.forEach((project, i) => {
                const card = projectCards[i];
                card.querySelector('h2').textContent = project.title;
                card.querySelector('p').textContent = project.description;
                card.querySelector('a').href = project.link;
            });

            // --- LeetCode Section ---
            document.querySelector('.leetcode-img').src = data.leetcode.leetImg;
            document.querySelector('.leetcode-btn').href = data.leetcode.profile;

        })
        .catch(err => console.error("Error loading JSON:", err));
});






const scriptURL = 'https://script.google.com/macros/s/AKfycbxoddGNcvlL5O0E6tNncMPzHmcWPrEk12z-kq2mVk8d6a0gWz2CwMrQAxrQUaMAJrLJ3Q/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("msg");


form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
        .then(response => {
            msg.innerHTML = "Message sent successfully..."
            setTimeout(function(){
                msg.innerHTML = ""
            },3000)
            form.reset()
        })
        .catch(error => console.error('Error!', error.message))
})