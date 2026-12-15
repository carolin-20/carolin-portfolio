/* =========================================================
   carolin prabu. — Main JavaScript
   Portfolio projects, case studies and animations
   ========================================================= */
// ---------------------------------------------------------
// 1. DOM HELPERS & GLOBAL SETTINGS
// ---------------------------------------------------------
const $ = (q, e = document) => e.querySelector(q);
const $$ = (q, e = document) => [...e.querySelectorAll(q)];
const B = document.body;
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------------------------------------------------------
// 2. PORTFOLIO PROJECTS
// EDIT YOUR PROJECT DETAILS HERE
// ---------------------------------------------------------
const P = [
    {
        id: 'pran',
        t: 'Pran Surgicals',
        c: 'Print &amp; Editorial',
        k: 3,
        image: 'assets/images/pran-cover.webp',
        year: '2025 - 2026',
        role: 'Graphic Design & Layout',
        credits: 'Design by Carolin Prabu',
        intro: 'A print design project for Pran Surgicals, bringing its products and information together in a clear and professional brochure and catalogue.',
        brief: 'The objective was to present product information in an organised, visually consistent and easy-to-navigate format.',
        direction: 'A clean editorial approach with structured layouts, clear typography and a professional visual language.',
        // DESIGN PROCESS IMAGES
        processImages: [
        // 'assets/images/pran/process/sketch.webp',
        // 'assets/images/pran/process/exploration.webp',
        // 'assets/images/pran/process/refinement.webp'
        ],
        // -----------------------------------------------------
        // FINAL OUTCOMES — CATEGORISED DELIVERABLES
        // Add your images inside the relevant category.
        // -----------------------------------------------------
        outcomeCategories: [
            // CATEGORY 01 — CATALOGUE & PRODUCT DESIGN
            {
                title: 'Digital Brochure',
                description: 'A 13-page digital brochure designed to introduce the company, its services, and its product range through a cohesive visual layout. The design combines clear information, thoughtful typography, and engaging visuals to create a professional brand presentation.',
                images: [
                    {
                        src: 'assets/images/pran/digibroc/db3.webp',
                        alt: 'Pran Surgicals product profile mockup'
                    },
                    {
                        src: 'assets/images/pran/digibroc/db2.webp',
                        alt: 'Pran Surgicals product profile mockup'
                    },
                    {
                        src: 'assets/images/pran/digibroc/db1.webp',
                        alt: 'Pran Surgicals product profile mockup'
                    },
                    {
                        src: 'assets/images/pran/digibroc/db4.webp',
                        alt: 'Pran Surgicals product profile mockup'
                    },
                    {
                        src: 'assets/images/pran/digibroc/db5.webp',
                        alt: 'Pran Surgicals product profile mockup'
                    },
                ]
            },
            // CATEGORY 02 — PRINT & PROMOTIONAL DESIGN
            {
                title: 'Product Profile',
                description: 'A 70+ page product profile designed to showcase the company s extensive product range, specifications, and key details. The layout focuses on clear information hierarchy, consistent formatting, and easy navigation while maintaining a cohesive visual identity throughout.',
                images: [
                    {
                        src: 'assets/images/pran/proprof/prop1.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                    {
                        src: 'assets/images/pran/proprof/prop2.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                    {
                        src: 'assets/images/pran/proprof/prop3.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                    {
                        src: 'assets/images/pran/proprof/prop4.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                    {
                        src: 'assets/images/pran/proprof/prop5.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                    {
                        src: 'assets/images/pran/proprof/prop6.webp',
                        alt: 'Pran Surgicals promotional pamphlet mockup'
                    },
                ]
            },
            // CATEGORY 03 — SOCIAL MEDIA DESIGN
            {
                title: 'Social Media Design',
                description: 'A collection of social media creatives designed to showcase products, communicate key information, and strengthen the brand digital presence. Each post uses engaging visuals, consistent typography, and cohesive brand elements to create a recognisable look across platforms.',
                images: [
                    {
                        src: 'assets/images/pran/socpost/1.webp',
                        alt: 'Pran Surgicals social media post 1'
                    },
                    {
                        src: 'assets/images/pran/socpost/2.webp',
                        alt: 'Pran Surgicals social media post 1'
                    },
                    {
                        src: 'assets/images/pran/socpost/3.webp',
                        alt: 'Pran Surgicals social media post 1'
                    },
                    {
                        src: 'assets/images/pran/socpost/4.webp',
                        alt: 'Pran Surgicals social media post 1'
                    },
                    {
                        src: 'assets/images/pran/socpost/5.webp',
                        alt: 'Pran Surgicals social media post 1'
                    },
                ]
            }
        ],
    },
    // ---------------------------------------------------------
    // ADD YOUR NEXT PROJECT HERE
    // ---------------------------------------------------------
    {
        id: 'vana',
        t: 'VANA',
        c: 'Botanical Skincare — Brand Identity',
        k: 2,
        image: 'assets/images/VANA/vana.webp',
        year: '2026',
        role: 'Brand strategy, visual identity, packaging & art direction',
        credits: 'Concept and design by Carolin Prabu',
        intro: 'A botanical skincare brand inspired by the quiet beauty of nature and the rituals of everyday care.',
        brief: 'VANA was imagined as a skincare brand that brings together botanical inspiration, thoughtful formulations and a calm visual language. The goal was to create an identity that feels natural, distinctive and considered.',
        direction: 'A warm beige foundation, botanical references and a balance of expressive and understated typography create a cohesive brand world.',
        processImages: [
            'assets/images/VANA/01-research.jpg',
            'assets/images/VANA/02-inspiration.jpg',
            'assets/images/VANA/03-moodboard.jpg',
            'assets/images/VANA/04-visual-exploration.jpg'
        ],
        outcomeCategories: [
            {
                title: '01 — Research & Inspiration',
                description: 'The starting point: research, references, visual inspiration and early ideas.',
                images: [
                    'assets/images/VANA/01-research.jpg',
                    'assets/images/VANA/02-inspiration.jpg',
                    'assets/images/VANA/03-moodboard.jpg',
                    'assets/images/VANA/04-visual-exploration.jpg'
                ]
            },
            {
                title: '02 — Logo Development',
                description: 'Exploring the visual identity, logo directions and final brand mark.',
                images: [
                    'assets/images/VANA/05-logo-exploration.jpg',
                    'assets/images/VANA/06-logo-variations.jpg',
                    'assets/images/VANA/07-final-logo.jpg'
                ]
            },
            {
                title: '03 — Typography & Colour',
                description: 'The typographic system and colour palette that define VANA.',
                images: [
                    'assets/images/VANA/08-typography.jpg',
                    'assets/images/VANA/09-type-specimen.jpg',
                    'assets/images/VANA/10-colour-palette.jpg'
                ]
            },
            {
                title: '04 — Brand Graphics',
                description: 'Graphic elements, botanical motifs, patterns and visual experiments.',
                images: [
                    'assets/images/VANA/11-graphics.jpg',
                    'assets/images/VANA/12-patterns.jpg',
                    'assets/images/VANA/13-graphic-explorations.jpg'
                ]
            },
            {
                title: '05 — Label Design',
                description: 'Label layouts, information hierarchy and packaging design explorations.',
                images: [
                    'assets/images/VANA/14-label-exploration.jpg',
                    'assets/images/VANA/15-serum-label.jpg',
                    'assets/images/VANA/16-label-details.jpg'
                ]
            },
            {
                title: '06 — Packaging',
                description: 'The VANA packaging system, from individual components to final mockups.',
                images: [
                    'assets/images/VANA/17-bottle.jpg',
                    'assets/images/VANA/18-box-design.jpg',
                    'assets/images/VANA/19-packaging-mockup.jpg',
                    'assets/images/VANA/20-packaging-details.jpg'
                ]
            },
            {
                title: '07 — Brand Applications',
                description: 'Taking the identity beyond packaging into everyday brand communication.',
                images: [
                    'assets/images/VANA/21-social-media.jpg',
                    'assets/images/VANA/22-brand-applications.jpg',
                    'assets/images/VANA/23-campaign-design.jpg'
                ]
            },
            {
                title: '08 — Final Brand Presentation',
                description: 'A complete look at the VANA identity and its visual world.',
                images: [
                    'assets/images/VANA/24-final-brand.jpg',
                    'assets/images/VANA/25-final-mockup.jpg',
                    'assets/images/VANA/26-brand-guidelines.jpg'
                ]
            }
        ]
    }
];
// Decorative rotation values for project previews
const R = ['-1.6deg', '1.2deg', '1.8deg', '-1.2deg'];
// ---------------------------------------------------------
// 3. LOGO ANIMATION
// ---------------------------------------------------------
if ($('.lw')) {
    $('.lw').innerHTML =
        [...'carolin'].map((c, i) => `<i style="--k:${i}">${c}</i>`).join('') + '<i class="dt">.</i>';
}
// ---------------------------------------------------------
// 4. INTRO LOADER
// ---------------------------------------------------------
function go() {
    $('#ld')?.classList.add('x');
    $('.hero')?.classList.add('in');
    setTimeout(() => {
        const l = $('#ld');
        if (l)
            l.remove();
    }, 1000);
}
RM ? go() : setTimeout(go, 1700);
// ---------------------------------------------------------
// 5. SCROLLING SERVICE MARQUEE
// ---------------------------------------------------------
if ($('#mq')) {
    $('#mq').innerHTML = Array(2).fill('<span>graphic design</span>' +
        '<span>✦</span>' +
        '<span>brand identity</span>' +
        '<span>✦</span>' +
        '<span>print & editorial</span>' +
        '<span>✦</span>' +
        '<span>packaging design</span>' +
        '<span>✦</span>' +
        '<span>social design</span>' +
        '<span>✦</span>' +
        '<span>creative direction</span>' +
        '<span>✦</span>').join('');
}
// ---------------------------------------------------------
// 6. PROJECT IMAGE FRAME
// ---------------------------------------------------------
const fr = (c, t, r, img = null, alt = 'Project artwork') => `
  <div class="fr" style="--r:${r}">
    <div class="ph k${c}">
      ${img
    ? `<img class="thumb" src="${img}" alt="${alt}" loading="lazy">`
    : `<span class="mo">${t}</span>`}
    </div>
  </div>
`;
// ---------------------------------------------------------
// 7. HOMEPAGE PROJECT GRID
// ---------------------------------------------------------
if ($('#grid')) {
    $('#grid').innerHTML = P.map((p, i) => `
    <a class="pj" href="#work-${p.id}" data-r>

      <div class="fr rv" style="--r:${R[i % R.length]}">

        <div class="ph k${p.k}">

          ${p.image
        ? `<img class="thumb" src="${p.image}" alt="${p.t}">`
        : `<span class="mo">image goes here ✦</span>`}

          <b>0${i + 1}</b>

        </div>

      </div>

      <h3 class="rv">${p.t}</h3>

      <p class="mo rv" style="color:var(--s)">
        ${p.c} · ${p.year}
      </p>

      <p class="d rv">
      </p>

    </a>
  `).join('');
}
// ---------------------------------------------------------
// 8. SCROLL REVEAL ANIMATION
// ---------------------------------------------------------
const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
        }
        else {
            entry.target.classList.remove('in');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
});
$$('[data-r], .rv').forEach(element => {
    io.observe(element);
});
// ---------------------------------------------------------
// 9. NAVIGATION COLOUR
// ---------------------------------------------------------
const nv = $('.nav');
function th() {
    if (!nv)
        return;
    const s = $$('[data-th]').find(e => {
        const r = e.getBoundingClientRect();
        return r.top <= 30 && r.bottom > 30;
    });
    nv.className = 'nav ' + (s ? s.dataset.th : 'l');
}
addEventListener('scroll', th, { passive: true });
th();
// ---------------------------------------------------------
// 10. CUSTOM PIXEL CURSOR
// ---------------------------------------------------------
{
    const g = [
        'X...........',
        'XX..........',
        'XoX.........',
        'XooX........',
        'XoooX.......',
        'XooooX......',
        'XoooooX.....',
        'XooooooX....',
        'XoooooooX...',
        'XooooooooX..',
        'XoooooXXXXX.',
        'XooXooX.....',
        'XoX.XooX....',
        'XX..XooX....',
        'X....XooX...',
        '.....XooX...',
        '.....XXXX...'
    ];
    const mk = f => {
        let p = '';
        let q = '';
        g.forEach((r, y) => {
            for (let x = 0; x < r.length; x++) {
                const c = r[x];
                if (c !== '.') {
                    const d = `M${x} ${y}h1v1h-1z`;
                    if (c === 'X')
                        p += d;
                    else
                        q += d;
                }
            }
        });
        return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='24' height='34' viewBox='0 0 12 17' shape-rendering='crispEdges'><path fill='#112250' d='${p}'/><path fill='${f}' d='${q}'/></svg>`)}") 0 0`;
    };
    const st = document.createElement('style');
    st.textContent = `
    @media(pointer:fine) {
      body, body * {
        cursor:${mk('#F5F4F0')},default
      }

      body a, body a *, body button, body button * {
        cursor:${mk('#E7E2CE')},pointer
      }
    }
  `;
    document.head.appendChild(st);
}
// ---------------------------------------------------------
// 11. CASE STUDY HELPERS
// ---------------------------------------------------------
const cs = $('#cs');
const sec = (n, h, t) => `
  <section class="cb">
    <div>
      <span class="mo">0${n}</span>
      <h3>${h}</h3>
    </div>
    <p>${t}</p>
  </section>
`;
// ---------------------------------------------------------
// 12. SCROLL-DRIVEN OUTCOME PRESENTATION
// ---------------------------------------------------------
function renderOutcomeCategories(categories = []) {
    if (!categories.length) {
        return `<p class="mo">Final outcomes coming soon ✦</p>`;
    }
    return categories.map((category, index) => {
        const images = category.images || [];
        const count = Math.max(images.length, 1);
        const slides = images.length
            ? images.map((img, i) => `
          <article class="showcase-slide">

            <div class="showcase-artwork">

              <img
                src="${img.src}"
                alt="${img.alt || img.label || 'Project artwork'}"
                loading="${i < 2 ? 'eager' : 'lazy'}"
              >

            </div>

            <div class="showcase-caption">
              ${img.label || `Page ${i + 1}`}
            </div>

          </article>
        `).join('')
            : `
          <article class="showcase-slide">
            <div class="showcase-artwork">
              <span class="mo">Artwork coming soon ✦</span>
            </div>
          </article>
        `;
        return `

      <div class="outcome-category">

        <div class="outcome-category-heading">

          <span class="mo">
            0${index + 1} / 0${categories.length}
          </span>

          <h4>${category.title}</h4>

          <p>${category.description || ''}</p>

        </div>


        <div
          class="horizontal-showcase"
          data-showcase
          data-slide-count="${count}"
          style="--slide-count:${count}"
        >

          <div class="showcase-sticky">

            <div class="showcase-track">
              ${slides}
            </div>

            <div class="showcase-footer">

              <span class="showcase-counter">
                <b data-current>01</b>
                <span>/</span>
                <span>${String(count).padStart(2, '0')}</span>
              </span>

              <span class="showcase-hint">
                SCROLL TO EXPLORE ↓
              </span>

              <span class="showcase-category">
                ${category.title}
              </span>

            </div>

          </div>

        </div>

      </div>

    `;
    }).join('');
}
// ---------------------------------------------------------
// 12B. UPDATE HORIZONTAL PRESENTATIONS ON VERTICAL SCROLL
// ---------------------------------------------------------
function updateShowcases() {
    if (!cs)
        return;
    const overlayRect = cs.getBoundingClientRect();
    $$('[data-showcase]', cs).forEach(section => {
        const stage = $('.showcase-sticky', section);
        const track = $('.showcase-track', section);
        const current = $('[data-current]', section);
        if (!stage || !track)
            return;
        const count = Number(section.dataset.slideCount) || 1;
        const sectionRect = section.getBoundingClientRect();
        const relativeTop = sectionRect.top - overlayRect.top;
        const travel = section.offsetHeight - stage.offsetHeight;
        const rawProgress = travel > 0
            ? Math.max(0, Math.min(1, -relativeTop / travel))
            : 0;
        // Only allow the presentation to advance, never reverse
        const previousProgress = Number(section.dataset.progress || 0);
        const progress = Math.max(previousProgress, rawProgress);
        section.dataset.progress = progress;
        const distance = stage.clientWidth * (count - 1) * progress;
        track.style.transform =
            `translate3d(${-distance}px, 0, 0)`;
        const page = Math.min(count, Math.floor(progress * (count - 1) + 0.5) + 1);
        if (current) {
            current.textContent = String(page).padStart(2, '0');
        }
    });
}
// Update while the case study scrolls
if (cs) {
    cs.addEventListener('scroll', updateShowcases, {
        passive: true
    });
    window.addEventListener('resize', updateShowcases);
}
// ---------------------------------------------------------
// 13. PROJECT CASE STUDY
// ---------------------------------------------------------
function openP(id) {
    if (id === 'pran') {
        location.href = 'pran.html';
        return;
    }

    if (id === 'vana') {
        location.href = 'vana.html';
        return;
    }
    const p = P.find(x => x.id === id);
    if (!p || !cs) {
        closeP();
        return;
    }
    const rel = P.filter(x => x.id !== id).slice(0, 2);
    // Process image gallery
    const processContent = p.processImages?.length
        ? p.processImages.map((img, i) => fr(i % 5, 'Process image', i % 2 ? '1.2deg' : '-1deg', img)).join('')
        : `
      ${fr(1, 'sketch', '-1.5deg')}
      ${fr(2, 'exploration', '1.2deg')}
      ${fr(0, 'refinement', '-1deg')}
    `;
    // Final outcome categories
    const outcomeContent = renderOutcomeCategories(p.outcomeCategories);
    // Additional gallery images
    const galleryContent = p.gallery?.length
        ? p.gallery.map((img, i) => fr(i % 5, `image ${i + 1}`, i % 2 ? '1.4deg' : '-1deg', img)).join('')
        : `
      ${fr(0, 'image 1', '-1deg')}
      ${fr(4, 'image 2', '1.4deg')}
      ${fr(1, 'image 3', '1.2deg')}
      ${fr(2, 'image 4', '-1.4deg')}
    `;
    // Complete case study layout
    cs.innerHTML = `

    <div class="project-progress" aria-hidden="true"></div>

    <header class="nav l project-nav">
        
        <a class="lg" href="#top" aria-label="carolin prabu. home">
            carolin prabu<span class="dt">.</span>
        </a>
        
        <nav aria-label="Main">
            <ul>
                <li><a href="#work">back</a></li>
                <li><a href="#ab">about</a></li>
                <li><a href="#svc">services</a></li>
                <li><a href="#ct">contact</a></li>
            </ul>
        </nav>
        
    </header>

    <div class="w">

      <span class="mo" style="color:var(--s)">
        ${p.c} · ${p.year}
      </span>

      <h2>${p.t}</h2>


      <!-- PROJECT INFORMATION -->

      <div class="mt mo">

        <div>
          category<br>
          ${p.c}
        </div>

        <div>
          year<br>
          ${p.year}
        </div>

        <div>
          role<br>
          ${p.role || 'To be added'}
        </div>

        <div>
          credits<br>
          ${p.credits || 'Independent project'}
        </div>

      </div>


      <!-- MAIN PROJECT IMAGE -->

      ${fr(p.k, 'main image goes here ✦', '-1deg', p.image, p.t)}

      <div style="height:8vh"></div>


      <!-- 01 — INTRODUCTION -->

      ${sec(1, 'introduction', p.intro || 'Project introduction to be added.')}


      <!-- 02 — BRIEF -->

      ${sec(2, 'brief &amp; challenge', p.brief || 'Project brief to be added.')}


      <!-- 03 — CREATIVE DIRECTION -->

      ${sec(3, 'creative direction', p.direction || 'Creative direction to be added.')}

      <!-- 04 — FINAL OUTCOMES -->

      <section class="cb outcomes-section">

        <div>
          <span class="mo">04</span>
          <h3>final outcomes</h3>
          <p class="outcomes-intro">
            A closer look at the different design applications
            created for this project.
          </p>
        </div>

        <div class="outcomes-wrapper">
          ${outcomeContent}
        </div>

      </section>


      <!-- 05 — PROJECT CONCLUSION -->

      <section class="project-conclusion">


        <h3>Bringing every detail together.</h3>

        <p>
          From introducing the company to presenting its extensive
          product range and creating engaging digital content,
          this project brought together multiple design applications
          under one consistent visual language.
          Each deliverable was designed to make Pran Surgicals'
          communication clearer, more organised and visually cohesive.
        </p>

        <div class="conclusion-credit">
          <span>DESIGNED BY</span>
          <strong>carolin prabu.</strong>
        </div>

      </section>

      
      <!-- 06 — CLOSING INVITATION -->

      <section class="project-cta">

        <span class="mo">THAT'S A WRAP ✦</span>

        <h3>Enjoyed looking through this project?</h3>

        <p>
          There's always another idea waiting to take shape.
          Maybe yours could be next.
        </p>

        <a href="#ct" id="projectContactLink">
          Have a project in mind? <span>↗</span>
        </a>

      </section>



    </div>

  `;
    // PROJECT NAVIGATION
    cs.querySelectorAll('.project-nav a').forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = link.getAttribute('href');
            closeP();
            history.pushState(null, '', target);
            requestAnimationFrame(() => {
                document.querySelector(target)?.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    });
    // PROJECT SCROLL PROGRESS
    function updateProjectProgress() {
        const bar = cs.querySelector('.project-progress');
        if (!bar)
            return;
        const total = cs.scrollHeight - cs.clientHeight;
        const progress = total > 0
            ? cs.scrollTop / total
            : 0;
        bar.style.transform =
            `scaleX(${Math.min(1, Math.max(0, progress))})`;
    }
    cs.onscroll = updateProjectProgress;
    requestAnimationFrame(updateProjectProgress);
    // Open case study
    cs.classList.add('on');
    cs.scrollTop = 0;
    B.style.overflow = 'hidden';
    cs.focus({ preventScroll: true });
    $$('[data-showcase]', cs).forEach(section => {
        section.dataset.progress = '0';
    });
    requestAnimationFrame(() => {
        updateShowcases();
    });
}
// ---------------------------------------------------------
// 14. CLOSE PROJECT
// ---------------------------------------------------------
function closeP() {
    if (!cs)
        return;
    cs.classList.remove('on');
    B.style.overflow = '';
}
// Navigate from case study to Let's Talk section
document.addEventListener('click', e => {
    const link = e.target.closest('#projectContactLink');
    if (!link)
        return;
    e.preventDefault();
    closeP();
    history.pushState(null, '', '#ct');
    requestAnimationFrame(() => {
        document.querySelector('#ct')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
});
// ---------------------------------------------------------
// 15. PROJECT URL ROUTING
// ---------------------------------------------------------
function route() {
    const m = location.hash.match(/^#work-([a-z0-9-]+)$/);
    if (m) {
        openP(m[1]);
    }
    else {
        closeP();
    }
}
addEventListener('hashchange', route);
addEventListener('keydown', e => {
    if (e.key === 'Escape' && cs?.classList.contains('on')) {
        location.hash = '#work';
    }
});
route();
/* =========================================
   SERVICES — REPEATING SCROLL ANIMATION
========================================= */
(function () {
    function initServicesAnimation() {
        const services = document.getElementById('svc');
        if (!services || !('IntersectionObserver' in window))
            return;
        services.classList.add('menu-ready');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    services.classList.add('menu-visible');
                }
                else {
                    services.classList.remove('menu-visible');
                }
            });
        }, {
            threshold: 0,
            rootMargin: '0px 0px -10% 0px'
        });
        observer.observe(services);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initServicesAnimation);
    }
    else {
        initServicesAnimation();
    }
})();
/* =========================================
   TOOLS — STAGGERED SCROLL REVEAL
========================================= */
(function () {
    function initToolsReveal() {
        const tools = document.querySelectorAll('.tg > span');
        if (!tools.length ||
            !('IntersectionObserver' in window))
            return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        let index = 0;
        tools.forEach(tool => {
            if (tool.classList.contains('tg-heading')) {
                index = 0;
            }
            tool.classList.add('tools-reveal');
            tool.style.setProperty('--tool-delay', `${index * 0.12}s`);
            index++;
        });
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting)
                    return;
                const tool = entry.target;
                tool.classList.add('tools-in');
                const delay = parseFloat(tool.style.getPropertyValue('--tool-delay')) || 0;
                // Start continuous movement
                // after the entrance finishes
                setTimeout(() => {
                    tool.classList.add('tools-playing');
                }, 850 + delay * 1000);
                observer.unobserve(tool);
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -30px 0px'
        });
        tools.forEach(tool => observer.observe(tool));
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initToolsReveal);
    }
    else {
        initToolsReveal();
    }
})();
/* =========================================
   HERO — FAST TYPEWRITER ANIMATION
========================================= */
(function () {
    function initTypewriter() {
        const hero = document.querySelector('.hero');
        const paragraph = document.querySelector('.hero .ds');
        if (!hero || !paragraph)
            return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        if (paragraph.dataset.typewriter)
            return;
        paragraph.dataset.typewriter = 'true';
        const buttons = hero.querySelector('.bts');
        if (buttons) {
            buttons.classList.add('waiting-for-typing');
        }
        const text = paragraph.textContent
            .replace(/\s+/g, ' ')
            .trim();
        const original = document.createElement('span');
        original.className = 'typing-original';
        original.textContent = text;
        const output = document.createElement('span');
        output.className = 'typing-output';
        output.setAttribute('aria-hidden', 'true');
        paragraph.textContent = '';
        paragraph.setAttribute('aria-label', text);
        paragraph.append(original, output);
        paragraph.classList.add('typing-ready');
        let index = 0;
        let started = false;
        function type() {
            output.classList.add('is-typing');
            if (index < text.length) {
                output.textContent += text.charAt(index);
                index++;
                setTimeout(type, 20);
            }
            else {
                output.classList.remove('is-typing');
                paragraph.textContent = text;
                paragraph.classList.remove('typing-ready');
                paragraph.removeAttribute('aria-label');
                if (buttons) {
                    buttons.classList.remove('waiting-for-typing');
                    buttons.classList.add('typing-complete');
                    hero.classList.add('typing-finished');
                }
            }
        }
        function start() {
            if (started)
                return;
            started = true;
            setTimeout(type, 650);
        }
        if (hero.classList.contains('in')) {
            start();
        }
        else {
            const observer = new MutationObserver(() => {
                if (hero.classList.contains('in')) {
                    observer.disconnect();
                    start();
                }
            });
            observer.observe(hero, {
                attributes: true,
                attributeFilter: ['class']
            });
            setTimeout(() => {
                observer.disconnect();
                start();
            }, 4000);
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTypewriter);
    }
    else {
        initTypewriter();
    }
})();
/* TOOLS — STAGGERED SCROLL REVEAL */
(function () {
    const groups = document.querySelectorAll('.tg');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        return;
    groups.forEach(group => {
        const stickers = group.querySelectorAll('span:not(.tg-heading):not(.tg-ai-heading)');
        stickers.forEach(sticker => {
            sticker.classList.add('tools-scroll-hidden');
        });
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting)
                    return;
                stickers.forEach((sticker, index) => {
                    setTimeout(() => {
                        sticker.classList.remove('tools-scroll-hidden');
                        sticker.classList.add('tools-scroll-visible');
                    }, index * 120);
                });
                observer.unobserve(group);
            });
        }, {
            threshold: 0.25
        });
        observer.observe(group);
    });
})();

/* ABOUT — JOURNAL HIGHLIGHT ANIMATION */

const journalSection = document.querySelector('#ab');

if (journalSection) {
    const journalObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('journal-active');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    journalObserver.observe(journalSection);
}