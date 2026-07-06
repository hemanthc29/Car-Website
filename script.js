// ==========================================
// GLOBAL CARS DATASET
// ==========================================
const CARS_DATA = [
  {
    id: 1,
    name: 'Model S',
    brand: 'Tesla',
    category: 'Electric',
    price: 150,
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.9,
    reviewsCount: 142,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Autopilot', 'GPS Navigation', 'AC', 'Bluetooth', 'Leather Seats', 'ABS'],
    mileage: '390 mi (Range)',
    engine: 'Dual Motor AC',
    year: 2024
  },
  {
    id: 2,
    name: 'Wrangler Rubicon',
    brand: 'Jeep',
    category: 'SUV',
    price: 120,
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.7,
    reviewsCount: 98,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['4x4 Drive', 'GPS Navigation', 'AC', 'Bluetooth', 'Hill Assist', 'Towing Package'],
    mileage: '18 mpg',
    engine: '2.0L Turbo I4',
    year: 2023
  },
  {
    id: 3,
    name: 'Mustang GT',
    brand: 'Ford',
    category: 'Sports',
    price: 180,
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 4,
    rating: 4.8,
    reviewsCount: 115,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1611245781467-33bf2c8a77a9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Active Exhaust', 'GPS Navigation', 'AC', 'Bluetooth', 'Rear Camera', 'Brembo Brakes'],
    mileage: '16 mpg',
    engine: '5.0L V8 Coyote',
    year: 2024
  },
  {
    id: 4,
    name: 'Civic Sedan',
    brand: 'Honda',
    category: 'Sedan',
    price: 60,
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.6,
    reviewsCount: 210,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['AC', 'Bluetooth', 'Lane Keep Assist', 'Apple CarPlay', 'Cruise Control', 'Airbags'],
    mileage: '33 mpg',
    engine: '1.5L Turbo I4',
    year: 2023
  },
  {
    id: 5,
    name: 'Yaris Hatchback',
    brand: 'Toyota',
    category: 'Hatchback',
    price: 45,
    fuel: 'Hybrid',
    transmission: 'Automatic',
    seats: 5,
    rating: 4.5,
    reviewsCount: 88,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1625217527288-93919c99650a?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1625217527288-93919c99650a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['AC', 'Bluetooth', 'Backup Camera', 'Keyless Entry', 'Eco Mode', 'Pre-Collision Sys'],
    mileage: '53 mpg',
    engine: '1.5L Hybrid I3',
    year: 2024
  },
  {
    id: 6,
    name: '911 Carrera',
    brand: 'Porsche',
    category: 'Luxury',
    price: 280,
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 4,
    rating: 4.9,
    reviewsCount: 75,
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80'
    ],
    features: ['Sport Chrono', 'GPS Navigation', 'AC', 'Bluetooth', 'Leather Interior', 'Active Aero'],
    mileage: '20 mpg',
    engine: '3.0L Twin-Turbo H6',
    year: 2024
  }
];

// ==========================================
// PATH RESOLUTION HELPER
// ==========================================
function getCorrectPath(originalPath) {
  if (originalPath.startsWith('http://') || originalPath.startsWith('https://')) {
    return originalPath;
  }
  const isSubpage = window.location.pathname.includes('/pages/');
  if (isSubpage) {
    return '../' + originalPath;
  }
  return originalPath;
}

// ==========================================
// LOCAL STORAGE UTILITIES
// ==========================================
const LS_KEYS = {
  THEME: 'car_rental_theme',
  FAVORITES: 'car_rental_favorites',
  COMPARE: 'car_rental_compare',
  LAST_SEARCH: 'car_rental_last_search',
  BOOKING_DRAFT: 'car_rental_booking_draft'
};

function getStoredFavorites() {
  const favs = localStorage.getItem(LS_KEYS.FAVORITES);
  return favs ? JSON.parse(favs) : [];
}

function saveFavorites(favorites) {
  localStorage.setItem(LS_KEYS.FAVORITES, JSON.stringify(favorites));
}

function getStoredCompare() {
  const compare = localStorage.getItem(LS_KEYS.COMPARE);
  return compare ? JSON.parse(compare) : [];
}

function saveCompare(compareList) {
  localStorage.setItem(LS_KEYS.COMPARE, JSON.stringify(compareList));
}

