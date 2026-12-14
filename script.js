/**
 * Vicky Estates - Modern Luxury Real Estate JavaScript
 */

// Property Dataset
const propertiesData = [
  {
    id: 1,
    title: "Boothnath Road Patna Bihar",
    category: "villa",
    type: "Residencial Plots",
    price: 4850000,
    priceDisplay: "Start frome ₹ 50 Lakh",
    location: "Boothnath Road",
    // Road: 25,
    // baths: 7,
    sqft: "43,500 sq ft",
    badge: "Featured",
    image: "1-Acre Urban Plot in Modern City Block.png",
    description: "An extraordinary masterwork perched above the hills featuring infinity pool, panoramic city and canyon views, Italian marble interiors, smart automation, and private cinema.",
    amenities: ["Infinity Pool", "Smart Home Automation", "Private Cinema", "Wine Cellar", "4-Car Garage", "24/7 Gated Security"]
  },
  {
    id: 2,
    title: "Skyline",
    category: "House",
    type: "Penthouse",
    price: 3200000,
    priceDisplay: "Start frome ₹ 1 cr.",
    location: "Patna, Bihar",
    // beds: 4,
    // baths: 4,
    // sqft: "4,900 sq ft",
    badge: "Exclusive",
    image: "Sweet_Home.png",
    description: "Two-story glass sanctuary in the clouds with wrap-around terrace, private elevator access, double-height ceilings, designer kitchen, and 360-degree city skyline vistas.",
    amenities: ["Private Rooftop Terrace", "Direct Key Elevator", "Floor-to-Ceiling Glass", "Concierge Service", "Spa & Sauna"]
  },
  {
    id: 3,
    title: "commercial and Residencel",
    category: "villa",
    type: "Plot",
    price: 5900000,
    priceDisplay: "Start frome ₹ 45 Lakh.",
    location: "Zero Mile Patna",
    beds: 5,
    baths: 6,
    sqft: "7,200 sq ft",
    badge: "New",
    image: "Plot .png",
    description: "Direct deep-water frontage villa with private yacht dock, outdoor summer kitchen, tropical landscaped grounds, cascading waterfalls, and resort-inspired master suite.",
    amenities: ["Private Yacht Dock", "Outdoor Kitchen", "Private Beach Access", "Heated Pool", "Solar Energy System"]
  },
  {
    id: 4,
    title: "The Royal Glass Residence",
    category: "apartment",
    type: "Modern Apartment",
    price: 1850000,
    priceDisplay: "₹ soon as",
    location: "Patna Bihar",
    beds: 3,
    baths: 3,
    sqft: "2,600 sq ft",
    badge: "coming soon",
    image: "Flat.png",
    description: "Contemporary open-concept luxury flat with Scandinavian oak finishes, integrated Miele appliances, custom walk-in closets, and 24-hour valet parking.",
    amenities: ["Valet Parking", "Fitness Center", "Residents Lounge", "EV Charging Station", "Pet Spa"]
  },
  {
    id: 5,
    title: "Aspen Mountain Modern Chalet",
    category: "villa",
    type: "Luxury Villa",
    price: 6400000,
    priceDisplay: "Start frome ₹ 20 cr",
    location: "Patna, New Delhi",
    beds: 6,
    baths: 7,
    sqft: "9,100 sq ft",
    badge: "Coming Soon",
    image: "Villaa.png",
    description: "Ski-in/ski-out architectural masterpiece blending rustic timber beams with radiant heated limestone, outdoor hot tub overlooking snow peaks, and heated driveway.",
    amenities: ["Ski-in / Ski-out", "Outdoor Jacuzzi", "Heated Driveway", "Fire Pit Pavilion", "Home Wellness Spa"]
  },
  {
    id: 6,
    title: "Commercial Space",
    category: "commercial",
    type: "Commercial Space",
    price: 8900000,
    priceDisplay: " Start frome ₹ 8,900,000",
    location: "patna, Bihar",
    beds: 0,
    baths: 8,
    sqft: "18,000 sq ft",
    badge: "Commercial",
    image: "Commercial.png",
    description: "Triple-A commercial landmark ready for high-profile headquarters. LEED Gold certified, high-speed fiber backbone, boardrooms, and private executive parking terrace.",
    amenities: ["LEED Gold Certified", "Fiber Optic Hub", "Conference Center", "24/7 Security Concierge", "Subterranean Parking"]
  }
];

