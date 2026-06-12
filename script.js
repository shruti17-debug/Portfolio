// --- 1. Typewriter Effect ---
const words = ["Full Stack Developer", "Android Developer", "Software Engineer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById("typewriter");

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400; // Pause before starting new word
    }

    setTimeout(typeEffect, typeSpeed);
}

// --- 2. Canvas Particles Background ---
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
const mouse = { x: null, y: null, radius: 120 };

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Track mouse
window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
});

// Particle Class
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Mouse interaction
        if (mouse.x != null && mouse.y != null) {
            let dx = this.x - mouse.x;
            let dy = this.y - mouse.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
                let force = (mouse.radius - dist) / mouse.radius;
                this.x += (dx / dist) * force * 2;
                this.y += (dy / dist) * force * 2;
            }
        }
    }

    draw() {
        ctx.fillStyle = "rgba(0, 242, 254, 0.4)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Init particles
function initParticles() {
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 10000), 100);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();

// Connect particles with lines
function drawLines() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 100) {
                let opacity = (100 - dist) / 100 * 0.15;
                ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    drawLines();
    requestAnimationFrame(animate);
}

// --- 3. Scroll Reveal System ---
const reveals = document.querySelectorAll(".scroll-reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.15 });

reveals.forEach(reveal => revealObserver.observe(reveal));

// Active menu highlight on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(a => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            a.classList.add("active");
        }
    });
});

// --- 4. Project Case Study Modals ---
const projectData = {
    "student-portal": {
        bannerClass: "bg-gradient-blue",
        iconClass: "fas fa-graduation-cap",
        category: "Web Application",
        title: "Student Registration Portal",
        intro: "An interactive, full-stack student management application designed to automate record registration. Implements validation loops, clean data structures, and database persistence layers.",
        features: [
            "<strong>Data Persistence</strong>: Built database queries and structures to store student enrollment indices securely without duplicates.",
            "<strong>Input Validation</strong>: Used strict client-side validation logic verifying mail coordinates, phone characters, and index keys.",
            "<strong>Responsive Panels</strong>: Implemented mobile-friendly CSS flex grids allowing administrators to manage lists on any viewport."
        ],
        codeSnippet: `// Form Input Validation Logic
function validateStudentInput(email, rollNumber) {
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    const isEmailValid = emailRegex.test(email);
    const isRollValid = rollNumber && rollNumber.trim().length > 0;
    return isEmailValid && isRollValid;
}`
    },
    "intrusion-detection": {
        bannerClass: "bg-gradient-orange",
        iconClass: "fas fa-user-shield",
        category: "Security / AI",
        title: "Intrusion Detection System",
        intro: "A machine learning and threat modeling network application designed to scan system query files, verify network flags, and log intrusion patterns.",
        features: [
            "<strong>Threat Classification</strong>: Configured statistical prediction modules to classify safe vs anomalous system attempts.",
            "<strong>Log Event Engine</strong>: Designed tracking algorithms plotting security access alerts and anomalies in database files.",
            "<strong>Vulnerability Auditing</strong>: Analyzed mock server inputs to block scans, floods, and unauthorized credentials."
        ],
        codeSnippet: `# Random Forest threat logging snippet
from sklearn.ensemble import RandomForestClassifier

def evaluate_network_traffic(features, labels):
    classifier = RandomForestClassifier(n_estimators=100, random_state=42)
    classifier.fit(features, labels)
    return classifier`
    },
    "smart-classroom": {
        bannerClass: "bg-gradient-green",
        iconClass: "fas fa-lightbulb",
        category: "IoT / Hardware Integration",
        title: "Smart Classroom IoT Project",
        intro: "An ongoing research and hardware implementation project leveraging microcontrollers and sensors to manage classroom utilities automatically.",
        features: [
            "<strong>Sensory Automation</strong>: Configured sensor logic to monitor room occupancy and adjust lighting power grids.",
            "<strong>Wireless Control</strong>: Integrated Wi-Fi node controllers transmitting current draw values to database registers.",
            "<strong>Energy Tracking</strong>: Visualizing hourly power usage stats on administrative control panels."
        ],
        codeSnippet: `// Occupancy Sensor Logic
void processClassroomSensors() {
    int sensorState = digitalRead(PIR_PIN);
    if (sensorState == HIGH) {
        digitalWrite(LIGHTS_RELAY, HIGH); // Activate lights
        Serial.println("Occupancy detected. Lights ON.");
    }
}`
    }
};

const modal = document.getElementById("project-modal");
const modalContainer = document.getElementById("modal-content-container");

function openProjectModal(projectId) {
    const data = projectData[projectId];
    if (!data) return;

    let featuresHtml = data.features.map(f => `<li>${f}</li>`).join("");

    modalContainer.innerHTML = `
        <div class="modal-header-banner ${data.bannerClass}">
            <i class="${data.iconClass}"></i>
        </div>
        <div class="modal-body">
            <span class="project-category">${data.category}</span>
            <h3>${data.title}</h3>
            <h4>Case Study & Technical Specifications</h4>
            <p>${data.intro}</p>
            
            <div class="modal-section-title">Key Implementations</div>
            <ul class="features-list">
                ${featuresHtml}
            </ul>
            
            <div class="modal-section-title">Core Code Reference</div>
            <pre class="code-snippet"><code>${data.codeSnippet.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>
        </div>
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden"; // Disable scroll background
}

function closeProjectModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "auto"; // Re-enable scroll background
}

// --- 5. Contact Form Handler (Mock Send) ---
function handleFormSubmit(e) {
    e.preventDefault();
    const status = document.getElementById("form-status");
    const submitBtn = e.target.querySelector(".submit-btn");

    submitBtn.disabled = true;
    submitBtn.innerHTML = `Sending... <i class="fas fa-spinner fa-spin"></i>`;
    status.className = "form-status";
    status.textContent = "";

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Send Message <i class="fas fa-paper-plane"></i>`;
        status.className = "form-status success";
        status.textContent = "Thank you! Your message was sent. I will get back to you shortly.";
        e.target.reset();
    }, 1200);
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector(".mobile-toggle");
const navLinksContainer = document.querySelector(".nav-links");

mobileToggle.addEventListener("click", () => {
    navLinksContainer.style.display = navLinksContainer.style.display === "flex" ? "none" : "flex";
    navLinksContainer.style.flexDirection = "column";
    navLinksContainer.style.position = "absolute";
    navLinksContainer.style.top = "70px";
    navLinksContainer.style.left = "0";
    navLinksContainer.style.width = "100%";
    navLinksContainer.style.background = "rgba(9, 10, 15, 0.95)";
    navLinksContainer.style.padding = "20px";
    navLinksContainer.style.borderRadius = "20px";
    navLinksContainer.style.border = "1px solid var(--border-glass)";
});

// Run Init
typeEffect();
animate();
