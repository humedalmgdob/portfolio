// الجمل الافتراضية (عربي)
let phrases = [
    "أبتكر تجارب تترك أثرًا.",
    "أصنع تجارب مستخدمين ملهمة.",
    "أكتب الشيفرة لأقود التغيير.",
    "أفكّر بمنطق، وأحلّ بعُمق."
];

let currentPhraseIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentPhrase.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typewriterElement.textContent = currentPhrase.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
        typingSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        typingSpeed = 500;
    }

    setTimeout(typeEffect, typingSpeed);
}

// هذه الدالة يستدعيها ملف i18n.js عند تغيير اللغة
function updateTypewriterPhrases(newPhrases) {
    phrases = newPhrases;
    currentPhraseIndex = 0;
    currentCharIndex = 0;
    isDeleting = false;
    document.getElementById('typewriter').textContent = ""; // مسح النص القديم فوراً
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeEffect, 1000);
});

