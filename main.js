document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS (Animate on Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }

    // Header scroll background change
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Button click animation or behavior (placeholder)
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Journey started...');
        });
    }

    // Initialize Lenis Smooth Scroll
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis();

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 300);
        });

        gsap.ticker.lagSmoothing(0);
    } else {
        console.warn('Lenis library not loaded. Smooth scroll disabled.');
    }

    // GSAP Plugins Registration
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // GSAP Manifesto Letter-by-Letter Scroll Reveal Animation
        const revealText = document.querySelector('.reveal-text');
        if (revealText) {
            // Normalize whitespace
            const text = revealText.textContent.trim().replace(/\s+/g, ' ');
            const words = text.split(' ');

            // Wrap each word to prevent mid-word line breaks, then wrap letters inside
            revealText.innerHTML = words.map(word => {
                const letters = Array.from(word).map(char => `<span class="reveal-letter">${char}</span>`).join('');
                return `<span class="word-wrapper" style="display: inline-block; white-space: nowrap;">${letters}</span>`;
            }).join(' ');

            gsap.to(".reveal-letter", {
                opacity: 1,
                stagger: 0.02, // Slightly faster stagger since we have more elements
                scrollTrigger: {
                    trigger: ".manifesto",
                    start: "top 90%",
                    end: "center 50%", // Fully revealed when the center of the section hits the middle of the screen
                    scrub: 0.5,
                    markers: false
                }
            });
        }

        // Hero Background Zoom Effect
        gsap.to(".hero-bg", {
            scale: 1.2,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Sliced Scroll Reveal (Obras Section) - Enhanced with Zoom & Reveal
        let mm = gsap.matchMedia();

        mm.add("(min-width: 769px)", () => {
            const worksTl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".sliced-scroll-wrapper",
                    start: "top top",
                    end: "+=50%",
                    scrub: 1,
                    pin: true,
                    anticipatePin: 1
                }
            });

            worksTl.to(".slice-overlay", {
                scale: 20,
                opacity: 0,
                duration: 1,
                ease: "power2.in",
                force3D: true
            }, 0.5)
                .fromTo("#showcase",
                    { scale: 1.1, opacity: 0, pointerEvents: 'none' },
                    { scale: 1, opacity: 1, pointerEvents: 'auto', duration: 1, ease: "power2.out" },
                    0.8);
        });

        mm.add("(max-width: 768px)", () => {
            // Ensure elements are visible and in correct state for static view
            gsap.set(".slice-overlay", { clearProps: "all" });
            gsap.set("#showcase", { clearProps: "all", opacity: 1, pointerEvents: "auto", scale: 1 });

            // Smooth parallax for showcase images on mobile
            gsap.utils.toArray(".showcase_image_container").forEach((container) => {
                const img = container.querySelector(".showcase-img");

                // Set initial scale to ensure no gaps during movement
                gsap.set(img, { scale: 1.2 });

                gsap.to(img, {
                    yPercent: 15, // Move image 15% downwards
                    ease: "none",
                    scrollTrigger: {
                        trigger: container,
                        start: "top bottom", // Start when container enters screen
                        end: "bottom top",    // End when container leaves screen
                        scrub: true           // Tie movement to scroll speed
                    }
                });
            });
        });

        // Experience Section Parallax
        gsap.to(".experience-bg", {
            yPercent: 20, // Background moves slower than section
            ease: "none",
            scrollTrigger: {
                trigger: ".experience",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(".experience-text-wrapper", {
            y: -100, // Text moves upwards relative to scroll
            ease: "none",
            scrollTrigger: {
                trigger: ".experience",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // Values Section - Shared Logic & Split Text
        const valueItems = gsap.utils.toArray(".value-item");
        valueItems.forEach((item) => {
            const title = item.querySelector(".value-title");
            const titleText = title.textContent;
            title.innerHTML = titleText.split('').map(char => `<span class="value-char">${char}</span>`).join('');
            gsap.set(title.querySelectorAll('.value-char'), { opacity: 0.1 });
        });

        // Values Section - Desktop (Horizontal)
        mm.add("(min-width: 769px)", () => {
            const valuesContainer = document.querySelector(".values-container");

            const horizontalTween = gsap.to(valuesContainer, {
                x: () => -(valuesContainer.scrollWidth - window.innerWidth + 80),
                ease: "none",
                scrollTrigger: {
                    trigger: ".values-horizontal",
                    pin: true,
                    scrub: 1,
                    snap: 1 / (valueItems.length - 1),
                    start: "center center",
                    end: () => `+=${valuesContainer.scrollWidth}`
                }
            });

            valueItems.forEach((item) => {
                const chars = item.querySelectorAll('.value-char');
                const desc = item.querySelector(".value-description");

                gsap.to(chars, {
                    opacity: 1,
                    stagger: 0.05,
                    ease: "none",
                    scrollTrigger: {
                        trigger: item,
                        start: "left center",
                        end: "center center",
                        containerAnimation: horizontalTween,
                        scrub: true
                    }
                });

                gsap.from(desc, {
                    opacity: 0,
                    y: 20,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: item,
                        start: "left center",
                        containerAnimation: horizontalTween,
                        toggleActions: "play none none reverse"
                    }
                });
            });
        });

        // Values Section - Mobile (Vertical)
        mm.add("(max-width: 768px)", () => {
            valueItems.forEach((item) => {
                const chars = item.querySelectorAll('.value-char');
                const desc = item.querySelector(".value-description");

                gsap.to(chars, {
                    opacity: 1,
                    stagger: 0.05,
                    ease: "none",
                    scrollTrigger: {
                        trigger: item,
                        start: "top 80%",
                        end: "top 40%",
                        scrub: true
                    }
                });

                gsap.from(desc, {
                    opacity: 0,
                    y: 20,
                    scrollTrigger: {
                        trigger: item,
                        start: "top 70%",
                        toggleActions: "play none none reverse"
                    }
                });
            });
        });

        // Founder Section Animations - Scrubbed with Scroll
        gsap.fromTo(".founder-img",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: ".founder",
                    start: "top 90%",
                    end: "bottom 80%",
                    scrub: 1
                }
            }
        );

        gsap.fromTo(".founder-text-column",
            { opacity: 0, x: 100 },
            {
                opacity: 1,
                x: 0,
                scrollTrigger: {
                    trigger: ".founder",
                    start: "top 80%",
                    end: "center 50%",
                    scrub: 1
                }
            }
        );

        // Equipe Section - Horizontal Scroll and Parallax
        mm.add("(min-width: 769px)", () => {
            const equipeContainer = document.querySelector(".equipe-horizontal");
            const equipeWrapper = document.querySelector(".equipe-wrapper");

            if (equipeContainer && equipeWrapper) {
                const getScrollAmount = () => equipeWrapper.scrollWidth - equipeContainer.offsetWidth;

                const equipeScrollTween = gsap.to(equipeWrapper, {
                    x: () => -getScrollAmount(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".equipe-horizontal",
                        pin: true,
                        scrub: 1,
                        start: "center center",
                        end: () => `+=${getScrollAmount()}`,
                        invalidateOnRefresh: true
                    }
                });

                // Desktop horizontal parallax tied to container horizontal scroll
                gsap.utils.toArray(".equipe-card img").forEach((img) => {
                    gsap.fromTo(img,
                        { xPercent: -10 },
                        {
                            xPercent: 10,
                            ease: "none",
                            scrollTrigger: {
                                trigger: img.closest(".equipe-item"),
                                start: "left right",
                                end: "right left",
                                containerAnimation: equipeScrollTween,
                                scrub: true
                            }
                        }
                    );
                });
            }
        });

        // Equipe Section - Mobile Horizontal Parallax (Vertical Scroll)
        mm.add("(max-width: 768px)", () => {
            gsap.utils.toArray(".equipe-card img").forEach((img) => {
                gsap.fromTo(img,
                    { xPercent: -10 },
                    {
                        xPercent: 10,
                        ease: "none",
                        scrollTrigger: {
                            trigger: img.closest(".equipe-card"),
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true
                        }
                    }
                );
            });
        });
    }


    // Mobile Menu Toggle Logic
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            // Prevent scrolling when menu is open
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Liquid Background Effect
    const initLiquidBg = (containerId, lineColorRGB = { r: 0.812, g: 0.714, b: 0.596 }, bgColorRGB = { r: 0.984, g: 0.984, b: 0.984 }) => {
        const container = document.getElementById(containerId);
        if (!container || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio for performance
        renderer.setSize(container.offsetWidth, container.offsetHeight);
        container.appendChild(renderer.domElement);

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uResolution: { value: new THREE.Vector2(container.offsetWidth, container.offsetHeight) },
                uLineColor: { value: new THREE.Color(lineColorRGB.r, lineColorRGB.g, lineColorRGB.b) },
                uBgColor: { value: new THREE.Color(bgColorRGB.r, bgColorRGB.g, bgColorRGB.b) }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float uTime;
                uniform vec2 uResolution;
                uniform vec3 uLineColor;
                uniform vec3 uBgColor;
                varying vec2 vUv;

                // Precision-friendly noise functions
                vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
                vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

                float snoise(vec2 v) {
                    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                    vec2 i  = floor(v + dot(v, C.yy) );
                    vec2 x0 = v -   i + dot(i, C.xx);
                    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                    vec4 x12 = x0.xyxy + C.xxzz;
                    x12.xy -= i1;
                    i = mod289(i);
                    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
                    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                    m = m*m ; m = m*m ;
                    vec3 x = 2.0 * fract(p * C.www) - 1.0;
                    vec3 h = abs(x) - 0.5;
                    vec3 ox = floor(x + 0.5);
                    vec3 a0 = x - ox;
                    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                    vec3 g;
                    g.x  = a0.x  * x0.x  + h.x  * x0.y;
                    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                    return 130.0 * dot(m, g);
                }

                void main() {
                    vec2 uv = vUv;
                    float aspect = uResolution.x / uResolution.y;
                    uv.x *= aspect;

                    // Layered noise for liquid movement
                    float n = snoise(uv * 0.24 + uTime * 0.05);
                    n += 0.5 * snoise(uv * 0.5 - uTime * 0.03);
                    n += 0.25 * snoise(uv * 1.0 + uTime * 0.02);

                    // Topographic isolines
                    float density = 12.0;
                    float topo = fract(n * density);
                    
                    // Create sharp lines with smooth edges
                    float edge = smoothstep(0.48, 0.5, topo) - smoothstep(0.5, 0.52, topo);
                    
                    vec3 color = mix(uBgColor, uLineColor, edge * 0.35);

                    gl_FragColor = vec4(color, 1.0);
                }
            `
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        const animate = (time) => {
            material.uniforms.uTime.value = time * 0.001;
            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', () => {
            const width = container.offsetWidth;
            const height = container.offsetHeight;
            renderer.setSize(width, height);
            material.uniforms.uResolution.value.set(width, height);
        });

        requestAnimationFrame(animate);
    };

    initLiquidBg('manifesto-canvas'); // Default colors
    initLiquidBg('founder-canvas', { r: 0.929, g: 0.929, b: 0.929 }, { r: 1, g: 1, b: 1 }); // Lines #EDEDED, BG #FFFFFF

    // Testimonials Navigation Logic
    const testimonialsInner = document.querySelector('.testimonials-inner');
    const track = document.querySelector('.testimonials-track');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');

    if (track && prevBtn && nextBtn) {
        const originalCards = Array.from(document.querySelectorAll('.testimonial-card'));
        const stepHeight = 430;
        let isAnimating = false;

        // Limpar clones anteriores se houver (importante para hot-reloading/resize)
        const existingClones = track.querySelectorAll('.testimonial-card.clone');
        existingClones.forEach(c => c.remove());

        // Inserir clones para loop infinito
        const firstPair = originalCards.slice(0, 2).map(c => {
            const clone = c.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });
        const lastPair = originalCards.slice(-2).map(c => {
            const clone = c.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });

        lastPair.forEach(c => track.prepend(c));
        firstPair.forEach(c => track.append(c));

        const allCards = track.querySelectorAll('.testimonial-card');
        let currentStep = 1; // 1 é o par/card original

        const getLayout = () => window.innerWidth <= 768 ? 'mobile' : 'desktop';

        const setPosition = () => {
            const layout = getLayout();
            const isMobile = layout === 'mobile';

            gsap.set(allCards, { clearProps: "all" });
            gsap.set(track, { clearProps: "all" });

            if (isMobile) {
                // No mobile, currentStep 1 = primeiro original (index 2 do track de 8)
                gsap.set(track, { x: `-${currentStep * 100}%` });
            } else {
                // Desktop: 2 por vez, vertical
                gsap.set(allCards, {
                    y: (i) => (i % 2 === 0 ? -30 : 0) - (currentStep * stepHeight)
                });
            }
        };

        const updateSlider = (direction) => {
            if (isAnimating) return;
            isAnimating = true;

            const layout = getLayout();
            const isMobile = layout === 'mobile';

            if (direction === 'next') currentStep++;
            else currentStep--;

            if (isMobile) {
                const totalMobileSteps = 4; // 4 cards originais

                gsap.to(track, {
                    x: `-${currentStep * 100}%`,
                    duration: 0.8,
                    ease: "power3.inOut",
                    onComplete: () => {
                        if (currentStep > totalMobileSteps) {
                            currentStep = 1;
                            gsap.set(track, { x: `-${currentStep * 100}%` });
                        } else if (currentStep < 1) {
                            currentStep = totalMobileSteps;
                            gsap.set(track, { x: `-${currentStep * 100}%` });
                        }
                        isAnimating = false;
                    }
                });
            } else {
                const totalDesktopSteps = 2; // 2 pares originais

                gsap.to(allCards, {
                    y: (i) => (i % 2 === 0 ? -30 : 0) - (currentStep * stepHeight),
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.inOut",
                    onComplete: () => {
                        if (currentStep >= 3) {
                            currentStep = 1;
                        } else if (currentStep <= 0) {
                            currentStep = 2;
                        }
                        gsap.set(allCards, {
                            y: (i) => (i % 2 === 0 ? -30 : 0) - (currentStep * stepHeight)
                        });
                        isAnimating = false;
                    }
                });
            }
        };

        setPosition();
        nextBtn.addEventListener('click', () => updateSlider('next'));
        prevBtn.addEventListener('click', () => updateSlider('prev'));

        // Ajustar no resize para evitar quebras
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                currentStep = 1;
                setPosition();
            }, 250);
        });
    }
});