// State Management
let currentFilter = "all";
let currentSort = "featured";
let wishlist = new Set();

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initProperties();
  initSearch();
  initCalculator();
  initContactForm();
  initModal();
});

/* --------------------------------------------------------------------------
   NAVBAR & SCROLL
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const mobileToggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  });

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = mobileToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });

    // Close mobile menu on clicking nav link
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const icon = mobileToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      });
    });
  }
}

/* --------------------------------------------------------------------------
   PROPERTIES RENDERING & FILTERING
   -------------------------------------------------------------------------- */
function initProperties() {
  const grid = document.getElementById("propertyGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sortSelect");

  if (!grid) return;

  function render() {
    let filtered = propertiesData.filter(p => {
      if (currentFilter === "all") return true;
      return p.category.toLowerCase() === currentFilter.toLowerCase();
    });

    // Sorting
    if (currentSort === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "area") {
      filtered.sort((a, b) => parseInt(b.sqft.replace(/\D/g, "")) - parseInt(a.sqft.replace(/\D/g, "")));
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
          <i class="fa-solid fa-house-circle-xmark" style="font-size: 3rem; color: var(--gold-primary); margin-bottom: 16px;"></i>
          <h3>No matching properties found</h3>
          <p style="color: var(--text-secondary); margin-top: 8px;">Try adjusting your filter or search criteria.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const isSaved = wishlist.has(p.id);
      const bedDisplay = p.beds > 0 ? `<div class="spec-item"><i class="fa-solid fa-bed"></i> <span>${p.beds} Beds</span></div>` : `<div class="spec-item"><i class="fa-solid fa-building"></i> <span>Office</span></div>`;
      const bathDisplay = `<div class="spec-item"><i class="fa-solid fa-bath"></i> <span>${p.baths} Baths</span></div>`;
      const sqftDisplay = `<div class="spec-item"><i class="fa-solid fa-ruler-combined"></i> <span>${p.sqft}</span></div>`;

      return `
        <article class="property-card" data-id="${p.id}">
          <div class="property-image-box">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="badge-tag">${p.badge}</span>
            <button class="wishlist-btn ${isSaved ? 'active' : ''}" onclick="toggleWishlist(${p.id}, event)" title="Save to favorites">
              <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <div class="price-pill">${p.priceDisplay}</div>
          </div>
          <div class="property-info">
            <span class="property-category">${p.type}</span>
            <h3 class="property-title">${p.title}</h3>
            <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${p.location}</p>
            <div class="property-specs">
              ${bedDisplay}
              ${bathDisplay}
              ${sqftDisplay}
            </div>
            <div class="property-actions">
              <button class="btn btn-outline btn-sm" onclick="openPropertyModal(${p.id})">
                <i class="fa-solid fa-eye"></i> Details
              </button>
              <button class="btn btn-primary btn-sm" onclick="bookTourForProperty('${p.title}')">
                <i class="fa-solid fa-calendar-check"></i> Book Tour
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Filter Buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter") || "all";
      render();
    });
  });

  // Sort dropdown
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      currentSort = e.target.value;
      render();
    });
  }

  // Initial render
  render();
}

window.toggleWishlist = function(id, event) {
  if (event) event.stopPropagation();
  const btn = event?.currentTarget;
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn?.classList.remove("active");
    if (btn) btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    showToast("Removed", "Property removed from your saved list.");
  } else {
    wishlist.add(id);
    btn?.classList.add("active");
    if (btn) btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    showToast("Saved to Favorites", "Property added to your luxury wishlist.");
  }
};

/* --------------------------------------------------------------------------
   HERO SEARCH BAR
   -------------------------------------------------------------------------- */
function initSearch() {
  const searchForm = document.getElementById("heroSearchForm");
  if (!searchForm) return;

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const locInput = document.getElementById("searchLocation")?.value.toLowerCase() || "";
    const typeInput = document.getElementById("searchType")?.value.toLowerCase() || "";
    const priceInput = document.getElementById("searchPrice")?.value || "";

    const grid = document.getElementById("propertyGrid");
    if (!grid) return;

    // Filter properties
    let results = propertiesData.filter(p => {
      const matchLoc = !locInput || p.location.toLowerCase().includes(locInput);
      const matchType = !typeInput || p.category.toLowerCase() === typeInput || (typeInput === "all");
      
      let matchPrice = true;
      if (priceInput === "under-3m") matchPrice = p.price < 3000000;
      else if (priceInput === "3m-5m") matchPrice = p.price >= 3000000 && p.price <= 5000000;
      else if (priceInput === "above-5m") matchPrice = p.price > 5000000;

      return matchLoc && matchType && matchPrice;
    });

    // Scroll smoothly to properties section
    const targetSection = document.getElementById("properties");
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }

    // Render results
    grid.innerHTML = results.map(p => {
      const isSaved = wishlist.has(p.id);
      return `
        <article class="property-card" data-id="${p.id}">
          <div class="property-image-box">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="badge-tag">${p.badge}</span>
            <button class="wishlist-btn ${isSaved ? 'active' : ''}" onclick="toggleWishlist(${p.id}, event)">
              <i class="fa-${isSaved ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <div class="price-pill">${p.priceDisplay}</div>
          </div>
          <div class="property-info">
            <span class="property-category">${p.type}</span>
            <h3 class="property-title">${p.title}</h3>
            <p class="property-location"><i class="fa-solid fa-location-dot"></i> ${p.location}</p>
            <div class="property-specs">
              <div class="spec-item"><i class="fa-solid fa-bed"></i> <span>${p.beds || "Office"}</span></div>
              <div class="spec-item"><i class="fa-solid fa-bath"></i> <span>${p.baths} Baths</span></div>
              <div class="spec-item"><i class="fa-solid fa-ruler-combined"></i> <span>${p.sqft}</span></div>
            </div>
            <div class="property-actions">
              <button class="btn btn-outline btn-sm" onclick="openPropertyModal(${p.id})">
                <i class="fa-solid fa-eye"></i> Details
              </button>
              <button class="btn btn-primary btn-sm" onclick="bookTourForProperty('${p.title}')">
                <i class="fa-solid fa-calendar-check"></i> Book Tour
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    showToast("Search Filter Applied", `Found ${results.length} luxury propert${results.length === 1 ? 'y' : 'ies'}.`);
  });
}

