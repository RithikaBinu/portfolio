// --- 1. Smooth & Sleek Custom Cursor ---
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
    gsap.to(follower, { x: e.clientX - 15, y: e.clientY - 15, duration: 0.15 }); 
});

const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => follower.classList.remove('cursor-hover'));
});

// --- 2. Interactive Canvas Background ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        this.draw();
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(100, 255, 218, 0.5)';
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 15000;
    for (let i = 0; i < numberOfParticles; i++) particlesArray.push(new Particle());
}

function animateCanvas() {
    requestAnimationFrame(animateCanvas);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        for (let j = i; j < particlesArray.length; j++) {
            let dx = particlesArray[i].x - particlesArray[j].x;
            let dy = particlesArray[i].y - particlesArray[j].y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(100, 255, 218, ${1 - distance/100})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                ctx.stroke();
            }
        }
    }
}
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; init(); });
init(); animateCanvas();

// --- 3. Video Demo Modal Logic ---
const openDemoBtn = document.getElementById('open-video-demo');
const closeVideoBtn = document.getElementById('close-video');
const videoOverlay = document.getElementById('video-overlay');
const demoVideo = document.getElementById('demo-video');

if(openDemoBtn && videoOverlay && demoVideo) {
    openDemoBtn.addEventListener('click', () => {
        videoOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
        document.body.classList.add('video-active'); // Hides the custom cursor
        demoVideo.play(); 
    });

    function closeVideo() {
        videoOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; 
        document.body.classList.remove('video-active'); // Brings back the custom cursor
        demoVideo.pause(); 
        demoVideo.currentTime = 0; 
    }

    closeVideoBtn.addEventListener('click', closeVideo);
    videoOverlay.addEventListener('click', (e) => {
        if(e.target === videoOverlay) closeVideo();
    });
}

// --- 4. GSAP Scroll Reveal Animations ---
if (typeof gsap !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    const revealElements = document.querySelectorAll(".reveal");
    revealElements.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el, start: "top 85%", toggleActions: "play none none reverse"
            },
            y: 50, opacity: 0, duration: 0.8, ease: "power3.out"
        });
    });
}

// --- 5. Edunova Video Demo Modal Logic ---
const openEdunovaBtn = document.getElementById('open-edunova-demo');
const closeEdunovaBtn = document.getElementById('close-edunova-video');
const edunovaOverlay = document.getElementById('edunova-video-overlay');
const edunovaVideo = document.getElementById('edunova-demo-video');

if(openEdunovaBtn && edunovaOverlay && edunovaVideo) {
    openEdunovaBtn.addEventListener('click', () => {
        edunovaOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; 
        document.body.classList.add('video-active'); // Hides custom cursor
        edunovaVideo.play(); 
    });

    function closeEdunova() {
        edunovaOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; 
        document.body.classList.remove('video-active'); // Brings back custom cursor
        edunovaVideo.pause(); 
        edunovaVideo.currentTime = 0; 
    }

    closeEdunovaBtn.addEventListener('click', closeEdunova);
    edunovaOverlay.addEventListener('click', (e) => {
        if(e.target === edunovaOverlay) closeEdunova();
    });
}