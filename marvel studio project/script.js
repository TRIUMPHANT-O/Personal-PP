
  let taglines = [
    "Designs that Inspire.",
    "Branding that Connects.",
    "Web Experiences that Wow."
  ];

  let currentIndex = 0;
  let animatedItems = document.getElementById('animatedTagline');

  function showTagline() {
    animatedTagline.textContent = taglines[currentIndex];
    currentIndex = currentIndex + 1;
    if (currentIndex >= taglines.length) {
      currentIndex = 0;
    }
  }

  showTagline();
  setInterval(showTagline, 2500);



  let contactForm = document.querySelector('.contact-form');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let formMessage = document.getElementById('formMessage');
    formMessage.textContent = "Thank you for reaching out! We'll get back to you soon.";
    contactForm.reset();
  });


  
  let backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      backToTop.style.display = 'block';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });