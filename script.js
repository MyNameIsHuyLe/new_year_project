
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

const intro = document.getElementById("intro");
const letterScene = document.getElementById("letterScene");

const fireworkArea = document.getElementById("fireworkArea");
const pixelFirework = document.getElementById("pixelFirework");
const burningFuse = document.getElementById("burningFuse");

const povArm = document.getElementById("povArm");
const letterPovArm = document.getElementById("letterPovArm");

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");
const letterText = document.getElementById("letterText");
const instruction = document.getElementById("instruction");

let width;
let height;
let particles = [];
let rockets = [];
let started = false;


// =====================================
// NỘI DUNG LÁ THƯ
// =====================================

const message = `Chào Phương,

Lời đầu tiên, Huy muốn gửi đến Phương một lời chúc mừng năm mới thật vui vẻ nha!

Huy hy vọng năm 2027 sẽ là một khởi đầu thật suôn sẻ và tốt đẹp đối với Phương. Còn chú ngựa mà Huy tặng Phương chính là lời chúc "Mã đáo thành công" mà Huy muốn gửi gắm. Mong rằng mọi việc trong hành trình sắp tới của Phương sẽ luôn thuận lợi, những dự định đều có thể đạt được và những điều tốt đẹp sẽ luôn tìm đến Phương.

Huy cũng có một hy vọng nho nhỏ, đó là mỗi khi một năm mới đến, Huy vẫn có thể tiếp tục tự tay làm một tấm thiệp như thế này và gửi đến Phương thêm một lần nữa.

Không biết điều đó có thể trở thành một thói quen đẹp trong những năm tiếp theo hay không, nhưng Huy sẽ rất vui nếu điều ấy có thể xảy ra.

Năm mới vui vẻ nha, Phương! ❤️`;


// =====================================
// CANVAS
// =====================================

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();


// =====================================
// HẠT PHÁO HOA
// =====================================

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.alpha = 1;
        this.color = color;
        this.gravity = 0.055;
        this.size = Math.random() * 3 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        this.vy += this.gravity;
        this.vx *= 0.985;

        this.alpha -= 0.012;
    }

    draw() {
        ctx.globalAlpha = Math.max(this.alpha, 0);
        ctx.fillStyle = this.color;

        ctx.fillRect(
            this.x,
            this.y,
            this.size,
            this.size
        );

        ctx.globalAlpha = 1;
    }
}


// =====================================
// PHÁO BAY
// =====================================

class Rocket {
    constructor(x, targetY) {
        this.x = x;
        this.y = height + 10;
        this.targetY = targetY;

        this.speed = 7;
        this.exploded = false;

        this.color = `hsl(${Math.random() * 360},100%,65%)`;
    }

    update() {
        if (this.exploded) return;

        this.y -= this.speed;

        if (this.y <= this.targetY) {
            this.exploded = true;

            explode(
                this.x,
                this.y,
                this.color
            );
        }
    }

    draw() {
        if (this.exploded) return;

        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 3, 12);
    }
}


// =====================================
// NỔ PHÁO
// =====================================

function explode(x, y, color) {
    for (let i = 0; i < 90; i++) {
        particles.push(
            new Particle(x, y, color)
        );
    }
}


// =====================================
// BẮN PHÁO HOA
// =====================================

function launchFireworks() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {

            rockets.push(
                new Rocket(
                    Math.random() * width * 0.8 + width * 0.1,
                    Math.random() * height * 0.4 + height * 0.1
                )
            );

        }, i * 400);
    }
}


// =====================================
// VÒNG LẶP ANIMATION
// =====================================

function animate() {

    ctx.globalCompositeOperation = "destination-out";

    ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
    ctx.fillRect(0, 0, width, height);

    ctx.globalCompositeOperation = "source-over";

    rockets.forEach(rocket => {
        rocket.update();
        rocket.draw();
    });

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    rockets = rockets.filter(
        rocket => !rocket.exploded
    );

    particles = particles.filter(
        particle => particle.alpha > 0
    );

    requestAnimationFrame(animate);
}

animate();


// =====================================
// HIỆU ỨNG GÕ CHỮ
// =====================================

async function typeLetter() {

    letterText.textContent = "";

    for (const char of message) {

        letterText.textContent += char;

        await new Promise(resolve => {
            setTimeout(resolve, 35);
        });
    }
}


// =====================================
// HIỂN THỊ LÁ THƯ
// =====================================

function showLetter() {

    intro.classList.remove("active");

    letterScene.classList.add("active");

    setTimeout(() => {
        letterScene.classList.add("show");
    }, 100);


    // Tay tiến đến phong bì
    setTimeout(() => {
        letterPovArm.classList.add("take");
    }, 700);


    // Mở phong bì
    setTimeout(() => {
        envelope.classList.add("open");
    }, 2200);


    // Rút tay ra
    setTimeout(() => {
        letterPovArm.classList.remove("take");
    }, 3200);


    // Hiện lá thư
    setTimeout(() => {
        envelope.style.opacity = "0";
        letter.classList.add("open");
    }, 3500);


    // Bắt đầu viết nội dung
    setTimeout(() => {
        typeLetter();
    }, 4700);
}


// =====================================
// SỰ KIỆN CHÂM PHÁO
// =====================================

fireworkArea.addEventListener("click", () => {

    if (started) return;

    started = true;

    instruction.textContent = "Đang châm pháo...";


    // Tay tiến đến châm pháo
    povArm.classList.add("light");


    // Dây pháo bắt đầu cháy
    setTimeout(() => {

        burningFuse.style.transition = "width 1.2s linear";
        burningFuse.style.width = "100%";

    }, 1200);


    // Rút tay
    setTimeout(() => {

        povArm.classList.remove("light");
        povArm.classList.add("withdraw");

    }, 2800);


    // Pháo bay lên
    setTimeout(() => {

        pixelFirework.classList.add("launch");

    }, 3500);


    // Bắn pháo hoa
    setTimeout(() => {

        launchFireworks();

    }, 4100);


    // Chuyển cảnh
    setTimeout(() => {

        showLetter();

    }, 7600);

});
