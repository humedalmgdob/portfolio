// 1. قاموس الترجمة الشامل للموقع
const translations = {
    ar: {


        // الشريط العلوي
        nav_about: "عني",
        nav_services: "الخدمات",
        nav_work: "الأعمال",
        nav_contact: "تواصل",
        lang_btn: "English",
        
        // القسم الرئيسي (Hero)
        hero_name: "حميد المجدوب",
        hero_btn_work: "شاهد أعمالي",
        hero_btn_contact: "تواصل عبر واتساب",
        
        // قسم الخدمات
        services_badge: "خلّنا نحوّل فكرتك لمنتج — اختر خدمتك.",
        srv1_title: "تطبيقات الموبايل",
        srv1_desc: "تطبيقات Flutter و Android أصلية مع لوحة تحكم آمنة وربط قواعد البيانات.",
        srv1_l1: "✓ تسجيل برقم الجوال، إشعارات فورية، خرائط",
        srv1_l2: "✓ من الفكرة إلى الإطلاق على المتاجر",
        
        srv2_title: "المواقع والمتاجر",
        srv2_desc: "بناء مواقع تعريفية ومتاجر إلكترونية متكاملة سريعة ومتجاوبة.",
        srv2_l1: "✓ تصميم عصري (UI/UX) و SEO مُحسَّن",
        srv2_l2: "✓ لوحات تحكم مخصصة لإدارة المحتوى",
        
        srv3_title: "حلول برمجية مخصصة",
        srv3_desc: "أنظمة إدارة (ERP)، ربط مع بوابات الدفع (APIs)، وحلول تناسب احتياجك.",
        srv3_l1: "✓ بوابات دفع، رسائل SMS، وشركات شحن",
        srv3_l2: "✓ كود نظيف (Clean Code) قابل للتوسع",

        // قسم عني
        about_title: "👨‍💻 عني",
        about_desc: "أنا حميد المجدوب، مهندس برمجيات ومطور تطبيقات شامل (Full-Stack). أمتلك خبرة في بناء تطبيقات الموبايل باستخدام Flutter و Android، وتطوير منصات الويب المتكاملة.",
        about_l1: "✓ بناء تطبيقات قابلة للتوسع وذات أداء عالي.",
        about_l2: "✓ كتابة كود نظيف (Clean Code) يسهل صيانته وتطويره.",
        about_l3: "✓ ربط التطبيقات بقواعد البيانات وواجهات برمجة التطبيقات (APIs).",

        // قسم المشاريع
        work_title: "🚀 أبرز مشاريعي",
        p1_title: "إحجز – منصة الحجز الذكية",
        p1_desc: "تطبيق متكامل لحجز الفنادق والسيارات بأسلوب عصري وسهل الاستخدام.",
        p2_title: "مأمون – تتبع المهام",
        p2_desc: "نظام لإسناد وتتبع مهام المناديب في الوقت الحقيقي مع خرائط تفاعلية.",
        p3_title: "لكجري – متجر الأناقة",
        p3_desc: "منصة تجارة إلكترونية متكاملة مع بوابات دفع آمنة وتجربة مستخدم سلسة.",


        p4_title: "منصة ضيوف الرحمن (Hajj Platform)",
        p4_desc: "منصة متكاملة لربط الحجاج بالمتطوعين لتقديم المساعدة الفورية، مع نظام تتبع جغرافي، إدارة مهام، وإشعارات حية.",


        p5_title: "منصة عالم الوصفات",
        p5_desc: "منصة تفاعلية لمشاركة واستكشاف الوصفات، تتميز بلوحة إحصائيات، نظام تقييم، وتصنيفات متقدمة مع واجهة مستخدم عصرية.",


        // قسم المشاريع (عربي)
        work_title: "🚀 أبرز مشاريعي",
        p5_title: "منصة عالم الوصفات",
        p5_desc: "منصة تفاعلية لمشاركة واستكشاف الوصفات، تتميز بلوحة إحصائيات، نظام تقييم، وتصنيفات متقدمة مع واجهة مستخدم عصرية.",
        p4_title: "منصة ضيوف الرحمن",
        p4_desc: "منصة متكاملة لربط الحجاج بالمتطوعين لتقديم المساعدة الفورية، مع نظام تتبع جغرافي، إدارة مهام، وإشعارات حية.",
        p6_title: "نظام One Price (مراقبة الأسعار)",
        p6_desc: "تطبيق موبايل متكامل لرقابة الأسعار وحماية المستهلك، يتميز بمسح الباركود، الإبلاغ الجغرافي (GPS)، ولوحة تحكم إحصائية.",

               srv_btn_wa: "تواصل عبر واتساب",
        srv_btn_email: "راسلني عبر البريد",

 // قسم التواصل والفوتر

        contact_title: "📬 تواصل معي",
        contact_desc: "هل لديك فكرة تطبيق، مشروع ويب، أو تبحث عن مطور للانضمام لفريقك عن بعد؟ أنا متاح للعمل الحر والفرص الوظيفية. دعنا نتحدث!",
        contact_btn_email: "أرسل لي بريداً",
        contact_btn_wa: "تواصل عبر واتساب",
        footer_text: "© 2026 حميد المجدوب. بُنيت بحب 💻 و ☕",

        // جمل الآلة الكاتبة
        typewriter_phrases: [
            "أبتكر تجارب تترك أثرًا.",
            "أصنع تجارب مستخدمين ملهمة.",
            "أكتب الشيفرة لأقود التغيير.",
            "أفكّر بمنطق، وأحلّ بعُمق."
        ]
    },
    en: {
        // Navbar
        nav_about: "About",
        nav_services: "Services",
        nav_work: "Work",
        nav_contact: "Contact",
        lang_btn: "العربية",
                srv_btn_wa: "WhatsApp",
        srv_btn_email: "Email Me",

        // Hero
        hero_name: "Humaid Al-Majdoub",
        hero_btn_work: "View My Work",
        hero_btn_contact: "WhatsApp Me",
        
        // Services
        services_badge: "Let's turn your idea into a product — Choose your service.",
        srv1_title: "Mobile Apps",
        srv1_desc: "Native Flutter & Android apps with secure admin panels and database integration.",
        srv1_l1: "✓ OTP Login, Push Notifications, Maps",
        srv1_l2: "✓ From Idea to App Store Launch",
        
        srv2_title: "Websites & Stores",
        srv2_desc: "Building fast, responsive corporate websites and full-stack e-commerce platforms.",
        srv2_l1: "✓ Modern UI/UX & SEO Optimized",
        srv2_l2: "✓ Custom CMS Dashboards",
        
        srv3_title: "Custom Solutions",
        srv3_desc: "ERP systems, API integrations, and complex software tailored to your needs.",
        srv3_l1: "✓ Payment Gateways, SMS, Shipping APIs",
        srv3_l2: "✓ Scalable & Clean Code Architecture",

        // About
        about_title: "👨‍💻 About Me",
        about_desc: "I am Humaid Al-Majdoub, a Software Engineer and Full-Stack Developer. I have expertise in building mobile applications using Flutter and Android, as well as developing integrated web platforms.",
        about_l1: "✓ Building scalable and high-performance applications.",
        about_l2: "✓ Writing Clean Code that is easy to maintain and scale.",
        about_l3: "✓ Integrating apps with databases and RESTful APIs.",

        // Projects
        work_title: "🚀 Featured Projects",
        p1_title: "Ehjiz – Smart Booking",
        p1_desc: "A comprehensive app for booking hotels and cars with a modern, user-friendly interface.",
        p2_title: "Mamon – Task Tracker",
        p2_desc: "A real-time task assignment and tracking system for delivery agents with interactive maps.",
        p3_title: "Luxury – Fashion Store",
        p3_desc: "A full-stack e-commerce platform with secure payment gateways and seamless UX.",

        p4_title: "Hajj Volunteer Platform",
        p4_desc: "An integrated platform connecting pilgrims with volunteers for real-time assistance, featuring geolocation tracking and task management.",

        p5_title: "World of Recipes Platform",
        p5_desc: "An interactive platform for sharing and exploring recipes, featuring a statistics dashboard, rating system, and advanced categorization with a modern UI.",
        // Projects (English)
        work_title: "🚀 Featured Projects",
        p5_title: "World of Recipes Platform",
        p5_desc: "An interactive platform for sharing and exploring recipes, featuring a statistics dashboard, rating system, and advanced categorization with a modern UI.",
        p4_title: "Hajj Volunteer Platform",
        p4_desc: "An integrated platform connecting pilgrims with volunteers for real-time assistance, featuring geolocation tracking and task management.",
        p6_title: "One Price System",
        p6_desc: "A comprehensive mobile app for price monitoring and consumer protection, featuring barcode scanning, GPS-based reporting, and an analytical dashboard.",


        // Contact & Footer
        contact_title: "📬 Get In Touch",
        contact_desc: "Have an app idea, a web project, or looking for a remote developer to join your team? I'm available for freelance work and job opportunities. Let's talk!",
        contact_btn_email: "Send an Email",
        contact_btn_wa: "Chat on WhatsApp",
        footer_text: "© 2026 Humaid Al-Majdoub. Built with love 💻 & ☕",

        // Typewriter Phrases
        typewriter_phrases: [
            "Creating impactful experiences.",
            "Crafting inspiring user journeys.",
            "Writing code to drive change.",
            "Thinking logically, solving deeply."
        ]
    }
};

// 2. إعداد اللغة الافتراضية
let currentLang = "ar";

// 3. دالة تغيير اللغة
function toggleLanguage() {
    // التبديل بين اللغتين
    currentLang = currentLang === "ar" ? "en" : "ar";
    
    // تغيير اتجاه الصفحة (RTL للعربية و LTR للإنجليزية)
    document.documentElement.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", currentLang);

    // تحديث جميع النصوص التي تحتوي على data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // تحديث جمل الآلة الكاتبة (Typewriter)
    if (typeof updateTypewriterPhrases === "function") {
        updateTypewriterPhrases(translations[currentLang].typewriter_phrases);
    }
}

