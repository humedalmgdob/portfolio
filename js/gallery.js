// ==========================================
// نظام معرض الصور (Gallery Modal)
// ==========================================
let currentGalleryImages = [];
let currentImageIndex = 0;

function openGallery(imagesArray) {
    currentGalleryImages = imagesArray;
    currentImageIndex = 0;
    
    updateGalleryUI();
    
    const modal = document.getElementById('gallery-modal');
    modal.classList.remove('hidden');
    
    // تأخير بسيط للسماح بتطبيق تأثير الظهور (Fade in)
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
    
    // منع التمرير في الصفحة الخلفية أثناء فتح الصور
    document.body.style.overflow = 'hidden';
}

function closeGallery() {
    const modal = document.getElementById('gallery-modal');
    modal.classList.add('opacity-0');
    
    // انتظار انتهاء تأثير الاختفاء ثم إخفاء العنصر
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; // إعادة التمرير للصفحة
    }, 300);
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
    updateGalleryUI();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
    updateGalleryUI();
}

function updateGalleryUI() {
    const imgElement = document.getElementById('gallery-image');
    const counterElement = document.getElementById('gallery-counter');
    
    imgElement.src = currentGalleryImages[currentImageIndex];
    
    // صورة بديلة في حال لم تكن الصورة موجودة في المجلد
    imgElement.onerror = function() {
        this.src = 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=800';
    };
    
    counterElement.textContent = `${currentImageIndex + 1} / ${currentGalleryImages.length}`;
}

// التحكم بالمعرض عبر لوحة المفاتيح (الكيبورد)
document.addEventListener('keydown', function(event) {
    const modal = document.getElementById('gallery-modal');
    // التأكد أن المعرض مفتوح قبل تنفيذ أوامر الكيبورد
    if (!modal.classList.contains('hidden')) {
        if (event.key === "Escape") {
            closeGallery();
        } else if (event.key === "ArrowRight") {
            document.documentElement.dir === 'rtl' ? prevImage() : nextImage();
        } else if (event.key === "ArrowLeft") {
            document.documentElement.dir === 'rtl' ? nextImage() : prevImage();
        }
    }
});
