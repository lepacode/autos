// ===== DATA =====
var vehicles = [
    {
        id: 1,
        brand: 'Toyota',
        model: '2023 Toyota Camry SL Auto',
        category: 'sedan',
        price: 38500000,
        year: 2023,
        km: 5000,
        condition: 'Usado',
        color: 'Plata',
        fuel: 'Nafta',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/autos/2023 Toyota Camry SL Auto/se1.webp',
            'assets/vehiculos/autos/2023 Toyota Camry SL Auto/se2.webp',
            'assets/vehiculos/autos/2023 Toyota Camry SL Auto/se3.webp',
            'assets/vehiculos/autos/2023 Toyota Camry SL Auto/se4.webp',
            'assets/vehiculos/autos/2023 Toyota Camry SL Auto/se5.webp'
        ]
    },
    {
        id: 2,
        brand: 'Mercedes-Benz',
        model: 'mercedes C-300',
        category: 'sedan',
        price: 72000000,
        year: 2022,
        km: 12000,
        condition: 'Usado',
        color: 'Gris Selenita',
        fuel: 'Nafta',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/autos/mercedes C-300/se1.webp',
            'assets/vehiculos/autos/mercedes C-300/se2.webp',
            'assets/vehiculos/autos/mercedes C-300/se3.webp',
            'assets/vehiculos/autos/mercedes C-300/se4.webp',
            'assets/vehiculos/autos/mercedes C-300/se5.webp',
            'assets/vehiculos/autos/mercedes C-300/se6.webp'
        ]
    },
    {
        id: 3,
        brand: 'Toyota',
        model: '2021 Toyota RAV4 GXL Auto eFour',
        category: 'suv',
        price: 45000000,
        year: 2021,
        km: 25000,
        condition: 'Usado',
        color: 'Blanco',
        fuel: 'Hibrido',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su1.webp',
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su2.webp',
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su3.webp',
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su4.webp',
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su5.webp',
            'assets/vehiculos/suv/2021 Toyota RAV4 GXL Auto eFour/su6.webp'
        ]
    },
    {
        id: 4,
        brand: 'Volvo',
        model: 'volvo XC60',
        category: 'suv',
        price: 58000000,
        year: 2022,
        km: 15000,
        condition: 'Usado',
        color: 'Negro',
        fuel: 'Nafta/Hibrido',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/suv/volvo/su1.webp',
            'assets/vehiculos/suv/volvo/su2.webp',
            'assets/vehiculos/suv/volvo/su3.webp',
            'assets/vehiculos/suv/volvo/su4.webp',
            'assets/vehiculos/suv/volvo/su5.webp',
            'assets/vehiculos/suv/volvo/su6.webp'
        ]
    },
    {
        id: 5,
        brand: 'Ford',
        model: '2019 Ford Ranger Raptor PX MkIII',
        category: 'pickup',
        price: 52000000,
        year: 2019,
        km: 45000,
        condition: 'Usado',
        color: 'Azul Performance',
        fuel: 'Diesel',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca1.webp',
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca2.webp',
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca3.webp',
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca4.webp',
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca5.webp',
            'assets/vehiculos/pickup/2019 Ford Ranger Raptor PX MkIII Auto 4x4 MY19 Double Cab MY19/ca6.webp'
        ]
    },
    {
        id: 6,
        brand: 'LDV',
        model: '2020 LDV T60 PRO Auto',
        category: 'pickup',
        price: 28000000,
        year: 2020,
        km: 30000,
        condition: 'Usado',
        color: 'Blanco',
        fuel: 'Diesel',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca1.webp',
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca2.webp',
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca3.webp',
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca4.webp',
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca5.webp',
            'assets/vehiculos/pickup/2020 LDV T60 PRO Auto 4x4 Dual Cab/ca6.webp'
        ]
    },
    {
        id: 7,
        brand: 'Ford',
        model: 'f150 Lariat',
        category: 'pickup',
        price: 85000000,
        year: 2023,
        km: 0,
        condition: 'Nuevo',
        color: 'Rojo',
        fuel: 'Nafta',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/pickup/f150/ca1.webp',
            'assets/vehiculos/pickup/f150/ca2.webp',
            'assets/vehiculos/pickup/f150/ca3.webp',
            'assets/vehiculos/pickup/f150/ca4.webp',
            'assets/vehiculos/pickup/f150/ca5.webp',
            'assets/vehiculos/pickup/f150/ca6.webp'
        ]
    },
    {
        id: 8,
        brand: 'Chevrolet',
        model: 'silverado ZR2',
        category: 'pickup',
        price: 88000000,
        year: 2024,
        km: 0,
        condition: 'Nuevo',
        color: 'Azul',
        fuel: 'Nafta',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/pickup/silverado/foto1.webp',
            'assets/vehiculos/pickup/silverado/foto2.webp',
            'assets/vehiculos/pickup/silverado/foto3.webp',
            'assets/vehiculos/pickup/silverado/foto4.webp',
            'assets/vehiculos/pickup/silverado/foto5.webp',
            'assets/vehiculos/pickup/silverado/foto6.webp',
            'assets/vehiculos/pickup/silverado/foto7.webp'
        ]
    },
    {
        id: 9,
        brand: 'Mazda',
        model: '2018 Mazda 3 Neo Sport',
        category: 'hatchback',
        price: 24500000,
        year: 2018,
        km: 60000,
        condition: 'Usado',
        color: 'Rojo',
        fuel: 'Nafta',
        transmission: 'Automatica',
        images: [
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au1.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au2.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au3.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au4.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au5.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au6.webp',
            'assets/vehiculos/hatchback/2018 Mazda 3 Neo Sport BN Series Auto/au7.webp'
        ]
    },
    {
        id: 10,
        brand: 'Subaru',
        model: '2019 Subaru Impreza 2.0i',
        category: 'hatchback',
        price: 26000000,
        year: 2019,
        km: 40000,
        condition: 'Usado',
        color: 'Azul',
        fuel: 'Nafta',
        transmission: 'Automatica AWD',
        images: [
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au1.webp',
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au2.webp',
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au3.webp',
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au4.webp',
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au5.webp',
            'assets/vehiculos/hatchback/2019 Subaru Impreza 2.0i G5 Auto AWD MY19/au6.webp'
        ]
    }
];