// ==========================================
// TOAST NOTIFICATIONS SYSTEM
// ==========================================
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'fa-check-circle';
  if (type === 'info') icon = 'fa-info-circle';
  if (type === 'warning') icon = 'fa-exclamation-triangle';
  if (type === 'danger') icon = 'fa-times-circle';

  toast.innerHTML = `
    <i class="fas ${icon}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('transitionend', () => {
      toast.remove();
    });
  }, 3000);
}

// ==========================================
// THEME MANAGEMENT (DARK / LIGHT)
// ==========================================
function initTheme() {
  const toggleBtn = document.querySelector('.theme-toggle-btn');
  const storedTheme = localStorage.getItem(LS_KEYS.THEME) || 'light';
  
  document.documentElement.setAttribute('data-theme', storedTheme);
  
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem(LS_KEYS.THEME, newTheme);
      
      showToast(`Switched to ${newTheme} theme!`, 'info');
    });
  }
}

// ==========================================
// LOADER & HEADER ANIMATIONS
// ==========================================
function initLoader() {
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 300);
    });
    // Fallback if load event doesn't trigger
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 1500);
  }
}

function initStickyHeader() {
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    });
  }
}

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close when clicking links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

function initBackToTop() {
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('active');
      } else {
        backToTop.classList.remove('active');
      }
    });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-zoom');
  
  function checkReveal() {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const revealTop = reveal.getBoundingClientRect().top;
      const revealPoint = 100;
      
      if (revealTop < windowHeight - revealPoint) {
        reveal.classList.add('reveal-active');
      }
    });
  }
  
  window.addEventListener('scroll', checkReveal);
  checkReveal(); // Initial trigger
}

// ==========================================
// DYNAMIC NAVIGATION LINKS HIGHLIGHT
// ==========================================
function highlightActiveNav() {
  const links = document.querySelectorAll('.nav-link');
  const path = window.location.pathname;
  
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    
    // Check match based on filename
    const linkFile = href.split('/').pop() || 'index.html';
    const currentFile = path.split('/').pop() || 'index.html';
    
    if (linkFile === currentFile) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ==========================================
// CAR LISTINGS SEARCH & FILTERS
// ==========================================
let activeFilters = {
  search: '',
  category: 'All',
  brand: 'All',
  fuel: 'All',
  transmission: 'All',
  priceRange: 300,
  seats: 'All',
  rating: 0,
  availability: 'All'
};

function renderCarCards(carsToRender, targetGridId = 'cars-grid') {
  const grid = document.getElementById(targetGridId);
  if (!grid) return;

  grid.innerHTML = '';

  if (carsToRender.length === 0) {
    grid.innerHTML = `
      <div class="section-header" style="grid-column: 1/-1; padding: 40px 0;">
        <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
        <h3>No Vehicles Match Your Criteria</h3>
        <p>Try resetting filters or adjusting search terms to view other options.</p>
        <button class="btn btn-outline" style="margin-top: 16px;" onclick="resetAllFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  const favorites = getStoredFavorites();
  const compareList = getStoredCompare();

  carsToRender.forEach(car => {
    const isFav = favorites.includes(car.id);
    const isComp = compareList.includes(car.id);
    const correctImg = getCorrectPath(car.image);

    const card = document.createElement('div');
    card.className = 'card car-card reveal';
    card.setAttribute('data-id', car.id);

    card.innerHTML = `
      <div class="car-card-header">
        <span class="badge ${car.availability === 'Available' ? 'badge-success' : 'badge-danger'} car-tag">${car.availability}</span>
        <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleFavoriteToggle(${car.id})">
          <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <img src="${correctImg}" alt="${car.brand} ${car.name}">
      </div>
      <div class="car-card-body">
        <div class="car-card-title">
          <h3>${car.brand} ${car.name}</h3>
          <div class="car-rating">
            <i class="fas fa-star"></i>
            <span>${car.rating}</span>
          </div>
        </div>
        <p class="car-brand">${car.category}</p>
        
        <div class="car-specs-grid">
          <div class="spec-item">
            <i class="fas fa-cogs"></i>
            <span>${car.transmission}</span>
          </div>
          <div class="spec-item">
            <i class="fas fa-gas-pump"></i>
            <span>${car.fuel}</span>
          </div>
          <div class="spec-item">
            <i class="fas fa-users"></i>
            <span>${car.seats} Seats</span>
          </div>
        </div>

        <div class="car-card-footer">
          <div class="car-price">
            <h4>$${car.price}<span>/day</span></h4>
          </div>
          <div class="car-card-ctas">
            <button class="btn btn-icon" onclick="openCarDetail(${car.id})" title="View Specifications"><i class="fas fa-eye"></i></button>
            <button class="btn btn-primary" onclick="bookCarDirect(${car.id})" ${car.availability !== 'Available' ? 'disabled' : ''}>Rent</button>
          </div>
        </div>

        <label class="compare-checkbox-label">
          <input type="checkbox" ${isComp ? 'checked' : ''} onchange="handleCompareToggle(${car.id})">
          Compare Specs
        </label>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-run scroll animations check since new DOM elements were added
  initScrollReveal();
}

function handleFavoriteToggle(id) {
  let favorites = getStoredFavorites();
  const index = favorites.indexOf(id);
  
  if (index > -1) {
    favorites.splice(index, 1);
    showToast('Removed from Favorites', 'info');
  } else {
    favorites.push(id);
    showToast('Added to Favorites!', 'success');
  }
  
  saveFavorites(favorites);
  
  // Re-render
  filterAndRenderCars();
}

function filterAndRenderCars() {
  let filtered = CARS_DATA.filter(car => {
    // Search
    const searchMatch = car.name.toLowerCase().includes(activeFilters.search.toLowerCase()) || 
                        car.brand.toLowerCase().includes(activeFilters.search.toLowerCase());
    
    // Category (Hatchback, SUV, Sedan, Luxury, Sports, Electric)
    const categoryMatch = activeFilters.category === 'All' || car.category === activeFilters.category;

    // Brand
    const brandMatch = activeFilters.brand === 'All' || car.brand === activeFilters.brand;

    // Fuel
    const fuelMatch = activeFilters.fuel === 'All' || car.fuel === activeFilters.fuel;

    // Transmission
    const transMatch = activeFilters.transmission === 'All' || car.transmission === activeFilters.transmission;

    // Seats
    const seatsMatch = activeFilters.seats === 'All' || car.seats.toString() === activeFilters.seats;

    // Rating
    const ratingMatch = car.rating >= activeFilters.rating;

    // Availability
    const availMatch = activeFilters.availability === 'All' || car.availability === activeFilters.availability;

    // Price
    const priceMatch = car.price <= activeFilters.priceRange;

    return searchMatch && categoryMatch && brandMatch && fuelMatch && transMatch && seatsMatch && ratingMatch && availMatch && priceMatch;
  });

  // Check if we have favorites filter on (Favorites tab)
  const isFavoritesOnly = document.getElementById('filter-favorites-btn')?.classList.contains('active');
  if (isFavoritesOnly) {
    const favorites = getStoredFavorites();
    filtered = filtered.filter(car => favorites.includes(car.id));
  }

  renderCarCards(filtered);
  updateCompareTray();
}

function resetAllFilters() {
  activeFilters = {
    search: '',
    category: 'All',
    brand: 'All',
    fuel: 'All',
    transmission: 'All',
    priceRange: 300,
    seats: 'All',
    rating: 0,
    availability: 'All'
  };

  // Reset input nodes
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';

  const filterCategory = document.getElementById('filter-category');
  if (filterCategory) filterCategory.value = 'All';

  const filterBrand = document.getElementById('filter-brand');
  if (filterBrand) filterBrand.value = 'All';

  const filterFuel = document.getElementById('filter-fuel');
  if (filterFuel) filterFuel.value = 'All';

  const filterTrans = document.getElementById('filter-trans');
  if (filterTrans) filterTrans.value = 'All';

  const filterPrice = document.getElementById('filter-price');
  const priceVal = document.getElementById('price-val');
  if (filterPrice) {
    filterPrice.value = 300;
    if (priceVal) priceVal.textContent = '$300';
  }

  const filterSeats = document.getElementById('filter-seats');
  if (filterSeats) filterSeats.value = 'All';

  const filterRating = document.getElementById('filter-rating');
  if (filterRating) filterRating.value = '0';

  const filterAvail = document.getElementById('filter-avail');
  if (filterAvail) filterAvail.value = 'All';

  // Remove favorites active class
  document.getElementById('filter-favorites-btn')?.classList.remove('active');

  showToast('Filters Reset Successfully', 'info');
  filterAndRenderCars();
}

// ==========================================
// COMPARISON DRAWERS & DIALOGS
// ==========================================
function handleCompareToggle(id) {
  let compareList = getStoredCompare();
  const index = compareList.indexOf(id);

  if (index > -1) {
    compareList.splice(index, 1);
    showToast('Removed from comparison list', 'info');
  } else {
    if (compareList.length >= 3) {
      showToast('You can compare a maximum of 3 vehicles!', 'warning');
      filterAndRenderCars(); // Re-render to uncheck checkbox
      return;
    }
    compareList.push(id);
    showToast('Added to comparison list!', 'success');
  }

  saveCompare(compareList);
  updateCompareTray();
}

function updateCompareTray() {
  const tray = document.getElementById('compare-tray');
  const itemsContainer = document.getElementById('compare-items');
  if (!tray || !itemsContainer) return;

  const compareList = getStoredCompare();

  if (compareList.length === 0) {
    tray.classList.remove('active');
    return;
  }

  itemsContainer.innerHTML = '';
  compareList.forEach(id => {
    const car = CARS_DATA.find(c => c.id === id);
    if (!car) return;

    const bubble = document.createElement('div');
    bubble.className = 'compare-item-bubble';
    bubble.innerHTML = `
      <span>${car.brand} ${car.name}</span>
      <button onclick="handleCompareToggle(${car.id})"><i class="fas fa-times-circle"></i></button>
    `;
    itemsContainer.appendChild(bubble);
  });

  tray.classList.add('active');
}

function openCompareModal() {
  const modal = document.getElementById('compare-modal');
  const body = document.getElementById('compare-modal-body');
  if (!modal || !body) return;

  const compareList = getStoredCompare();
  if (compareList.length < 2) {
    showToast('Please select at least 2 vehicles to compare!', 'warning');
    return;
  }

  const cars = compareList.map(id => CARS_DATA.find(c => c.id === id)).filter(Boolean);

  let headers = '<th>Specification</th>';
  let prices = '<td>Price per Day</td>';
  let seats = '<td>Seating Capacity</td>';
  let fuel = '<td>Fuel Type</td>';
  let trans = '<td>Transmission</td>';
  let mileage = '<td>Mileage</td>';
  let engine = '<td>Engine</td>';
  let features = '<td>Key Features</td>';
  let ctas = '<td>Action</td>';

  cars.forEach(car => {
    const correctImg = getCorrectPath(car.image);
    headers += `
      <th style="text-align: center; width: 30%;">
        <img src="${correctImg}" style="height: 60px; object-fit: contain; margin: 0 auto 10px;">
        <div>${car.brand} ${car.name}</div>
      </th>
    `;
    prices += `<td style="text-align: center; font-weight: 600; color: var(--primary);">$${car.price}</td>`;
    seats += `<td style="text-align: center;">${car.seats} Seats</td>`;
    fuel += `<td style="text-align: center;">${car.fuel}</td>`;
    trans += `<td style="text-align: center;">${car.transmission}</td>`;
    mileage += `<td style="text-align: center;">${car.mileage}</td>`;
    engine += `<td style="text-align: center;">${car.engine}</td>`;
    features += `<td style="text-align: center; font-size: 0.8rem;">${car.features.slice(0, 4).join(', ')}</td>`;
    ctas += `
      <td style="text-align: center;">
        <button class="btn btn-primary btn-sm" onclick="bookCarDirect(${car.id})" ${car.availability !== 'Available' ? 'disabled' : ''}>Rent Now</button>
      </td>
    `;
  });

  body.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>${headers}</tr>
      </thead>
      <tbody>
        <tr>${prices}</tr>
        <tr>${seats}</tr>
        <tr>${fuel}</tr>
        <tr>${trans}</tr>
        <tr>${mileage}</tr>
        <tr>${engine}</tr>
        <tr>${features}</tr>
        <tr>${ctas}</tr>
      </tbody>
    </table>
  `;

  modal.classList.add('active');
}

function closeCompareModal() {
  const modal = document.getElementById('compare-modal');
  if (modal) modal.classList.remove('active');
}

function clearCompare() {
  saveCompare([]);
  updateCompareTray();
  filterAndRenderCars();
}

// ==========================================
// CAR DETAIL GALLERY & MODALS
// ==========================================
function openCarDetail(id) {
  const modal = document.getElementById('car-detail-modal');
  if (!modal) return;

  const car = CARS_DATA.find(c => c.id === id);
  if (!car) return;

  const correctImg = getCorrectPath(car.image);
  
  // Render features tags
  let featuresHTML = '';
  car.features.forEach(f => {
    featuresHTML += `
      <div class="feature-tag">
        <i class="fas fa-check-circle"></i>
        <span>${f}</span>
      </div>
    `;
  });

  // Render thumbnails
  let thumbsHTML = `
    <div class="thumb active" onclick="changeDetailImage('${correctImg}', this)">
      <img src="${correctImg}" alt="thumbnail">
    </div>
  `;
  // Add other sample thumbnails
  car.gallery.forEach(img => {
    const thumbImg = getCorrectPath(img);
    thumbsHTML += `
      <div class="thumb" onclick="changeDetailImage('${thumbImg}', this)">
        <img src="${thumbImg}" alt="thumbnail">
      </div>
    `;
  });

  modal.querySelector('.detail-gallery').innerHTML = `
    <div class="main-img-container">
      <img id="modal-main-img" src="${correctImg}" alt="${car.brand} ${car.name}">
    </div>
    <div class="gallery-thumbs">
      ${thumbsHTML}
    </div>
  `;

  modal.querySelector('.detail-info').innerHTML = `
    <span class="badge badge-primary" style="align-self: flex-start;">${car.category}</span>
    <h2>${car.brand} ${car.name}</h2>
    <div class="car-rating" style="font-size: 1rem;">
      <i class="fas fa-star"></i>
      <span>${car.rating} (${car.reviewsCount} reviews)</span>
    </div>
    
    <div class="car-specs-grid" style="grid-template-columns: repeat(3, 1fr); margin: 10px 0;">
      <div class="spec-item">
        <i class="fas fa-calendar-alt"></i>
        <span>Year</span>
        <span>${car.year}</span>
      </div>
      <div class="spec-item">
        <i class="fas fa-tachometer-alt"></i>
        <span>Mileage</span>
        <span>${car.mileage}</span>
      </div>
      <div class="spec-item">
        <i class="fas fa-microchip"></i>
        <span>Engine</span>
        <span>${car.engine}</span>
      </div>
    </div>

    <h3>Included Features</h3>
    <div class="detail-features">
      ${featuresHTML}
    </div>

    <div class="detail-price-box">
      <div class="detail-price">
        <h4>$${car.price} <span>/ day</span></h4>
        <p style="font-size: 0.8rem; color: var(--text-muted);">Taxes & basic insurance calculated at checkout</p>
      </div>
      <button class="btn btn-primary" onclick="bookCarDirect(${car.id})" ${car.availability !== 'Available' ? 'disabled' : ''}>Rent This Car</button>
    </div>
  `;

  modal.classList.add('active');
}

function closeCarDetailModal() {
  const modal = document.getElementById('car-detail-modal');
  if (modal) modal.classList.remove('active');
}

function changeDetailImage(src, thumbNode) {
  const mainImg = document.getElementById('modal-main-img');
  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = '1';
    }, 200);
  }

  // Active thumb class
  const thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(t => t.classList.remove('active'));
  thumbNode.classList.add('active');
}

