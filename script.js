// 1. قاعدة بيانات النصوص المترجمة للقسم الأساسي (Hero Section)
// 1. قاعدة بيانات النصوص للغتين (Hero Section)
const translations = {
    ar: {
        btnText: "English",
        name: "ليان عبدالملك البرغش",
        title: "تقنية المعلومات — جامعة الأميرة نورة بنت عبدالرحمن",
        academy: "متدربة في أكاديمية مطوري آبل (برنامج 9 أشهر)",
        bio: "أدمج حس التصميم البصري مع المنطق البرمجي لبناء واجهات رقمية تأسر المستخدم وتسهل حياته."
    },
    en: {
        btnText: "العربية",
        name: "Layan Abdulmalik Albarghash",
        title: "Information Technology — Princess Nourah Bint Abdulrahman University",
        academy: "Developer Trainee at Apple Developer Academy (9-Month Program)",
        bio: "Merging visual design sensibilities with technical logic to craft captivating, human-centered digital interfaces."
    }
};

// 2. تحديد اللغة الافتراضية عند فتح الموقع
let currentLang = 'ar';

// 3. دالة تبديل اللغة (تشتغل عند الضغط على الزر)
function toggleLanguage() {
    // تبديل اللغة الحالية
    currentLang = (currentLang === 'ar') ? 'en' : 'ar';
    
    // جلب البيانات الخاصة باللغة الجديدة
    const data = translations[currentLang];
    
    // تحديث النصوص داخل صفحة الـ HTML اللي برمجناها
    document.getElementById('lang-toggle-btn').textContent = data.btnText;
    document.getElementById('hero-name').textContent = data.name;
    document.getElementById('hero-title').textContent = data.title;
    document.getElementById('hero-academy').textContent = data.academy;
    document.getElementById('hero-bio').textContent = data.bio;
    
    // تعديل اتجاه الصفحة (يمين ليسار للعربي، ويسار ليمين للإنجليزي)
    if (currentLang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
    }
}

// 4. ربط الدالة بالزر الموجود في الـ HTML ليسمع للضغطات
document.getElementById('lang-toggle-btn').addEventListener('click', toggleLanguage);