// ===== DOM =====
var hamburger = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
var headerSlider = document.getElementById('headerSlider');
var slides = headerSlider.querySelectorAll('.header__slide');
var vehiclesGrid = document.getElementById('vehiclesGrid');

var categoryCards = document.querySelectorAll('.categories__card');
var lightbox = document.getElementById('lightbox');
var lightboxSlides = document.getElementById('lightboxSlides');
var lightboxClose = document.getElementById('lightboxClose');
var lightboxPrev = document.getElementById('lightboxPrev');
var lightboxNext = document.getElementById('lightboxNext');
var lightboxCounter = document.getElementById('lightboxCounter');

// ===== STATE =====
var currentSlide = 0;
var currentLightboxIndex = 0;
var currentLightboxImages = [];

// ===== HEADER SLIDER =====
setInterval(function () {
    slides[currentSlide].classList.remove('header__slide--active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('header__slide--active');
}, 5000);

// ===== MOBILE MENU =====
hamburger.addEventListener('click', function () {
    this.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open');
});

var mobileLinks = document.querySelectorAll('.header__mobileitem a');
for (var i = 0; i < mobileLinks.length; i++) {
    mobileLinks[i].addEventListener('click', function () {
        hamburger.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
    });
}

// ===== FORMAT PRICE =====
function formatPrice(price) {
    return '$' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ===== RENDER VEHICLES =====
function renderVehicles(filter) {
    if (filter === undefined) filter = 'todos';
    vehiclesGrid.innerHTML = '';

    var filtered = filter === 'todos'
        ? vehicles
        : vehicles.filter(function (v) { return v.category === filter; });

    for (var index = 0; index < filtered.length; index++) {
        (function (vehicle) { // Closure para mantener la referencia correcta
            var card = document.createElement('div');
            card.className = 'card fade_in';

            var imagesArr = vehicle.images;
            var currentCardSlide = 0;

            var dotsHTML = '';
            for (var d = 0; d < imagesArr.length; d++) {
                dotsHTML += '<button class="card__dot' + (d === 0 ? ' card__dot--active' : '') + '" data-index="' + d + '" aria-label="Ir a foto ' + (d + 1) + '"></button>';
            }

            var slidesHTML = '';
            for (var s = 0; s < imagesArr.length; s++) {
                slidesHTML += '<div class="card__slide"><img src="' + imagesArr[s] + '" alt="' + vehicle.brand + ' ' + vehicle.model + '" loading="lazy"></div>';
            }

            card.innerHTML =
                '<div class="card__gallery">' +
                '<div class="card__badge">' + vehicle.condition + '</div>' +
                '<div class="card__slides">' + slidesHTML + '</div>' +
                '<button class="card__nav card__nav--prev" aria-label="Anterior"><svg viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6"/></svg></button>' +
                '<button class="card__nav card__nav--next" aria-label="Siguiente"><svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6"/></svg></button>' +
                '<div class="card__dots">' + dotsHTML + '</div>' +
                '</div>' +
                '<div class="card__body">' +
                '<p class="card__price">' + formatPrice(vehicle.price) + '</p>' +
                '<p class="card__name">' + vehicle.model + '</p>' +
                '<div class="card__specs">' +
                '<div class="card__spec"><img src="assets/vectores/iconos/kilometraje.svg" alt="Km"><span>' + vehicle.km.toLocaleString() + ' km</span></div>' +
                '<div class="card__spec"><img src="assets/vectores/iconos/color.svg" alt="Color"><span>' + vehicle.color + '</span></div>' +
                '<div class="card__spec"><img src="assets/vectores/iconos/combustible.svg" alt="Combustible"><span>' + vehicle.fuel + '</span></div>' +
                '<div class="card__spec"><img src="assets/vectores/iconos/transmision.svg" alt="Transmision"><span>' + vehicle.transmission + '</span></div>' +
                '</div>' +
                '<div class="card__actions">' +
                '<button class="card__btn card__btn--primary">Consultar</button>' +
                '</div>' +
                '</div>';

            vehiclesGrid.appendChild(card);

            // --- LOGICA DEL SLIDER INTERNO ---
            var gallery = card.querySelector('.card__gallery');
            var slidesContainer = gallery.querySelector('.card__slides');
            var dots = gallery.querySelectorAll('.card__dot');
            var prevBtn = gallery.querySelector('.card__nav--prev');
            var nextBtn = gallery.querySelector('.card__nav--next');

            function goToSlide(index) {
                currentCardSlide = index;
                slidesContainer.style.transform = 'translateX(-' + (index * 100) + '%)';
                dots.forEach(function (dot, i) {
                    dot.classList.toggle('card__dot--active', i === index);
                });
            }

            // Click en flechas
            prevBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                var idx = (currentCardSlide - 1 + imagesArr.length) % imagesArr.length;
                goToSlide(idx);
            });

            nextBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                var idx = (currentCardSlide + 1) % imagesArr.length;
                goToSlide(idx);
            });

            // Click en dots
            dots.forEach(function (dot) {
                dot.addEventListener('click', function (e) {
                    e.stopPropagation();
                    goToSlide(parseInt(this.getAttribute('data-index')));
                });
            });

            // --- LOGICA DE ARRASTRE (Touch & Mouse) ---
            var startX = 0;
            var isDragging = false;
            var currentPos = 0;
            var lastPosX = 0; // Para diferenciar click de drag

            // EVENTOS TACTILES
            gallery.addEventListener('touchstart', function (e) {
                startX = e.touches[0].clientX;
                lastPosX = startX;
                isDragging = true;
                slidesContainer.style.transition = 'none';
            }, { passive: true });

            gallery.addEventListener('touchmove', function (e) {
                if (!isDragging) return;
                var currentX = e.touches[0].clientX;
                lastPosX = currentX;
                var walk = currentX - startX;
                currentPos = (currentCardSlide * -gallery.offsetWidth) + walk;
                slidesContainer.style.transform = 'translateX(' + currentPos + 'px)';
            }, { passive: true });

            gallery.addEventListener('touchend', function (e) {
                if (!isDragging) return;
                isDragging = false;
                var endX = e.changedTouches[0].clientX;
                var diff = startX - endX;

                slidesContainer.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        goToSlide((currentCardSlide + 1) % imagesArr.length);
                    } else {
                        goToSlide((currentCardSlide - 1 + imagesArr.length) % imagesArr.length);
                    }
                } else {
                    goToSlide(currentCardSlide); // Volver a la actual
                }
            }, { passive: true });

            // EVENTOS DE MOUSE (DRAG)
            gallery.addEventListener('mousedown', function (e) {
                startX = e.clientX;
                lastPosX = startX;
                isDragging = true;
                gallery.style.cursor = 'grabbing';
                slidesContainer.style.transition = 'none';
                e.preventDefault(); // Evitar selección de texto/arrastre de imagen
            });

            window.addEventListener('mousemove', function (e) {
                if (!isDragging) return;
                var currentX = e.clientX;
                lastPosX = currentX;
                var walk = currentX - startX;
                currentPos = (currentCardSlide * -gallery.offsetWidth) + walk;
                slidesContainer.style.transform = 'translateX(' + currentPos + 'px)';
            });

            window.addEventListener('mouseup', function (e) {
                if (!isDragging) return;
                isDragging = false;
                gallery.style.cursor = 'pointer';
                var endX = e.clientX;
                var diff = startX - endX;

                slidesContainer.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        goToSlide((currentCardSlide + 1) % imagesArr.length);
                    } else {
                        goToSlide((currentCardSlide - 1 + imagesArr.length) % imagesArr.length);
                    }
                } else {
                    goToSlide(currentCardSlide);
                }
            });

            // Abrir lightbox
            card.addEventListener('click', function () {
                // Solo abrir si no se ha arrastrado
                if (Math.abs(startX - lastPosX) < 5) {
                    openLightbox(imagesArr, currentCardSlide);
                }
            });

        })(filtered[index]); // Fin closure
    }

    // Animaciones de entrada inmediatas para evitar parpadeo
    requestAnimationFrame(function () {
        document.querySelectorAll('.vehicles__grid .fade_in').forEach(function (el) {
            el.classList.add('fade_in--visible');
        });
    });
}

