// ===== WhatsApp Number (Change this!) =====
const WHATSAPP_NUMBER = "9647838961471";

// ===== Navbar Scroll =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== Hamburger Menu =====
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  navLinks.classList.toggle('open');
}

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== Scroll to Booking =====
function scrollToBooking() {
  document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// ===== Set min date to today =====
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('preferredDate').min = today;
});

// ===== Send WhatsApp =====
function sendWhatsApp(e) {
  e.preventDefault();

  const name = document.getElementById('patientName').value.trim();
  const phone = document.getElementById('patientPhone').value.trim();
  const age = document.getElementById('patientAge').value.trim();
  const service = document.getElementById('serviceType').value;
  const date = document.getElementById('preferredDate').value;
  const time = document.getElementById('preferredTime').value;
  const notes = document.getElementById('notes').value.trim();

  // Format date
  const dateObj = new Date(date + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('ar-SA', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  // Build message
  let message = `🦷 *طلب حجز موعد - عيادة الأسنان*\n\n`;
  message += `👤 *الاسم:* ${name}\n`;
  message += `📞 *الجوال:* ${phone}\n`;
  if (age) message += `🎂 *العمر:* ${age} سنة\n`;
  message += `🏥 *الخدمة المطلوبة:* ${service}\n`;
  message += `📅 *التاريخ المفضل:* ${formattedDate}\n`;
  message += `⏰ *الوقت المفضل:* ${time}\n`;
  if (notes) message += `📝 *ملاحظات:* ${notes}\n`;
  message += `\n✅ أرجو تأكيد الحجز، شكراً لكم!`;

  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  // Show toast
  showToast();

  // Open WhatsApp
  setTimeout(() => {
    window.open(waUrl, '_blank');
  }, 800);

  // Optional: reset form
  // document.getElementById('bookingForm').reset();
}

// ===== Toast Notification =====
function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// ===== Scroll Animations =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .contact-card, .info-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Staggered delay for service cards
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 80}ms`;
});
