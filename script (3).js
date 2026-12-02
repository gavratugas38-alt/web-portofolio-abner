/* JavaScript Code */
const menuButton = document.querySelector("#menu-icon");
const navWrapper = document.querySelector("#nav-wrapper");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");
const header = document.querySelector(".header");
const sections = document.querySelectorAll("section[id]");
const progressBar = document.querySelector("#scroll-progress");
const themeToggle = document.querySelector("#theme-toggle");
const langToggle = document.querySelector("#lang-toggle");
const cursorGlow = document.querySelector(".cursor-glow");
const projectModal = document.querySelector("#project-details");
const projectModalCategory = document.querySelector("#project-modal-category");
const projectModalTitle = document.querySelector("#project-modal-title");
const projectModalImage = document.querySelector("#project-modal-image");
const projectModalDescription = document.querySelector("#project-modal-description");
const projectModalTools = document.querySelector("#project-modal-tools");
const projectModalClose = document.querySelector(".project-modal-close");
const siteSearch = document.querySelector("#site-search");
const searchInput = document.querySelector("#site-search-input");
const searchResults = document.querySelector("#search-results");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// Translations Dictionary
const translations = {
    id: {
        nav_home: "Beranda",
        nav_about: "Tentang",
        nav_education: "Pendidikan",
        nav_certificates: "Sertifikat",
        nav_services: "Keahlian",
        nav_portfolio: "Proyek",
        nav_contact: "Kontak",
        search_label: "Cari isi website",
        search_placeholder: "Cari di website...",
        search_empty: "Tidak ada hasil ditemukan.",
        hero_available: "Terbuka untuk peluang baru",
        hero_eyebrow: "SAYA ABNER WALERIAN GAVRA ADYATMA BHAMAKERTI",
        hero_title: "Membangun pengalaman digital yang <span>bermakna.</span>",
        hero_desc: "Saya adalah siswa SMK Krian 1 yang berada di jurusan RPL (Rekayasa Perangkat Lunak) yang fokus pada pengembangan website, desain antarmuka, dan teknologi digital modern.",
        hero_btn_projects: "Lihat Proyek",
        hero_btn_contact: "Hubungi Saya",
        hero_btn_cv: "Download CV",
        stat_1: "Teknologi utama",
        stat_2: "Project latihan",
        stat_3: "Semangat belajar",
        stat_4: "Selalu berkembang",
        about_badge: "Pelajar<br><b>Developer</b>",
        about_eyebrow: "TENTANG SAYA",
        about_title: "Mengenal saya <span>lebih dekat.</span>",
        about_intro: "Saya adalah pelajar yang memiliki minat dalam bidang teknologi, pemrograman, desain website, dan UI/UX.",
        profile_heading: "Personal Profile",
        profile_p1: "Saya adalah siswa RPL (Rekayasa Perangkat Lunak) di SMK Krian 1 yang sedang membangun perjalanan di dunia teknologi digital. Saya tertarik pada proses mengubah ide menjadi website yang rapi, mudah digunakan, dan memiliki tujuan yang jelas. Bagi saya, pengembangan website bukan hanya tentang menulis kode, tetapi juga tentang memahami kebutuhan pengguna, menyusun solusi, dan menyajikan pengalaman yang terasa nyaman di setiap perangkat.",
        profile_p2: "Saya senang mempelajari hal baru melalui praktik langsung, mulai dari membuat tampilan antarmuka, menyusun struktur halaman, mengatur responsivitas, hingga memperbaiki detail kecil yang membuat sebuah produk terasa lebih profesional. Saya juga terbuka terhadap masukan dan terbiasa mengevaluasi kembali pekerjaan agar hasilnya terus berkembang.",
        philosophy_heading: "Philosophy",
        philosophy_p1: "Saya percaya bahwa kemampuan yang baik dibangun dari rasa ingin tahu, konsistensi, dan kemauan untuk terus mencoba. Setiap kesalahan adalah bagian dari proses belajar, selama saya mau memahami penyebabnya dan memperbaikinya dengan lebih baik pada kesempatan berikutnya.",
        philosophy_p2: "Dalam mengerjakan sebuah project, saya berusaha menjaga keseimbangan antara fungsi, tampilan, dan pengalaman pengguna. Saya ingin menghasilkan karya yang tidak hanya terlihat menarik, tetapi juga terstruktur, responsif, mudah dirawat, dan benar-benar membantu orang yang menggunakannya.",
        id_name: "Nama Lengkap",
        id_age: "Umur",
        id_school: "Sekolah",
        id_major: "Jurusan",
        id_city: "Domisili",
        id_skills: "Keahlian",
        skills_heading: "Skills & Technical Competencies",
        tools_heading: "Tools",
        download_cv_full: "Download CV Lengkap",
        work_together: "Mari bekerja sama",
        edu_eyebrow: "EDUCATION & QUALIFICATIONS",
        edu_title: "Latar belakang <span>pendidikan.</span>",
        edu_school_desc: "Menempuh pendidikan dasar menengah sebagai fondasi untuk mengembangkan kemampuan akademik, kedisiplinan, dan rasa ingin tahu yang tinggi. Selain itu, saya juga berpartisipasi dalam membuat suatu project robotika dan mempelajari sedikit demi sedikit seputar robotika.",
        edu_status_grad: "Lulus",
        edu_smk_desc: "Program kejuruan terakreditasi A dengan kurikulum yang up-to-date dan fasilitas modern. Saya sangat memanfaatkan fasilitas tersebut untuk mengembangkan kemampuan teknis dan keterampilan profesional saya dengan mempelajari berbagai teknologi digital modern, algoritma, dan pemrograman.",
        edu_coursework: "Relevant Coursework & Subjects",
        edu_current: "Saat ini",
        cert_eyebrow: "CERTIFICATIONS",
        cert_title: "Sertifikat & <span>pencapaian.</span>",
        cert_desc: "Bukti kompetensi dan pembelajaran berkelanjutan di bidang pengembangan web.",
        view_cert: "Lihat Sertifikat",
        services_eyebrow: "APA YANG SAYA LAKUKAN",
        services_title: "Keahlian yang saya <span>tawarkan.</span>",
        service_1_title: "Web Development",
        service_1_desc: "Membuat website modern, responsif, dan optimal di berbagai perangkat.",
        service_2_title: "UI/UX Design",
        service_2_desc: "Merancang tampilan yang menarik dengan pengalaman pengguna yang intuitif.",
        service_3_title: "Responsive Design",
        service_3_desc: "Memastikan website tetap nyaman digunakan melalui desktop maupun smartphone.",
        service_link: "Pelajari lebih lanjut",
        portfolio_eyebrow: "PORTFOLIO",
        portfolio_title: "Beberapa karya <span>terbaru.</span>",
        portfolio_desc: "Kumpulan project yang saya buat selama belajar dan mengembangkan kemampuan.",
        proj_1_title: "Menanam tanaman untuk membuat lingkungan yang lebih baik",
        proj_2_title: "Mempelajari dasar-dasar bahasa pemrograman Python",
        proj_3_title: "Menulis artikel pengenalan BIOS di WordPress",
        contact_info_eyebrow: "CONTACT INFORMATION",
        contact_info_title: "Terhubung dengan <span>saya.</span>",
        contact_eyebrow: "MARI BERKOLABORASI",
        contact_title: "Punya ide atau project <span>menarik?</span>",
        contact_desc: "Jangan ragu untuk menghubungi saya untuk berdiskusi, berkolaborasi, atau sekadar bertukar pengalaman seputar web development dan UI/UX design.",
        contact_wa: "Chat WhatsApp",
        form_name: "Nama Lengkap",
        form_name_ph: "Masukkan nama Anda",
        form_email: "Email",
        form_email_ph: "nama@contoh.com",
        form_subject: "Subjek",
        form_subject_ph: "Topik pesan Anda",
        form_message: "Pesan",
        form_message_ph: "Tuliskan pesan atau detail project Anda...",
        form_btn: "Kirim Pesan",
        footer_nav: "Navigasi",
        footer_social: "Sosial Media",
        error_empty: "Harap lengkapi semua kolom sebelum mengirim pesan.",
        error_email: "Harap masukkan alamat email yang valid.",
        success_msg: "Pesan siap dikirim melalui WhatsApp. Jika tab tidak terbuka otomatis, ",
        success_link: "klik di sini untuk mengirim via WhatsApp"
    },
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_education: "Education",
        nav_certificates: "Certificates",
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_contact: "Contact",
        search_label: "Search website content",
        search_placeholder: "Search website...",
        search_empty: "No results found.",
        hero_available: "Available for new opportunities",
        hero_eyebrow: "I AM ABNER WALERIAN GAVRA ADYATMA BHAMAKERTI",
        hero_title: "Building digital experiences that <span>matter.</span>",
        hero_desc: "I am a student at SMK Krian 1 majoring in Software Engineering (RPL), focusing on website development, interface design, and modern digital technologies.",
        hero_btn_projects: "View Projects",
        hero_btn_contact: "Contact Me",
        hero_btn_cv: "Download CV",
        stat_1: "Core technologies",
        stat_2: "Practice projects",
        stat_3: "Learning passion",
        stat_4: "Always growing",
        about_badge: "Student<br><b>Developer</b>",
        about_eyebrow: "ABOUT ME",
        about_title: "Get to know me <span>better.</span>",
        about_intro: "I am a student interested in technology, programming, website design, and UI/UX.",
        profile_heading: "Personal Profile",
        profile_p1: "I am a Software Engineering (RPL) student at SMK Krian 1 building my journey in digital technology. I am interested in turning ideas into clean, user-friendly, and purposeful websites. For me, web development is not just about writing code, but also about understanding user needs, crafting solutions, and delivering a comfortable experience on every device.",
        profile_p2: "I enjoy learning new things through hands-on practice, from creating user interfaces, structuring pages, managing responsiveness, to polishing small details that make a product feel more professional. I am also open to feedback and accustomed to evaluating my work for continuous growth.",
        philosophy_heading: "Philosophy",
        philosophy_p1: "I believe that good skills are built on curiosity, consistency, and a willingness to keep trying. Every mistake is part of the learning process, as long as I strive to understand the cause and improve next time.",
        philosophy_p2: "When working on a project, I strive to balance function, appearance, and user experience. I want to create work that is not only visually appealing, but also structured, responsive, maintainable, and genuinely helpful to users.",
        id_name: "Full Name",
        id_age: "Age",
        id_school: "School",
        id_major: "Major",
        id_city: "Domicile",
        id_skills: "Skills",
        skills_heading: "Skills & Technical Competencies",
        tools_heading: "Tools",
        download_cv_full: "Download Full CV",
        work_together: "Let's work together",
        edu_eyebrow: "EDUCATION & QUALIFICATIONS",
        edu_title: "Educational <span>background.</span>",
        edu_school_desc: "Completed junior high school education as a foundation to develop academic skills, discipline, and high curiosity. In addition, I also participated in building a robotics project and learning robotics step by step.",
        edu_status_grad: "Graduated",
        edu_smk_desc: "An A-accredited vocational program with an up-to-date curriculum and modern facilities. I make great use of these facilities to develop my technical skills and professional competence by studying various modern digital technologies, algorithms, and programming.",
        edu_coursework: "Relevant Coursework & Subjects",
        edu_current: "Present",
        cert_eyebrow: "CERTIFICATIONS",
        cert_title: "Certificates & <span>achievements.</span>",
        cert_desc: "Proof of competence and continuous learning in web development.",
        view_cert: "View Certificate",
        services_eyebrow: "WHAT I DO",
        services_title: "Skills I <span>offer.</span>",
        service_1_title: "Web Development",
        service_1_desc: "Creating modern, responsive websites optimized across various devices.",
        service_2_title: "UI/UX Design",
        service_2_desc: "Designing engaging interfaces with intuitive user experiences.",
        service_3_title: "Responsive Design",
        service_3_desc: "Ensuring websites remain comfortable to use on desktops and smartphones.",
        service_link: "Learn more",
        portfolio_eyebrow: "PORTFOLIO",
        portfolio_title: "Some recent <span>works.</span>",
        portfolio_desc: "Collection of projects I made while learning and developing skills.",
        proj_1_title: "Planting greenery to make a better environment",
        proj_2_title: "Learning Python programming basics",
        proj_3_title: "Writing a BIOS introduction article on WordPress",
        contact_info_eyebrow: "CONTACT INFORMATION",
        contact_info_title: "Connect with <span>me.</span>",
        contact_eyebrow: "LET'S COLLABORATE",
        contact_title: "Have an interesting <span>idea or project?</span>",
        contact_desc: "Feel free to reach out to me for discussions, collaborations, or just exchanging experiences about web development and UI/UX design.",
        contact_wa: "WhatsApp Chat",
        form_name: "Full Name",
        form_name_ph: "Enter your name",
        form_email: "Email",
        form_email_ph: "name@example.com",
        form_subject: "Subject",
        form_subject_ph: "Topic of your message",
        form_message: "Message",
        form_message_ph: "Write your message or project details...",
        form_btn: "Send Message",
        footer_nav: "Navigation",
        footer_social: "Social Media",
        error_empty: "Please complete all fields before sending the message.",
        error_email: "Please enter a valid email address.",
        success_msg: "Message ready to send via WhatsApp. If the tab doesn't open automatically, ",
        success_link: "click here to send via WhatsApp"
    }
};

