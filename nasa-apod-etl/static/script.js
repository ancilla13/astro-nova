// // function getAPOD(){

// // const date = document.getElementById("dateInput").value

// // fetch("/apod?date=" + date)

// // .then(res => res.json())

// // .then(apod => {

// // if(!apod || apod.error){
// // alert("Could not load APOD for this date")
// // return
// // }

// // document.getElementById("title").innerText = apod.title
// // document.getElementById("date").innerText = "Date: " + apod.date
// // document.getElementById("desc").innerText = apod.explanation

// // const img = document.getElementById("apodImage")
// // const video = document.getElementById("videoFrame")

// // if(apod.media_type === "image"){

// // img.src = apod.hdurl || apod.url
// // img.style.display = "block"
// // video.style.display = "none"

// // }

// // else if(apod.media_type === "video"){

// // video.src = apod.url
// // video.style.display = "block"
// // img.style.display = "none"

// // }

// // })

// // .catch(err=>{
// // console.error("Error loading APOD:", err)
// // })

// // }


// // function randomAPOD(){

// // const start = new Date(1995, 5, 16)
// // const end = new Date()

// // const random = new Date(
// // start.getTime() + Math.random() * (end.getTime() - start.getTime())
// // )

// // const date = random.toISOString().split("T")[0]

// // document.getElementById("dateInput").value = date

// // getAPOD()

// // }

// // window.onload = () => {

// // const today = new Date().toISOString().split("T")[0]

// // document.getElementById("dateInput").value = today

// // getAPOD()

// // }


// // ─── Load today's APOD automatically when page opens ───────────────────────
// window.addEventListener("DOMContentLoaded", () => {
//   const today = new Date().toISOString().split("T")[0];
//   document.getElementById("dateInput").value = today;
//   getAPOD();
// });

// // ─── ETL: Extract → Transform → Load ────────────────────────────────────────

// // EXTRACT: Fetch raw JSON from Go backend (which calls NASA API)
// async function getAPOD() {
//   const date = document.getElementById("dateInput").value;

//   // Show loading state
//   setLoadingState(true);
//   clearError();

//   try {
//     const response = await fetch("/apod?date=" + date);

//     if (!response.ok) {
//       throw new Error("Server error: " + response.status);
//     }

//     const apod = await response.json();

//     // NASA returns an error object if the key/date is invalid
//     if (apod.error) {
//       throw new Error(apod.error.message || "NASA API error");
//     }

//     // TRANSFORM + LOAD
//     displayAPOD(apod);

//   } catch (err) {
//     showError("Could not load APOD: " + err.message);
//   } finally {
//     setLoadingState(false);
//   }
// }

// // TRANSFORM + LOAD: Parse fields and render to the page
// function displayAPOD(apod) {
//   // --- Text fields ---
//   document.getElementById("title").innerText = apod.title || "No title";
//   document.getElementById("date").innerText   = "Date: " + (apod.date || "Unknown");
//   document.getElementById("desc").innerText   = apod.explanation || "No description available.";

//   const img   = document.getElementById("apodImage");
//   const video = document.getElementById("videoFrame");

//   if (apod.media_type === "image") {
//     // ✅ FIX: hdurl is often undefined — fall back to url, then show error
//     const imageURL = apod.hdurl || apod.url;

//     if (!imageURL) {
//       showError("Image URL not found in NASA response.");
//       return;
//     }

//     img.src              = imageURL;
//     img.alt              = apod.title || "NASA APOD";
//     img.style.display    = "block";
//     video.style.display  = "none";
//     video.src            = "";                   // ✅ Clear stale video src

//   } else if (apod.media_type === "video") {
//     if (!apod.url) {
//       showError("Video URL not found in NASA response.");
//       return;
//     }

//     video.src           = apod.url;
//     video.style.display = "block";
//     img.style.display   = "none";
//     img.src             = "";                    // ✅ Clear stale image src

//   } else {
//     showError("Unsupported media type: " + apod.media_type);
//   }
// }

// // ─── Random APOD ─────────────────────────────────────────────────────────────
// // APOD archive starts June 16, 1995
// function randomAPOD() {
//   const start  = new Date(1995, 5, 16).getTime();
//   const end    = new Date().getTime();
//   const random = new Date(start + Math.random() * (end - start));

