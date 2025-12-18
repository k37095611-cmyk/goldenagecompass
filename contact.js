// ========================================
// GoldenAge Compass - Contact Form
// ========================================

function handleContactSubmit(event) {
  event.preventDefault()

  const name = document.getElementById("name")?.value
  const email = document.getElementById("email")?.value
  const phone = document.getElementById("phone")?.value
  const subject = document.getElementById("subject")?.value
  const message = document.getElementById("message")?.value

  // Validation
  if (!name || !email || !subject || !message) {
    alert("Please fill in all required fields (marked with *).")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.")
    return
  }

  // Log submission
  console.log("[v0] Contact form submission:", {
    name,
    email,
    phone,
    subject,
    message,
  })

  // Show success message
  const form = document.getElementById("contactForm")
  if (form) {
    form.innerHTML = `
            <div class="success-message" style="text-align: center; padding: 2rem;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2d8a8c" stroke-width="2" style="margin: 0 auto 1rem;">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <h2 style="color: #1a4d7a; margin-bottom: 1rem;">Thank You!</h2>
                <p style="color: #7f8c8d; margin-bottom: 1.5rem;">Your message has been received. We'll get back to you within 24 hours.</p>
                <a href="index.html" class="btn-primary">Return to Home</a>
            </div>
        `
  }

  return false
}

function openLiveChat() {
  alert(
    "Live chat feature coming soon! For immediate assistance, please call 1-800-GOLDEN-AGE or email support@goldenagecompass.com",
  )
}

// Make functions globally available
window.handleContactSubmit = handleContactSubmit
window.openLiveChat = openLiveChat
