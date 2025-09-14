document.querySelectorAll('.navbar .nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        // منع الانتقال الافتراضي
        e.preventDefault();

        // إزالة كلاس active من جميع الروابط
        document.querySelectorAll('.navbar .nav-link').forEach(l => l.classList.remove('active'));
        // إضافة كلاس active للرابط الحالي
        this.classList.add('active');

        // جلب القسم المطلوب
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            // الانتقال السلس للقسم المطلوب
            window.scrollTo({
                top: targetSection.offsetTop - 70, // تعديل حسب ارتفاع النافبار
                behavior: 'smooth'
            });
        }

        // إغلاق القائمة في حال كانت مفتوحة (على الموبايل)
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const collapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
            collapse.hide();
        }
    });
});