const projectDetailsData = {
    id: {
        python: {
            category: "PEMROGRAMAN TERSTRUKTUR",
            title: "Mempelajari dasar-dasar bahasa pemrograman Python",
            description: "Project ini berisi latihan pemrograman dasar Python di Google Colab, mulai dari pengelolaan variabel, input pengguna, hingga logika percabangan if/elif. Latihan disusun secara bertahap agar alur berpikir dan pemecahan masalah menjadi lebih terstruktur."
        },
        wordpress: {
            category: "WEB & ARTIKEL TEKNOLOGI",
            title: "Menulis artikel pengenalan BIOS di WordPress",
            description: "Project ini berfokus pada pembuatan dan penyuntingan artikel edukatif di platform WordPress (abner986.wordpress.com) mengenai pengenalan BIOS (Basic Input Output System) dan perannya dalam menginisialisasi perangkat keras komputer."
        },
        pplg: {
            category: "PPLG",
            title: "Menanam tanaman untuk membuat lingkungan yang lebih baik",
            description: "Project ini merupakan kegiatan kolaboratif dalam menerapkan kepedulian terhadap lingkungan. Prosesnya meliputi persiapan media tanam, penanaman, dan perawatan tanaman sebagai langkah sederhana untuk menciptakan lingkungan sekolah yang lebih hijau."
        }
    },
    en: {
        python: {
            category: "STRUCTURED PROGRAMMING",
            title: "Learning Python programming basics",
            description: "This project contains basic Python programming exercises in Google Colab, ranging from variable management, user input, to if/elif branching logic. Exercises are structured gradually to make thinking and problem solving more structured."
        },
        wordpress: {
            category: "WEB & TECH ARTICLES",
            title: "Writing a BIOS introduction article on WordPress",
            description: "This project focuses on creating and editing educational articles on WordPress (abner986.wordpress.com) regarding the introduction of BIOS (Basic Input Output System) and its role in initializing computer hardware."
        },
        pplg: {
            category: "PPLG",
            title: "Planting greenery to make a better environment",
            description: "This project is a collaborative activity in applying environmental care. The process includes planting media preparation, planting, and plant care as a simple step to create a greener school environment."
        }
    }
};

