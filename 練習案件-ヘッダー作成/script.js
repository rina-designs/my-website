document.addEventListener('DOMContentLoaded', () => {

    // --- ギャラリースライダー ---
    const galleryContainer = document.querySelector('.gallery-container');
    const galleryTrack = document.querySelector('.gallery-track');
    if (galleryContainer && galleryTrack) {
        const originalItems = Array.from(galleryTrack.querySelectorAll('.gallery-item'));
        const gap = 16;
        const visibleCount = 4;

        originalItems.forEach(item => galleryTrack.appendChild(item.cloneNode(true)));
        const allItems = Array.from(galleryTrack.querySelectorAll('.gallery-item'));
        let galleryIndex = 0;

        function getItemW() {
            return (galleryContainer.offsetWidth - gap * (visibleCount - 1)) / visibleCount;
        }

        function updateItemWidths() {
            const w = getItemW();
            allItems.forEach(item => { item.style.width = w + 'px'; });
        }

        updateItemWidths();
        window.addEventListener('resize', () => {
            updateItemWidths();
            galleryTrack.style.transition = 'none';
            galleryTrack.style.transform = 'translateX(0)';
            galleryIndex = 0;
            setTimeout(() => { galleryTrack.style.transition = 'transform 0.6s ease'; }, 50);
        });

        setInterval(() => {
            galleryIndex++;
            galleryTrack.style.transition = 'transform 0.6s ease';
            galleryTrack.style.transform = `translateX(-${galleryIndex * (getItemW() + gap)}px)`;
            if (galleryIndex >= originalItems.length) {
                setTimeout(() => {
                    galleryTrack.style.transition = 'none';
                    galleryTrack.style.transform = 'translateX(0)';
                    galleryIndex = 0;
                }, 650);
            }
        }, 4000);
    }

    // --- ハンバーガーメニュー制御 ---
    const menuToggle = document.querySelector('.menu-toggle');
    const fullPageMenu = document.querySelector('.full-page-menu');

    if (menuToggle && fullPageMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            fullPageMenu.classList.toggle('open');
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide-item');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');

    if (slides.length === 0) return;

    let currentIndex = 0;
    let slideInterval;

    function updateSlides(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateSlides(currentIndex);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetTimer();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetTimer();
        });
    }

    function startTimer() {
        slideInterval = setInterval(nextSlide, 8000); // 8秒ごとに自動切り替え
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    startTimer();
});
