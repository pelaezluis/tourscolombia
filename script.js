// Datos de paquetes
const paquetes = [
    {
        id: 1,
        nombre: "Experiencia Cartagena",
        descripcion: "Descubre la magia de la ciudad amurallada con playas de ensueño",
        categoria: "playa",
        dias: 4,
        personas: 2,
        ubicaciones: ["Cartagena", "Islas del Rosario"],
        precio: "$1,299,000",
        precioNum: 1299000,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Llegada y recorrido por la ciudad vieja",
            "Día 2: Tour por las islas del Rosario",
            "Día 3: Playas y vida nocturna",
            "Día 4: Descanso y salida"
        ],
        incluye: [
            "Alojamiento 3 noches en hotel 4 estrellas",
            "Desayuno incluido",
            "Tours guiados",
            "Transporte incluido",
            "Seguro de viaje"
        ]
    },
    {
        id: 2,
        nombre: "Aventura Tayrona",
        descripcion: "Naturaleza salvaje donde la montaña se encuentra con el mar",
        categoria: "aventura",
        dias: 5,
        personas: 2,
        ubicaciones: ["Tayrona", "Santa Marta", "Ciudad Perdida"],
        precio: "$1,599,000",
        precioNum: 1599000,
        imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Llegada a Santa Marta",
            "Día 2-3: Parque Tayrona (caminatas y playas)",
            "Día 4: Ciudad Perdida trek",
            "Día 5: Retorno"
        ],
        incluye: [
            "Alojamiento 4 noches",
            "Todas las comidas",
            "Guía profesional",
            "Equipo de senderismo",
            "Entrada a Parque Tayrona"
        ]
    },
    {
        id: 3,
        nombre: "Ruta del Café",
        descripcion: "Conoce el corazón del café colombiano en el Eje Cafetero",
        categoria: "montaña",
        dias: 3,
        personas: 4,
        ubicaciones: ["Manizales", "Pereira", "Armenia"],
        precio: "$899,000",
        precioNum: 899000,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Llegada y recorrido por Manizales",
            "Día 2: Visita a hacienda cafetera",
            "Día 3: Tour por los pueblos del café"
        ],
        incluye: [
            "Alojamiento 2 noches",
            "Degustación de café premium",
            "Tours en haciendas",
            "Almuerzo tradicional",
            "Transporte local"
        ]
    },
    {
        id: 4,
        nombre: "Bogotá Cultural",
        descripcion: "Sumérgete en la historia y cultura de la capital colombiana",
        categoria: "ciudad",
        dias: 3,
        personas: 2,
        ubicaciones: ["Bogotá", "La Candelaria", "Monserrate"],
        precio: "$799,000",
        precioNum: 799000,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Museo del Oro y La Candelaria",
            "Día 2: Monserrate y gastronomía bogotana",
            "Día 3: Museos y vida nocturna"
        ],
        incluye: [
            "Alojamiento 2 noches hotel céntrico",
            "Entradas a museos",
            "Guía turístico en español",
            "2 cenas en restaurantes típicos",
            "Transporte incluido"
        ]
    },
    {
        id: 5,
        nombre: "Paraíso Tropical Completo",
        descripcion: "Combina playas, montaña y aventura en un único viaje",
        categoria: "aventura",
        dias: 8,
        personas: 2,
        ubicaciones: ["Cartagena", "Tayrona", "Santa Marta"],
        precio: "$2,499,000",
        precioNum: 2499000,
        imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
        itinerario: [
            "Días 1-2: Cartagena e islas",
            "Días 3-5: Tayrona y Santa Marta",
            "Días 6-7: Aventura en Ciudad Perdida",
            "Día 8: Retorno"
        ],
        incluye: [
            "Alojamiento 7 noches",
            "Todos los desayunos",
            "5 almuerzos",
            "Guías profesionales",
            "Transporte entre ciudades",
            "Seguro completo"
        ]
    },
    {
        id: 6,
        nombre: "Medellín Moderna",
        descripcion: "La ciudad de la innovación, transformación y eterna primavera",
        categoria: "ciudad",
        dias: 4,
        personas: 2,
        ubicaciones: ["Medellín", "Guatapé", "Comuna 13"],
        precio: "$1,099,000",
        precioNum: 1099000,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Tour por Medellín moderna",
            "Día 2: Comuna 13 y arte callejero",
            "Día 3: Guatapé y embalse",
            "Día 4: Vida nocturna y despedida"
        ],
        incluye: [
            "Alojamiento 3 noches",
            "Desayuno diario",
            "Tours guiados",
            "Cable car tour",
            "Entrada a Guatapé",
            "Transporte local"
        ]
    },
    {
        id: 7,
        nombre: "Playas del Caribe",
        descripcion: "Relax total en las playas más hermosas del Caribe colombiano",
        categoria: "playa",
        dias: 5,
        personas: 2,
        ubicaciones: ["San Andrés", "Providencia", "Playas vírgenes"],
        precio: "$1,799,000",
        precioNum: 1799000,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Llegada a San Andrés",
            "Día 2: Playas locales y snorkel",
            "Día 3: Providencia",
            "Día 4: Actividades acuáticas",
            "Día 5: Salida"
        ],
        incluye: [
            "Alojamiento 4 noches all-inclusive",
            "Todas las comidas",
            "Actividades acuáticas",
            "Equipo de snorkel",
            "Transporte inter-islas"
        ]
    },
    {
        id: 8,
        nombre: "Aventura Extrema",
        descripcion: "Para los más aventureros: paracaidismo, rafting y más",
        categoria: "aventura",
        dias: 6,
        personas: 1,
        ubicaciones: ["Valle del Cauca", "San Gil", "Río Magdalena"],
        precio: "$1,999,000",
        precioNum: 1999000,
        imagen: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop",
        itinerario: [
            "Día 1: Traslado y preparación",
            "Día 2: Paracaidismo",
            "Día 3: Rafting",
            "Día 4: Canyoning",
            "Día 5: Tirolesa",
            "Día 6: Descanso y salida"
        ],
        incluye: [
            "Alojamiento 5 noches",
            "Todas las comidas",
            "Equipo de protección",
            "Instructores certificados",
            "Seguros especializados",
            "Vídeos de las actividades"
        ]
    }
];

