document.addEventListener("DOMContentLoaded", () => {
  const progresses = document.querySelectorAll(".progress");

  const animateSkills = () => {
    progresses.forEach(progress => {
      const percent = progress.getAttribute("data-percent");
      progress.style.width = percent + "%";
      progress.querySelector("span").textContent = percent + "%";
    });
  };

  // Animate when skills section enters view
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkills();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  // Smooth scroll for navbar links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


  const skillsSection = document.querySelector("#skills");
  observer.observe(skillsSection);
});