let currentLang = localStorage.getItem("portfolio-lang") || "id";

const sectionLabels = {
    id: {
        home: "Beranda",
        stats: "Statistik",
        about: "Tentang Saya",
        education: "Pendidikan",
        certificates: "Sertifikat",
        services: "Keahlian",
        portfolio: "Proyek",
        "contact-information": "Informasi Kontak",
        contact: "Kontak"
    },
    en: {
        home: "Home",
        stats: "Statistics",
        about: "About Me",
        education: "Education",
        certificates: "Certificates",
        services: "Services",
        portfolio: "Portfolio",
        "contact-information": "Contact Information",
        contact: "Contact"
    }
};

const navSectionMap = {
    stats: "home",
    "contact-information": "contact"
};

const applyLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang;

    if (langToggle) {
        const span = langToggle.querySelector("span");
        if (span) span.textContent = lang === "id" ? "EN" : "ID";
        langToggle.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
};

if (langToggle) {
    langToggle.addEventListener("click", () => {
        const nextLang = currentLang === "id" ? "en" : "id";
        applyLanguage(nextLang);
    });
}

applyLanguage(currentLang);

const closeMobileMenu = () => {
    if (!navWrapper || !menuButton) return;
    navWrapper.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", currentLang === "id" ? "Buka menu" : "Open menu");

    const icon = menuButton.querySelector("i");
    if (icon) {
        icon.classList.add("bx-menu");
        icon.classList.remove("bx-x");
    }
};

