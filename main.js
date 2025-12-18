// ========================================
// GoldenAge Compass - Main JavaScript
// ========================================

// High Contrast Mode Toggle
document.addEventListener("DOMContentLoaded", () => {
  const contrastToggle = document.getElementById("contrastToggle")

  if (contrastToggle) {
    // Check for saved preference
    const savedContrast = localStorage.getItem("highContrast")
    if (savedContrast === "true") {
      document.body.classList.add("high-contrast")
    }

    contrastToggle.addEventListener("click", () => {
      document.body.classList.toggle("high-contrast")
      const isHighContrast = document.body.classList.contains("high-contrast")
      localStorage.setItem("highContrast", isHighContrast)
    })
  }

  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById("mobileMenuToggle")
  const navLinks = document.getElementById("navLinks")

  if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active")
    })

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!mobileMenuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("active")
      }
    })
  }

  // Initialize ticker duplication for seamless loop
  initializeTicker()

  // Initialize carousel
  initializeCarousel()

  // Initialize intersection observer for scroll animations
  initializeScrollAnimations()

  popupTimer = setTimeout(showSignInPopup, 5000)
})

// Ticker Initialization
function initializeTicker() {
  const tickerContent = document.getElementById("tickerContent")
  if (tickerContent) {
    const tickerItems = tickerContent.innerHTML
    tickerContent.innerHTML = tickerItems + tickerItems
  }
}

// Carousel Functionality
let currentSlide = 0
const slides = []
let carouselInterval

function initializeCarousel() {
  const carouselSlides = document.querySelectorAll(".carousel-slide")
  if (carouselSlides.length > 0) {
    slides.push(...carouselSlides)
    createCarouselDots()
    startCarouselAutoplay()
  }
}

function changeSlide(direction) {
  slides[currentSlide].classList.remove("active")
  currentSlide = (currentSlide + direction + slides.length) % slides.length
  slides[currentSlide].classList.add("active")
  updateCarouselDots()
  resetCarouselAutoplay()
}

function goToSlide(index) {
  slides[currentSlide].classList.remove("active")
  currentSlide = index
  slides[currentSlide].classList.add("active")
  updateCarouselDots()
  resetCarouselAutoplay()
}

function createCarouselDots() {
  const dotsContainer = document.getElementById("carouselDots")
  if (dotsContainer) {
    slides.forEach((_, index) => {
      const dot = document.createElement("div")
      dot.classList.add("carousel-dot")
      if (index === 0) dot.classList.add("active")
      dot.addEventListener("click", () => goToSlide(index))
      dotsContainer.appendChild(dot)
    })
  }
}

function updateCarouselDots() {
  const dots = document.querySelectorAll(".carousel-dot")
  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide)
  })
}

function startCarouselAutoplay() {
  carouselInterval = setInterval(() => {
    changeSlide(1)
  }, 5000)
}

function resetCarouselAutoplay() {
  clearInterval(carouselInterval)
  startCarouselAutoplay()
}

// Smooth Scroll
function smoothScroll(target) {
  const element = document.querySelector(target)
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }
}

// Service Details
function showServiceDetails(serviceType) {
  const serviceMap = {
    "smart-home": "Explore our curated selection of smart home devices designed for senior safety and independence.",
    travel: "Discover travel deals tailored for seniors with accessibility features and group discounts.",
    housing: "Browse affordable housing options and independent living communities in your area.",
    telehealth: "Connect with trusted telehealth providers for convenient virtual healthcare.",
  }

  alert(serviceMap[serviceType] || "Learn more about our services!")
}

// Resource Finder
function updateFinderResults() {
  const resourceType = document.getElementById("resourceType")?.value
  const budget = document.getElementById("budget")?.value
  const location = document.getElementById("location")?.value

  const resultsContainer = document.getElementById("finderResults")

  if (resourceType || budget || location) {
    if (resultsContainer) {
      resultsContainer.innerHTML = `
                <div class="results-active">
                    <h3>Searching for resources...</h3>
                    <div class="spinner"></div>
                </div>
            `
    }
  }
}

function searchResources() {
  const resourceType = document.getElementById("resourceType")?.value
  const budget = document.getElementById("budget")?.value
  const location = document.getElementById("location")?.value

  if (!resourceType) {
    alert("Please select a resource category to search.")
    return
  }

  const resultsContainer = document.getElementById("finderResults")

  if (resultsContainer) {
    resultsContainer.innerHTML = `
            <div class="results-list">
                <h3>Search Results for ${resourceType}</h3>
                <div class="result-item">
                    <h4>Sample Result 1</h4>
                    <p>This is a sample result based on your search criteria.</p>
                    <button class="btn-secondary">View Details</button>
                </div>
                <div class="result-item">
                    <h4>Sample Result 2</h4>
                    <p>This is another sample result matching your preferences.</p>
                    <button class="btn-secondary">View Details</button>
                </div>
                <div class="result-item">
                    <h4>Sample Result 3</h4>
                    <p>A third option that fits your budget and location.</p>
                    <button class="btn-secondary">View Details</button>
                </div>
            </div>
        `
  }
}

// Safety Scan
function startSafetyScan() {
  alert(
    "Virtual Home Safety Scan will guide you through a series of questions to recommend the best smart devices for your home. Feature coming soon!",
  )
}

// Intersection Observer for Scroll Animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
      }
    })
  }, observerOptions)

  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-up, .service-card, .deal-card, .content-section",
  )
  animatedElements.forEach((el) => observer.observe(el))
}

// FAQ Toggle
function toggleFAQ(element) {
  element.classList.toggle("active")
}

let popupTimer
let popupShown = false

// Show popup after 5 seconds
function showSignInPopup() {
  if (!popupShown) {
    const popup = document.getElementById("signinPopup")
    if (popup) {
      popup.style.display = "block"
      document.body.style.overflow = "hidden" // Prevent scrolling
      popupShown = true

      // Add click event to overlay to redirect to sign-in
      const overlay = document.querySelector(".popup-overlay")
      if (overlay) {
        overlay.addEventListener("click", redirectToSignIn)
      }
    }
  }
}

// Close popup
function closePopup() {
  const popup = document.getElementById("signinPopup")
  if (popup) {
    popup.style.display = "none"
    document.body.style.overflow = "" // Restore scrolling
  }
}

// Redirect to sign-in page
function redirectToSignIn() {
  window.location.href = "signin.html"
}

// Make functions globally available
window.smoothScroll = smoothScroll
window.showServiceDetails = showServiceDetails
window.updateFinderResults = updateFinderResults
window.searchResources = searchResources
window.startSafetyScan = startSafetyScan
window.changeSlide = changeSlide
window.toggleFAQ = toggleFAQ
window.closePopup = closePopup
window.redirectToSignIn = redirectToSignIn
