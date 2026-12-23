/* ==========================================================================
1. CURATED DATA: REELS, ROOMS, AMENITIES & GUEST REVIEWS
========================================================================== */
const INSTAGRAM_REELS_DATA = [
  {
    url: 'https://www.instagram.com/',
    poster: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=700&q=85',
    video: '', // Add a local/hosted .mp4 URL here (e.g. 'reels/morning-mist.mp4')
    label: 'Morning Mist',
    caption: 'Clouds drifting through the deodar canopy at 6:30 AM.'
  },
  {
    url: 'https://www.instagram.com/',
    poster: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=700&q=85',
    video: '',
    label: 'Cloud Ridge',
    caption: 'Golden hour inside the glass cabin.'
  },
  {
    url: 'https://www.instagram.com/',
    poster: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=85',
    video: '',
    label: 'Slow Living',
    caption: 'Wood-fired hearth and morning pour-over coffee.'
  },
  {
    url: 'https://www.instagram.com/',
    poster: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=85',
    video: '',
    label: 'Evening Fire',
    caption: 'Warm stone walls as Landour cools down.'
  },
  {
    url: 'https://www.instagram.com/',
    poster: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=700&q=85',
    video: '',
    label: 'Forest Trail',
    caption: 'Steps away from quiet cedar walks.'
  }
];

const ROOMS_DATA = [
  {
    id: 'deodar-canopy',
    name: 'The Deodar Canopy Room',
    badge: 'Signature Room',
    size: '680 sq. ft.',
    guests: '2 Adults',
    bed: 'King Four-Poster',
    price: 18500,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    shortDesc: 'Cedar-framed glass opening onto a valley deck with a cast-iron wood stove.',
    fullDesc: 'Set on the western slope with views toward the valley, The Deodar Canopy Room pairs warm timber finishes with a wood-burning stove and a quiet balcony for morning tea.',
    tags: ['Valley View', 'Wood Stove', 'Private Deck'],
    amenities: [
      'Private valley-facing balcony',
      'Cast-iron wood stove',
      'Freestanding soaking tub',
      'Pour-over coffee & tea setup',
      'Heated floors & hot water',
      'Complimentary daily breakfast'
    ]
  },
  {
    id: 'cloud-ridge-cabin',
    name: 'Cloud Ridge Glass Cabin',
    badge: 'Valley View',
    size: '740 sq. ft.',
    guests: '2–3 Guests',
    bed: 'Super King + Daybed',
    price: 22000,
    image: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=85',
    shortDesc: 'Bright glass-and-timber cabin overlooking drifting clouds and cedar slopes.',
    fullDesc: 'Designed for misty mornings and clear evenings, Cloud Ridge Glass Cabin offers wide ridge views, a cozy window daybed, and a peaceful outdoor deck.',
    tags: ['Ridge Views', 'Window Daybed', 'Cedar Deck'],
    amenities: [
      'Wide glass ridge views',
      'Outdoor wooden deck',
      'Window daybed',
      'Acoustic speaker & books',
      'Evening bonfire access',
      'Complimentary daily breakfast'
    ]
  },
  {
    id: 'stone-hearth-room',
    name: 'The Stone Hearth Room',
    badge: 'Heritage Stone',
    size: '620 sq. ft.',
    guests: '2 Adults',
    bed: 'King Teak Bed',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=85',
    shortDesc: 'Warm stone-and-timber room with a fireplace and garden seating.',
    fullDesc: 'Built with local stone and reclaimed wood beams, The Stone Hearth Room opens toward a quiet garden patch ideal for unhurried afternoons.',
    tags: ['Fireplace', 'Garden Access', 'Teak Bed'],
    amenities: [
      'Wood-burning hearth',
      'Garden seating area',
      'Handwoven wool rugs',
      'Hot rain shower',
      'Evening tea service',
      'Complimentary daily breakfast'
    ]
  },
  {
    id: 'fern-hollow-room',
    name: 'Fern Hollow Garden Room',
    badge: 'Quiet Retreat',
    size: '490 sq. ft.',
    guests: '2 Adults',
    bed: 'Queen Canopy Bed',
    price: 13500,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    shortDesc: 'Peaceful woodland room surrounded by ferns with a covered veranda.',
    fullDesc: 'Tucked beside a shaded pine-and-fern corner, Fern Hollow Garden Room is suited for calm stays, reading, and forest walks.',
    tags: ['Veranda', 'Forest Side', 'Queen Bed'],
    amenities: [
      'Covered wooden veranda',
      'Quiet reading corner',
      'Deep soaking tub',
      'Herbal tea & coffee',
      'High-speed Wi-Fi',
      'Complimentary daily breakfast'
    ]
  }
];

