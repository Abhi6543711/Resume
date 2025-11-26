<script>
    // 1) Section switching (without dark/light mode)
    const navButtons = document.querySelectorAll(".nav-btn");
    const sections = document.querySelectorAll(".section");

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // remove active from all buttons & sections
        navButtons.forEach((b) => b.classList.remove("active"));
        sections.forEach((sec) => sec.classList.remove("active"));

        // add active to clicked button & matching section
        btn.classList.add("active");
        const id = btn.getAttribute("data-section");
        const activeSection = document.getElementById(id);
        if (activeSection) {
          activeSection.classList.add("active");
        }
      });
    });

    // 2) Skill search filter
    const skillSearchInput = document.getElementById("skillSearch");
    const skillChips = document.querySelectorAll("[data-skill]");

    skillSearchInput.addEventListener("input", () => {
      const query = skillSearchInput.value.trim().toLowerCase();

      skillChips.forEach((chip) => {
        const skillText = chip.getAttribute("data-skill").toLowerCase();
        if (!query) {
          // No search: show everything normally
          chip.classList.remove("hidden");
        } else if (skillText.includes(query)) {
          chip.classList.remove("hidden");
        } else {
          chip.classList.add("hidden");
        }
      });
    });

    // 3) Simple typewriter effect for role / title
    const roleElement = document.getElementById("roleText");
    const roles = [
      "B.E Student | Aspiring Software Developer",
      "Frontend & Java Enthusiast",
      "Learning DSA in C and SQL"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let typing = true;

    function typeRole() {
      const currentText = roles[roleIndex];

      if (typing) {
        roleElement.textContent = currentText.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentText.length) {
          typing = false;
          setTimeout(typeRole, 1600); // pause at full text
          return;
        }
      } else {
        roleElement.textContent = currentText.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          typing = true;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(typeRole, typing ? 80 : 40);
    }

    typeRole();

    // 4) Set current year in footer automatically
    document.getElementById("year").textContent = new Date().getFullYear();
  </script>