function bookCarDirect(id) {
  // Save selected car as draft in Local Storage
  localStorage.setItem(LS_KEYS.BOOKING_DRAFT, JSON.stringify({ carId: id }));
  
  // Close modal if open
  closeCarDetailModal();
  closeCompareModal();
  
  // Navigate to booking form
  const isSubpage = window.location.pathname.includes('/pages/');
  if (isSubpage) {
    window.location.href = 'booking.html';
  } else {
    window.location.href = 'pages/booking.html';
  }
}

// ==========================================
// RENTAL PRICE CALCULATOR & BOOKING FORM
// ==========================================
const PROMO_CODES = {
  'WELCOME10': 0.10, // 10% off
  'WEEKEND20': 0.20, // 20% off
  'STUDENT15': 0.15, // 15% off
  'CORP25': 0.25      // 25% off
};

let activeDiscountRatio = 0.0;

function initBookingCalculator() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const selectCar = document.getElementById('booking-car-select');
  const pickupDateInput = document.getElementById('pickup-date');
  const returnDateInput = document.getElementById('return-date');
  const insuranceCheck = document.getElementById('add-insurance');
  const promoInput = document.getElementById('promo-code');
  const applyPromoBtn = document.getElementById('apply-promo-btn');

  // Prevent past dates
  const today = new Date().toISOString().split('T')[0];
  if (pickupDateInput) pickupDateInput.min = today;
  if (returnDateInput) returnDateInput.min = today;

  // Pre-load from draft
  const draft = localStorage.getItem(LS_KEYS.BOOKING_DRAFT);
  if (draft) {
    const draftData = JSON.parse(draft);
    if (draftData.carId && selectCar) {
      selectCar.value = draftData.carId;
      // Remove draft so it doesn't persist forever
      localStorage.removeItem(LS_KEYS.BOOKING_DRAFT);
    }
  }

  // Event Listeners for calculator trigger
  if (selectCar) selectCar.addEventListener('change', calculateBookingPrice);
  if (pickupDateInput) {
    pickupDateInput.addEventListener('change', () => {
      if (returnDateInput) returnDateInput.min = pickupDateInput.value;
      calculateBookingPrice();
    });
  }
  if (returnDateInput) returnDateInput.addEventListener('change', calculateBookingPrice);
  if (insuranceCheck) insuranceCheck.addEventListener('change', calculateBookingPrice);

  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (PROMO_CODES[code] !== undefined) {
        activeDiscountRatio = PROMO_CODES[code];
        showToast(`Promo Code Applied! ${activeDiscountRatio * 100}% Discount`, 'success');
        calculateBookingPrice();
      } else {
        activeDiscountRatio = 0.0;
        showToast('Invalid Promo Code', 'danger');
        calculateBookingPrice();
      }
    });
  }

  // Initial Calculation
  calculateBookingPrice();

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Complete validation check
    const name = document.getElementById('cust-name').value.trim();
    const email = document.getElementById('cust-email').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const pickupLoc = document.getElementById('pickup-location').value;
    const pDate = pickupDateInput.value;
    const rDate = returnDateInput.value;
    const selectedCarId = selectCar.value;

    if (!name || !email || !phone || !pickupLoc || !pDate || !rDate || !selectedCarId) {
      showToast('Please fill out all required fields!', 'warning');
      return;
    }

    if (new Date(pDate) > new Date(rDate)) {
      showToast('Return date must be after pick-up date!', 'danger');
      return;
    }

    // Trigger confirmation modal
    openBookingConfirmation(name, email, selectedCarId, pDate, rDate, pickupLoc);
  });
}