const AMENITIES_DATA = [
  {
    icon: '☀',
    tag: 'Dining',
    title: 'Daily Pahadi Breakfast',
    desc: 'Warm morning meals prepared fresh with local orchard fruits, mountain herbs, and filter coffee.'
  },
  {
    icon: '🌲',
    tag: 'Outdoors',
    title: 'Private Cedar Trails',
    desc: 'Direct access to quiet forest paths and shaded clearings ideal for slow morning walks.'
  },
  {
    icon: '🔥',
    tag: 'Evenings',
    title: 'Hearths & Bonfires',
    desc: 'Cozy wood-burning stoves in select rooms and a shared courtyard fire as temperatures drop.'
  },
  {
    icon: '♨',
    tag: 'Comfort',
    title: 'Warmth & Hot Water',
    desc: 'Heated bedding, continuous hot water, and silent power backup for chilly mountain nights.'
  },
  {
    icon: '📶',
    tag: 'Connectivity',
    title: 'Reliable Wi-Fi & Reading Nooks',
    desc: 'Steady connection for remote check-ins alongside calm corners for books and journaling.'
  },
  {
    icon: '🧭',
    tag: 'Hospitality',
    title: 'Parking & Local Concierge',
    desc: 'On-site parking space plus friendly local tips for Landour walks, cafes, and timing.'
  }
];

const REVIEWS_DATA = [
  {
    name: 'Ananya & Vikramaditya Mehta',
    location: 'Mumbai, India',
    room: 'The Deodar Canopy Room',
    date: 'October 2026',
    initials: 'AM',
    quote: 'Waking up to clouds drifting past the balcony while sipping hot tea beside the wood stove was effortless and calm.'
  },
  {
    name: 'Elena Rostova',
    location: 'Zurich, Switzerland',
    room: 'Cloud Ridge Glass Cabin',
    date: 'September 2026',
    initials: 'ER',
    quote: 'Every detail feels intentional—from the cedar scent and wide ridge views to warm, unhurried hospitality.'
  },
  {
    name: 'Rohan & Kabir Kapoor',
    location: 'New Delhi, India',
    room: 'The Stone Hearth Room',
    date: 'November 2026',
    initials: 'RK',
    quote: 'Morning forest walks followed by a warm breakfast and quiet evenings by the fire made for a restorative weekend.'
  },
  {
    name: 'Siddharth Deshmukh',
    location: 'Bengaluru, India',
    room: 'Fern Hollow Garden Room',
    date: 'August 2026',
    initials: 'SD',
    quote: 'Peaceful, private, and easy to focus in. Rain on the trees and quiet reading hours made the stay memorable.'
  },
  {
    name: 'Claire & Thomas Laurent',
    location: 'Lyon, France',
    room: 'The Deodar Canopy Room',
    date: 'October 2026',
    initials: 'CL',
    quote: 'Simple, welcoming, and deeply restful—the kind of mountain homestay you want to return to every season.'
  },
  {
    name: 'Meera Nair',
    location: 'Hyderabad, India',
    room: 'Cloud Ridge Glass Cabin',
    date: 'November 2026',
    initials: 'MN',
    quote: 'Sunset light over the ridge and attentive, polite hosts without ever feeling crowded or formal.'
  }
];