// ===== LIGHTBOX =====
function openLightbox(images, startIndex) {
    currentLightboxImages = images;
    currentLightboxIndex = startIndex;

    var lightboxSlidesHTML = '';
    for (var l = 0; l < images.length; l++) {
        lightboxSlidesHTML += '<div class="lightbox__slide"><img src="' + images[l] + '" alt="Vehiculo"></div>';
    }
    lightboxSlides.innerHTML = lightboxSlidesHTML;

    // Reset position
    lightboxSlides.style.transition = 'none';
    lightboxSlides.style.transform = 'translateX(-' + (startIndex * 100) + '%)';

    lightboxCounter.textContent = (startIndex + 1) + ' / ' + images.length;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + currentLightboxImages.length) % currentLightboxImages.length;
    lightboxSlides.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    lightboxSlides.style.transform = 'translateX(-' + (currentLightboxIndex * 100) + '%)';
    lightboxCounter.textContent = (currentLightboxIndex + 1) + ' / ' + currentLightboxImages.length;
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', function () { navigateLightbox(-1); });
lightboxNext.addEventListener('click', function () { navigateLightbox(1); });

// Soporte de Arrastre en Lightbox (Touch & Mouse)
var lbStartX = 0;
var lbIsDragging = false;
var lbCurrentPos = 0;

