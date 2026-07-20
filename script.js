/* ============================================================
   INVENTIONS THAT CHANGED THE WORLD — script.js
   ============================================================ */

/* ---------------------------------------------------------
   DATA
   (Fotot vijnë nga dosja lokale "images/" — shto/ndrysho ato foto
    direkt në atë dosje, me emrat e treguar te secili invent)
--------------------------------------------------------- */
const inventions = [
  {
    id: "wheel",
    name: "The Wheel",
    inventor: "Unknown (Mesopotamia)",
    year: "3500 BCE",
    yearSort: -3500,
    category: "Transportation",
    img: "images/wheel.jpg",
    desc: "A simple rotating disc that redefined how humans move goods and themselves.",
    details: "First used for pottery before being adapted for carts around 3200 BCE in Mesopotamia, the wheel turned transportation, trade, and machinery into entirely new possibilities. It remains one of the most fundamental mechanical elements ever devised.",
    facts: [
      "The wheel was first used for pottery, not transportation.",
      "Wheeled vehicles appeared in Mesopotamia around 3200 BCE.",
      "Some ancient American civilizations never adopted wheeled transport despite knowing the concept."
    ]
  },
  {
    id: "printing-press",
    name: "Printing Press",
    inventor: "Johannes Gutenberg",
    year: "1440",
    yearSort: 1440,
    category: "Communication",
    img: "images/printing-press.jpg",
    desc: "Mechanized movable type made mass-produced books possible for the first time.",
    details: "Gutenberg's press combined movable metal type, oil-based ink, and a mechanical press to print the Bible and countless other works. Literacy and the spread of ideas accelerated across Europe, fueling the Renaissance and Reformation.",
    facts: [
      "Gutenberg's original Bible took around three years to print.",
      "Within 50 years, printing presses spread to over 250 cities in Europe.",
      "It's widely credited with fueling the Renaissance and Protestant Reformation."
    ]
  },
  {
    id: "steam-engine",
    name: "Steam Engine",
    inventor: "James Watt",
    year: "1776",
    yearSort: 1776,
    category: "Energy",
    img: "images/steam-engine.jpg",
    desc: "Converted steam pressure into mechanical work, igniting the Industrial Revolution.",
    details: "While earlier steam devices existed, Watt's improvements made the engine efficient enough for widespread industrial use, powering factories, trains, and ships and reshaping the global economy forever.",
    facts: [
      "James Watt improved on Thomas Newcomen's earlier steam engine design.",
      "The steam engine powered the first practical locomotives and steamships.",
      "It directly enabled the factory system of the Industrial Revolution."
    ]
  },
  {
    id: "telephone",
    name: "Telephone",
    inventor: "Alexander Graham Bell",
    year: "1876",
    yearSort: 1876,
    category: "Communication",
    img: "images/telephone.jpg",
    desc: "Turned voice into electrical signals, collapsing distance in human conversation.",
    details: "Bell's patented device let people speak in real time across great distances. It laid the groundwork for global telecommunication networks that would eventually connect the entire planet.",
    facts: [
      "Bell narrowly beat rival inventor Elisha Gray to the patent office.",
      "The first words spoken were reportedly to his assistant, Thomas Watson.",
      "By 1904, over three million phones were in use in the United States."
    ]
  },
  {
    id: "light-bulb",
    name: "Light Bulb",
    inventor: "Thomas Edison",
    year: "1879",
    yearSort: 1879,
    category: "Energy",
    img: "images/light-bulb.jpg",
    desc: "A practical, long-lasting incandescent bulb that lit homes and cities.",
    details: "Edison wasn't the first to experiment with electric light, but his carbonized filament design was durable and commercially viable, transforming how humans work, live, and structure their day and night.",
    facts: [
      "Edison tested thousands of filament materials before settling on carbonized bamboo.",
      "His bulb could last over 1,200 hours in early tests.",
      "It helped launch the modern electrical power grid."
    ]
  },
  {
    id: "airplane",
    name: "Airplane",
    inventor: "Wright Brothers",
    year: "1903",
    yearSort: 1903,
    category: "Transportation",
    img: "images/airplane.jpg",
    desc: "The first sustained, controlled, powered flight of a heavier-than-air machine.",
    details: "Orville and Wilbur Wright's Flyer stayed airborne for 12 seconds at Kitty Hawk in 1903. Within decades, air travel would shrink the globe, transforming trade, warfare, and human connection.",
    facts: [
      "The first flight in 1903 covered just 120 feet, shorter than a modern jumbo jet's wingspan.",
      "The Wright brothers ran a bicycle shop before turning to aviation.",
      "Commercial air travel became widespread within only 30 years of that first flight."
    ]
  },
  {
    id: "computer",
    name: "Computer",
    inventor: "Charles Babbage / Alan Turing",
    year: "1940s",
    yearSort: 1940,
    category: "Computing",
    img: "images/computer.jpg",
    desc: "Programmable machines capable of general computation reshaped every industry.",
    details: "From Babbage's mechanical Analytical Engine concept to Turing's theoretical foundations and the first electronic computers of the 1940s, computing evolved into the invisible engine behind nearly all modern technology.",
    facts: [
      "Charles Babbage designed the Analytical Engine nearly a century before it could be built.",
      "Ada Lovelace is often considered the first computer programmer for her work on Babbage's engine.",
      "Early computers like ENIAC filled entire rooms and weighed over 27 tons."
    ]
  },
  {
    id: "internet",
    name: "The Internet",
    inventor: "Vint Cerf / Bob Kahn / Tim Berners-Lee",
    year: "1969 / 1989",
    yearSort: 1969,
    category: "Computing",
    img: "images/internet.jpg",
    desc: "A global network of networks that connected humanity like never before.",
    details: "ARPANET's first connection in 1969 laid the groundwork, and Tim Berners-Lee's World Wide Web in 1989 made it usable for everyone. Today it underpins commerce, communication, and culture worldwide.",
    facts: [
      "ARPANET's first message was meant to be 'LOGIN' but the system crashed after 'LO'.",
      "Tim Berners-Lee proposed the World Wide Web in 1989 while at CERN.",
      "More than five billion people use the internet today."
    ]
  },
  {
    id: "vaccine",
    name: "Vaccination",
    inventor: "Edward Jenner",
    year: "1796",
    yearSort: 1796,
    category: "Medicine",
    img: "images/vaccine.jpg",
    desc: "Deliberate immune exposure that has saved hundreds of millions of lives.",
    details: "Jenner's cowpox-based smallpox vaccine pioneered the field of immunology. The principle behind it eventually led to the eradication of smallpox and control of countless other infectious diseases.",
    facts: [
      "Jenner tested his theory using cowpox matter on an eight-year-old boy in 1796.",
      "Smallpox was declared globally eradicated in 1980, largely due to vaccination.",
      "The word 'vaccine' comes from 'vacca', Latin for cow."
    ]
  },
  {
    id: "penicillin",
    name: "Penicillin",
    inventor: "Alexander Fleming",
    year: "1928",
    yearSort: 1928,
    category: "Medicine",
    img: "images/penicillin.jpg",
    desc: "The first true antibiotic, turning once-fatal infections into treatable conditions.",
    details: "Fleming noticed a mold accidentally killing bacteria in a petri dish left uncovered. That accidental discovery became the foundation of modern antibiotics, saving an estimated 200 million lives.",
    facts: [
      "Fleming's discovery was accidental — he noticed mold killing bacteria in a forgotten petri dish.",
      "It took over a decade after discovery for penicillin to be mass-produced.",
      "Penicillin is estimated to have saved over 200 million lives."
    ]
  }
];

