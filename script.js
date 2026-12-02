
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const themeToggle = document.getElementById("theme-toggle");
    const backToTop = document.getElementById("back-to-top");
    const typingText = document.getElementById("typing-text");
    const contactForm = document.getElementById("contact-form");
    const formNote = document.getElementById("form-note");
    const currentYear = document.getElementById("current-year");

    // Current year
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Mobile navigation
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("show");

            menuToggle.innerHTML = isOpen
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';

            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("show");
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });

        document.addEventListener("click", event => {
            if (
                navMenu.classList.contains("show") &&
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navMenu.classList.remove("show");
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }

    // Theme toggle
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");

            const currentTheme = document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

            localStorage.setItem("portfolio-theme", currentTheme);
            updateThemeIcon();
        });
    }

    function updateThemeIcon() {
        if (!themeToggle) return;

        const isLight = document.body.classList.contains("light-theme");

        themeToggle.innerHTML = isLight
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }

    // Typing animation
    if (typingText) {
        const roles = [
            "Full Stack Developer",
            "Java Developer",
            "MERN Stack Developer",
            "Oracle PL/SQL Developer"
        ];

        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeRole() {
            const currentRole = roles[roleIndex];

            if (deleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            typingText.textContent = currentRole.substring(0, characterIndex);

            let delay = deleting ? 45 : 85;

            if (!deleting && characterIndex === currentRole.length) {
                deleting = true;
                delay = 1300;
            } else if (deleting && characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350;
            }

            setTimeout(typeRole, delay);
        }

        typeRole();
    }

    // Scroll reveal
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    // Back to top
    window.addEventListener("scroll", () => {
        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 350);
        }

        updateActiveNavLink();
    });

    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Active navigation link
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveNavLink() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentSection}`
            );
        });
    }

    updateActiveNavLink();

    // Contact form using mailto
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                if (formNote) {
                    formNote.textContent = "Please fill in all fields.";
                }
                return;
            }

            const recipient = "thiru.rkumaran@gmail.com";
            const emailSubject = encodeURIComponent(subject);
            const emailBody = encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            );

            const mailtoLink = `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

            if (formNote) {
                formNote.textContent = "Opening your email application...";
            }

            window.location.href = mailtoLink;
        });
    }
});
