document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navbar Sticky: Cambia de transparente a negro sólido al bajar
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Menú Hamburguesa (Móvil)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle){
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 3. Cerrar menú al hacer clic en un enlace (Móvil)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});

/* =========================================
   LÓGICA CARRUSEL 3D (COVERFLOW)
   ========================================= */
const init3DCarousel = () => {
    const items = document.querySelectorAll('.c-item');
    const prevBtn = document.querySelector('.prev-btn-3d');
    const nextBtn = document.querySelector('.next-btn-3d');
    const dotsContainer = document.querySelector('.dots-container-3d');
    
    if (items.length === 0) return;

    let currentIndex = 0; // Empezamos en la primera imagen

    // 1. Crear los puntos (dots) dinámicamente según la cantidad de imágenes
    items.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot-3d');
        if (index === 0) dot.classList.add('active');
        
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
        
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot-3d');

    // 2. Función principal de actualización
    const updateCarousel = () => {
        // Limpiamos clases
        items.forEach(item => {
            item.classList.remove('active', 'prev', 'next');
            // Ocultamos las que no son relevantes (opcional, CSS ya maneja opacidad)
            item.style.opacity = '0'; 
        });
        dots.forEach(dot => dot.classList.remove('active'));

        // Asignamos clases según el índice actual
        
        // CENTRAL (Active)
        items[currentIndex].classList.add('active');
        items[currentIndex].style.opacity = '1';

        // PREVIA (Izquierda)
        // Usamos módulo para permitir "vuelta" si quieres infinito, 
        // pero para simpleza visual, verificamos límites:
        const prevIndex = (currentIndex - 1 + items.length) % items.length;
        items[prevIndex].classList.add('prev');
        items[prevIndex].style.opacity = '0.6';

        // SIGUIENTE (Derecha)
        const nextIndex = (currentIndex + 1) % items.length;
        items[nextIndex].classList.add('next');
        items[nextIndex].style.opacity = '0.6';

        // Actualizar punto
        dots[currentIndex].classList.add('active');
    };

    // 3. Event Listeners para botones
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % items.length; // Ciclo infinito
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + items.length) % items.length; // Ciclo infinito
        updateCarousel();
    });

    // Iniciar
    updateCarousel();
};

/* =========================================
   LÓGICA BOTONES REDES SOCIALES
   ========================================= */
const initSocialButtons = () => {
    // Mapeo de redes sociales con sus URLs - ACTUALIZA AQUÍ TUS PERFILES
    const socialLinks = {
        'facebook': 'https://www.facebook.com/tu-usuario',
        'instagram': 'https://www.instagram.com/mariano.sanchez666?igsh=MWU0dXMwcGhlNWJrdA==,
        'whatsapp': 'https://wa.me/tu-numero'
    };

    // Buscar botones con atributo data-social
    document.querySelectorAll('[data-social]').forEach(element => {
        const socialNetwork = element.getAttribute('data-social').toLowerCase();
        
        if (socialLinks[socialNetwork]) {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                window.open(socialLinks[socialNetwork], '_blank');
            });
        }
    });
};

// Llamar cuando carga la página
document.addEventListener('DOMContentLoaded', () => {
    init3DCarousel();
    initSocialButtons();
});