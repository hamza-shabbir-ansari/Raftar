document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navPill = document.querySelector('.nav-pill');
    const toggleIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navPill.classList.toggle('nav-active');

        // Toggle icon between list and x
        if (navPill.classList.contains('nav-active')) {
            toggleIcon.classList.remove('ph-list');
            toggleIcon.classList.add('ph-x');
        } else {
            toggleIcon.classList.remove('ph-x');
            toggleIcon.classList.add('ph-list');
        }
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Split Text Logic
    function createSplitText(container, text1, text2) {
        container.innerHTML = '';
        container.classList.add('split-text-container');

        const fullText1 = text2 ? text1 + ' ' : text1;
        const allChars = [];
        let index = 0;

        for (let i = 0; i < fullText1.length; i++) {
            const char = fullText1[i];
            allChars.push({ char: char === ' ' ? '\u00A0' : char, index: index++, isSpan: false });
        }

        for (let i = 0; i < text2.length; i++) {
            const char = text2[i];
            allChars.push({ char: char === ' ' ? '\u00A0' : char, index: index++, isSpan: true });
        }

        const maxMove = 50;
        const falloff = 0.3;

        allChars.forEach(item => {
            const wrapper = document.createElement('div');
            wrapper.className = 'split-char-wrapper';

            const topSpan = document.createElement('span');
            topSpan.className = `split-char-top color-dark`;
            topSpan.textContent = item.char;

            const bottomSpan = document.createElement('span');
            bottomSpan.className = `split-char-bottom color-dark`;

            const bottomInner = document.createElement('span');
            bottomInner.className = 'split-char-bottom-inner';
            bottomInner.textContent = item.char;

            bottomSpan.appendChild(bottomInner);
            wrapper.appendChild(topSpan);
            wrapper.appendChild(bottomSpan);

            wrapper.addEventListener('mouseenter', () => {
                const wrappers = container.querySelectorAll('.split-char-wrapper');
                wrappers.forEach((w, i) => {
                    const distance = Math.abs(i - item.index);
                    const offset = Math.max(0, maxMove * (1 - distance * falloff));

                    const tSpan = w.querySelector('.split-char-top');
                    const bSpan = w.querySelector('.split-char-bottom');

                    gsap.to(tSpan, { y: `-${offset}%`, duration: 0.3, ease: "power2.inOut", overwrite: "auto" });
                    gsap.to(bSpan, { y: `${offset}%`, duration: 0.3, ease: "power2.inOut", overwrite: "auto" });
                });
            });

            wrapper.addEventListener('mouseleave', () => {
                const wrappers = container.querySelectorAll('.split-char-wrapper');
                wrappers.forEach((w) => {
                    const tSpan = w.querySelector('.split-char-top');
                    const bSpan = w.querySelector('.split-char-bottom');

                    gsap.to(tSpan, { y: `0%`, duration: 0.3, ease: "power2.inOut", overwrite: "auto" });
                    gsap.to(bSpan, { y: `0%`, duration: 0.3, ease: "power2.inOut", overwrite: "auto" });
                });
            });

            container.appendChild(wrapper);
        });
    }

    // Simple GSAP entrance animations
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    // Navbar dropping down smoothly
    tl.from('.navbar', {
        y: -50,
        opacity: 0,
        duration: 0.8
    })

        // Hero title fading in and sliding up
        .from('.hero-title', {
            y: 30,
            opacity: 0,
            duration: 0.8
        }, "-=0.4")

        // Hero subtitle fading in
        .from('.hero-subtitle', {
            y: 20,
            opacity: 0,
            duration: 0.6
        }, "-=0.6")

        // 3 Stat cards AND CTA button animating from bottom to top together
        .from(['.stat-card', '.hero-cta'], {
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            clearProps: "all" // Fixes the bug where the button disappears or hover breaks after animation
        }, "-=0.4")

        // Initial Train image driving in from the right edge
        .from('#train-image', {
            x: window.innerWidth > 768 ? window.innerWidth : 120,
            opacity: window.innerWidth > 768 ? 1 : 0, // Fade on mobile for smoother effect
            duration: 1.2, // Slightly longer so it feels heavy and majestic
            ease: "power3.out",
            clearProps: "all"
        }, "-=0.8");

    // Interactive Train Slider Logic
    const trains = [
        {
            name: "Raftar",
            span: "Express",
            desc: "Next-generation high-speed railway system. Safe, reliable, and lightning fast.",
            speed: "350",
            engine: "MAGLEV",
            engineSmall: "V9",
            capacity: "850",
            image: "assets/images/train/1.png"
        },
        {
            name: "Thunder",
            span: "Bolt",
            desc: "Aero-dynamic perfection. Designed for cross-country seamless travel.",
            speed: "420",
            engine: "HYPER",
            engineSmall: "X1",
            capacity: "600",
            image: "assets/images/train/2.png"
        },
        {
            name: "Silver",
            span: "Line",
            desc: "Luxury redefined. Experience first-class comfort at astonishing speeds.",
            speed: "300",
            engine: "STEALTH",
            engineSmall: "M4",
            capacity: "450",
            image: "assets/images/train/3.png"
        },
        {
            name: "Neon",
            span: "Rider",
            desc: "The future of urban commute. Silent, eco-friendly, and ultra-efficient.",
            speed: "280",
            engine: "ECO",
            engineSmall: "ION",
            capacity: "1200",
            image: "assets/images/train/4.png"
        },
        {
            name: "Quantum",
            span: "Leap",
            desc: "Breaking the boundaries of modern transit. The pinnacle of human engineering.",
            speed: "500",
            engine: "FUSION",
            engineSmall: "Q7",
            capacity: "750",
            image: "assets/images/train/5.png"
        }
    ];

    let currentTrainIndex = 0;

    const trainName = document.getElementById('train-name');
    const trainDesc = document.getElementById('train-desc');
    const trainSpeed = document.getElementById('train-speed');
    const trainEngine = document.getElementById('train-engine');
    const trainCapacity = document.getElementById('train-capacity');
    const trainImage = document.getElementById('train-image');

    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const statCards = document.querySelectorAll('.stat-card');

    function updateTrain(index, direction) {
        const train = trains[index];
        const textElementsToAnimate = [trainName, trainDesc];

        // Disable buttons during animation to prevent glitches
        prevBtn.disabled = true;
        nextBtn.disabled = true;

        // Train drives fully off the screen to the right edge.
        // On mobile, we use a smaller distance and fade opacity to prevent viewport expansion (horizontal scrollbars).
        const isMobile = window.innerWidth <= 768;
        const driveX = isMobile ? 120 : window.innerWidth;
        const fadeOpacity = isMobile ? 0 : 1;

        // 1. Title and description fade out subtly
        gsap.to(textElementsToAnimate, {
            opacity: 0,
            x: direction === 'next' ? -20 : 20,
            duration: 0.3
        });

        // 2. Stat containers and CTA button drop down slightly and fade out
        gsap.to(['.stat-card', '.hero-cta'], {
            opacity: 0,
            y: 20,
            duration: 0.3,
            ease: "power2.in"
        });

        // 3. Train image drives COMPLETELY off-screen
        gsap.to(trainImage, {
            x: driveX, // Move right
            opacity: fadeOpacity, // Fade on mobile for smoother effect
            duration: 0.6,
            ease: "power2.in", // Accelerate out
            onComplete: () => {
                // Update all content
                trainName.innerHTML = `${train.name} <span>${train.span}</span>`;
                trainDesc.textContent = train.desc;
                trainSpeed.innerHTML = `${train.speed} <small>km/h</small>`;
                trainEngine.innerHTML = `${train.engine} <small>${train.engineSmall}</small>`;
                trainCapacity.innerHTML = `${train.capacity} <small>PASSENGERS</small>`;
                trainImage.src = train.image;

                // Animate Title and description back in
                gsap.fromTo(textElementsToAnimate,
                    { opacity: 0, x: direction === 'next' ? 20 : -20 },
                    { opacity: 1, x: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" }
                );

                // Animate Stat Cards and CTA smoothly from Bottom to Top together
                gsap.fromTo(['.stat-card', '.hero-cta'],
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        stagger: 0.1,
                        ease: "power2.out",
                        clearProps: "all", // Crucial: removes inline styles so CSS hover works perfectly
                        force3D: true // Hardware acceleration for ultra smooth blur
                    }
                );

                // Animate new train driving in from the right
                gsap.fromTo(trainImage,
                    { x: driveX, opacity: fadeOpacity },
                    {
                        x: 0,
                        opacity: 1, // Solid image
                        duration: 0.7,
                        ease: "power3.out", // Decelerate as it stops
                        onComplete: () => {
                            prevBtn.disabled = false;
                            nextBtn.disabled = false;
                        }
                    }
                );
            }
        });
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentTrainIndex = (currentTrainIndex - 1 + trains.length) % trains.length;
            updateTrain(currentTrainIndex, 'prev');
        });

        nextBtn.addEventListener('click', () => {
            currentTrainIndex = (currentTrainIndex + 1) % trains.length;
            updateTrain(currentTrainIndex, 'next');
        });
    }

    // Initialize Split Text Section
    const berlixTitle = document.getElementById('berlix-title');
    if (berlixTitle) {
        createSplitText(berlixTitle, "RAFTAR", "");
    }

    const aboutTitle = document.getElementById('about-title');
    if (aboutTitle) {
        createSplitText(aboutTitle, "ABOUT US", "");
    }

    const testimonialsTitle = document.getElementById('testimonials-title');
    if (testimonialsTitle) {
        createSplitText(testimonialsTitle, "CLIENTS SAY", "");
    }

    // =========================================
    // Flip Links Logic
    // =========================================
    const flipLinks = document.querySelectorAll('.flip-link');
    flipLinks.forEach(link => {
        const text = link.textContent.trim();
        link.innerHTML = '';

        // Top text container
        const topDiv = document.createElement('div');
        topDiv.className = 'flip-text-top';

        // Bottom text container
        const bottomDiv = document.createElement('div');
        bottomDiv.className = 'flip-text-bottom';

        text.split('').forEach((letter, i) => {
            const topSpan = document.createElement('span');
            topSpan.textContent = letter === ' ' ? '\u00A0' : letter;
            topSpan.style.transitionDelay = `${i * 25}ms`;
            topDiv.appendChild(topSpan);

            const bottomSpan = document.createElement('span');
            bottomSpan.textContent = letter === ' ' ? '\u00A0' : letter;
            bottomSpan.style.transitionDelay = `${i * 25}ms`;
            bottomDiv.appendChild(bottomSpan);
        });

        link.appendChild(topDiv);
        link.appendChild(bottomDiv);
    });

    // =========================================
    // Circular Testimonials Logic
    // =========================================
    const testData = [
        {
            quote: "The sub-second ticket booking ledger and one-click instant cancellation protocols are absolute game-changers. I managed to reserve my premium Maglev seat in under 200 milliseconds!",
            name: "Sarah Jenkins",
            designation: "Lead Systems Architect",
            src: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?q=80&w=1368&auto=format&fit=crop"
        },
        {
            quote: "As an executive, travel precision is absolutely crucial. Raftar's real-time scheduling telemetry and active routing AI calculate my arrival times down to the exact millisecond. Simply outstanding.",
            name: "Michael Chen",
            designation: "Managing Director, Vertex Group",
            src: "https://images.unsplash.com/photo-1628749528992-f5702133b686?q=80&w=1368&auto=format&fit=crop"
        },
        {
            quote: "The glowing interactive booking portal is pure science-fiction, and managing cancellations is frictionless. The actual onboard high-speed luxury feels exactly like a private executive supersonic jet.",
            name: "Elena Rodriguez",
            designation: "Chief Product Critic",
            src: "https://images.unsplash.com/photo-1524267213992-b76e8577d046?q=80&w=1368&auto=format&fit=crop"
        }
    ];

    const testImagesContainer = document.getElementById('test-images');
    const testTextWrapper = document.getElementById('test-text-wrapper');
    const tPrevBtn = document.getElementById('test-prev');
    const tNextBtn = document.getElementById('test-next');

    if (testImagesContainer && testTextWrapper) {
        let currentTestIndex = 0;
        let testAutoplay;
        const testLen = testData.length;

        // Initialize Images
        testData.forEach((t, i) => {
            const img = document.createElement('img');
            img.src = t.src;
            img.alt = t.name;
            img.className = 'test-img-item';
            img.dataset.index = i;
            // Initially hide them
            img.style.opacity = 0;
            testImagesContainer.appendChild(img);
        });

        const testImages = document.querySelectorAll('.test-img-item');

        function calculateGap(width) {
            const minWidth = 1024;
            const maxWidth = 1456;
            const minGap = 60;
            const maxGap = 86;
            if (width <= minWidth) return minGap;
            if (width >= maxWidth) return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
            return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
        }

        function updateTestimonials(index) {
            const containerWidth = testImagesContainer.offsetWidth;
            const gap = calculateGap(containerWidth);
            const maxStickUp = gap * 0.8;

            // 1. Update Images 3D layout
            testImages.forEach((img, i) => {
                const isActive = i === index;
                const isLeft = (index - 1 + testLen) % testLen === i;
                const isRight = (index + 1) % testLen === i;

                let transformStr, zIndex, opacity;

                if (isActive) {
                    transformStr = `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`;
                    zIndex = 3; opacity = 1;
                } else if (isLeft) {
                    transformStr = `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`;
                    zIndex = 2; opacity = 1;
                } else if (isRight) {
                    transformStr = `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`;
                    zIndex = 2; opacity = 1;
                } else {
                    transformStr = `translateX(0px) translateY(-${maxStickUp}px) scale(0.7) rotateY(0deg)`;
                    zIndex = 1; opacity = 0;
                }

                gsap.to(img, {
                    transform: transformStr,
                    zIndex: zIndex,
                    opacity: opacity,
                    duration: 0.8,
                    ease: "power2.inOut",
                    overwrite: "auto"
                });
            });

            // 2. Update Text content with stagger animation
            const data = testData[index];

            // Fade out old text wrapper
            gsap.to(testTextWrapper, {
                y: -20, opacity: 0, duration: 0.3, onComplete: () => {
                    const words = data.quote.split(" ");
                    const quoteHTML = words.map((w) =>
                        `<span class="test-word" style="display:inline-block; opacity:0; filter:blur(10px); transform:translateY(5px)">${w}&nbsp;</span>`
                    ).join('');

                    testTextWrapper.innerHTML = `
                        <h3 style="font-size: 1.75rem; font-weight: 800; margin-bottom: 0.25rem; color: var(--text-dark);">${data.name}</h3>
                        <p style="font-size: 1rem; color: var(--primary); font-weight: 600; margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 1px;">${data.designation}</p>
                        <p style="font-size: 1.25rem; line-height: 1.75; color: rgba(0,0,0,0.8);">${quoteHTML}</p>
                    `;

                    // Bring wrapper back instantly
                    gsap.set(testTextWrapper, { y: 0, opacity: 1 });

                    // Animate words in
                    gsap.to('.test-word', {
                        opacity: 1, filter: "blur(0px)", y: 0,
                        duration: 0.4, stagger: 0.03, ease: "power2.out"
                    });
                }
            });
        }

        // Initialize first state
        updateTestimonials(currentTestIndex);

        // Autoplay logic
        function startAutoplay() {
            stopAutoplay();
            testAutoplay = setInterval(() => {
                currentTestIndex = (currentTestIndex + 1) % testLen;
                updateTestimonials(currentTestIndex);
            }, 5000);
        }

        function stopAutoplay() {
            if (testAutoplay) clearInterval(testAutoplay);
        }

        startAutoplay();

        tPrevBtn.addEventListener('click', () => {
            currentTestIndex = (currentTestIndex - 1 + testLen) % testLen;
            updateTestimonials(currentTestIndex);
            startAutoplay(); // reset timer
        });

        tNextBtn.addEventListener('click', () => {
            currentTestIndex = (currentTestIndex + 1) % testLen;
            updateTestimonials(currentTestIndex);
            startAutoplay(); // reset timer
        });

        window.addEventListener('resize', () => {
            updateTestimonials(currentTestIndex);
        });
    }

    // Custom Dropdown Logic (Train Timings Page)
    const customDropdowns = document.querySelectorAll('.custom-dropdown');

    if (customDropdowns.length > 0) {
        customDropdowns.forEach(dropdown => {
            const selected = dropdown.querySelector('.dropdown-selected');
            const optionsContainer = dropdown.querySelector('.dropdown-options');
            const options = dropdown.querySelectorAll('.dropdown-item');

            // Toggle dropdown
            dropdown.addEventListener('click', (e) => {
                e.stopPropagation();
                // Close other open dropdowns first
                customDropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        otherDropdown.classList.remove('active');
                    }
                });
                dropdown.classList.toggle('active');
            });

            // Select an option
            options.forEach(option => {
                option.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // Update text but keep the caret icon
                    const originalText = option.textContent.trim();
                    selected.innerHTML = `${originalText} <i class="ph ph-caret-down"></i>`;
                    dropdown.setAttribute('data-value', originalText);
                    dropdown.classList.remove('active');
                });
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', () => {
            customDropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        });
    }

    // Train Timing Search Logic
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        const fromDropdown = document.getElementById('from-dropdown');
        const toDropdown = document.getElementById('to-dropdown');
        const depDateInput = document.getElementById('dep-date');
        const resultsWrapper = document.querySelector('.train-cards-wrapper');
        const resultsSubtitle = document.querySelector('.results-subtitle');

        const trainSchedules = [
            {
                name: "Raftar Express",
                no: "RX-402",
                fromCode: "KHI",
                toCode: "LHE",
                depTime: "08:00 AM",
                arrTime: "08:30 PM",
                duration: "12h 30m",
                price: "Rs. 8,500"
            },
            {
                name: "Green Line",
                no: "GL-005",
                fromCode: "KHI",
                toCode: "LHE",
                depTime: "10:15 AM",
                arrTime: "11:15 PM",
                duration: "13h 00m",
                price: "Rs. 7,200"
            },
            {
                name: "Tezgam",
                no: "TG-007",
                fromCode: "KHI",
                toCode: "LHE",
                depTime: "06:30 PM",
                arrTime: "09:00 AM",
                nextDay: true,
                duration: "14h 30m",
                price: "Rs. 6,500"
            },
            // Lahore to Islamabad
            {
                name: "Raftar Express",
                no: "RX-501",
                fromCode: "LHE",
                toCode: "ISB",
                depTime: "07:00 AM",
                arrTime: "11:15 AM",
                duration: "4h 15m",
                price: "Rs. 3,500"
            },
            {
                name: "Margalla Express",
                no: "ME-012",
                fromCode: "LHE",
                toCode: "ISB",
                depTime: "03:30 PM",
                arrTime: "08:15 PM",
                duration: "4h 45m",
                price: "Rs. 2,800"
            },
            // Islamabad to Peshawar
            {
                name: "Khyber Mail",
                no: "KM-099",
                fromCode: "ISB",
                toCode: "PEW",
                depTime: "09:00 AM",
                arrTime: "12:15 PM",
                duration: "3h 15m",
                price: "Rs. 1,500"
            },
            // Peshawar to Karachi
            {
                name: "Awam Express",
                no: "AE-014",
                fromCode: "PEW",
                toCode: "KHI",
                depTime: "08:30 AM",
                arrTime: "12:45 PM",
                nextDay: true,
                duration: "28h 15m",
                price: "Rs. 9,800"
            }
        ];

        // Format Date (YYYY-MM-DD to DD Month, YYYY)
        function formatDate(dateStr) {
            if (!dateStr) return "";
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const parts = dateStr.split('-');
            if (parts.length !== 3) return dateStr;
            const day = parseInt(parts[2], 10);
            const month = months[parseInt(parts[1], 10) - 1];
            const year = parts[0];
            return `${day} ${month}, ${year}`;
        }

        // Extract airport/city code (e.g. "Karachi (KHI)" -> "KHI")
        function getCode(fullStr) {
            const match = fullStr.match(/\(([^)]+)\)/);
            return match ? match[1] : fullStr;
        }

        // Extract city name (e.g. "Karachi (KHI)" -> "Karachi")
        function getCityName(fullStr) {
            return fullStr.split(' ')[0];
        }

        searchBtn.addEventListener('click', () => {
            const fromVal = fromDropdown.getAttribute('data-value') || "Karachi (KHI)";
            const toVal = toDropdown.getAttribute('data-value') || "Lahore (LHE)";
            const fromCode = getCode(fromVal);
            const toCode = getCode(toVal);
            const fromCity = getCityName(fromVal);
            const toCity = getCityName(toVal);
            const rawDate = depDateInput.value;
            const formattedDate = formatDate(rawDate);

            // Filter
            const matches = trainSchedules.filter(t => t.fromCode === fromCode && t.toCode === toCode);

            // Fade out current results
            gsap.to(resultsWrapper, {
                opacity: 0,
                y: 20,
                duration: 0.3,
                onComplete: () => {
                    // Update header text
                    resultsSubtitle.textContent = `Found ${matches.length} train${matches.length === 1 ? '' : 's'} running between ${fromCity} and ${toCity} on ${formattedDate}`;

                    // Update HTML content
                    if (matches.length === 0) {
                        resultsWrapper.innerHTML = `
                            <div class="train-card" style="justify-content: center; text-align: center; padding: 50px 30px; background: rgba(255,255,255,0.4); border: 1px dashed rgba(12, 186, 177, 0.3); border-radius: 16px;">
                                <div style="display: flex; flex-direction: column; align-items: center; gap: 15px;">
                                    <i class="ph ph-warning-circle" style="font-size: 3.5rem; color: var(--primary);"></i>
                                    <h3 style="font-size: 1.5rem; color: var(--text-dark); margin: 0; font-weight: 800;">No Trains Available</h3>
                                    <p style="color: var(--text-muted); font-size: 1rem; max-width: 400px; margin: 0; font-weight: 500; line-height: 1.6;">There are currently no trains scheduled for this route on your selected date. Please try another date or location combination.</p>
                                </div>
                            </div>
                        `;
                    } else {
                        resultsWrapper.innerHTML = matches.map(t => `
                            <div class="train-card" style="opacity: 0; transform: translateY(20px);">
                                <div class="train-info">
                                    <h3>${t.name} <span class="train-no">#${t.no}</span></h3>
                                    <p class="train-route">${fromCity} to ${toCity}</p>
                                </div>
                                <div class="train-times">
                                    <div class="time-block">
                                        <span class="time">${t.depTime}</span>
                                        <span class="station">${fromCode}</span>
                                    </div>
                                    <div class="time-duration">
                                        <i class="ph ph-train"></i>
                                        <span class="duration-text">${t.duration}</span>
                                        <div class="line"></div>
                                    </div>
                                    <div class="time-block">
                                        <span class="time">${t.arrTime} ${t.nextDay ? '<small>(Next Day)</small>' : ''}</span>
                                        <span class="station">${toCode}</span>
                                    </div>
                                </div>
                                <div class="train-price">
                                    <span class="price-label">Starting from</span>
                                    <span class="price">${t.price}</span>
                                    <button class="book-sm-btn">Book</button>
                                </div>
                            </div>
                        `).join('');
                    }

                    // Fade in new elements with GSAP stagger
                    const newCards = resultsWrapper.querySelectorAll('.train-card');
                    gsap.fromTo(newCards,
                        { opacity: 0, y: 25 },
                        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
                    );

                    gsap.to(resultsWrapper, {
                        opacity: 1,
                        y: 0,
                        duration: 0.2
                    });
                }
            });
        });
    }

    // Ticket Booking Wizard Logic
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        const wizardContainer = document.getElementById('booking-wizard-container');
        const successContainer = document.getElementById('booking-success-container');
        const newBookingBtn = document.getElementById('new-booking-btn');

        // Initialize Mock PNR Database in localStorage
        if (!localStorage.getItem('raftar_pnr_db')) {
            const initialDB = {
                "PNR-994820": {
                    pnr: "PNR-994820",
                    name: "Hamza Shabbir",
                    cnic: "42101-1234567-9",
                    from: "Karachi (KHI)",
                    to: "Lahore (LHE)",
                    class: "First AC (1AC)",
                    train: "Raftar Express (#RX-402)",
                    date: "20 May, 2026",
                    seat: "18C",
                    coach: "Coach A2",
                    fare: "Rs. 8,500",
                    status: "Confirmed"
                },
                "PNR-202688": {
                    pnr: "PNR-202688",
                    name: "Ali Khan",
                    cnic: "35202-9876543-1",
                    from: "Islamabad (ISB)",
                    to: "Karachi (KHI)",
                    class: "First AC (1AC)",
                    train: "Quantum Leap (#QL-808)",
                    date: "22 May, 2026",
                    seat: "05A",
                    coach: "Coach A1",
                    fare: "Rs. 8,500",
                    status: "Confirmed"
                },
                "PNR-112233": {
                    pnr: "PNR-112233",
                    name: "Sarah Ahmed",
                    cnic: "42201-5554443-2",
                    from: "Lahore (LHE)",
                    to: "Islamabad (ISB)",
                    class: "Sleeper Class",
                    train: "Thunder Bolt (#TB-909)",
                    date: "25 May, 2026",
                    seat: "12B",
                    coach: "Coach S4",
                    fare: "Rs. 3,000",
                    status: "Confirmed"
                }
            };
            localStorage.setItem('raftar_pnr_db', JSON.stringify(initialDB));
        }

        function getPNRDatabase() {
            return JSON.parse(localStorage.getItem('raftar_pnr_db')) || {};
        }

        function savePNRDatabase(db) {
            localStorage.setItem('raftar_pnr_db', JSON.stringify(db));
        }

        // Extract airport/city code (e.g. "Karachi (KHI)" -> "KHI")
        function getCode(fullStr) {
            const match = fullStr.match(/\(([^)]+)\)/);
            return match ? match[1] : fullStr;
        }

        // Extract city name (e.g. "Karachi (KHI)" -> "Karachi")
        function getCityName(fullStr) {
            return fullStr.split(' ')[0];
        }

        // Format Date (YYYY-MM-DD to DD Month, YYYY)
        function formatDate(dateStr) {
            if (!dateStr) return "";
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const parts = dateStr.split('-');
            if (parts.length !== 3) return dateStr;
            const day = parseInt(parts[2], 10);
            const month = months[parseInt(parts[1], 10) - 1];
            const year = parts[0];
            return `${day} ${month}, ${year}`;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const pName = document.getElementById('passenger-name').value;
            const pCnic = document.getElementById('passenger-cnic').value;
            const rawDate = document.getElementById('dep-date').value;

            const fromDropdown = document.getElementById('from-dropdown');
            const toDropdown = document.getElementById('to-dropdown');
            const classDropdown = document.getElementById('class-dropdown');
            const trainDropdown = document.getElementById('train-dropdown');

            const fromVal = fromDropdown.getAttribute('data-value') || "Karachi (KHI)";
            const toVal = toDropdown.getAttribute('data-value') || "Lahore (LHE)";
            const classVal = classDropdown.getAttribute('data-value') || "Business Class";
            const trainVal = trainDropdown ? (trainDropdown.getAttribute('data-value') || "Raftar Express") : "Raftar Express";

            const fromCode = getCode(fromVal);
            const toCode = getCode(toVal);
            const fromCity = getCityName(fromVal);
            const toCity = getCityName(toVal);
            const formattedDate = formatDate(rawDate);

            // Map Train names to Train numbers
            const trainNumbers = {
                "Raftar Express": "RX-402",
                "Thunder Bolt": "TB-909",
                "Silver Line": "SL-303",
                "Neon Rider": "NR-505",
                "Quantum Leap": "QL-808"
            };
            const trainNo = trainNumbers[trainVal] || "RX-402";

            // Generate Ticket Details
            const randomSeat = `${Math.floor(Math.random() * 28) + 1}${['A', 'B', 'C', 'D', 'E', 'F'][Math.floor(Math.random() * 6)]}`;
            let fare = "Rs. 8,500";
            if (classVal.includes("First AC")) {
                fare = "Rs. 8,500";
            } else if (classVal.includes("Second AC")) {
                fare = "Rs. 6,500";
            } else if (classVal.includes("Third AC")) {
                fare = "Rs. 4,500";
            } else if (classVal.includes("Sleeper")) {
                fare = "Rs. 3,000";
            } else if (classVal.includes("General")) {
                fare = "Rs. 1,500";
            }

            // Generate Random PNR Code
            const randomPNRCode = `PNR-${Math.floor(100000 + Math.random() * 900000)}`;

            // Save to Mock DB
            const pnrDB = getPNRDatabase();
            pnrDB[randomPNRCode] = {
                pnr: randomPNRCode,
                name: pName,
                cnic: pCnic,
                from: fromVal,
                to: toVal,
                class: classVal,
                train: `${trainVal} (#${trainNo})`,
                date: formattedDate,
                seat: randomSeat,
                coach: `Coach A${Math.floor(Math.random() * 3) + 1}`,
                fare: fare,
                status: "Confirmed"
            };
            savePNRDatabase(pnrDB);

            // Update receipt fields
            document.getElementById('ticket-name').textContent = pName;
            document.getElementById('ticket-cnic').textContent = pCnic;
            document.getElementById('ticket-train').textContent = `${trainVal} (#${trainNo}) / Seat ${randomSeat}`;
            document.getElementById('ticket-date').textContent = formattedDate;
            document.getElementById('ticket-from-code').textContent = fromCode;
            document.getElementById('ticket-to-code').textContent = toCode;
            document.getElementById('ticket-route-full').textContent = `${fromCity} to ${toCity}`;
            document.getElementById('ticket-class-badge').textContent = classVal.toUpperCase();
            document.getElementById('ticket-fare').textContent = fare;

            const ticketPnrLabel = document.getElementById('ticket-pnr-label');
            if (ticketPnrLabel) {
                ticketPnrLabel.textContent = randomPNRCode;
            }

            // Transition
            gsap.to(wizardContainer, {
                opacity: 0,
                y: -30,
                duration: 0.4,
                onComplete: () => {
                    wizardContainer.style.display = 'none';
                    successContainer.style.display = 'block';

                    gsap.fromTo(successContainer,
                        { opacity: 0, y: 30, scale: 0.95 },
                        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.2)" }
                    );
                }
            });
        });

        if (newBookingBtn) {
            newBookingBtn.addEventListener('click', () => {
                bookingForm.reset();

                // Reset dropdown fields visually
                const fromDropdown = document.getElementById('from-dropdown');
                const toDropdown = document.getElementById('to-dropdown');
                const classDropdown = document.getElementById('class-dropdown');
                const trainDropdown = document.getElementById('train-dropdown');

                fromDropdown.querySelector('.dropdown-selected').innerHTML = `Karachi (KHI) <i class="ph ph-caret-down"></i>`;
                fromDropdown.setAttribute('data-value', 'Karachi (KHI)');

                toDropdown.querySelector('.dropdown-selected').innerHTML = `Lahore (LHE) <i class="ph ph-caret-down"></i>`;
                toDropdown.setAttribute('data-value', 'Lahore (LHE)');

                classDropdown.querySelector('.dropdown-selected').innerHTML = `First AC (1AC) <i class="ph ph-caret-down"></i>`;
                classDropdown.setAttribute('data-value', 'First AC (1AC)');

                if (trainDropdown) {
                    trainDropdown.querySelector('.dropdown-selected').innerHTML = `Raftar Express <i class="ph ph-caret-down"></i>`;
                    trainDropdown.setAttribute('data-value', 'Raftar Express');
                }

                gsap.to(successContainer, {
                    opacity: 0,
                    y: 30,
                    duration: 0.4,
                    onComplete: () => {
                        successContainer.style.display = 'none';
                        wizardContainer.style.display = 'block';

                        gsap.fromTo(wizardContainer,
                            { opacity: 0, y: -30 },
                            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
                        );
                    }
                });
            });
        }

        // Download Ticket Button Handler (html2canvas capture)
        const downloadTicketBtn = document.getElementById('download-ticket-btn');
        if (downloadTicketBtn) {
            downloadTicketBtn.addEventListener('click', () => {
                const ticketCard = document.querySelector('.digital-ticket-card');
                if (ticketCard && typeof html2canvas !== 'undefined') {
                    // Dynamic button loading feedback
                    const originalText = downloadTicketBtn.innerHTML;
                    downloadTicketBtn.innerHTML = `<i class="ph ph-spinner-gap animate-spin"></i> Rendering...`;
                    downloadTicketBtn.style.pointerEvents = 'none';

                    html2canvas(ticketCard, {
                        backgroundColor: '#12151b',
                        scale: 2, // Ultra high-resolution double scale
                        useCORS: true,
                        allowTaint: true,
                        logging: false
                    }).then(canvas => {
                        const image = canvas.toDataURL("image/png");
                        const link = document.createElement('a');
                        link.download = 'Raftar_Boarding_Pass.png';
                        link.href = image;
                        link.click();

                        // Reset button
                        downloadTicketBtn.innerHTML = originalText;
                        downloadTicketBtn.style.pointerEvents = 'auto';
                    }).catch(err => {
                        console.error("html2canvas render error:", err);
                        alert("Rendering failed. Please try Print Ticket instead.");
                        downloadTicketBtn.innerHTML = originalText;
                        downloadTicketBtn.style.pointerEvents = 'auto';
                    });
                } else {
                    alert("Ticket element or download script not loaded yet.");
                }
            });
        }

        // Tab Switching Functionality
        const tabButtons = document.querySelectorAll('.booking-tab-btn');
        const bookWizard = document.getElementById('booking-wizard-container');
        const cancelWizard = document.getElementById('cancel-wizard-container');
        const pnrWizard = document.getElementById('pnr-wizard-container');
        const bookingSuccess = document.getElementById('booking-success-container');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');

                // 1. Reset all standard HTML forms to clear text inputs
                if (bookingForm) bookingForm.reset();
                if (cancelForm) cancelForm.reset();
                if (pnrForm) pnrForm.reset();

                // 2. Clear dynamic query result cards and hide them
                if (cancelResult) {
                    cancelResult.style.display = 'none';
                    cancelResult.innerHTML = '';
                }
                if (pnrResult) {
                    pnrResult.style.display = 'none';
                    pnrResult.innerHTML = '';
                }

                // 3. Reset booking dropdown fields visually to defaults
                const fromDropdown = document.getElementById('from-dropdown');
                const toDropdown = document.getElementById('to-dropdown');
                const classDropdown = document.getElementById('class-dropdown');
                const trainDropdown = document.getElementById('train-dropdown');

                if (fromDropdown) {
                    fromDropdown.querySelector('.dropdown-selected').innerHTML = `Karachi (KHI) <i class="ph ph-caret-down"></i>`;
                    fromDropdown.setAttribute('data-value', 'Karachi (KHI)');
                }
                if (toDropdown) {
                    toDropdown.querySelector('.dropdown-selected').innerHTML = `Lahore (LHE) <i class="ph ph-caret-down"></i>`;
                    toDropdown.setAttribute('data-value', 'Lahore (LHE)');
                }
                if (classDropdown) {
                    classDropdown.querySelector('.dropdown-selected').innerHTML = `First AC (1AC) <i class="ph ph-caret-down"></i>`;
                    classDropdown.setAttribute('data-value', 'First AC (1AC)');
                }
                if (trainDropdown) {
                    trainDropdown.querySelector('.dropdown-selected').innerHTML = `Raftar Express <i class="ph ph-caret-down"></i>`;
                    trainDropdown.setAttribute('data-value', 'Raftar Express');
                }

                // Update active tab visually
                tabButtons.forEach(t => t.classList.remove('active'));
                btn.classList.add('active');

                // Hide all panels
                const containers = [bookWizard, cancelWizard, pnrWizard, bookingSuccess];
                containers.forEach(container => {
                    if (container) container.style.display = 'none';
                });

                // Fade in target container
                let targetContainer;
                if (targetTab === 'book') targetContainer = bookWizard;
                else if (targetTab === 'cancel') targetContainer = cancelWizard;
                else if (targetTab === 'pnr') targetContainer = pnrWizard;

                if (targetContainer) {
                    targetContainer.style.display = 'block';
                    gsap.fromTo(targetContainer,
                        { opacity: 0, y: 15 },
                        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
                    );
                }
            });
        });

        // Cancellation Form Submit Handler
        const cancelForm = document.getElementById('cancel-form');
        const cancelResult = document.getElementById('cancel-result-container');

        if (cancelForm) {
            cancelForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const pnrVal = document.getElementById('cancel-pnr').value.trim().toUpperCase();
                const db = getPNRDatabase();

                if (db[pnrVal]) {
                    const ticket = db[pnrVal];

                    if (ticket.status === 'Cancelled') {
                        cancelResult.style.display = 'block';
                        cancelResult.innerHTML = `
                            <div style="text-align: center; color: #e12d2d; padding: 15px 0;">
                                <i class="ph ph-warning-circle" style="font-size: 3rem; margin-bottom: 10px; display: block;"></i>
                                <h4 style="font-size: 1.2rem; font-weight: 700; margin: 0;">Ticket Already Cancelled!</h4>
                                <p style="font-size: 0.95rem; color: var(--text-muted); margin-top: 5px;">PNR: <strong>${pnrVal}</strong> has already been cancelled. Refund has been completed.</p>
                            </div>
                        `;
                        return;
                    }

                    // Calculate Refund: Flat 15% cancellation fee
                    const baseFare = parseInt(ticket.fare.replace(/[^0-9]/g, ''), 10) || 8500;
                    const feeRate = 0.15;
                    const cancellationFee = baseFare * feeRate;
                    const refundAmount = baseFare - cancellationFee;

                    cancelResult.style.display = 'block';
                    cancelResult.innerHTML = `
                        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-dark); border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 10px; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <i class="ph ph-receipt" style="color: var(--primary);"></i> Reservation Found
                        </h3>
                        <div class="ticket-info-row"><span class="ticket-info-label">Passenger Name</span><span class="ticket-info-value">${ticket.name}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Train Name</span><span class="ticket-info-value">${ticket.train}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Route</span><span class="ticket-info-value">${ticket.from} to ${ticket.to}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Departure Date</span><span class="ticket-info-value">${ticket.date}</span></div>
                        <div class="ticket-info-row" style="border-top: 2px dashed rgba(0,0,0,0.05); margin-top: 10px; padding-top: 15px;"><span class="ticket-info-label">Total Ticket Paid</span><span class="ticket-info-value" style="color: var(--text-dark);">${ticket.fare}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Cancellation Fee (15%)</span><span class="ticket-info-value" style="color: #e12d2d;">- Rs. ${cancellationFee.toLocaleString()}</span></div>
                        <div class="ticket-info-row" style="border-top: 1px solid rgba(0,0,0,0.05); padding-top: 10px; margin-bottom: 15px;"><span class="ticket-info-label" style="font-size: 1rem; color: var(--text-dark);">Refundable Amount</span><span class="ticket-info-value" style="font-size: 1.15rem; color: var(--primary);">Rs. ${refundAmount.toLocaleString()}</span></div>
                        
                        <button id="confirm-cancel-btn" data-pnr="${pnrVal}" class="search-submit-btn" style="width: 100%; padding: 14px; border-radius: 12px; font-weight: 700; font-size: 1rem; display: flex; align-items: center; justify-content: center; gap: 8px; background: linear-gradient(135deg, #e12d2d 0%, #b21e1e 100%); color: #fff; border: none; cursor: pointer; box-shadow: 0 4px 15px rgba(225, 45, 45, 0.2);">
                            <i class="ph ph-check-square"></i> Confirm Cancellation & Refund
                        </button>
                    `;

                    // Confirm Cancellation
                    document.getElementById('confirm-cancel-btn').addEventListener('click', function () {
                        const pnrCode = this.getAttribute('data-pnr');
                        const currentDB = getPNRDatabase();
                        if (currentDB[pnrCode]) {
                            currentDB[pnrCode].status = 'Cancelled';
                            savePNRDatabase(currentDB);

                            cancelResult.innerHTML = `
                                <div style="text-align: center; color: var(--primary); padding: 15px 0;">
                                    <div style="background: rgba(12, 186, 177, 0.1); width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px;">
                                        <i class="ph-fill ph-check-circle" style="font-size: 2.2rem; color: var(--primary);"></i>
                                    </div>
                                    <h4 style="font-size: 1.25rem; font-weight: 800; margin: 0; color: var(--text-dark);">Cancellation Successful!</h4>
                                    <p style="font-size: 0.95rem; color: var(--text-muted); margin-top: 5px;">Your PNR <strong>${pnrCode}</strong> has been cancelled. Refund of Rs. ${refundAmount.toLocaleString()} has been credited back to your account.</p>
                                </div>
                            `;
                        }
                    });
                } else {
                    cancelResult.style.display = 'block';
                    cancelResult.innerHTML = `
                        <div style="text-align: center; color: #e12d2d; padding: 15px 0;">
                            <i class="ph ph-warning" style="font-size: 3rem; margin-bottom: 10px; display: block;"></i>
                            <h4 style="font-size: 1.2rem; font-weight: 700; margin: 0;">Invalid PNR Number!</h4>
                            <p style="font-size: 0.95rem; color: var(--text-muted); margin-top: 5px;">PNR "<strong>${pnrVal}</strong>" does not exist in our database. Please try a valid mock PNR like PNR-994820.</p>
                        </div>
                    `;
                }
            });
        }

        // PNR Status Form Submit Handler
        const pnrForm = document.getElementById('pnr-form');
        const pnrResult = document.getElementById('pnr-result-container');

        if (pnrForm) {
            pnrForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const pnrVal = document.getElementById('search-pnr').value.trim().toUpperCase();
                const db = getPNRDatabase();

                if (db[pnrVal]) {
                    const ticket = db[pnrVal];
                    const statusColor = ticket.status === 'Confirmed' ? 'var(--primary)' : '#e12d2d';
                    const statusBg = ticket.status === 'Confirmed' ? 'rgba(12, 186, 177, 0.1)' : 'rgba(225, 45, 45, 0.1)';

                    pnrResult.style.display = 'block';
                    pnrResult.innerHTML = `
                        <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--text-dark); border-bottom: 1px solid rgba(0,0,0,0.05); padding-bottom: 10px; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <i class="ph ph-info" style="color: var(--primary);"></i> PNR Search Details
                        </h3>
                        <div class="ticket-info-row"><span class="ticket-info-label">PNR Number</span><span class="ticket-info-value" style="color: var(--primary);">${ticket.pnr}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Passenger Name</span><span class="ticket-info-value">${ticket.name}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">CNIC Number</span><span class="ticket-info-value">${ticket.cnic}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Train / Coach / Seat</span><span class="ticket-info-value">${ticket.train} / ${ticket.coach} / Seat ${ticket.seat}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Route</span><span class="ticket-info-value">${ticket.from} to ${ticket.to}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Departure Date</span><span class="ticket-info-value">${ticket.date}</span></div>
                        <div class="ticket-info-row"><span class="ticket-info-label">Travel Class</span><span class="ticket-info-value">${ticket.class}</span></div>
                        <div class="ticket-info-row" style="margin-bottom: 5px;"><span class="ticket-info-label">Fare Paid</span><span class="ticket-info-value">${ticket.fare}</span></div>
                        
                        <div style="margin-top: 15px; padding: 12px; border-radius: 10px; background: ${statusBg}; display: flex; align-items: center; justify-content: center; gap: 8px; border: 1px solid ${statusColor}40;">
                            <span style="font-weight: 800; font-size: 0.95rem; color: ${statusColor}; text-transform: uppercase; letter-spacing: 1px;">
                                Status: ${ticket.status}
                            </span>
                        </div>
                    `;
                } else {
                    pnrResult.style.display = 'block';
                    pnrResult.innerHTML = `
                        <div style="text-align: center; color: #e12d2d; padding: 15px 0;">
                            <i class="ph ph-warning" style="font-size: 3rem; margin-bottom: 10px; display: block;"></i>
                            <h4 style="font-size: 1.2rem; font-weight: 700; margin: 0;">PNR Not Found!</h4>
                            <p style="font-size: 0.95rem; color: var(--text-muted); margin-top: 5px;">No record found for PNR "<strong>${pnrVal}</strong>". Please make sure it is entered correctly (E.g. PNR-994820).</p>
                        </div>
                    `;
                }
            });
        }
    }

    // =========================================
    // Footer Spotlight Mouse Follower
    // =========================================
    const footer = document.querySelector('.modern-footer');
    if (footer) {
        // Create the glow follower element dynamically
        const follower = document.createElement('div');
        follower.className = 'footer-glow-follower';
        footer.insertBefore(follower, footer.firstChild);

        // GSAP Tracking Event Listeners
        footer.addEventListener('mouseenter', () => {
            gsap.to(follower, { opacity: 1, duration: 0.3 });
        });
        footer.addEventListener('mouseleave', () => {
            gsap.to(follower, { opacity: 0, duration: 0.3 });
        });
        footer.addEventListener('mousemove', (e) => {
            const rect = footer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            gsap.to(follower, {
                left: x,
                top: y,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    }
});
