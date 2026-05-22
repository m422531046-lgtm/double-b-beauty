  <script>
    const loader = document.getElementById('loader');
    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    const cursorGlow = document.getElementById('cursorGlow');
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hide'), 650);
    });

    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });

    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuBtn.textContent = navLinks.classList.contains('open') ? '×' : '☰';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.textContent = '☰';
      });
    });

    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('.feature-card, .product-card, .plan-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--x', x + '%');
        card.style.setProperty('--y', y + '%');
      });
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());

      formStatus.style.display = 'block';
      formStatus.textContent = 'Sending your request...';

      try {
        // Backend-ready example:
        // Replace /api/contact with your backend route when deployed.
        // await fetch('/api/contact', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(data)
        // });

        await new Promise(resolve => setTimeout(resolve, 900));
        console.log('Contact form data:', data);
        formStatus.textContent = 'Request received successfully. We will contact you soon.';
        form.reset();
      } catch (error) {
        formStatus.textContent = 'Something went wrong. Please try again.';
      }
    });
  </script>