const searchWebsite = () => {
    if (!searchInput || !searchResults) return;
    const query = searchInput.value.trim().toLowerCase();
    searchResults.replaceChildren();

    if (!query) {
        searchResults.classList.remove("show");
        return;
    }

    const matches = [...sections].filter((section) =>
        section.id && section.textContent.toLowerCase().includes(query)
    );

    if (!matches.length) {
        const emptyResult = document.createElement("p");
        emptyResult.className = "search-empty";
        emptyResult.textContent = translations[currentLang].search_empty;
        searchResults.append(emptyResult);
    } else {
        matches.forEach((section) => {
            const result = document.createElement("a");
            result.href = `#${section.id}`;
            result.setAttribute("role", "option");

            const icon = document.createElement("i");
            icon.className = "bx bx-right-arrow-alt";
            const label = document.createElement("span");
            label.textContent = sectionLabels[currentLang][section.id] || section.id;

            result.append(icon, label);
            result.addEventListener("click", () => {
                searchResults.classList.remove("show");
                searchInput.value = "";
                closeMobileMenu();
            });
            searchResults.append(result);
        });
    }

    searchResults.classList.add("show");
};

if (searchInput && siteSearch && searchResults) {
    searchInput.addEventListener("input", searchWebsite);
    siteSearch.addEventListener("submit", (event) => {
        event.preventDefault();
        searchWebsite();
    });
    document.addEventListener("click", (event) => {
        if (!siteSearch.contains(event.target)) {
            searchResults.classList.remove("show");
        }
    });
}

