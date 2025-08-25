document.addEventListener('DOMContentLoaded', function () {
    const downloadBtn = document.getElementById('downloadResumeBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const downloadSuccessMessage = document.getElementById('downloadSuccess');
    const navLinks = document.querySelectorAll('.nav-link, .nav-links a'); // Covers both nav-link and nav-links a
    const sections = document.querySelectorAll('main section, section[id]');
    const typewriterTextElement = document.getElementById('typewriter-text');
    const taglinePhrases = ["Web Developer", "Web Designer", "Coder", "Problem Solver", "Frontend Developer"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseBeforeDelete = 1500;
    const pauseBeforeType = 500;

    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Typewriter Effect
    function typeWriter() {
        const currentPhrase = taglinePhrases[phraseIndex];
        if (isDeleting) {
            typewriterTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = pauseBeforeDelete;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            speed = pauseBeforeType;
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % taglinePhrases.length;
        }

        setTimeout(typeWriter, speed);
    }

    if (typewriterTextElement) {
        typeWriter();
    }


    

    

    // Resume Download Logic
    if (downloadBtn && loadingSpinner) {
        const resumePath = downloadBtn.getAttribute('href');

        downloadBtn.addEventListener('click', function (event) {
            event.preventDefault();
            loadingSpinner.classList.add('active');

            setTimeout(() => {
                const tempLink = document.createElement('a');
                tempLink.href = resumePath;
                tempLink.download = 'NIVESH_R_RESUME.pdf';
                document.body.appendChild(tempLink);
                tempLink.click();
                document.body.removeChild(tempLink);

                loadingSpinner.classList.remove('active');

                if (downloadSuccessMessage) {
                    downloadSuccessMessage.classList.add('active');
                    setTimeout(() => {
                        downloadSuccessMessage.classList.remove('active');
                    }, 3000);
                }
            }, 1000);
        });
    }

    // Nav Link Active Highlight on Scroll
    function highlightNavLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    highlightNavLink();
    window.addEventListener('scroll', highlightNavLink);

    // Optional click highlight fallback (useful for touch devices)
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
});


  function openPreview(img) {
    document.getElementById("modalImage").src = img.src;
    document.getElementById("imageModal").style.display = "block";
  }

  function closePreview() {
    document.getElementById("imageModal").style.display = "none";
  }
