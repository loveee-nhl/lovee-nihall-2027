const welcomeScreen = document.getElementById("welcomeScreen");
const letterScreen = document.getElementById("letterScreen");

const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

const nehalVoice = document.getElementById("nehalVoice");
const heartsContainer = document.getElementById("hearts-container");


// تشغيل الصوت
function playNehalVoice() {

    if (nehalVoice) {
        nehalVoice.currentTime = 0;

        nehalVoice.play().catch(() => {
            speakWithBrowser();
        });
    } else {
        speakWithBrowser();
    }
}


// بديل صوت المتصفح
function speakWithBrowser() {

    if (!("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance("نهال بحبك");

    message.lang = "ar";
    message.rate = 0.85;
    message.pitch = 1.1;
    message.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const arabicVoice = voices.find(voice =>
        voice.lang.toLowerCase().startsWith("ar")
    );

    if (arabicVoice) {
        message.voice = arabicVoice;
    }

    window.speechSynthesis.speak(message);
}


// فتح الهدية
openButton.addEventListener("click", () => {

    playNehalVoice();

    welcomeScreen.classList.add("hidden");

    letterScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createHearts(30);

});


// العودة للبداية
backButton.addEventListener("click", () => {

    letterScreen.classList.add("hidden");

    welcomeScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// إنشاء القلوب
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}


// قلوب مستمرة بالخلفية
setInterval(createHeart, 700);


// تحميل الأصوات المتوفرة في المتصفح
if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
}