// Timeline uses all inventions sorted chronologically
const timelineData = [...inventions].sort((a, b) => a.yearSort - b.yearSort);

const funFacts = [
  "The wheel was invented for pottery about 300 years before anyone thought to use it for transportation.",
  "Gutenberg's printing press could produce around 3,600 pages in a single workday.",
  "James Watt's name gives us the unit 'watt', used to measure electrical power.",
  "Alexander Graham Bell refused to have a telephone in his own study, finding it distracting.",
  "Thomas Edison held 1,093 patents in the United States alone.",
  "The Wright brothers tossed a coin to decide who would pilot the first flight.",
  "The first computer 'bug' was an actual moth found in a Harvard Mark II relay in 1947.",
  "The first ever website is still online today, explaining what the World Wide Web is.",
  "Edward Jenner's smallpox vaccine research helped eradicate a disease that killed 300 million people in the 20th century alone.",
  "Alexander Fleming almost threw away the petri dish that led to the discovery of penicillin.",
  "Early cars were required by some laws to have a person walk ahead waving a red flag.",
  "The first message ever sent over the ARPANET (the internet's ancestor) crashed the system after two letters."
];

const quizQuestions = [
  { q: "Who is credited with inventing the printing press with movable type?", options: ["Johannes Gutenberg", "Thomas Edison", "Alexander Bell", "James Watt"], answer: 0 },
  { q: "In what year did the Wright brothers achieve powered flight?", options: ["1876", "1903", "1928", "1969"], answer: 1 },
  { q: "Which invention is most associated with James Watt?", options: ["Telephone", "Light Bulb", "Steam Engine", "Airplane"], answer: 2 },
  { q: "Who discovered penicillin?", options: ["Edward Jenner", "Alexander Fleming", "Alan Turing", "Charles Babbage"], answer: 1 },
  { q: "What year did ARPANET send its first message, laying internet foundations?", options: ["1969", "1989", "1993", "1940"], answer: 0 },
  { q: "Who proposed the World Wide Web while working at CERN?", options: ["Vint Cerf", "Tim Berners-Lee", "Bill Gates", "Alan Turing"], answer: 1 },
  { q: "Which ancient invention was first used for pottery before transportation?", options: ["The Wheel", "The Lever", "The Pulley", "The Plow"], answer: 0 },
  { q: "Edward Jenner's vaccine was developed to fight which disease?", options: ["Measles", "Smallpox", "Polio", "Influenza"], answer: 1 },
  { q: "Who is considered the first computer programmer?", options: ["Ada Lovelace", "Grace Hopper", "Katherine Johnson", "Marie Curie"], answer: 0 },
  { q: "Thomas Edison's practical light bulb used a filament made of what material?", options: ["Steel wire", "Carbonized bamboo", "Copper thread", "Tungsten only"], answer: 1 }
];