const projectDetails = {
    python: {
        image: "Project 2.png",
        imageAlt: "Python programming basic exercises in Google Colab",
        tools: ["Python", "Google Colab", "Programming Logic", "Problem Solving"]
    },
    wordpress: {
        image: "Project 3.png",
        imageAlt: "BIOS definition article on WordPress",
        tools: ["WordPress", "IT Article Writing", "Hardware & BIOS Basics"]
    },
    pplg: {
        image: "Project 1.png",
        imageAlt: "Green plants from PPLG activity",
        tools: ["Teamwork", "Plant Care", "Environmental Care"]
    }
};

let lastModalTrigger = null;

const openProjectModal = (event) => {
    event.preventDefault();
    const trigger = event.currentTarget;
    const projKey = trigger.dataset.project;
    const detail = projectDetails[projKey];
    const textDetail = projectDetailsData[currentLang][projKey];

    if (!detail || !textDetail || !projectModal) return;

    lastModalTrigger = trigger;
    projectModalCategory.textContent = textDetail.category;
    projectModalTitle.textContent = textDetail.title;
    projectModalDescription.textContent = textDetail.description;

    if (projectModalImage) {
        if (detail.image) {
            projectModalImage.src = detail.image;
            projectModalImage.alt = detail.imageAlt || textDetail.title;
            projectModalImage.hidden = false;
        } else {
            projectModalImage.hidden = true;
        }
    }

    projectModalTools.replaceChildren(
        ...detail.tools.map((tool) => {
            const item = document.createElement("span");
            item.textContent = tool;
            return item;
        })
    );

    projectModal.classList.add("show");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (projectModalClose) projectModalClose.focus();
};

const closeProjectModal = () => {
    if (!projectModal || !projectModal.classList.contains("show")) return;
    projectModal.classList.remove("show");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastModalTrigger) {
        lastModalTrigger.focus({ preventScroll: true });
        lastModalTrigger = null;
    }
};

document.querySelectorAll(".project-detail-trigger").forEach((trigger) => {
    trigger.addEventListener("click", openProjectModal);
});

if (projectModalClose && projectModal) {
    projectModalClose.addEventListener("click", closeProjectModal);
    projectModal.addEventListener("click", (event) => {
        if (event.target === projectModal) closeProjectModal();
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProjectModal();
        closeMobileMenu();
        if (searchResults) searchResults.classList.remove("show");
    }
});