const ROOM_LIMIT = 4;
const AMENITIES_LIMIT = 6;
const REVIEWS_PER_PAGE = 3;
const BOOKING_WHATSAPP_NUMBER = '917983427187';
let reviewPage = 0;

/* ==========================================================================
2. DOM ELEMENTS
========================================================================== */
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerCloseBtn = document.getElementById('drawerCloseBtn');
const mobileLinks = document.querySelectorAll('.mobile-link');

const instaTrack = document.getElementById('instaTrack');
const roomsGrid = document.getElementById('roomsGrid');
const amenitiesGrid = document.getElementById('amenitiesGrid');

const reviewsGrid = document.getElementById('reviewsGrid');
const prevReviewsBtn = document.getElementById('prevReviewsBtn');
const nextReviewsBtn = document.getElementById('nextReviewsBtn');
const reviewPageIndicator = document.getElementById('reviewPageIndicator');

const suiteModal = document.getElementById('suiteModal');
const suiteModalContent = document.getElementById('suiteModalContent');
const closeSuiteModal = document.getElementById('closeSuiteModal');

const bookingModal = document.getElementById('bookingModal');
const closeBookingModal = document.getElementById('closeBookingModal');
const openBookingBtns = document.querySelectorAll('.open-booking-btn');

const reservationForm = document.getElementById('reservationForm');
const bookSuite = document.getElementById('bookSuite');
const bookGuests = document.getElementById('bookGuests');
const bookCheckIn = document.getElementById('bookCheckIn');
const bookCheckOut = document.getElementById('bookCheckOut');
const bookName = document.getElementById('bookName');
const bookPhone = document.getElementById('bookPhone');
const bookNotes = document.getElementById('bookNotes');
const bookingEstimatePrice = document.getElementById('bookingEstimatePrice');
const sendWhatsAppBookingBtn = document.getElementById('sendWhatsAppBookingBtn');

const bookingFormWrapper = document.getElementById('bookingFormWrapper');
const bookingSuccessState = document.getElementById('bookingSuccessState');
const bookingSuccessSummary = document.getElementById('bookingSuccessSummary');
const doneSuccessBtn = document.getElementById('doneSuccessBtn');

/* ==========================================================================
3. HELPERS
========================================================================== */
function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function escapeHTML(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toLocalISO(date) {
  const offsetMs = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offsetMs).toISOString().split('T')[0];
}

function setDefaultDates() {
  const today = new Date();
  const checkInDate = new Date(today);
  checkInDate.setDate(today.getDate() + 3);
  const checkOutDate = new Date(checkInDate);
  checkOutDate.setDate(checkInDate.getDate() + 2);

  bookCheckIn.min = toLocalISO(today);
  bookCheckIn.value = toLocalISO(checkInDate);
  bookCheckOut.min = toLocalISO(checkInDate);
  bookCheckOut.value = toLocalISO(checkOutDate);
}

