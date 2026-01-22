# 🎨 دليل التخصيص الكامل

## 📋 الفهرس

1. [تغيير الألوان](#تغيير-الألوان)
2. [تعديل المحتوى](#تعديل-المحتوى)
3. [إضافة صور](#إضافة-صور)
4. [تخصيص الخطوط](#تخصيص-الخطوط)
5. [تعديل الرسائل والنصوص](#تعديل-الرسائل-والنصوص)
6. [إضافة أقسام جديدة](#إضافة-أقسام-جديدة)
7. [نصائح متقدمة](#نصائح-متقدمة)

---

## 🎨 تغيير الألوان

### المتغيرات الأساسية في `style.css`

```css
:root {
    /* الألوان الأساسية - غيّرها حسب رغبتك */
    --primary: #6366f1;          /* الأرجواني الحالي */
    --primary-dark: #4f46e5;     /* نسخة أغمق */
    --secondary: #8b5cf6;         /* اللون الثانوي */
    --accent: #ec4899;            /* لون التركيز */
    
    /* الألوان المحايدة */
    --dark: #1f2937;              /* نصوص داكنة */
    --light: #f9fafb;             /* خلفيات فاتحة */
    --gray: #6b7280;              /* نصوص رمادية */
    --border: #e5e7eb;            /* حدود */
    
    /* ظلال */
    --shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    
    /* حركات */
    --transition: all 0.3s ease;
}
```

### أمثلة على تنسيقات لونية جاهزة

#### 1. نمط أزرق احترافي
```css
--primary: #0066ff;
--primary-dark: #0052cc;
--secondary: #00a8ff;
--accent: #ff6b35;
```

#### 2. نمط أخضر طازج
```css
--primary: #10b981;
--primary-dark: #059669;
--secondary: #34d399;
--accent: #f59e0b;
```

#### 3. نمط وردي حديث
```css
--primary: #ec4899;
--primary-dark: #be185d;
--secondary: #f43f5e;
--accent: #fbbf24;
```

#### 4. نمط أسود فاخر
```css
--primary: #1f2937;
--primary-dark: #111827;
--secondary: #374151;
--accent: #fbbf24;
```

#### 5. نمط برتقالي دافئ
```css
--primary: #f97316;
--primary-dark: #ea580c;
--secondary: #fb923c;
--accent: #8b5cf6;
```

---

## 📝 تعديل المحتوى

### تغيير النصوص الرئيسية

في `index.html` ابحث عن:

```html
<!-- جزء الـ Hero -->
<h1 class="hero-title">مرحباً 👋</h1>
<h2 class="hero-subtitle">أنا <span class="highlight">مطور ويب احترافي</span></h2>
<p class="hero-description">
    أنشئ تطبيقات ويب حديثة وسريعة وآمنة مع تركيز على تجربة المستخدم الاستثنائية
</p>
```

### تغيير المهارات

```html
<!-- في قسم Skills -->
<div class="skill-item">
    <span>React</span>  <!-- غيّر الاسم -->
    <div class="progress-bar">
        <div class="progress" style="width: 95%"></div> <!-- غيّر النسبة -->
    </div>
</div>
```

### تحديث المشاريع

```html
<!-- في قسم Projects -->
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-shopping-cart"></i>  <!-- غيّر الأيقونة -->
    </div>
    <div class="project-content">
        <h3>منصة التجارة الإلكترونية</h3>  <!-- عنوان المشروع -->
        <p>متجر إلكتروني متكامل...</p>  <!-- وصف المشروع -->
        <div class="tech-tags">
            <span>React</span>  <!-- التقنيات المستخدمة -->
        </div>
    </div>
</div>
```

---

## 🖼️ إضافة صور

### استبدال صورة البروفايل

```html
<!-- حالياً يستخدم أيقونة -->
<div class="image-placeholder">
    <i class="fas fa-user"></i>
</div>

<!-- لإضافة صورة فعلية -->
<div class="profile-image">
    <img src="images/your-photo.jpg" alt="صورتي الشخصية" class="profile-img">
</div>
```

### إضافة CSS للصور

```css
.profile-img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid white;
}
```

### إضافة صور للمشاريع

```html
<div class="project-image">
    <img src="images/project1.jpg" alt="صورة المشروع">
</div>
```

---

## ✍️ تخصيص الخطوط

### استيراد خطوط جديدة من Google Fonts

في `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lato:wght@400;700&display=swap" rel="stylesheet">
```

### تطبيق الخطوط الجديدة

في `style.css`:
```css
body {
    font-family: 'Lato', sans-serif;
}

.hero-title {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 3.5rem;
}
```

### خطوط عربية موصى بها

```html
<!-- Alexandria -->
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;600;700&display=swap" rel="stylesheet">

<!-- Tajawal -->
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;600;700&display=swap" rel="stylesheet">

<!-- IBM Plex Sans Arabic -->
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;600;700&display=swap" rel="stylesheet">
```

---

## 💬 تعديل الرسائل والنصوص

### رسائل النموذج

في `script.js`:
```javascript
// تغيير رسالة النجاح
alert(`شكراً ${name}! تم استقبال رسالتك بنجاح. سيتم الرد عليك قريباً.`);

// تغيير رسائل الخطأ
if (!name || !email || !subject || !message) {
    alert('يرجى ملء جميع الحقول'); // عدّل هذه الرسالة
}
```

### رسائل التحقق

```javascript
// للبريد الإلكتروني
if (email && !emailRegex.test(email)) {
    error.textContent = 'البريد الإلكتروني غير صحيح'; // عدّل الرسالة
}
```

### رسائل الاختصارات

```javascript
alert(`
⌨️ اختصارات لوحة المفاتيح:
━━━━━━━━━━━━━━━━━━
↑ / ↓ - التنقل بين الأقسام
...
`); // عدّل الاختصارات
```

---

## 🆕 إضافة أقسام جديدة

### مثال: إضافة قسم "المدونة"

#### 1. أضف الـ HTML

```html
<!-- بعد قسم Projects وقبل Experience -->
<section id="blog" class="blog">
    <div class="container">
        <h2 class="section-title">مقالاتي</h2>
        <div class="blog-grid">
            <article class="blog-card">
                <h3>عنوان المقالة</h3>
                <p class="blog-date">15 يناير 2026</p>
                <p class="blog-excerpt">مقدمة قصيرة عن المقالة...</p>
                <a href="#" class="read-more">اقرأ المزيد →</a>
            </article>
        </div>
    </div>
</section>
```

#### 2. أضف CSS

```css
.blog {
    background: white;
    padding: 4rem 0;
}

.blog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.blog-card {
    background: var(--light);
    padding: 2rem;
    border-radius: 10px;
    transition: var(--transition);
}

.blog-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow);
}

.blog-date {
    color: var(--primary);
    font-size: 0.9rem;
    margin-bottom: 1rem;
}

.read-more {
    color: var(--primary);
    text-decoration: none;
    font-weight: 600;
}
```

#### 3. أضف رابط في الـ Navigation

```html
<a href="#blog" class="nav-link">المدونة</a>
```

---

## 🔧 نصائح متقدمة

### 1. إضافة Theme Switcher (فاتح/غامق)

```javascript
// في script.js
function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
}

// تحميل التفضيل المحفوظ
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}
```

### 2. إضافة نموذج Newsletter

```html
<form class="newsletter-form">
    <input type="email" placeholder="بريدك الإلكتروني" required>
    <button type="submit">اشترك</button>
</form>
```

### 3. إضافة Smooth Scroll Animation

```css
html {
    scroll-behavior: smooth;
}
```

### 4. إضافة Loading Animation

```html
<div class="loader"></div>
```

```css
.loader {
    width: 50px;
    height: 50px;
    border: 5px solid var(--light);
    border-top: 5px solid var(--primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
```

### 5. إضافة Testimonials Video

```html
<div class="testimonial-video">
    <iframe 
        width="100%" 
        height="315" 
        src="https://www.youtube.com/embed/VIDEO_ID" 
        frameborder="0" 
        allowfullscreen>
    </iframe>
</div>
```

---

## 📊 إضافة Analytics

### Google Analytics

```html
<!-- أضف هذا قبل </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔐 نصائح الأمان

### عدم تعريض البيانات الحساسة
```javascript
// ❌ خطأ
const apiKey = "abc123xyz";

// ✅ صحيح - استخدم متغيرات البيئة
const apiKey = process.env.API_KEY;
```

### التحقق من البيانات
```javascript
// ✅ تحقق دائماً من البريد
const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
```

---

## 🎯 قائمة التحقق قبل النشر

- [ ] تم تعديل جميع النصوص الشخصية
- [ ] تم إضافة الصور المناسبة
- [ ] تم تعديل الألوان حسب الذوق
- [ ] تم تحديث المهارات والمشاريع
- [ ] تم اختبار النموذج
- [ ] تم اختبار على الهاتف
- [ ] تم اختبار الروابط
- [ ] تم اختبار الأداء
- [ ] تم حفظ النسخة الاحتياطية

---

## 📚 المراجع المفيدة

- [CSS Variables Reference](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [Google Fonts](https://fonts.google.com)
- [Font Awesome Icons](https://fontawesome.com)
- [Color Palette Generators](https://coolors.co)
- [CSS Gradients](https://cssgradient.io)

---

<div align="center">

### ✨ استمتع بتخصيص بروفايلك!

**تذكر:** أنت الفنان - اجعل موقعك يعكس شخصيتك وأسلوبك!

</div>
