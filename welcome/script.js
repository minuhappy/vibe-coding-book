const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

// Canvas 크기 설정
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 컨페티 파티클 클래스
class Confetti {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 4;
        this.speedY = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.opacity = 1;
        this.gravity = 0.05;
        this.wind = (Math.random() - 0.5) * 0.3;
        
        // 다양한 색상
        const colors = [
            '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
            '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
            '#F8B739', '#E74C3C', '#3498DB', '#2ECC71'
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        // 다양한 모양 (사각형, 원형)
        this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
    }
    
    update() {
        this.y += this.speedY;
        this.x += this.speedX + this.wind;
        this.rotation += this.rotationSpeed;
        this.speedY += this.gravity;
        this.opacity -= 0.003;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        
        ctx.fillStyle = this.color;
        
        if (this.shape === 'rect') {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    isOffScreen() {
        return this.y > canvas.height || this.opacity <= 0;
    }
}

let confettiParticles = [];
let isRaining = false;
let rainEndTime = 0;

function createConfetti(x) {
    // 클릭한 위치의 x 좌표를 기준으로 불규칙하게 생성
    const spread = 200;
    const count = 15;
    
    for (let i = 0; i < count; i++) {
        const confettiX = x + (Math.random() - 0.5) * spread;
        confettiParticles.push(new Confetti(confettiX, -10));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 현재 시간이 비 내리는 시간 내에 있으면 계속 생성
    if (isRaining && Date.now() < rainEndTime) {
        // 화면 상단 여러 위치에서 불규칙하게 생성
        const randomX = Math.random() * canvas.width;
        if (Math.random() > 0.7) { // 30% 확률로 생성하여 불규칙하게
            createConfetti(randomX);
        }
    } else if (isRaining && Date.now() >= rainEndTime) {
        isRaining = false;
    }
    
    // 파티클 업데이트 및 그리기
    confettiParticles = confettiParticles.filter(particle => {
        particle.update();
        particle.draw();
        return !particle.isOffScreen();
    });
    
    requestAnimationFrame(animate);
}

// 클릭 이벤트
document.addEventListener('click', (e) => {
    if (!isRaining) {
        isRaining = true;
        rainEndTime = Date.now() + 3000; // 3초간
        
        // 초기 컨페티 생성
        for (let i = 0; i < 30; i++) {
            const randomX = Math.random() * canvas.width;
            createConfetti(randomX);
        }
    }
});

// 애니메이션 시작
animate();

