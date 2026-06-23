/* ============================================================
   TRINETRA HABITAT — script.js
   Handles:
     1. Navbar scroll effect
     2. Mobile hamburger menu
     3. Photo gallery lightbox
     4. Scroll-reveal animations
     5. Enquiry form submission
============================================================ */


/* ============================================================
   1. NAVBAR — add shadow on scroll
============================================================ */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ============================================================
   2. MOBILE HAMBURGER MENU
============================================================ */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Exported so onclick in HTML can call it
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
}
window.closeMobileMenu = closeMobileMenu;

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});


/* ============================================================
   3. PHOTO GALLERY LIGHTBOX
   Clicking any gallery image opens the lightbox.
   Left/right arrows navigate between images.
   Clicking the × button or pressing Escape closes it.
============================================================ */

const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox       = document.getElementById('lightbox');
const lightboxImg    = document.getElementById('lightboxImg');
const lightboxCap    = document.getElementById('lightboxCaption');
const lightboxClose  = document.getElementById('lightboxClose');
const lightboxPrev   = document.getElementById('lightboxPrev');
const lightboxNext   = document.getElementById('lightboxNext');

let currentSpace = null;
let currentIndex = 0;
let touchStartX = 0;
let touchStartY = 0;

const roomGalleries = {
  bedroom1: [
    { src: 'House Tour/Bedroom 1A.jpeg', alt: 'Bedroom 1 view A', caption: 'Bedroom 1 — warm and cozy.' },
    { src: 'House Tour/Bedroom 1B.jpeg', alt: 'Bedroom 1 view B', caption: 'Bedroom 1 — calm and bright.' },
    { src: 'House Tour/Bedroom 1C.jpeg', alt: 'Bedroom 1 view C', caption: 'Bedroom 1 — stylish sleeping space.' },
    { src: 'House Tour/Bedroom 1D.jpeg', alt: 'Bedroom 1 view D', caption: 'Bedroom 1 — neat storage and comfort.' },
    { src: 'House Tour/Bedroom 1E.jpeg', alt: 'Bedroom 1 view E', caption: 'Bedroom 1 — fresh and relaxing.' },
    { src: 'House Tour/Bedroom 1F.jpeg', alt: 'Bedroom 1 view F', caption: 'Bedroom 1 — premium finishes.' }
  ],
  bedroom2: [
    { src: 'House Tour/Bedroom 2A.jpeg', alt: 'Bedroom 2 view A', caption: 'Bedroom 2 — bright and restful.' },
    { src: 'House Tour/Bedroom 2B.jpeg', alt: 'Bedroom 2 view B', caption: 'Bedroom 2 — peaceful and neat.' },
    { src: 'House Tour/Bedroom 2C.jpeg', alt: 'Bedroom 2 view C', caption: 'Bedroom 2 — modern and airy.' },
    { src: 'House Tour/Bedroom 2D.jpeg', alt: 'Bedroom 2 view D', caption: 'Bedroom 2 — clean and inviting.' },
    { src: 'House Tour/Bedroom 2E.jpeg', alt: 'Bedroom 2 view E', caption: 'Bedroom 2 — elegant lighting.' },
    { src: 'House Tour/Bedroom 2F.jpeg', alt: 'Bedroom 2 view F', caption: 'Bedroom 2 — comfortable and calm.' }
  ],
  livingRoom: [
    { src: 'House Tour/Living Room - Apartment Overview.jpeg', alt: 'Living Room overview', caption: 'Living Room — spacious apartment overview.' },
    { src: 'House Tour/Living Room 1.jpeg', alt: 'Living Room 1', caption: 'Living Room — bright relaxation space.' },
    { src: 'House Tour/Living Room 2.jpeg', alt: 'Living Room 2', caption: 'Living Room — elegant furnishing.' },
    { src: 'House Tour/Living Room 3.jpeg', alt: 'Living Room 3', caption: 'Living Room — cozy seating area.' },
    { src: 'House Tour/Living Room 4.jpeg', alt: 'Living Room 4', caption: 'Living Room — stylish decor.' },
    { src: 'House Tour/Living Room 5.jpeg', alt: 'Living Room 5', caption: 'Living Room — open and airy.' },
    { src: 'House Tour/Living Room 6.jpeg', alt: 'Living Room 6', caption: 'Living Room — premium finish details.' },
    { src: 'House Tour/Living Room 7.jpeg', alt: 'Living Room 7', caption: 'Living Room — well-lit lounge area.' },
    { src: 'House Tour/Living Room 8.jpeg', alt: 'Living Room 8', caption: 'Living Room — modern styling.' },
    { src: 'House Tour/Living Room 9.jpeg', alt: 'Living Room 9', caption: 'Living Room — comfortable family space.' },
    { src: 'House Tour/Living Room 10.jpeg', alt: 'Living Room 10', caption: 'Living Room — elegant apartment interior.' }
  ],
  kitchen: [
    { src: 'House Tour/Kitchen 1.jpeg', alt: 'Kitchen 1', caption: 'Kitchen — functional and sleek.' },
    { src: 'House Tour/Kitchen 2.jpeg', alt: 'Kitchen 2', caption: 'Kitchen — modern layout and finish.' },
    { src: 'House Tour/Kitchen 3.jpeg', alt: 'Kitchen 3', caption: 'Kitchen — bright and clean design.' }
  ],
  balcony: [
    { src: 'House Tour/Balcony.jpeg', alt: 'Balcony', caption: 'Balcony — relaxing outdoor spot.' }
  ],
  terrace: [
    { src: 'House Tour/Terrace.jpeg', alt: 'Terrace', caption: 'Terrace — open-air terrace space.' }
  ]
};

