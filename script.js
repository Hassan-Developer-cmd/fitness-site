





// Navbar ka color change jab scroll karein
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
    } else {
        nav.style.boxShadow = "none";
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

// Create Particle
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = '#ccff00'; // Neon Green dots
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Screen se bahar jayein toh wapis layein
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < 100; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.size; i++) {
        // Particles ke darmiyan lines draw karne ka logic
    }
    particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

// Screen resize handle karein
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// BMI Logic
function calculateBMI() {
    // 1. Values ko pakrein
    const weight = document.getElementById('weight').value;
    const heightCm = document.getElementById('height').value;
    const resultDiv = document.getElementById('bmi-result');

    // 2. Check karein ke fields khali toh nahi
    if (weight === '' || heightCm === '') {
        resultDiv.innerText = "Please enter both values!";
        resultDiv.style.color = "red";
        return;
    }

    // 3. Calculation
    const heightM = heightCm / 100; // cm to meters
    const bmi = (weight / (heightM * heightM)).toFixed(1);

    // 4. Result dikhayein aur message dein
    let message = "";
    if (bmi < 18.5) {
        message = " (Underweight) - Muscle up, Hassan!";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        message = " (Normal) - Lean & Mean!";
    } else if (bmi >= 25 && bmi <= 29.9) {
        message = " (Overweight) - Time to shred!";
    } else {
        message = " (Obese) - Let's get to work!";
    }

    resultDiv.style.color = "#ccff00";
    resultDiv.innerText = "Your BMI: " + bmi + message;
    
}

// Chatbot Logic
function toggleChat() {
    let box = document.getElementById('chatBox');
    box.style.display = (box.style.display === 'flex') ? 'none' : 'flex';

handleSend
}

function sendMessage() {
    let input = document.getElementById('userInput');
    let content = document.getElementById('chatContent');
    if(input.value.trim() !== "") {
        // User Message
        content.innerHTML += `<p class="user-msg">${input.value}</p>`;
        
        // Simple Bot Reply Logic
        let reply = "Great! Hassan will contact you soon for more details.";
        if(input.value.toLowerCase().includes("hello")) reply = "Hi there! Ready to transform?";
        if(input.value.toLowerCase().includes("price")) reply = "Our elite programs start from $99. Want a discount?";
        
        setTimeout(() => {
            content.innerHTML += `<p class="bot-msg">${reply}</p>`;
            content.scrollTop = content.scrollHeight;
        }, 1000);
        
        input.value = "";
    }
}