//   const dateStr = random.toISOString().split("T")[0];
//   document.getElementById("dateInput").value = dateStr;

//   getAPOD();
// }

// // ─── UI Helpers ──────────────────────────────────────────────────────────────
// function setLoadingState(loading) {
//   const title = document.getElementById("title");
//   if (loading) {
//     title.innerText = "Loading...";
//     document.getElementById("desc").innerText  = "";
//     document.getElementById("date").innerText  = "";
//     document.getElementById("apodImage").style.display  = "none";
//     document.getElementById("videoFrame").style.display = "none";
//   }
// }

// function showError(msg) {
//   const errEl = document.getElementById("errorMsg");
//   if (errEl) {
//     errEl.innerText      = "⚠️ " + msg;
//     errEl.style.display  = "block";
//   } else {
//     console.error(msg);
//   }
// }

// function clearError() {
//   const errEl = document.getElementById("errorMsg");
//   if (errEl) {
//     errEl.innerText     = "";
//     errEl.style.display = "none";
//   }
// }

// ═══════════════════════════════════════════════════════════
//  NASA APOD Explorer — script.js
//  Features: Single view, Random Gallery, Hover cards, Modal
// ═══════════════════════════════════════════════════════════

// ── Starfield Canvas ─────────────────────────────────────────
(function initStars() {
  const canvas = document.getElementById('stars');
  const ctx    = canvas.getContext('2d');
  let stars    = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars(n) {
    stars = [];
    for (let i = 0; i < n; i++) {
      stars.push({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 1.4 + 0.2,
        a:    Math.random(),
        da:   (Math.random() * 0.004 + 0.001) * (Math.random() < 0.5 ? 1 : -1),
        speed: Math.random() * 0.03
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.da;
      if (s.a <= 0 || s.a >= 1) s.da *= -1;
      s.y += s.speed;
      if (s.y > canvas.height) s.y = 0;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200, 220, 255, ${s.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  createStars(180);
  draw();
  window.addEventListener('resize', () => { resize(); createStars(180); });
})();

// ── Auto-load today on page open ─────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('dateInput').value = today;
  getAPOD();
});

// ── ETL: Single APOD View ────────────────────────────────────
async function getAPOD() {
  const date = document.getElementById('dateInput').value;
  showSingleView();
  setLoadingState(true);
  clearError();

  try {
    const res  = await fetch('/apod?date=' + date);
    const apod = await res.json();

    if (apod.error) { showError(friendlyError(apod.error)); return; }
    if (!apod.media_type) { showError('Incomplete data from NASA. Try again.'); return; }

    displaySingleAPOD(apod);
  } catch (e) {
    showError('Network error: ' + e.message);
  } finally {
    setLoadingState(false);
  }
}

function displaySingleAPOD(apod) {
  document.getElementById('title').innerText = apod.title       || 'No title';
  document.getElementById('date').innerText  = 'Date: ' + (apod.date || '');
  document.getElementById('desc').innerText  = apod.explanation || '';

  const img   = document.getElementById('apodImage');
  const video = document.getElementById('videoFrame');

  if (apod.media_type === 'image') {
    img.src             = apod.hdurl || apod.url;
    img.style.display   = 'block';
    video.style.display = 'none';
    video.src           = '';
  } else if (apod.media_type === 'video') {
    video.src           = apod.url;
    video.style.display = 'block';
    img.style.display   = 'none';
    img.src             = '';
  }
}

// ── Random Gallery ───────────────────────────────────────────
let galleryAPODs = [];

async function loadGallery() {
  galleryAPODs = [];
  document.getElementById('gallery').innerHTML = '';
  showGalleryView();
  await fetchRandomBatch(9);
}

async function loadMoreGallery() {
  await fetchRandomBatch(6);
}

async function fetchRandomBatch(count) {
  showLoader(true);
  clearError();

  const promises = Array.from({ length: count }, () => fetchRandomAPOD());
  const results  = await Promise.allSettled(promises);

  results.forEach(r => {
    if (r.status === 'fulfilled' && r.value && r.value.media_type) {
      galleryAPODs.push(r.value);
      appendCard(r.value, galleryAPODs.length - 1);
    }
  });

  showLoader(false);
}

async function fetchRandomAPOD() {
  const date = randomDate();
  const res  = await fetch('/apod?date=' + date);
  const data = await res.json();
  return data.error ? null : data;
}

function randomDate() {
  const start = new Date(1995, 5, 16).getTime();
  const end   = Date.now();
  return new Date(start + Math.random() * (end - start))
    .toISOString().split('T')[0];
}

// ── Build a gallery card ──────────────────────────────────────
function appendCard(apod, index) {
  const grid = document.getElementById('gallery');
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.style.animationDelay = ((index % 6) * 0.07) + 's';

  const snippet = (apod.explanation || '').slice(0, 120) + '…';

  if (apod.media_type === 'image') {
    const img    = document.createElement('img');
    img.src      = apod.url;
    img.alt      = apod.title;
    img.loading  = 'lazy';
    card.appendChild(img);
  } else {
    // Video placeholder
    const thumb  = document.createElement('div');
    thumb.className = 'video-thumb';
    thumb.innerHTML = `<span class="play-icon">▶</span><span class="video-label">VIDEO</span>`;
    card.appendChild(thumb);
  }

  // Hover overlay with info
  const overlay = document.createElement('div');
  overlay.className = 'card-overlay';
  overlay.innerHTML = `
    <p class="card-date">${apod.date || ''}</p>
    <h3 class="card-title">${apod.title || 'Untitled'}</h3>
    <p class="card-snippet">${snippet}</p>
    <span class="card-cta">✦ Click to expand</span>
  `;
  card.appendChild(overlay);

  // Click → open modal
  card.addEventListener('click', () => openModal(apod));

  grid.appendChild(card);
}

// ── Modal ─────────────────────────────────────────────────────
function openModal(apod) {
  document.getElementById('modalDate').innerText  = apod.date  || '';
  document.getElementById('modalTitle').innerText = apod.title || '';
  document.getElementById('modalDesc').innerText  = apod.explanation || '';

  const img   = document.getElementById('modalImg');
  const video = document.getElementById('modalVideo');

  if (apod.media_type === 'image') {
    img.src             = apod.hdurl || apod.url;
    img.alt             = apod.title;
    img.style.display   = 'block';
    video.style.display = 'none';
    video.src           = '';
  } else {
    video.src           = apod.url;
    video.style.display = 'block';
    img.style.display   = 'none';
    img.src             = '';
  }

  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modal') && !e.target.classList.contains('modal-close')) return;
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';

  // Stop video on close
  const video = document.getElementById('modalVideo');
  video.src = '';
}

// Close modal with Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal({ target: document.getElementById('modal') });
});

// ── View switching ────────────────────────────────────────────
function showSingleView() {
  document.getElementById('singleView').style.display  = 'block';
  document.getElementById('galleryView').style.display = 'none';
}

function showGalleryView() {
  document.getElementById('singleView').style.display  = 'none';
  document.getElementById('galleryView').style.display = 'block';
}

function showLoader(on) {
  document.getElementById('galleryLoader').style.display = on ? 'flex' : 'none';
}

// ── UI Helpers ────────────────────────────────────────────────
function setLoadingState(on) {
  if (on) {
    document.getElementById('title').innerText          = 'Loading…';
    document.getElementById('desc').innerText           = '';
    document.getElementById('date').innerText           = '';
    document.getElementById('apodImage').style.display  = 'none';
    document.getElementById('videoFrame').style.display = 'none';
  }
}

function showError(msg) {
  const el = document.getElementById('errorMsg');
  el.innerText      = '⚠️ ' + msg;
  el.style.display  = 'block';
}

function clearError() {
  const el = document.getElementById('errorMsg');
  el.innerText     = '';
  el.style.display = 'none';
}

function friendlyError(err) {
  const code = err.code || '';
  const msg  = err.message || 'NASA API error';
  if (code.includes('RATE_LIMIT'))    return '🚦 Rate limit hit! Try again in an hour or get a free key at api.nasa.gov';
  if (code.includes('INVALID'))       return '🔑 Invalid API key. Check main.go';
  if (msg.includes('Date must be'))   return '📅 Date out of range. APOD starts June 16, 1995.';
  return msg;
}