let paqueteFiltrado = "todos";
let paqueteActual = null;

// Cargar paquetes al iniciar
document.addEventListener('DOMContentLoaded', () => {
    mostrarPaquetes(paquetes);
    agregarEventosNavbar();
});

// Función para mostrar paquetes
function mostrarPaquetes(listaPaquetes) {
    const container = document.getElementById('paquetesContainer');
    container.innerHTML = '';

    listaPaquetes.forEach(paquete => {
        const card = document.createElement('div');
        card.className = 'paquete-card';
        card.innerHTML = `
            <div class="paquete-image" style="background-image: url('${paquete.imagen}')">
                <span class="paquete-badge">${paquete.categoria.toUpperCase()}</span>
            </div>
            <div class="paquete-content">
                <h3>${paquete.nombre}</h3>
                <p>${paquete.descripcion}</p>
                <div class="paquete-info">
                    <span>
                        <i class="fas fa-calendar"></i>
                        ${paquete.dias} días
                    </span>
                    <span>
                        <i class="fas fa-users"></i>
                        ${paquete.personas} personas
                    </span>
                    <span>
                        <i class="fas fa-map-marker-alt"></i>
                        ${paquete.ubicaciones.length} destinos
                    </span>
                </div>
                <div class="paquete-footer">
                    <span class="paquete-precio">${paquete.precio}</span>
                    <button class="ver-detalles" onclick="abrirModal(${paquete.id})">Ver Detalles</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Función para filtrar paquetes
function filtrarPaquetes(categoria) {
    paqueteFiltrado = categoria;
    
    // Actualizar botones activos
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filtrar y mostrar
    if (categoria === 'todos') {
        mostrarPaquetes(paquetes);
    } else {
        const filtrados = paquetes.filter(p => p.categoria === categoria);
        mostrarPaquetes(filtrados);
    }
}

// Función para abrir modal
function abrirModal(id) {
    paqueteActual = paquetes.find(p => p.id === id);
    
    if (paqueteActual) {
        document.getElementById('modalTitle').textContent = paqueteActual.nombre;
        document.getElementById('modalDescription').textContent = paqueteActual.descripcion;
        document.getElementById('modalDays').textContent = `${paqueteActual.dias} días / ${paqueteActual.dias - 1} noches`;
        document.getElementById('modalPeople').textContent = `Mínimo ${paqueteActual.personas} ${paqueteActual.personas === 1 ? 'persona' : 'personas'}`;
        document.getElementById('modalPlaces').textContent = paqueteActual.ubicaciones.join(', ');
        
        // Itinerario
        const itinerary = document.getElementById('modalItinerary');
        itinerary.innerHTML = '';
        paqueteActual.itinerario.forEach(dia => {
            const li = document.createElement('li');
            li.textContent = dia;
            itinerary.appendChild(li);
        });

        // Incluye
        const includes = document.getElementById('modalIncludes');
        includes.innerHTML = '';
        paqueteActual.incluye.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            includes.appendChild(li);
        });

        document.getElementById('modalPrice').textContent = paqueteActual.precio;
        document.getElementById('packageModal').style.display = 'block';
    }
}

// Función para cerrar modal
function cerrarModal() {
    document.getElementById('packageModal').style.display = 'none';
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('packageModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Función para reservar
function reservarPaquete() {
    if (paqueteActual) {
        alert(`¡Excelente! Tu reserva para "${paqueteActual.nombre}" ha sido registrada. Nos pondremos en contacto pronto.`);
        cerrarModal();
    }
}

// Función para enviar formulario de contacto
function enviarFormulario(event) {
    event.preventDefault();
    const form = event.target;
    const nombre = form.elements[0].value;
    const email = form.elements[1].value;
    const asunto = form.elements[2].value;
    
    alert(`Gracias ${nombre}, tu mensaje ha sido enviado. Nos contactaremos a ${email} pronto.`);
    form.reset();
}

// Función para suscribirse
function suscribirse(event) {
    event.preventDefault();
    const email = event.target.elements[0].value;
    alert(`¡Gracias! Te has suscrito con éxito a nuestro newsletter. Enviaremos ofertas especiales a ${email}`);
    event.target.reset();
}

// Evento para el menú hamburguesa
function agregarEventosNavbar() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.flexDirection = 'column';
            navLinks.style.backgroundColor = 'var(--secondary-color)';
            navLinks.style.padding = '1rem';
            navLinks.style.gap = '1rem';
        });
    }

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks) {
                navLinks.style.display = 'none';
            }
        });
    });
}

// Efecto de scroll para navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Animación de números al hacer scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
});

document.querySelectorAll('.paquete-card').forEach(card => {
    observer.observe(card);
});
