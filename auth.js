// ========================================
// GoldenAge Compass - Authentication
// ========================================

function showRegister() {
  const signInBox = document.querySelector(".auth-box:not(#registerBox)")
  const registerBox = document.getElementById("registerBox")

  if (signInBox && registerBox) {
    signInBox.style.display = "none"
    registerBox.style.display = "block"
  }
}

function showSignIn() {
  const signInBox = document.querySelector(".auth-box:not(#registerBox)")
  const registerBox = document.getElementById("registerBox")

  if (signInBox && registerBox) {
    registerBox.style.display = "none"
    signInBox.style.display = "block"
  }
}

function handleSignIn(event) {
  event.preventDefault()

  const email = document.getElementById("email")?.value
  const password = document.getElementById("password")?.value

  // Basic validation
  if (!email || !password) {
    alert("Please fill in all required fields.")
    return
  }

  // Simulate authentication
  console.log("[v0] Sign in attempt:", { email })

  // Store user session (in real app, this would be handled by backend)
  localStorage.setItem("userEmail", email)
  localStorage.setItem("isLoggedIn", "true")

  // Show success message
  alert("Successfully signed in! Welcome to GoldenAge Compass.")

  // Redirect to home page
  window.location.href = "index.html"
}

function handleRegister(event) {
  event.preventDefault()

  const fullname = document.getElementById("fullname")?.value
  const email = document.getElementById("reg-email")?.value
  const password = document.getElementById("reg-password")?.value
  const confirmPassword = document.getElementById("confirm-password")?.value
  const termsAccepted = document.querySelector('input[name="terms"]')?.checked

  // Validation
  if (!fullname || !email || !password || !confirmPassword) {
    alert("Please fill in all required fields.")
    return
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match. Please try again.")
    return
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters long.")
    return
  }

  if (!termsAccepted) {
    alert("Please accept the Terms & Conditions to continue.")
    return
  }

  // Simulate registration
  console.log("[v0] Registration attempt:", { fullname, email })

  // Store user data
  localStorage.setItem("userName", fullname)
  localStorage.setItem("userEmail", email)
  localStorage.setItem("isLoggedIn", "true")

  // Show success message
  alert("Account created successfully! Welcome to GoldenAge Compass.")

  // Redirect to home page
  window.location.href = "index.html"
}

function socialSignIn(provider) {
  console.log("[v0] Social sign in with:", provider)
  alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} sign-in will be available soon!`)
}

// Check if user is logged in
function checkAuthStatus() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"
  const userName = localStorage.getItem("userName")

  if (isLoggedIn && userName) {
    console.log("[v0] User is logged in:", userName)
    // You can update UI here to show user is logged in
  }
}

// Logout function
function logout() {
  localStorage.removeItem("userName")
  localStorage.removeItem("userEmail")
  localStorage.removeItem("isLoggedIn")
  alert("You have been signed out.")
  window.location.href = "index.html"
}

// Make functions globally available
window.showRegister = showRegister
window.showSignIn = showSignIn
window.handleSignIn = handleSignIn
window.handleRegister = handleRegister
window.socialSignIn = socialSignIn
window.checkAuthStatus = checkAuthStatus
window.logout = logout

// Check auth status on page load
document.addEventListener("DOMContentLoaded", checkAuthStatus)