const categoryIcons = {
  Transportation: "fa-car",
  Communication: "fa-tower-broadcast",
  Medicine: "fa-staff-snake",
  Energy: "fa-bolt",
  Computing: "fa-microchip"
};

/* ---------------------------------------------------------
   STATE
--------------------------------------------------------- */
let favorites = JSON.parse(localStorage.getItem("invention-favorites") || "[]");
let activeCategory = "all";
let searchTerm = "";

/* ---------------------------------------------------------
   LOADER
--------------------------------------------------------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 700);
});

/* ---------------------------------------------------------
   THEME TOGGLE (Dark / Light)
--------------------------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  localStorage.setItem("invention-theme", theme);
}

const savedTheme = localStorage.getItem("invention-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------------------------------------------------------
   NAVBAR: sticky shadow, hamburger, smooth scroll
--------------------------------------------------------- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.style.boxShadow = window.scrollY > 20 ? "0 6px 24px rgba(0,0,0,0.12)" : "none";
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

/* ---------------------------------------------------------
   SCROLL PROGRESS BAR
--------------------------------------------------------- */
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
});

/* ---------------------------------------------------------
   BACK TO TOP
--------------------------------------------------------- */
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 500);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------------------------------------------------------
   HERO TYPING ANIMATION
--------------------------------------------------------- */
const typingTarget = document.getElementById("typingTarget");
const typingText = "Every era begins with a spark of curiosity — the inventions that turned imagination into the tools, machines, and networks that shaped modern civilization.";
let typeIndex = 0;

function typeWriter() {
  if (typeIndex <= typingText.length) {
    typingTarget.innerHTML = typingText.slice(0, typeIndex) + '<span class="cursor">&nbsp;</span>';
    typeIndex++;
    setTimeout(typeWriter, 22);
  } else {
    typingTarget.innerHTML = typingText;
  }
}
setTimeout(typeWriter, 900);

