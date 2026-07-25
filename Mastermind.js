// تعریف متغیر برای ذخیره فایل صوتی
const winSound = new Audio('win.mp3');

function playWinSound() {
    // Reset کردن زمان صدا؛ اگر کاربر سریع دوباره برنده شد، صدا از اول پخش شود
    winSound.currentTime = 0; 
    
    // پخش صدا با مدیریت خطا (برای جلوگیری از ارور در برخی مرورگرها)
    winSound.play().catch(error => {
        console.log("پخش صدا با خطا مواجه شد. احتمالا نیاز به کلیک کاربر روی صفحه است:", error);
    });
}


function checkGuess() {
    // ... کدهای قبلی تو برای مقایسه رنگ‌ها ...

    let isWinner = true; // فرض می‌کنیم اینجا منطقی داری که چک می‌کند آیا همه رنگ‌ها درست هستند یا نه

    // اگر کاربر برنده شد:
    if (isWinner) {
        playWinSound(); // <--- این همان جادویی است که صدا را پخش می‌کند!
        alert("تبریک! di did برنده شدید 🎉");
    }
}

var ag = document.getElementById('ag')
ag.addEventListener('click', () => {
    location.reload();
})

const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
let secretCode = []; // اینجا ۴ رنگ رندوم ذخیره می‌شود

// ۱. تولید رنگ تصادفی برای شروع بازی
function startNewGame() {
    secretCode = Array.from({ length: 4 }, () => colors[Math.floor(Math.random() * colors.length)]);
    console.log("رنگ‌های مخفی:", secretCode); // برای تست
}

// ۲. تغییر رنگ دایره‌ها با کلیک (چرخش بین رنگ‌ها)
function changeColor(index) {
    const el = document.getElementById(`g${index}`);
    let currentColor = el.style.background;
    let nextIndex = (colors.indexOf(currentColor) + 1) % colors.length;
    el.style.background = colors[nextIndex];
}

// ۳. بررسی حدس کاربر
function checkGuess() {
    let win = true;
    for (let i = 0; i < 4; i++) {
        let userColor = document.getElementById(`g${i}`).style.background;
        if (userColor === secretCode[i]) {
            // رنگ درست است -> نمایش در ردیف بالا
            const slot = document.getElementById(`s${i}`);
            slot.style.background = secretCode[i];
            slot.classList.remove('hidden');
            slot.innerText = '';
            playWinSound();
        } else {
            win = false;
        }
    }
    if (win)

        alert("تبریک! برنده شدی.");
}

startNewGame();


// این کد را فقط برای تست قرار بده