/* --------------------------------------------------------------------------
   PROPERTY DETAILS MODAL
   -------------------------------------------------------------------------- */
function initModal() {
  const modal = document.getElementById("propertyModal");
  const closeBtn = document.getElementById("closeModalBtn");

  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active");
    }
  });
}

window.openPropertyModal = function(id) {
  const property = propertiesData.find(p => p.id === id);
  if (!property) return;

  const modal = document.getElementById("propertyModal");
  if (!modal) return;

  document.getElementById("modalImg").src = property.image;
  document.getElementById("modalTitle").textContent = property.title;
  document.getElementById("modalPrice").textContent = property.priceDisplay;
  document.getElementById("modalLocation").innerHTML = `<i class="fa-solid fa-location-dot"></i> ${property.location}`;
  document.getElementById("modalDesc").textContent = property.description;
  document.getElementById("modalBeds").textContent = property.beds > 0 ? `${property.beds} Beds` : "Office Spaces";
  document.getElementById("modalBaths").textContent = `${property.baths} Baths`;
  document.getElementById("modalSqft").textContent = property.sqft;
  document.getElementById("modalBadge").textContent = property.badge;

  const amenitiesContainer = document.getElementById("modalAmenities");
  if (amenitiesContainer) {
    amenitiesContainer.innerHTML = property.amenities.map(a => `
      <span class="amenity-chip"><i class="fa-solid fa-check"></i> ${a}</span>
    `).join("");
  }

  const modalBookBtn = document.getElementById("modalBookBtn");
  if (modalBookBtn) {
    modalBookBtn.onclick = () => {
      modal.classList.remove("active");
      bookTourForProperty(property.title);
    };
  }

  modal.classList.add("active");
};

window.bookTourForProperty = function(title) {
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
  }
  const propertySelect = document.getElementById("contactPropertySelect");
  if (propertySelect) {
    let found = false;
    for (let opt of propertySelect.options) {
      if (opt.text.includes(title) || opt.value.includes(title)) {
        opt.selected = true;
        found = true;
        break;
      }
    }
    if (!found) {
      const newOpt = new Option(title, title, true, true);
      propertySelect.add(newOpt);
    }
  }
  const msgField = document.getElementById("contactMessage");
  if (msgField) {
    msgField.value = `Hello Amit Kumar, I would like to schedule a private walkthrough tour for ${title}.`;
    msgField.focus();
  }
};

