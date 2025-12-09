// Default configuration
const defaultConfig = {
  name: "Fawaz Abdul Aziz",
  title: "Web Junior Developer", 
  tagline: "Creating beautiful, responsive web experiences with modern technologies and clean code",
  about_text: "I'm a passionate frontend developer with 5+ years of experience creating engaging digital experiences.",
  email: "fawazabdulaziz19@example.com",
  phone: "+1 (555) 123-4567",
  location: "Jakarta, Indonesia",
  background_color: "#667eea",
  surface_color: "#ffffff", 
  text_color: "#374151",
  primary_action_color: "#3b82f6",
  secondary_action_color: "#6b7280",
  font_family: "Inter",
  font_size: 16
};

// Contact form handler
function handleContactForm(event) {
  event.preventDefault();
  const messageDiv = document.getElementById('form-message');
  messageDiv.className = 'mt-4 text-center p-4 bg-green-100 text-green-700 rounded-lg';
  messageDiv.textContent = "Thank you for your message! I'll get back to you soon.";
  messageDiv.classList.remove('hidden');
  event.target.reset();

  setTimeout(() => messageDiv.classList.add('hidden'), 5000);
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