function calculateBookingPrice() {
  const selectCar = document.getElementById('booking-car-select');
  const pickupDateInput = document.getElementById('pickup-date');
  const returnDateInput = document.getElementById('return-date');
  const insuranceCheck = document.getElementById('add-insurance');

  const calcWrapper = document.getElementById('calc-wrapper');
  if (!calcWrapper || !selectCar) return;

  const carId = parseInt(selectCar.value);
  const car = CARS_DATA.find(c => c.id === carId);

  if (!car) {
    calcWrapper.innerHTML = `<p style="text-align: center; color: var(--text-muted);">Select a car and dates to view price breakdown.</p>`;
    return;
  }

  // Calculate days
  let days = 0;
  if (pickupDateInput && returnDateInput && pickupDateInput.value && returnDateInput.value) {
    const pDate = new Date(pickupDateInput.value);
    const rDate = new Date(returnDateInput.value);
    const diffTime = Math.abs(rDate - pDate);
    days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  if (days <= 0) days = 1; // Default to 1 day if not specified/invalid

  const basePrice = car.price;
  const subtotal = basePrice * days;
  
  // Tax 8%
  const tax = Math.round(subtotal * 0.08);

  // Insurance
  const insurance = insuranceCheck && insuranceCheck.checked ? 15 * days : 0;

  // Discount
  const discount = Math.round(subtotal * activeDiscountRatio);

  const total = subtotal + tax + insurance - discount;

  const correctImg = getCorrectPath(car.image);

  calcWrapper.innerHTML = `
    <div class="calc-car-details">
      <div class="calc-car-img">
        <img src="${correctImg}" alt="${car.brand} ${car.name}">
      </div>
      <div>
        <h4>${car.brand} ${car.name}</h4>
        <p style="font-size: 0.85rem; color: var(--text-muted);">${car.category} • ${car.transmission}</p>
      </div>
    </div>
    <div class="calc-rows">
      <div class="calc-row">
        <span>Daily Rental Rate</span>
        <span>$${basePrice}/day</span>
      </div>
      <div class="calc-row">
        <span>Rental Duration</span>
        <span>${days} Days</span>
      </div>
      <div class="calc-row">
        <span>Base Rental Subtotal</span>
        <span>$${subtotal}</span>
      </div>
      <div class="calc-row">
        <span>Taxes & Fees (8%)</span>
        <span>$${tax}</span>
      </div>
      <div class="calc-row">
        <span>Collision Damage Waiver</span>
        <span>$${insurance}</span>
      </div>
      ${discount > 0 ? `
      <div class="calc-row discount">
        <span>Discount Applied</span>
        <span>-$${discount}</span>
      </div>` : ''}
    </div>
    <div class="calc-total">
      <span>Total Amount</span>
      <span>$${total}</span>
    </div>
  `;
}

function openBookingConfirmation(name, email, carId, pDate, rDate, loc) {
  const modal = document.getElementById('booking-confirm-modal');
  if (!modal) return;

  const car = CARS_DATA.find(c => c.id === parseInt(carId));
  if (!car) return;

  const correctImg = getCorrectPath(car.image);
  const code = 'BK-' + Math.floor(100000 + Math.random() * 900000);

  modal.querySelector('.modal-content').innerHTML = `
    <button class="modal-close" onclick="closeBookingConfirmation()"><i class="fas fa-times"></i></button>
    <div style="padding: 40px; text-align: center;">
      <div style="width: 70px; height: 70px; border-radius: var(--radius-full); background-color: var(--success-light); color: var(--success); display: inline-flex; align-items: center; justify-content: center; font-size: 2.5rem; margin-bottom: 20px;">
        <i class="fas fa-check-circle"></i>
      </div>
      <h2 style="margin-bottom: 10px;">Booking Confirmed!</h2>
      <p style="color: var(--text-muted); margin-bottom: 24px;">Your reservation details have been sent to <strong>${email}</strong>.</p>
      
      <div style="background-color: var(--bg-secondary); border-radius: var(--radius-md); padding: 20px; border: 1px solid var(--border-color); text-align: left; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 10px;">
          <span style="font-weight: 600; color: var(--text-primary);">Booking Reference:</span>
          <strong style="color: var(--primary);">${code}</strong>
        </div>
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 14px;">
          <img src="${correctImg}" style="height: 40px; object-fit: contain;">
          <div>
            <h4 style="font-size: 0.95rem; margin: 0;">${car.brand} ${car.name}</h4>
            <span style="font-size: 0.75rem; color: var(--text-muted);">${car.category} • ${car.transmission}</span>
          </div>
        </div>
        <p style="font-size: 0.85rem; margin-bottom: 6px;"><strong>Customer:</strong> ${name}</p>
        <p style="font-size: 0.85rem; margin-bottom: 6px;"><strong>Pick-up:</strong> ${loc} on ${pDate}</p>
        <p style="font-size: 0.85rem;"><strong>Return:</strong> on ${rDate}</p>
      </div>

      <button class="btn btn-primary" onclick="closeBookingConfirmation(); window.location.href='../index.html';">Back to Home</button>
    </div>
  `;

  modal.classList.add('active');
  showToast('Booking Processed Successfully!', 'success');
}

function closeBookingConfirmation() {
  const modal = document.getElementById('booking-confirm-modal');
  if (modal) modal.classList.remove('active');
}

// ==========================================
// FAQ ACCORDION HANDLER
// ==========================================
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Close others
        items.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // FAQ Search
  const faqSearch = document.getElementById('faq-search');
  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const val = e.target.value.toLowerCase().trim();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(val)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

// ==========================================
// BRANCH LOCATIONS MAP MOCK
// ==========================================
function initBranchLocations() {
  const cards = document.querySelectorAll('.branch-card');
  const mapContainer = document.getElementById('branch-map-container');
  if (!cards.length || !mapContainer) return;

  cards.forEach(card => {
    card.addEventListener('click', () => {
      cards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const mapUrl = card.getAttribute('data-map');
      if (mapUrl && mapContainer) {
        mapContainer.innerHTML = `<iframe src="${mapUrl}" allowfullscreen="" loading="lazy"></iframe>`;
        showToast(`Map updated for ${card.querySelector('h3').textContent} branch`, 'info');
      }
    });
  });
}

// ==========================================
// OFFERS COPY PROMO CODE HELPER
// ==========================================
function initPromoCodeCopy() {
  const btns = document.querySelectorAll('.copy-promo-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-code');
      if (code) {
        navigator.clipboard.writeText(code).then(() => {
          showToast(`Promo Code ${code} copied to clipboard!`, 'success');
        }).catch(() => {
          showToast('Failed to copy. Try selecting text manually.', 'danger');
        });
      }
    });
  });
}