if (menuButton && navWrapper) {
    menuButton.addEventListener("click", () => {
        const isOpen = navWrapper.classList.toggle("active");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? (currentLang === "id" ? "Tutup menu" : "Close menu") : (currentLang === "id" ? "Buka menu" : "Open menu"));

        const icon = menuButton.querySelector("i");
        if (icon) {
            icon.classList.toggle("bx-menu", !isOpen);
            icon.classList.toggle("bx-x", isOpen);
        }
    });

    document.addEventListener("click", (event) => {
        if (header && !header.contains(event.target)) {
            closeMobileMenu();
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
});

const updateScrollState = () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 30);
    }

    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pageHeight > 0
        ? Math.min(100, Math.max(0, (window.scrollY / pageHeight) * 100))
        : 0;

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }

    let currentSection = "home";
    const atBottom = pageHeight > 0 && window.scrollY >= pageHeight - 40;

    if (atBottom) {
        currentSection = "contact";
    } else {
        sections.forEach((section) => {
            if (window.scrollY >= section.offsetTop - 180) {
                const rawId = section.getAttribute("id");
                currentSection = navSectionMap[rawId] || rawId;
            }
        });
    }

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
};

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

/* Theme switcher */
const applyTheme = (isLight) => {
    document.body.classList.toggle("light-theme", isLight);
    if (!themeToggle) return;

    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? (currentLang === "id" ? "Ubah ke tema gelap" : "Switch to dark theme") : (currentLang === "id" ? "Ubah ke tema terang" : "Switch to light theme"));

    const icon = themeToggle.querySelector("i");
    if (icon) {
        icon.classList.toggle("bx-sun", !isLight);
        icon.classList.toggle("bx-moon", isLight);
    }
};

try {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light") applyTheme(true);
} catch {
    /* Ignore storage access errors */
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const nextIsLight = !document.body.classList.contains("light-theme");
        applyTheme(nextIsLight);
        try {
            localStorage.setItem("portfolio-theme", nextIsLight ? "light" : "dark");
        } catch {
            /* Ignore storage access errors */
        }
    });
}

/* Cursor glow */
if (cursorGlow) {
    document.addEventListener("mousemove", (event) => {
        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;
    });
}

/* Efek sparkle setiap klik */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.addEventListener("click", (event) => {
    if (prefersReducedMotion.matches || event.detail === 0) return;

    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "sparkle";

        sparkle.style.left = `${event.clientX}px`;
        sparkle.style.top = `${event.clientY}px`;
        sparkle.style.setProperty("--x", `${Math.random() * 120 - 60}px`);
        sparkle.style.setProperty("--y", `${Math.random() * 120 - 60}px`);

        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 700);
    }
});

/* Contact form handler */
if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = contactForm.querySelector("#contact-name")?.value.trim() || "";
        const email = contactForm.querySelector("#contact-email")?.value.trim() || "";
        const subject = contactForm.querySelector("#contact-subject")?.value.trim() || "";
        const message = contactForm.querySelector("#contact-message")?.value.trim() || "";
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formStatus.className = "form-status";
        formStatus.replaceChildren();

        if (!name || !email || !subject || !message) {
            formStatus.classList.add("error");
            formStatus.textContent = translations[currentLang].error_empty;
            return;
        }

        if (!emailPattern.test(email)) {
            formStatus.classList.add("error");
            formStatus.textContent = translations[currentLang].error_email;
            return;
        }

        const whatsappUrl = `https://wa.me/62895639440003?text=${encodeURIComponent(`Halo Abner, saya ${name} (${email}).\nSubjek: ${subject}\n\n${message}`)}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");

        formStatus.classList.add("success");
        const t = translations[currentLang];
        const messageNode = document.createTextNode(t.success_msg);
        const linkNode = document.createElement("a");
        linkNode.href = whatsappUrl;
        linkNode.target = "_blank";
        linkNode.rel = "noopener noreferrer";
        linkNode.textContent = t.success_link;
        formStatus.append(messageNode, linkNode, ".");

        contactForm.reset();
    });
}

/* Progressive reveal on scroll */
const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length && !prefersReducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");

    const revealVisibleOrPassed = () => {
        revealElements.forEach((el) => {
            if (el.classList.contains("revealed")) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.96) {
                el.classList.add("revealed");
            }
        });
    };

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
                    entry.target.classList.add("revealed");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.05, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    revealVisibleOrPassed();
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
} else {
    revealElements.forEach((el) => el.classList.add("revealed"));
}