function calculateNights(startStr, endStr) {
  if (!startStr || !endStr) return 0;
  const start = new Date(`${startStr}T00:00:00`);
  const end = new Date(`${endStr}T00:00:00`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}



function updateBookingEstimate() {
  const rooms = ROOMS_DATA.slice(0, ROOM_LIMIT);
  const selectedRoom = rooms.find((r) => r.id === bookSuite.value) || rooms[0];
  const nights = calculateNights(bookCheckIn.value, bookCheckOut.value);

  if (nights <= 0) {
    bookingEstimatePrice.textContent = 'Select valid check-out date';
    return;
  }

  const total = selectedRoom.price * nights;
  bookingEstimatePrice.textContent = `${formatINR(total)} (${nights} ${nights === 1 ? 'night' : 'nights'})`;
}

/* ==========================================================================
4. RENDER REELS, ROOMS, AMENITIES & REVIEWS
========================================================================== */
function renderInstagramReels() {
  if (!instaTrack || !INSTAGRAM_REELS_DATA.length) return;

  const buildCard = (item) => `
    <a
      href="${escapeHTML(item.url)}"
      target="_blank"
      rel="noopener noreferrer"
      class="insta-card"
      aria-label="Open Instagram reel: ${escapeHTML(item.caption)}"
    >
      ${
        item.video
          ? `<video src="${escapeHTML(item.video)}" poster="${escapeHTML(item.poster)}" autoplay muted loop playsinline preload="metadata"></video>`
          : `<img src="${escapeHTML(item.poster)}" alt="${escapeHTML(item.caption)}" loading="lazy" />`
      }
      <span class="insta-play-badge" aria-hidden="true">&#9654;</span>
      <div class="insta-overlay">
        <span class="insta-label">${escapeHTML(item.label)}</span>
        <p class="insta-caption">${escapeHTML(item.caption)}</p>
      </div>
    </a>
  `;

  const setHTML = INSTAGRAM_REELS_DATA.map(buildCard).join('');
  instaTrack.innerHTML = setHTML + setHTML;
}

function renderRooms() {
  if (!roomsGrid) return;
  const rooms = ROOMS_DATA.slice(0, ROOM_LIMIT);

  roomsGrid.innerHTML = rooms
    .map((room) => {
      const whatsappMessage = encodeURIComponent(`Hi, I would like to request a stay in ${room.name}`);
      const whatsappUrl = `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${whatsappMessage}`;

      return `
        <article class="room-card">
          <div class="room-media">
            <img src="${escapeHTML(room.image)}" alt="${escapeHTML(room.name)}" loading="lazy" />
            <span class="room-badge">${escapeHTML(room.badge)}</span>
          </div>
          <div class="room-body">
            <div class="room-meta-line">${escapeHTML(room.size)} &bull; ${escapeHTML(room.guests)} &bull; ${escapeHTML(room.bed)}</div>
            <h3 class="room-title">${escapeHTML(room.name)}</h3>
            <p class="room-desc">${escapeHTML(room.shortDesc)}</p>
            <div class="room-tags">
              ${room.tags.map((tag) => `<span class="room-tag">${escapeHTML(tag)}</span>`).join('')}
            </div>
            <div class="room-footer">
              <div class="room-price">
                <strong>${formatINR(room.price)}</strong>
                <span>per night + taxes</span>
              </div>
              <div class="room-card-actions">
                <button type="button" class="btn-text-link" data-suite-details="${escapeHTML(room.id)}">Details</button>
                <a
                  href="${whatsappUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-whatsapp btn-sm"
                >Request Stay</a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderAmenities() {
  if (!amenitiesGrid) return;
  const sixAmenities = AMENITIES_DATA.slice(0, AMENITIES_LIMIT);

  amenitiesGrid.innerHTML = sixAmenities
    .map(
      (item) => `
      <article class="amenity-card">
        <div class="amenity-cell-top">
          <span class="amenity-icon" aria-hidden="true">${escapeHTML(item.icon)}</span>
          <span class="amenity-tag">${escapeHTML(item.tag)}</span>
        </div>
        <h3 class="amenity-cell-title">${escapeHTML(item.title)}</h3>
        <p class="amenity-cell-desc">${escapeHTML(item.desc)}</p>
      </article>
    `
    )
    .join('');
}

function renderReviews() {
  if (!reviewsGrid) return;
  const totalPages = Math.ceil(REVIEWS_DATA.length / REVIEWS_PER_PAGE);
  const start = reviewPage * REVIEWS_PER_PAGE;
  const end = Math.min(start + REVIEWS_PER_PAGE, REVIEWS_DATA.length);
  const slice = REVIEWS_DATA.slice(start, end);

  reviewsGrid.innerHTML = slice
    .map(
      (rev) => `
      <article class="review-card">
        <div>
          <div class="review-top">
            <div class="stars" aria-label="5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <span class="verified-badge">Verified Stay</span>
          </div>
          <p class="review-quote">“${escapeHTML(rev.quote)}”</p>
        </div>
        <div class="reviewer-footer">
          <div class="reviewer-avatar">${escapeHTML(rev.initials)}</div>
          <div class="reviewer-info">
            <strong>${escapeHTML(rev.name)}</strong>
            <span>${escapeHTML(rev.location)} &bull; ${escapeHTML(rev.room)} (${escapeHTML(rev.date)})</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  reviewPageIndicator.textContent = `Showing ${start + 1}–${end} of ${REVIEWS_DATA.length}`;
  prevReviewsBtn.disabled = reviewPage === 0;
  nextReviewsBtn.disabled = reviewPage >= totalPages - 1;
}

/* ==========================================================================
5. MODALS & EVENT LISTENERS
========================================================================== */
function openRoomDetailsModal(roomId) {
  const room = ROOMS_DATA.slice(0, ROOM_LIMIT).find((r) => r.id === roomId);
  if (!room) return;

  suiteModalContent.innerHTML = `
    <img src="${escapeHTML(room.image)}" alt="${escapeHTML(room.name)}" class="suite-modal-hero" />
    <div class="suite-modal-inner">
      <p class="eyebrow dark">${escapeHTML(room.badge)} &bull; ${escapeHTML(room.size)}</p>
      <div class="suite-modal-header">
        <h3>${escapeHTML(room.name)}</h3>
        <div class="room-price">
          <strong>${formatINR(room.price)} <small style="font-weight:400;font-size:0.85rem;">/ night</small></strong>
        </div>
      </div>
      <p style="color: var(--text-secondary); margin-bottom: 0.75rem;">
        <strong>Occupancy:</strong> ${escapeHTML(room.guests)} &nbsp;&bull;&nbsp; <strong>Bed:</strong> ${escapeHTML(room.bed)}
      </p>
      <p style="color: var(--text-primary); font-size: 0.96rem;">${escapeHTML(room.fullDesc)}</p>
      <ul class="suite-amenities-grid">
        ${room.amenities.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
      </ul>
      <div style="display:flex; justify-content:flex-end; gap:0.75rem;">
        <button type="button" class="btn btn-primary full-width" data-modal-book-suite="${escapeHTML(room.id)}">Reserve This Room</button>
      </div>
    </div>
  `;

  suiteModal.classList.add('open');
  suiteModal.setAttribute('aria-hidden', 'false');
}

function closeAllModals() {
  suiteModal.classList.remove('open');
  suiteModal.setAttribute('aria-hidden', 'true');
  bookingModal.classList.remove('open');
  bookingModal.setAttribute('aria-hidden', 'true');
}

function openReservationModal(preselectedRoomId = null) {
  closeAllModals();
  bookingFormWrapper.classList.remove('hidden');
  bookingSuccessState.classList.add('hidden');

  if (preselectedRoomId) {
    bookSuite.value = preselectedRoomId;
  }

  updateBookingEstimate();
  bookingModal.classList.add('open');
  bookingModal.setAttribute('aria-hidden', 'false');
}

function populateRoomDropdown() {
  const rooms = ROOMS_DATA.slice(0, ROOM_LIMIT);
  bookSuite.innerHTML = rooms
    .map((r) => `<option value="${escapeHTML(r.id)}">${escapeHTML(r.name)} — ${formatINR(r.price)}/night</option>`)
    .join('');
}

window.addEventListener('scroll', () => {
  if (window.scrollY > 48) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

hamburgerBtn.addEventListener('click', () => {
  mobileDrawer.classList.add('open');
  mobileDrawer.setAttribute('aria-hidden', 'false');
  hamburgerBtn.setAttribute('aria-expanded', 'true');
});

function closeMobileDrawer() {
  mobileDrawer.classList.remove('open');
  mobileDrawer.setAttribute('aria-hidden', 'true');
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}

drawerCloseBtn.addEventListener('click', closeMobileDrawer);
mobileLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));

prevReviewsBtn.addEventListener('click', () => {
  if (reviewPage > 0) {
    reviewPage--;
    renderReviews();
  }
});

nextReviewsBtn.addEventListener('click', () => {
  const totalPages = Math.ceil(REVIEWS_DATA.length / REVIEWS_PER_PAGE);
  if (reviewPage < totalPages - 1) {
    reviewPage++;
    renderReviews();
  }
});

document.addEventListener('click', (e) => {
  const detailsBtn = e.target.closest('[data-suite-details]');
  if (detailsBtn) {
    openRoomDetailsModal(detailsBtn.dataset.suiteDetails);
    return;
  }

  const modalBookBtn = e.target.closest('[data-modal-book-suite]');
  if (modalBookBtn) {
    openReservationModal(modalBookBtn.dataset.modalBookSuite);
  }
});

openBookingBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    closeMobileDrawer();
    openReservationModal();
  });
});

