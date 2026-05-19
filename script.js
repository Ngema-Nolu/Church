// Mobile Menu Toggle
function toggleMenu() {
  document.getElementById('navMenu').classList.toggle('show');
}

// Contact Form Submission
function submitForm(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  alert('Thank you for your message! We will get back to you soon.');
  document.getElementById('contactForm').reset();
  event.target.reset();
}