// ==========================================
// CONTACT FORM HANDLER
// ==========================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !subject || !message) {
      showToast('All contact fields are required!', 'warning');
      return;
    }

    // Success response
    showToast('Your message has been sent successfully!', 'success');
    form.reset();
  });
}

// ==========================================
// HOME SEARCH FORM REDIRECT
// ==========================================
function initHomeSearchForm() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const brand = document.getElementById('home-brand-select')?.value || 'All';
    const category = document.getElementById('home-category-select')?.value || 'All';
    
    // Save to local storage filters
    const searchFilters = {
      search: '',
      category: category,
      brand: brand,
      fuel: 'All',
      transmission: 'All',
      priceRange: 300,
      seats: 'All',
      rating: 0,
      availability: 'All'
    };
    
    localStorage.setItem(LS_KEYS.LAST_SEARCH, JSON.stringify(searchFilters));
    
    // Redirect to listings page
    window.location.href = 'pages/cars.html';
  });
}

// ==========================================
// CARS PAGE SEARCH INPUT & SIDEBAR FILTERS EVENT BINDINGS
// ==========================================
function initListingsPage() {
  const searchInput = document.getElementById('search-input');
  if (!searchInput) return;

  // Restore last search if available
  const lastSearch = localStorage.getItem(LS_KEYS.LAST_SEARCH);
  if (lastSearch) {
    const searchData = JSON.parse(lastSearch);
    activeFilters = { ...activeFilters, ...searchData };
    
    // Update inputs visual values
    if (searchData.category !== 'All') {
      const filterCategory = document.getElementById('filter-category');
      if (filterCategory) filterCategory.value = searchData.category;
    }
    if (searchData.brand !== 'All') {
      const filterBrand = document.getElementById('filter-brand');
      if (filterBrand) filterBrand.value = searchData.brand;
    }
    
    // Clear last search so it doesn't lock forever
    localStorage.removeItem(LS_KEYS.LAST_SEARCH);
  }

  // Text search
  searchInput.addEventListener('input', (e) => {
    activeFilters.search = e.target.value;
    filterAndRenderCars();
  });

  // Dropdown changes
  const categorySel = document.getElementById('filter-category');
  if (categorySel) {
    categorySel.addEventListener('change', (e) => {
      activeFilters.category = e.target.value;
      filterAndRenderCars();
    });
  }

  const brandSel = document.getElementById('filter-brand');
  if (brandSel) {
    brandSel.addEventListener('change', (e) => {
      activeFilters.brand = e.target.value;
      filterAndRenderCars();
    });
  }

  const fuelSel = document.getElementById('filter-fuel');
  if (fuelSel) {
    fuelSel.addEventListener('change', (e) => {
      activeFilters.fuel = e.target.value;
      filterAndRenderCars();
    });
  }

  const transSel = document.getElementById('filter-trans');
  if (transSel) {
    transSel.addEventListener('change', (e) => {
      activeFilters.transmission = e.target.value;
      filterAndRenderCars();
    });
  }

  const seatsSel = document.getElementById('filter-seats');
  if (seatsSel) {
    seatsSel.addEventListener('change', (e) => {
      activeFilters.seats = e.target.value;
      filterAndRenderCars();
    });
  }

  const ratingSel = document.getElementById('filter-rating');
  if (ratingSel) {
    ratingSel.addEventListener('change', (e) => {
      activeFilters.rating = parseFloat(e.target.value);
      filterAndRenderCars();
    });
  }

  const availSel = document.getElementById('filter-avail');
  if (availSel) {
    availSel.addEventListener('change', (e) => {
      activeFilters.availability = e.target.value;
      filterAndRenderCars();
    });
  }

  // Price range slider
  const priceSlider = document.getElementById('filter-price');
  const priceVal = document.getElementById('price-val');
  if (priceSlider && priceVal) {
    priceSlider.addEventListener('input', (e) => {
      activeFilters.priceRange = parseInt(e.target.value);
      priceVal.textContent = `$${e.target.value}`;
      filterAndRenderCars();
    });
  }

  // Favorites filter toggle button
  const favToggleBtn = document.getElementById('filter-favorites-btn');
  if (favToggleBtn) {
    favToggleBtn.addEventListener('click', () => {
      favToggleBtn.classList.toggle('active');
      filterAndRenderCars();
    });
  }

  // Initial render
  filterAndRenderCars();
}

