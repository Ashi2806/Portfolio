document.addEventListener("DOMContentLoaded", () => {
    // Mobile navigation toggle
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            mobileToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                mobileToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Active nav highlight on scroll
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-links a[href^='#']");

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach((sec) => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute("id");
            if (scrollY >= top && scrollY < top + height) {
                navItems.forEach((item) => {
                    item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
                });
            }
        });
    };

    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();

    // Project category filtering
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                b.classList.remove("active");
                b.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            projectCards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    // Skills category filtering
    const skillTabs = document.querySelectorAll(".skill-tab");
    const skillGroups = document.querySelectorAll(".skill-group");

    skillTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const cat = tab.dataset.skillCat;
            skillTabs.forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");

            skillGroups.forEach((group) => {
                const match = cat === "all" || group.dataset.skillGroup === cat;
                group.classList.toggle("hidden", !match);
            });
        });
    });

    // Media lightbox modal for project screenshots and videos
    const modal = document.getElementById("lightbox-modal");
    const modalBody = document.getElementById("lightbox-body");
    const modalTitle = document.getElementById("lightbox-title");
    const modalClose = document.getElementById("lightbox-close");
    const modalBackdrop = document.getElementById("lightbox-backdrop");

    const closeModal = () => {
        if (!modal) return;
        modal.hidden = true;
        modalBody.innerHTML = "";
        document.body.style.overflow = "";
    };

    document.querySelectorAll(".media-expand").forEach((btn) => {
        btn.addEventListener("click", () => {
            const { type, src, title } = btn.dataset;
            if (!modal || !modalBody) return;

            modalTitle.textContent = title || "Preview";
            modalBody.innerHTML = "";

            if (type === "video") {
                const video = document.createElement("video");
                video.src = src;
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                modalBody.appendChild(video);
            } else {
                const img = document.createElement("img");
                img.src = src;
                img.alt = title || "Project preview";
                modalBody.appendChild(img);
            }

            modal.hidden = false;
            document.body.style.overflow = "hidden";
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) {
            closeModal();
        }
    });
});