function getCurrentGallery() {
  return roomGalleries[currentSpace] || [];
}

function updateLightboxImage() {
  const gallery = getCurrentGallery();
  const image = gallery[currentIndex];
  if (!image) return;

  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt;
  lightboxCap.textContent = image.caption;
}

function openLightbox(space, index = 0) {
  currentSpace = space;
  currentIndex = index;

  const gallery = getCurrentGallery();
  if (!gallery.length) return;

  updateLightboxImage();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent page scroll behind lightbox
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  currentSpace = null;
}

function showPrev() {
  const gallery = getCurrentGallery();
  if (!gallery.length) return;

  currentIndex = (currentIndex - 1 + gallery.length) % gallery.length;
  updateLightboxImage();
}

function showNext() {
  const gallery = getCurrentGallery();
  if (!gallery.length) return;

  currentIndex = (currentIndex + 1) % gallery.length;
  updateLightboxImage();
}

// Attach click events to gallery items
galleryItems.forEach(item => {
  const space = item.dataset.space;
  item.addEventListener('click', () => {
    if (!space) return;
    openLightbox(space, 0);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

// Close lightbox on overlay click (not on the image itself)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

lightbox.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') {
    touchStartX = event.clientX;
    touchStartY = event.clientY;
  }
});

lightbox.addEventListener('pointerup', (event) => {
  if (event.pointerType !== 'touch' || !lightbox.classList.contains('open')) return;
  if (event.target.closest('.lightbox-close, .lightbox-prev, .lightbox-next')) return;

  const deltaX = event.clientX - touchStartX;
  const deltaY = event.clientY - touchStartY;

  if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
    if (deltaX < 0) showNext();
    else showPrev();
  }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  showPrev();
  if (e.key === 'ArrowRight') showNext();
});

const whatsappNumber = '918588901218'; // country code + number, no "+" or spaces
const enquiryForm = document.getElementById('enquiryForm');
const sendEnquiryBtn = document.getElementById('sendEnquiryBtn');

function gatherEnquiryText() {
  const name = document.getElementById('name').value.trim();
  const moveInWeek = document.getElementById('moveInWeek').value;
  const duration = document.getElementById('duration').value;
  const people = document.getElementById('people').value.trim();
  const rentType = document.querySelector('input[name="rentType"]:checked')?.value || 'Not specified';
  const intro = document.getElementById('intro').value.trim();
  const message = document.getElementById('message').value.trim();

  return [
    'Hello Sav, I am interested in your apartment.',
    `Name: ${name}`,
    `Preferred move-in week: ${moveInWeek || 'Not specified'}`,
    `Duration of stay: ${duration || 'Not specified'}`,
    `Renting: ${rentType}`,
    `Number of people: ${people || 'Not specified'}`,
    `Intro: ${intro || 'No introduction provided'}`,
    `Additional details: ${message || 'None'}`
  ].join('\n');
}

function copyTextToClipboard(value) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(value);
  }
  return new Promise((resolve, reject) => {
    const fallbackTextarea = document.createElement('textarea');
    fallbackTextarea.value = value;
    fallbackTextarea.style.position = 'fixed';
    fallbackTextarea.style.left = '-9999px';
    document.body.appendChild(fallbackTextarea);
    fallbackTextarea.focus();
    fallbackTextarea.select();

    try {
      const successful = document.execCommand('copy');
      document.body.removeChild(fallbackTextarea);
      successful ? resolve() : reject(new Error('Copy command failed'));
    } catch (err) {
      document.body.removeChild(fallbackTextarea);
      reject(err);
    }
  });
}

function sendWhatsappInquiry(event) {
  if (event) event.preventDefault();

  const text = gatherEnquiryText();
  copyTextToClipboard(text)
    .catch(() => {
      // Still proceed to WhatsApp even if clipboard access is blocked.
    })
    .finally(() => {
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
      const newWindow = window.open(whatsappUrl, '_blank');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }

      const successMessage = document.getElementById('formSuccess');
      if (successMessage) {
        successMessage.classList.add('visible');
      }
    });
}

if (enquiryForm) {
  enquiryForm.addEventListener('submit', sendWhatsappInquiry);
}
if (sendEnquiryBtn) {
  sendEnquiryBtn.addEventListener('click', sendWhatsappInquiry);
}