closeSuiteModal.addEventListener('click', closeAllModals);
closeBookingModal.addEventListener('click', closeAllModals);
doneSuccessBtn.addEventListener('click', closeAllModals);

[suiteModal, bookingModal].forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeAllModals();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllModals();
    closeMobileDrawer();
  }
});

bookCheckIn.addEventListener('change', () => {
  if (bookCheckIn.value) {
    bookCheckOut.min = bookCheckIn.value;
    if (bookCheckOut.value <= bookCheckIn.value) {
      const nextDay = new Date(`${bookCheckIn.value}T00:00:00`);
      nextDay.setDate(nextDay.getDate() + 1);
      bookCheckOut.value = toLocalISO(nextDay);
    }
  }
  updateBookingEstimate();
});

[bookSuite, bookCheckOut].forEach((el) => {
  el.addEventListener('change', updateBookingEstimate);
});

function buildWhatsAppBookingUrl() {
  const rooms = ROOMS_DATA.slice(0, ROOM_LIMIT);
  const room = rooms.find((r) => r.id === bookSuite.value) || rooms[0];
  const nights = calculateNights(bookCheckIn.value, bookCheckOut.value);
  const totalText = nights > 0
    ? `${formatINR(room.price * nights)} (${nights} ${nights === 1 ? 'night' : 'nights'})`
    : 'To be confirmed';
  const guestName = bookName.value.trim() || 'Guest';
  const guestPhone = bookPhone.value.trim() || 'Not provided';

  const rawMessage = [
    'Hello Aether & Pine,',
    '',
    'New Booking Request:',
    `• Guest: ${guestName}`,
    `• Contact: ${guestPhone}`,
    `• Room: ${room.name}`,
    `• Check-In: ${bookCheckIn.value}`,
    `• Check-Out: ${bookCheckOut.value}`,
    `• Guests: ${bookGuests.value}`,
    `• Estimated Total: ${totalText}`,
    `• Notes: ${bookNotes.value.trim() || 'None'}`
  ].join('\n');

  return `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(rawMessage)}`;
}

reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const rooms = ROOMS_DATA.slice(0, ROOM_LIMIT);
  const room = rooms.find((r) => r.id === bookSuite.value) || rooms[0];
  const nights = calculateNights(bookCheckIn.value, bookCheckOut.value);

  if (nights <= 0) {
    alert('Please select a check-out date after your check-in date.');
    return;
  }

  window.open(buildWhatsAppBookingUrl(), '_blank', 'noopener,noreferrer');

  bookingSuccessSummary.innerHTML = `
    Thank you, <strong>${escapeHTML(bookName.value)}</strong>. Your reservation request for <strong>${escapeHTML(room.name)}</strong> (${escapeHTML(bookCheckIn.value)} to ${escapeHTML(bookCheckOut.value)}, ${escapeHTML(bookGuests.value)}) is routed to <strong>+91 7983427187</strong> via WhatsApp. We will also follow up on <strong>${escapeHTML(bookPhone.value)}</strong>.
  `;

  bookingFormWrapper.classList.add('hidden');
  bookingSuccessState.classList.remove('hidden');
});

sendWhatsAppBookingBtn.addEventListener('click', () => {
  window.open(buildWhatsAppBookingUrl(), '_blank', 'noopener,noreferrer');
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Boot
setDefaultDates();
populateRoomDropdown();
renderInstagramReels();
renderRooms();
renderAmenities();
renderReviews();
updateBookingEstimate();