/* ---------------------------------------------------------
   RENDER INVENTION CARDS
--------------------------------------------------------- */
const cardsGrid = document.getElementById("cardsGrid");
const noResults = document.getElementById("noResults");

function renderCards() {
  const filtered = inventions.filter(inv => {
    const matchesCategory = activeCategory === "all" || inv.category === activeCategory;
    const matchesSearch =
      inv.name.toLowerCase().includes(searchTerm) ||
      inv.inventor.toLowerCase().includes(searchTerm) ||
      inv.year.toLowerCase().includes(searchTerm) ||
      inv.category.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  cardsGrid.innerHTML = "";
  noResults.hidden = filtered.length !== 0;

  filtered.forEach((inv, i) => {
    const isFav = favorites.includes(inv.id);
    const card = document.createElement("article");
    card.className = "invention-card";
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${inv.img}" alt="${inv.name}" loading="lazy">
        <span class="card-category"><i class="fa-solid ${categoryIcons[inv.category]}"></i> ${inv.category}</span>
        <button class="card-fav-btn ${isFav ? "active" : ""}" data-id="${inv.id}" title="Save to favorites">
          <i class="fa-solid fa-bookmark"></i>
        </button>
      </div>
      <div class="card-body">
        <h3>${inv.name}</h3>
        <div class="card-meta">
          <span><i class="fa-solid fa-user"></i> ${inv.inventor}</span>
          <span><i class="fa-solid fa-calendar"></i> ${inv.year}</span>
        </div>
        <p class="card-desc">${inv.desc}</p>
        <button class="card-readmore" data-id="${inv.id}">Read More <i class="fa-solid fa-arrow-right"></i></button>
      </div>
    `;
    cardsGrid.appendChild(card);
    requestAnimationFrame(() => card.classList.add("show"));
  });

  // Bind read-more
  cardsGrid.querySelectorAll(".card-readmore").forEach(btn => {
    btn.addEventListener("click", () => openInventionModal(btn.dataset.id));
  });
  // Bind favorite buttons
  cardsGrid.querySelectorAll(".card-fav-btn").forEach(btn => {
    btn.addEventListener("click", () => toggleFavorite(btn.dataset.id));
  });
}

/* ---------------------------------------------------------
   SEARCH + FILTER
--------------------------------------------------------- */
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderCards();
});

document.getElementById("filterChips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  activeCategory = chip.dataset.filter;
  renderCards();
});

/* ---------------------------------------------------------
   INVENTION MODAL
--------------------------------------------------------- */
const inventionModal = document.getElementById("inventionModal");
const modalContent = document.getElementById("modalContent");

function openInventionModal(id) {
  const inv = inventions.find(i => i.id === id);
  if (!inv) return;
  modalContent.innerHTML = `
    <img src="${inv.img}" alt="${inv.name}">
    <div class="modal-body">
      <span class="card-category"><i class="fa-solid ${categoryIcons[inv.category]}"></i> ${inv.category}</span>
      <h2>${inv.name}</h2>
      <div class="card-meta">
        <span><i class="fa-solid fa-user"></i> ${inv.inventor}</span>
        <span><i class="fa-solid fa-calendar"></i> ${inv.year}</span>
      </div>
      <p>${inv.details}</p>
      <ul class="modal-fact-list">
        ${inv.facts.map(f => `<li>${f}</li>`).join("")}
      </ul>
    </div>
  `;
  inventionModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

document.getElementById("modalClose").addEventListener("click", closeInventionModal);
inventionModal.addEventListener("click", (e) => {
  if (e.target === inventionModal) closeInventionModal();
});
function closeInventionModal() {
  inventionModal.classList.remove("active");
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------
   FAVORITES
--------------------------------------------------------- */
const favCount = document.getElementById("favCount");
const favDrawer = document.getElementById("favDrawer");
const favDrawerBody = document.getElementById("favDrawerBody");
const favDrawerBackdrop = document.getElementById("favDrawerBackdrop");

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem("invention-favorites", JSON.stringify(favorites));
  renderCards();
  renderFavDrawer();
}

function renderFavDrawer() {
  favCount.textContent = favorites.length;
  if (favorites.length === 0) {
    favDrawerBody.innerHTML = `<p class="fav-drawer-empty">No favorites yet. Click the bookmark icon on any invention card.</p>`;
    return;
  }
  favDrawerBody.innerHTML = favorites.map(id => {
    const inv = inventions.find(i => i.id === id);
    if (!inv) return "";
    return `
      <div class="fav-item">
        <img src="${inv.img}" alt="${inv.name}">
        <div class="fav-item-info">
          <h4>${inv.name}</h4>
          <p>${inv.inventor} &middot; ${inv.year}</p>
        </div>
        <button class="fav-item-remove" data-id="${inv.id}" title="Remove"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join("");

  favDrawerBody.querySelectorAll(".fav-item-remove").forEach(btn => {
    btn.addEventListener("click", () => toggleFavorite(btn.dataset.id));
  });
}

document.getElementById("favToggleNav").addEventListener("click", () => {
  favDrawer.classList.add("open");
  favDrawerBackdrop.classList.add("open");
});
document.getElementById("favDrawerClose").addEventListener("click", closeFavDrawer);
favDrawerBackdrop.addEventListener("click", closeFavDrawer);
function closeFavDrawer() {
  favDrawer.classList.remove("open");
  favDrawerBackdrop.classList.remove("open");
}

document.getElementById("exportFavBtn").addEventListener("click", () => {
  if (favorites.length === 0) {
    alert("Add some favorites first — click the bookmark icon on any invention card.");
    return;
  }
  const favInventions = favorites.map(id => inventions.find(i => i.id === id)).filter(Boolean);
  const printWindow = window.open("", "_blank");
  printWindow.document.write(`
    <html>
      <head>
        <title>My Favorite Inventions</title>
        <style>
          body { font-family: Georgia, serif; padding: 40px; color: #1C2A3A; }
          h1 { border-bottom: 3px solid #B5651D; padding-bottom: 10px; }
          .item { margin-bottom: 26px; page-break-inside: avoid; }
          .item h2 { margin-bottom: 4px; color: #B5651D; }
          .meta { font-size: 0.9em; color: #555; margin-bottom: 8px; }
        </style>
      </head>
      <body>
        <h1>My Favorite Inventions</h1>
        ${favInventions.map(inv => `
          <div class="item">
            <h2>${inv.name}</h2>
            <div class="meta">${inv.inventor} &middot; ${inv.year} &middot; ${inv.category}</div>
            <p>${inv.details}</p>
          </div>
        `).join("")}
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => printWindow.print(), 300);
});

/* ---------------------------------------------------------
   TIMELINE
--------------------------------------------------------- */
const timelineTrack = document.getElementById("timelineTrack");
timelineData.forEach(inv => {
  const item = document.createElement("div");
  item.className = "timeline-item";
  item.innerHTML = `
    <div class="timeline-dot"><i class="fa-solid ${categoryIcons[inv.category]}" style="font-size:0.6rem;"></i></div>
    <div class="timeline-year">${inv.year}</div>
    <div class="timeline-content">
      <h4>${inv.name}</h4>
      <p>${inv.desc}</p>
    </div>
  `;
  timelineTrack.appendChild(item);
});

/* ---------------------------------------------------------
   GALLERY + LIGHTBOX
--------------------------------------------------------- */
const galleryGrid = document.getElementById("galleryGrid");
inventions.forEach(inv => {
  const div = document.createElement("div");
  div.className = "gallery-item";
  div.innerHTML = `<img src="${inv.img}" alt="${inv.name}">`;
  div.addEventListener("click", () => openLightbox(inv.img, inv.name));
  galleryGrid.appendChild(div);
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("active");
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
function closeLightbox() { lightbox.classList.remove("active"); }

/* ---------------------------------------------------------
   ANIMATED COUNTERS
--------------------------------------------------------- */
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else counter.textContent = target;
    }
    requestAnimationFrame(step);
  });
}

/* ---------------------------------------------------------
   FUN FACTS GENERATOR
--------------------------------------------------------- */
const factText = document.getElementById("factText");
let lastFactIndex = -1;
function showRandomFact() {
  let idx;
  do { idx = Math.floor(Math.random() * funFacts.length); } while (idx === lastFactIndex && funFacts.length > 1);
  lastFactIndex = idx;
  factText.style.opacity = 0;
  setTimeout(() => {
    factText.textContent = funFacts[idx];
    factText.style.opacity = 1;
  }, 200);
}
factText.style.transition = "opacity 0.2s ease";
document.getElementById("newFactBtn").addEventListener("click", showRandomFact);
showRandomFact();

/* ---------------------------------------------------------
   QUIZ
--------------------------------------------------------- */
let currentQuestion = 0;
let score = 0;

const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizQuestionCount = document.getElementById("quizQuestionCount");
const quizScoreEl = document.getElementById("quizScore");
const quizProgress = document.getElementById("quizProgress");
const quizBody = document.getElementById("quizBody");
const quizResult = document.getElementById("quizResult");
const quizResultText = document.getElementById("quizResultText");

function loadQuizQuestion() {
  const q = quizQuestions[currentQuestion];
  quizQuestionEl.textContent = q.q;
  quizQuestionCount.textContent = `Question ${currentQuestion + 1} / ${quizQuestions.length}`;
  quizScoreEl.textContent = `Score: ${score}`;
  quizProgress.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;

  quizOptionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(i));
    quizOptionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const q = quizQuestions[currentQuestion];
  const buttons = quizOptionsEl.querySelectorAll(".quiz-option");
  buttons.forEach(b => b.disabled = true);

  if (selectedIndex === q.answer) {
    buttons[selectedIndex].classList.add("correct");
    score++;
  } else {
    buttons[selectedIndex].classList.add("wrong");
    buttons[q.answer].classList.add("correct");
  }
  quizScoreEl.textContent = `Score: ${score}`;

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < quizQuestions.length) {
      loadQuizQuestion();
    } else {
      finishQuiz();
    }
  }, 900);
}

function finishQuiz() {
  quizProgress.style.width = "100%";
  quizBody.hidden = true;
  quizResult.hidden = false;
  const pct = Math.round((score / quizQuestions.length) * 100);
  let verdict = "Keep exploring the archive!";
  if (pct >= 90) verdict = "Patent-worthy performance!";
  else if (pct >= 70) verdict = "Impressive grasp of invention history!";
  else if (pct >= 50) verdict = "Solid effort — a few more facts to uncover.";
  quizResultText.textContent = `You scored ${score} out of ${quizQuestions.length} (${pct}%). ${verdict}`;
}

document.getElementById("restartQuizBtn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  quizBody.hidden = false;
  quizResult.hidden = true;
  loadQuizQuestion();
});

loadQuizQuestion();

/* ---------------------------------------------------------
   CONTACT FORM VALIDATION
--------------------------------------------------------- */
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");
const formSuccess = document.getElementById("formSuccess");

function setError(input, errorEl, message) {
  const group = input.closest(".form-group");
  if (message) {
    group.classList.add("invalid");
    errorEl.textContent = message;
    return false;
  } else {
    group.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  }
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.hidden = true;

  const validName = setError(nameInput, document.getElementById("nameError"),
    nameInput.value.trim().length < 2 ? "Please enter your name." : "");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const validEmail = setError(emailInput, document.getElementById("emailError"),
    !emailPattern.test(emailInput.value.trim()) ? "Please enter a valid email address." : "");

  const validMessage = setError(messageInput, document.getElementById("messageError"),
    messageInput.value.trim().length < 10 ? "Message should be at least 10 characters." : "");

  if (validName && validEmail && validMessage) {
    formSuccess.hidden = false;
    contactForm.reset();
    setTimeout(() => { formSuccess.hidden = true; }, 4000);
  }
});

/* ---------------------------------------------------------
   SCROLL REVEAL + TIMELINE REVEAL + COUNTER TRIGGER
--------------------------------------------------------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.2 });

document.querySelectorAll(".timeline-item").forEach(el => timelineObserver.observe(el));

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) animateCounters();
  });
}, { threshold: 0.4 });
statsObserver.observe(document.getElementById("stats"));

/* ---------------------------------------------------------
   INIT
--------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderCards();
renderFavDrawer();