// TOUCH
lightboxSlides.addEventListener('touchstart', function (e) {
    lbStartX = e.touches[0].clientX;
    lbIsDragging = true;
    lightboxSlides.style.transition = 'none';
}, { passive: true });

lightboxSlides.addEventListener('touchmove', function (e) {
    if (!lbIsDragging) return;
    var walk = e.touches[0].clientX - lbStartX;
    lbCurrentPos = (currentLightboxIndex * -lightboxSlides.offsetWidth) + walk;
    lightboxSlides.style.transform = 'translateX(' + lbCurrentPos + 'px)';
}, { passive: true });

lightboxSlides.addEventListener('touchend', function (e) {
    if (!lbIsDragging) return;
    lbIsDragging = false;
    var diff = lbStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 70) {
        if (diff > 0) navigateLightbox(1);
        else navigateLightbox(-1);
    } else {
        navigateLightbox(0);
    }
}, { passive: true });

// MOUSE
lightboxSlides.addEventListener('mousedown', function (e) {
    lbStartX = e.clientX;
    lbIsDragging = true;
    lightboxSlides.style.transition = 'none';
    e.preventDefault();
});

window.addEventListener('mousemove', function (e) {
    if (!lbIsDragging || !lightbox.classList.contains('is-open')) return;
    var walk = e.clientX - lbStartX;
    lbCurrentPos = (currentLightboxIndex * -lightboxSlides.offsetWidth) + walk;
    lightboxSlides.style.transform = 'translateX(' + lbCurrentPos + 'px)';
});

