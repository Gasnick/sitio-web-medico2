// ===============================================
// MAIN.JS - Instituto Médico Marinelli
// ===============================================

document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initScrollAnimations();
  initFormValidation();
  initScrollToTop();
});

// -----------------------------------------------
// Navbar Active Link Management
// -----------------------------------------------
function initNavbar() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Close navbar when clicking on a link (mobile)
  const navbarToggle = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show')) {
        navbarToggle.click();
      }
    });
  });
}

// -----------------------------------------------
// Scroll Animations
// -----------------------------------------------
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'slideInUp 0.6s ease-in forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Animate cards on scroll
  document.querySelectorAll('.service-card, .doctor-card, .department-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
  });
}

// -----------------------------------------------
// Form Validation
// -----------------------------------------------
function initFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
      }
      form.classList.add('was-validated');
    });
  });

  // Custom validation for contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);

      // Simple validation
      if (data.name && data.email && data.message) {
        // Show success message (in a real app, this would send to server)
        showNotification('¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.', 'success');
        contactForm.reset();
      } else {
        showNotification('Por favor, completa todos los campos.', 'error');
      }
    });
  }
}

// -----------------------------------------------
// Notifications
// -----------------------------------------------
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type} alert-dismissible fade show`;
  notification.setAttribute('role', 'alert');
  notification.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;
  
  document.body.insertBefore(notification, document.body.firstChild);
  
  // Auto dismiss after 5 seconds
  setTimeout(() => {
    notification.remove();
  }, 5000);
}

// -----------------------------------------------
// Scroll to Top
// -----------------------------------------------
function initScrollToTop() {
  const scrollToTopBtn = document.getElementById('scrollToTopBtn');
  
  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'flex';
      } else {
        scrollToTopBtn.style.display = 'none';
      }
    });

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// -----------------------------------------------
// Smooth scroll for anchor links
// -----------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// -----------------------------------------------
// Dynamic year in footer
// -----------------------------------------------
document.addEventListener('DOMContentLoaded', function() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