/* --------------------------------------------------------------------------
   MORTGAGE / EMI CALCULATOR
   -------------------------------------------------------------------------- */
function initCalculator() {
  const priceSlider = document.getElementById("calcPrice");
  const downSlider = document.getElementById("calcDown");
  const rateSlider = document.getElementById("calcRate");
  const termBtns = document.querySelectorAll(".term-btn");

  const priceVal = document.getElementById("calcPriceVal");
  const downVal = document.getElementById("calcDownVal");
  const rateVal = document.getElementById("calcRateVal");
  
  const monthlyTotalEl = document.getElementById("calcMonthlyTotal");
  const principalEl = document.getElementById("calcPrincipal");
  const taxEl = document.getElementById("calcTax");
  const insEl = document.getElementById("calcIns");

  const barPrincipal = document.getElementById("barPrincipal");
  const barTax = document.getElementById("barTax");
  const barIns = document.getElementById("barIns");

  if (!priceSlider) return;

  let loanTermYears = 30;

  termBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      termBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      loanTermYears = parseInt(btn.getAttribute("data-term") || "30");
      calculate();
    });
  });

  function calculate() {
    const homePrice = parseFloat(priceSlider.value);
    const downPercent = parseFloat(downSlider.value);
    const interestRate = parseFloat(rateSlider.value);

    const downPaymentAmount = homePrice * (downPercent / 100);
    const principalLoan = homePrice - downPaymentAmount;

    // Display formatted badges
    if (priceVal) priceVal.textContent = `$${homePrice.toLocaleString()}`;
    if (downVal) downVal.textContent = `${downPercent}% ($${Math.round(downPaymentAmount).toLocaleString()})`;
    if (rateVal) rateVal.textContent = `${interestRate.toFixed(1)}%`;

    // Monthly Mortgage Formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
    const monthlyRate = (interestRate / 100) / 12;
    const totalPayments = loanTermYears * 12;

    let monthlyPrincipalInterest = 0;
    if (monthlyRate > 0) {
      monthlyPrincipalInterest = principalLoan * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    } else {
      monthlyPrincipalInterest = principalLoan / totalPayments;
    }

    // Taxes (~1.1% per year) and Insurance (~0.45% per year)
    const monthlyTax = (homePrice * 0.011) / 12;
    const monthlyInsurance = (homePrice * 0.0045) / 12;
    const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance;

    if (monthlyTotalEl) monthlyTotalEl.textContent = `$${Math.round(totalMonthly).toLocaleString()}`;
    if (principalEl) principalEl.textContent = `$${Math.round(monthlyPrincipalInterest).toLocaleString()}`;
    if (taxEl) taxEl.textContent = `$${Math.round(monthlyTax).toLocaleString()}`;
    if (insEl) insEl.textContent = `$${Math.round(monthlyInsurance).toLocaleString()}`;

    // Bar percentages
    const piPct = Math.round((monthlyPrincipalInterest / totalMonthly) * 100);
    const taxPct = Math.round((monthlyTax / totalMonthly) * 100);
    const insPct = 100 - piPct - taxPct;

    if (barPrincipal) barPrincipal.style.width = `${piPct}%`;
    if (barTax) barTax.style.width = `${taxPct}%`;
    if (barIns) barIns.style.width = `${insPct}%`;
  }

  priceSlider.addEventListener("input", calculate);
  downSlider.addEventListener("input", calculate);
  rateSlider.addEventListener("input", calculate);

  calculate();
}

/* --------------------------------------------------------------------------
   CONTACT FORM & TOAST NOTIFICATION
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("mainContactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName")?.value || "Valued Client";
    const email = document.getElementById("contactEmail")?.value || "your email";
    const phone = document.getElementById("contactPhone")?.value || "";

    showToast(
      "Inquiry Received",
      `Thank you, ${name}! Shree Gajanan Homes team will call you soon at ${phone || email}.`
    );

    form.reset();
  });

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Subscribed!", "Welcome to Vicky Estates VIP Private Portfolio updates.");
      newsletterForm.reset();
    });
  }
}

// Toast Display Function
function showToast(title, message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <div class="toast-icon">
      <i class="fa-solid fa-bell"></i>
    </div>
    <div class="toast-message">
      <h5>${title}</h5>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}
