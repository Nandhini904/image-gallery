let currentIndex = 0;
let images = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

/* Open Lightbox */
images.forEach((img, index) => {
    img.addEventListener('click', () => {
        currentIndex = index;
        showImage();
    });
});

function showImage() {
    lightbox.style.display = 'flex';
    lightboxImg.src = images[currentIndex].src;
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage();
}

/* Filter Images */
function filterImages(category) {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(item => {
        item.style.display =
            category === 'all' || item.classList.contains(category)
            ? 'block'
            : 'none';
    });
}