window.addEventListener('mouseup', function (e) {
    if (!lbIsDragging) return;
    lbIsDragging = false;
    var diff = lbStartX - e.clientX;
    if (Math.abs(diff) > 70) {
        if (diff > 0) navigateLightbox(1);
        else navigateLightbox(-1);
    } else {
        navigateLightbox(0);
    }
});

lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
});

categoryCards.forEach(function (card) {
    card.addEventListener('click', function () {
        var filter = this.getAttribute('data-filter');
        document.getElementById('vehiculos').scrollIntoView({ behavior: 'smooth' });
        // Sincronizar renderizado con el scroll de forma más ágil
        renderVehicles(filter);
    });
});

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    document.querySelectorAll('.fade_in').forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.85) {
            el.classList.add('fade_in--visible');
        }
    });
}

window.addEventListener('scroll', handleScrollAnimations, { passive: true });
handleScrollAnimations();

// ===== INIT =====
renderVehicles();





// ============== CASOS DE EXITO ==================



(function () {
    'use strict';

    /* ── DATOS ── */
    var AUTOS = [
        { auto: 'Toyota Yaris', cliente: 'Marcela Rodriguez', lugar: 'Córdoba', mes: 'Marzo 2025', img: 'assets/exito/foto1.webp', desc: 'Excelente atención desde el primer contacto. Mi Yaris llegó en tiempo récord y las condiciones de financiamiento fueron muy accesibles.' },
        { auto: 'Volkswagen Gol', cliente: 'Rodrigo Martinez', lugar: 'Buenos Aires', mes: 'Febrero 2025', img: 'assets/exito/foto2.webp', desc: 'Salí manejando el mismo día de la firma. El asesor me explicó cada detalle y el proceso fue transparente de principio a fin.' },
        { auto: 'Renault Kwid', cliente: 'Sofía Pereyra', lugar: 'Mendoza', mes: 'Enero 2025', img: 'assets/exito/foto3.webp', desc: 'El Kwid superó todas mis expectativas. Perfecto para la ciudad, bajo consumo y un diseño que llama la atención.' },
        { auto: 'Ford Ka', cliente: 'Diego Hernandez', lugar: 'Rosario', mes: 'Abril 2025', img: 'assets/exito/foto4.webp', desc: 'Rápido, cómodo y económico. La concesionaria me ofreció las mejores condiciones del mercado. Muy recomendable.' },
        { auto: 'Chevrolet Onix', cliente: 'Valentina Garcia', lugar: 'Santa Fe', mes: 'Marzo 2025', img: 'assets/exito/foto5.webp', desc: 'Espacioso, seguro y con tecnología de punta. Mi familia adora el Onix. El servicio posventa también es muy bueno.' },
        { auto: 'Toyota Hilux', cliente: 'Juan Castro', lugar: 'Salta', mes: 'Febrero 2025', img: 'assets/exito/foto6.webp', desc: 'Para mi trabajo en el campo la Hilux es perfecta. Robusta, confiable y el equipo de la concesionaria siempre disponible.' },
        { auto: 'Fiat Cronos', cliente: 'Andrea Lopez', lugar: 'La Plata', mes: 'Enero 2025', img: 'assets/exito/foto7.webp', desc: 'El Cronos tiene un interior premium increíble para su precio. Muy satisfecha con cada detalle del proceso de compra.' },
        { auto: 'Peugeot 208', cliente: 'Martín Fernandez', lugar: 'Mar del Plata', mes: 'Abril 2025', img: 'assets/exito/foto8.webp', desc: 'Diseño europeo con precio argentino. El 208 es una joya. El asesor me explicó todo con mucha paciencia y profesionalismo.' },
        { auto: 'Honda HR-V', cliente: 'Luciana Torres', lugar: 'Tucumán', mes: 'Marzo 2025', img: 'assets/exito/foto9.webp', desc: 'La HR-V tiene un espacio interior increíble. Mi familia entra cómoda y el consumo de combustible me sorprende cada viaje.' },
        { auto: 'Nissan Kicks', cliente: 'Pablo Sanchez', lugar: 'Neuquén', mes: 'Febrero 2025', img: 'assets/exito/foto10.webp', desc: 'La Kicks tiene un diseño que llama la atención en todos lados. Muy feliz con la operación y con la atención recibida.' },
        { auto: 'Volkswagen Taos', cliente: 'Florencia Benitez', lugar: 'Córdoba', mes: 'Enero 2025', img: 'assets/exito/foto11.webp', desc: 'La Taos es el SUV perfecto para una familia. Espaciosa, potente y con un equipamiento de lujo que no esperaba.' },
        { auto: 'Toyota Corolla', cliente: 'Hernán Diaz', lugar: 'Buenos Aires', mes: 'Abril 2025', img: 'assets/exito/foto12.webp', desc: 'El Corolla es sinónimo de confiabilidad. Diez años esperando este momento y la experiencia de compra valió cada peso.' },
        { auto: 'Renault Duster', cliente: 'Carolina Morales', lugar: 'San Juan', mes: 'Marzo 2025', img: 'assets/exito/foto13.webp', desc: 'La Duster es ideal para el terreno de San Juan. Robusta, alta y muy bien equipada. Excelente elección para el interior.' },
        { auto: 'Fiat Pulse', cliente: 'Tomás Esposito', lugar: 'Rosario', mes: 'Febrero 2025', img: 'assets/exito/foto14.webp', desc: 'El Pulse tiene una tecnología impresionante. El sistema multimedia y el diseño exterior son de otro nivel para su categoría.' },
        { auto: 'Chevrolet Tracker', cliente: 'Natalia Ruiz', lugar: 'Mendoza', mes: 'Enero 2025', img: 'assets/exito/foto15.webp', desc: 'La Tracker tiene una presencia increíble in la ruta. Muy contenta con la potencia, el confort y el servicio de la concesionaria.' },
        { auto: 'Ford Ranger', cliente: 'Gustavo Peralta', lugar: 'Chaco', mes: 'Abril 2025', img: 'assets/exito/foto16.webp', desc: 'La Ranger es mi compañera de trabajo diario. Carga todo lo que necesito y la posventa de la concesionaria es de primera.' },
        { auto: 'Jeep Renegade', cliente: 'Camila Vargas', lugar: 'Santa Fe', mes: 'Marzo 2025', img: 'assets/exito/foto17.webp', desc: 'El Renegade tiene una personalidad única. Me encantó el proceso de compra y la entrega fue perfecta en todos los detalles.' },
        { auto: 'Volkswagen Amarok', cliente: 'Sergio Kuznezov', lugar: 'Entre Ríos', mes: 'Febrero 2025', img: 'assets/exito/foto18.webp', desc: 'La Amarok V6 es una camioneta de otro planeta. Potente, lujosa y muy práctica para el campo y la ciudad.' },
        { auto: 'Hyundai Creta', cliente: 'Daniela Flores', lugar: 'La Pampa', mes: 'Enero 2025', img: 'assets/exito/foto19.webp', desc: 'La Creta me sorprendió con su tecnología de seguridad activa. Excelente relación precio-calidad y una atención inmejorable.' },
        { auto: 'Peugeot 3008', cliente: 'Roberto Alvarez', lugar: 'Córdoba', mes: 'Abril 2025', img: 'assets/exito/foto20.webp', desc: 'El 3008 tiene el interior más premium que vi en su segmento. Diseño francés en cada detalle. Es simplemente increíble.' },
    ];

    /* ── SVG HELPERS ── */
    var SVG_ESTRELLA = '<svg class="exito__estrella" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 .5l1.35 2.74 3.02.44-2.18 2.13.51 3-2.7-1.42L3.3 8.81l.51-3L1.63 3.68l3.02-.44z" fill="#c9a84c"/></svg>';

    var SVG_PIN = '<svg class="exito__lugar__pin" viewBox="0 0 8 10" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 0C2.07 0 .5 1.57.5 3.5c0 2.63 3.5 6.5 3.5 6.5s3.5-3.87 3.5-6.5C7.5 1.57 5.93 0 4 0zm0 4.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" fill="#555570"/></svg>';

    var SVG_CHECK = '<svg class="exito__verificado__icono" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M2 6l2.8 2.8L10 3.5" stroke="#4ade80" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

    /* ── CONFIG ── */
    var MOSTRAR_INICIO = 8;
    var BATCH = 5;
    var mostrados = MOSTRAR_INICIO;

    var grid = document.getElementById('js__exito__grid');
    var btn = document.getElementById('js__exito__btn');
    var contador = document.getElementById('js__exito__contador');

    /* ── CREAR CARD ── */
    function crearCard(datos, indice) {
        var card = document.createElement('article');
        card.className = 'exito__card';
        card.setAttribute('aria-label', 'Testimonio de ' + datos.cliente + ' — ' + datos.auto);
        card.style.transitionDelay = (indice % 5) * 0.06 + 's';

        card.innerHTML =
            '<div class="exito__imagen__wrap">' +
            '<img class="exito__imagen" src="' + datos.img + '" alt="' + datos.cliente + ' con su ' + datos.auto + '" loading="lazy" />' +
            '<div class="exito__imagen__overlay" aria-hidden="true"></div>' +
            '</div>' +
            '<div class="exito__cuerpo">' +
            '<p class="exito__auto">' + datos.auto + '</p>' +
            '<p class="exito__cliente">' + datos.cliente + '</p>' +
            '<div class="exito__estrellas" aria-label="5 estrellas de 5">' + SVG_ESTRELLA.repeat(5) + '</div>' +
            '<p class="exito__descripcion">' + datos.desc + '</p>' +
            '</div>';

        return card;
    }

    /* ── RENDER BATCH ── */
    function renderBatch(desde, hasta) {
        var frag = document.createDocumentFragment();
        var limite = Math.min(hasta, AUTOS.length);
        for (var i = desde; i < limite; i++) {
            frag.appendChild(crearCard(AUTOS[i], i - desde));
        }
        grid.appendChild(frag);

        requestAnimationFrame(function () {
            var cards = grid.querySelectorAll('.exito__card:not(.exito__card--visible)');
            for (var j = 0; j < cards.length; j++) {
                (function (card, delay) {
                    setTimeout(function () {
                        card.classList.add('exito__card--visible');
                    }, delay);
                })(cards[j], j * 65);
            }
        });
    }

    /* ── ACTUALIZAR CONTADOR ── */
    function actualizarContador() {
        var restantes = AUTOS.length - mostrados;
        if (restantes > 0) {
            btn.style.display = 'inline-flex';
            contador.textContent = 'Mostrando ' + mostrados + ' de ' + AUTOS.length + ' testimonios';
        } else {
            btn.style.display = 'none';
            contador.textContent = 'Mostrando todos los ' + AUTOS.length + ' testimonios';
        }
    }

    /* ── INIT ── */
    renderBatch(0, mostrados);
    actualizarContador();

    /* ── VER MÁS ── */
    btn.addEventListener('click', function () {
        var desde = mostrados;
        mostrados = Math.min(mostrados + BATCH, AUTOS.length);
        renderBatch(desde, mostrados);
        actualizarContador();

        setTimeout(function () {
            var nuevas = grid.querySelectorAll('.exito__card');
            if (nuevas[desde]) {
                nuevas[desde].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
    });

    /* ── FORMULARIO WHATSAPP ── */
    var formContacto = document.querySelector('.contacto__form');
    if (formContacto) {
        formContacto.addEventListener('submit', function (e) {
            e.preventDefault();
            var nombre = document.getElementById('nombre').value;
            var consulta = document.getElementById('consulta').value;
            var numero = '543815411429';
            var mensaje = 'Hola! Mi nombre es ' + nombre + '. Tengo la siguiente consulta: ' + consulta;
            var url = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(mensaje);
            window.open(url, '_blank');
            formContacto.reset(); // Limpiar campos
        });
    }

    /* ── ANIMACIÓN DE CONTEO (STARS) ── */
    var statsContainer = document.querySelector('.nosotros__stats');
    var animated = false;

    if (statsContainer && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting && !animated) {
                animated = true;
                var nums = document.querySelectorAll('.nosotros__stat-num');
                nums.forEach(function (num) {
                    var target = parseInt(num.getAttribute('data-val'));
                    var count = 0;
                    var speed = 2000 / target; // Duración total aprox 2s

                    var updateCount = function () {
                        var increment = target / 50; // Más rápido (menos pasos)
                        if (count < target) {
                            count += increment;
                            num.innerText = '+' + Math.ceil(count);
                            setTimeout(updateCount, 15); // Intervalo más corto
                        } else {
                            num.innerText = '+' + target;
                        }
                    };
                    updateCount();
                });
            }
        }, { threshold: 0.5 });
        observer.observe(statsContainer);
    }

})();