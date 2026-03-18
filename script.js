 /**
    
     * ------------------------------------
     * The spinning border effect is CSS-only (conic-gradient + @keyframes).
     * JS is used here only for button interactions and optional speed control.
     */

    // ── Button click handler ──────────────────────────────────────────────────
    function handleClick(cardName) {
      alert(`Action triggered for: ${cardName}`);
      // Replace with your own routing / modal / fetch logic
    }

    // ── Optional: Pause animation on hover, resume on leave ──────────────────
    document.querySelectorAll('.ecard').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.setProperty('--spin-duration', '1.2s'); // speed up on hover
        card.querySelector('.glow-dot').style.animationDuration = '1s';
      });

      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--spin-duration', '3s');   // back to normal
        card.querySelector('.glow-dot').style.animationDuration = '2s';
      });
    });

    // ── Optional: Dynamic stat counter animation on page load ─────────────────
    function animateStats() {
      document.querySelectorAll('.stat-val').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(8px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      });

      setTimeout(() => {
        document.querySelectorAll('.stat-val').forEach((el, i) => {
          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, i * 80);
        });
      }, 300);
    }

    document.addEventListener('DOMContentLoaded', animateStats);