// ==========================================
// TESTIMONIAL SLIDER AUTOMATION
// ==========================================
function initTestimonialSlider() {
  const slider = document.querySelector('.review-slider');
  const cards = document.querySelectorAll('.review-card');
  if (!slider || cards.length <= 1) return;

  let index = 0;
  let cardsToShow = window.innerWidth > 991 ? 3 : window.innerWidth > 600 ? 2 : 1;

  window.addEventListener('resize', () => {
    cardsToShow = window.innerWidth > 991 ? 3 : window.innerWidth > 600 ? 2 : 1;
    index = 0;
    slider.style.transform = `translateX(0)`;
  });

  setInterval(() => {
    const maxIndex = cards.length - cardsToShow;
    if (index >= maxIndex) {
      index = 0;
    } else {
      index++;
    }
    const cardWidth = cards[0].getBoundingClientRect().width + 30; // + gap
    slider.style.transform = `translateX(-${index * cardWidth}px)`;
  }, 4000);
}

// ==========================================
// DOM INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLoader();
  initStickyHeader();
  initMobileMenu();
  initBackToTop();
  initScrollReveal();
  highlightActiveNav();
  
  // Page specific Initializers
  initHomeSearchForm();
  initListingsPage();
  initBookingCalculator();
  initFaqAccordion();
  initBranchLocations();
  initPromoCodeCopy();
  initContactForm();
  initTestimonialSlider();

  // Render static car previews on index.html if we have elements there
  const featuredGrid = document.getElementById('featured-cars-grid');
  if (featuredGrid) {
    // Show top 3 cars sorted by highest rating
    const featuredCars = [...CARS_DATA].sort((a,b) => b.rating - a.rating).slice(0, 3);
    renderCarCards(featuredCars, 'featured-cars-grid');
  }
});
