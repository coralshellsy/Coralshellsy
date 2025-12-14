/**
 * CORALSHELLSY - SISTEMA DE TIENDA VIRTUAL
 * JavaScript principal para todas las páginas
 */

// ===== CONFIGURACIÓN INICIAL =====
const STORAGE_KEY = 'coralshellsy_cart';
const WHATSAPP_NUMBER = '18094860923';

// ===== DATOS DE PRODUCTOS =====
const productos = {
    pulseras: [
        {
            id: 1,
            nombre: "Pulsera Concha Marina",
            descripcion: "Con detalles en nácar natural y plata 925. Perfecta para el día a día.",
            precio: 1250.00,
            categoria: "pulseras",
            subcategoria: "concha",
            imagenes: [
                "https://images.unsplash.com/photo-1590649887895-5d57d10d6e47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Plata", "Dorado Rosa"],
            material: "Plata 925 y nácar natural",
            disponible: true
        },
        {
            id: 2,
            nombre: "Pulsera Sirena",
            descripcion: "Perlas naturales y charms de estrella de mar. Diseño elegante y femenino.",
            precio: 1550.00,
            categoria: "pulseras",
            subcategoria: "perla",
            imagenes: [
                "https://images.unsplash.com/photo-1519415711931-702deacf5be8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Dorado", "Plateado"],
            material: "Perlas cultivadas y acero inoxidable",
            disponible: true
        },
        {
            id: 3,
            nombre: "Pulsera Capitana",
            descripcion: "Cuerda náutica con dije de ancla en plata. Estilo casual y moderno.",
            precio: 980.00,
            categoria: "pulseras",
            subcategoria: "ancla",
            imagenes: [
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1594576722512-582d5577dc56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Azul Marino", "Blanco"],
            material: "Cuerda náutica y plata",
            disponible: true
        },
        {
            id: 4,
            nombre: "Pulsera Coral Azul",
            descripcion: "Cuentas de coral azul y conchas blancas. Colores vibrantes del mar.",
            precio: 1350.00,
            categoria: "pulseras",
            subcategoria: "concha",
            imagenes: [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1590649887895-5d57d10d6e47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Azul", "Blanco"],
            material: "Cuentas de coral y conchas",
            disponible: true
        },
        {
            id: 5,
            nombre: "Pulsera Atardecer",
            descripcion: "Perlas rosadas y doradas estilo sunset. Inspirada en los atardeceres playeros.",
            precio: 1650.00,
            categoria: "pulseras",
            subcategoria: "perla",
            imagenes: [
                "https://images.unsplash.com/photo-1594576722512-582d5577dc56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Rosa", "Dorado"],
            material: "Perlas y oro rosa",
            disponible: true
        },
        {
            id: 6,
            nombre: "Pulsera Timón",
            descripcion: "Dije de timón náutico en oro rosa. Para las amantes de la navegación.",
            precio: 1200.00,
            categoria: "pulseras",
            subcategoria: "ancla",
            imagenes: [
                "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Oro Rosa", "Plata"],
            material: "Oro rosa 18k",
            disponible: true
        }
    ],
    collares: [
        {
            id: 7,
            nombre: "Collar Ola del Mar",
            descripcion: "Colgante en forma de ola en plata 925. Simboliza la fuerza y calma del mar.",
            precio: 1850.00,
            categoria: "collares",
            subcategoria: "ola",
            imagenes: [
                "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1594576722512-582d5577dc56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Plata", "Oro Blanco"],
            material: "Plata 925",
            disponible: true
        },
        {
            id: 8,
            nombre: "Collar Estrella Marina",
            descripcion: "Estrella de mar en oro rosa con zirconias. Brillo y elegancia.",
            precio: 2150.00,
            categoria: "collares",
            subcategoria: "estrella",
            imagenes: [
                "https://images.unsplash.com/photo-1594576722512-582d5577dc56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1518834103328-4dbb0d8400de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Oro Rosa", "Plata"],
            material: "Oro rosa y zirconias",
            disponible: true
        },
        {
            id: 9,
            nombre: "Collar Perla Blanca",
            descripcion: "Perla cultivada con cadena de plata. Clásico y atemporal.",
            precio: 2350.00,
            categoria: "collares",
            subcategoria: "perla",
            imagenes: [
                "https://images.unsplash.com/photo-1518834103328-4dbb0d8400de?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Blanco", "Plateado"],
            material: "Perla cultivada y plata",
            disponible: true
        }
    ],
    otros: [
        {
            id: 13,
            nombre: "Anillo Concha",
            descripcion: "Diseño de concha en plata con nácar. Detalle único para tus manos.",
            precio: 950.00,
            categoria: "otros",
            subcategoria: "anillos",
            imagenes: [
                "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Plata"],
            material: "Plata y nácar",
            disponible: true
        },
        {
            id: 15,
            nombre: "Aretes Concha Marina",
            descripcion: "Conchas pequeñas en plata 925. Perfectos para ocasiones especiales.",
            precio: 850.00,
            categoria: "otros",
            subcategoria: "aretes",
            imagenes: [
                "https://images.unsplash.com/photo-1590649887895-5d57d10d6e47?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Plata"],
            material: "Plata 925",
            disponible: true
        },
        {
            id: 17,
            nombre: "Set Sirena Completo",
            descripcion: "Collar, pulsera y aretes a juego. Look completo inspirado en el mar.",
            precio: 3500.00,
            categoria: "otros",
            subcategoria: "sets",
            imagenes: [
                "https://images.unsplash.com/photo-1519415711931-702deacf5be8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            ],
            colores: ["Plateado", "Dorado"],
            material: "Plata y acero inoxidable",
            disponible: true
        }
    ]
};

// ===== ESTADO GLOBAL =====
let carrito = [];
let productoActual = null;

// ===== ELEMENTOS DOM =====
const elementos = {
    cartIcon: document.getElementById('cartIcon'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartCount: document.getElementById('cartCount'),
    cartCountNav: document.getElementById('cartCountNav'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    menuToggle: document.getElementById('menuToggle'),
    mainNav: document.querySelector('.main-nav'),
    whatsappBtn: document.getElementById('whatsappBtn')
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    inicializarAplicacion();
});

function inicializarAplicacion() {
    // Cargar carrito desde localStorage
    cargarCarrito();
    
    // Inicializar event listeners
    inicializarEventListeners();
    
    // Actualizar interfaz
    actualizarCarritoUI();
    
    // Inicializar filtros si existen
    inicializarFiltros();
    
    // Inicializar navegación activa
    inicializarNavegacionActiva();
    
    // Añadir scroll suave
    inicializarScrollSuave();
}

// ===== GESTIÓN DEL CARRITO =====
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem(STORAGE_KEY);
    if (carritoGuardado) {
        try {
            carrito = JSON.parse(carritoGuardado);
        } catch (e) {
            console.error('Error al cargar el carrito:', e);
            carrito = [];
        }
    }
}

function guardarCarrito() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function agregarAlCarrito(productoId, cantidad = 1) {
    // Buscar producto en todas las categorías
    let producto = null;
    
    for (const categoria in productos) {
        const encontrado = productos[categoria].find(p => p.id === productoId);
        if (encontrado) {
            producto = encontrado;
            break;
        }
    }
    
    if (!producto) {
        mostrarNotificacion('Producto no encontrado', 'error');
        return;
    }
    
    // Verificar si ya está en el carrito
    const itemExistente = carrito.find(item => item.id === productoId);
    
    if (itemExistente) {
        itemExistente.cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad,
            imagen: producto.imagenes[0],
            categoria: producto.categoria
        });
    }
    
    // Guardar y actualizar
    guardarCarrito();
    actualizarCarritoUI();
    mostrarNotificacion(`${producto.nombre} añadido al carrito`, 'success');
    
    // Mostrar carrito en móvil
    if (window.innerWidth < 992) {
        toggleCarrito();
    }
}

function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    guardarCarrito();
    actualizarCarritoUI();
    mostrarNotificacion('Producto eliminado del carrito', 'info');
}

function actualizarCantidad(productoId, nuevaCantidad) {
    if (nuevaCantidad < 1) {
        eliminarDelCarrito(productoId);
        return;
    }
    
    const item = carrito.find(item => item.id === productoId);
    if (item) {
        item.cantidad = nuevaCantidad;
        guardarCarrito();
        actualizarCarritoUI();
    }
}

function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
    mostrarNotificacion('Carrito vaciado', 'info');
}

// ===== INTERFAZ DEL CARRITO =====
function actualizarCarritoUI() {
    // Actualizar contadores
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    
    if (elementos.cartCount) elementos.cartCount.textContent = totalItems;
    if (elementos.cartCountNav) elementos.cartCountNav.textContent = totalItems;
    
    // Actualizar total
    if (elementos.cartTotal) {
        elementos.cartTotal.textContent = calcularTotal().toFixed(2);
    }
    
    // Actualizar lista de items
    if (elementos.cartItems) {
        renderizarItemsCarrito();
    }
    
    // Actualizar enlace de WhatsApp
    actualizarEnlaceWhatsApp();
}

function renderizarItemsCarrito() {
    if (carrito.length === 0) {
        elementos.cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag" style="font-size: 3rem; color: #ccc; margin-bottom: 1rem;"></i>
                <p style="color: #666; margin-bottom: 1.5rem;">Tu carrito está vacío</p>
                <a href="pulseras.html" class="btn" style="background: #1e88e5; color: white; padding: 0.75rem 1.5rem; border-radius: 8px; text-decoration: none;">
                    Explorar Productos
                </a>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        
        html += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.imagen}" alt="${item.nombre}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name" style="font-weight: 600; margin-bottom: 0.25rem;">${item.nombre}</div>
                    <div class="cart-item-price" style="color: #1e88e5; font-weight: bold; margin-bottom: 0.5rem;">RD$ ${item.precio.toFixed(2)}</div>
                    <div class="cart-item-actions" style="display: flex; align-items: center; gap: 0.5rem;">
                        <div class="quantity-selector" style="display: flex; align-items: center; border: 1px solid #ddd; border-radius: 8px; overflow: hidden;">
                            <button class="qty-btn minus" style="background: #f5f5f5; border: none; width: 30px; height: 30px; cursor: pointer;">
                                <i class="fas fa-minus" style="font-size: 0.8rem;"></i>
                            </button>
                            <input type="number" class="qty-input" value="${item.cantidad}" min="1" style="width: 40px; height: 30px; border: none; text-align: center; font-weight: bold;">
                            <button class="qty-btn plus" style="background: #f5f5f5; border: none; width: 30px; height: 30px; cursor: pointer;">
                                <i class="fas fa-plus" style="font-size: 0.8rem;"></i>
                            </button>
                        </div>
                        <button class="remove-item" style="background: none; border: none; color: #ff6b6b; cursor: pointer; font-size: 0.9rem;">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    elementos.cartItems.innerHTML = html;
    
    // Añadir event listeners a los nuevos elementos
    elementos.cartItems.querySelectorAll('.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').dataset.id);
            const item = carrito.find(item => item.id === itemId);
            if (item) {
                actualizarCantidad(itemId, item.cantidad - 1);
            }
        });
    });
    
    elementos.cartItems.querySelectorAll('.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').dataset.id);
            const item = carrito.find(item => item.id === itemId);
            if (item) {
                actualizarCantidad(itemId, item.cantidad + 1);
            }
        });
    });
    
    elementos.cartItems.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', function() {
            const itemId = parseInt(this.closest('.cart-item').dataset.id);
            const nuevaCantidad = parseInt(this.value);
            actualizarCantidad(itemId, nuevaCantidad);
        });
    });
    
    elementos.cartItems.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const itemId = parseInt(this.closest('.cart-item').dataset.id);
            eliminarDelCarrito(itemId);
        });
    });
}

// ===== WHATSAPP INTEGRATION =====
function actualizarEnlaceWhatsApp() {
    if (!elementos.whatsappBtn) return;
    
    if (carrito.length === 0) {
        elementos.whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20CoralShellsy,%20me%20interesan%20sus%20productos`;
        return;
    }
    
    let mensaje = 'Hola CoralShellsy, me gustaría hacer el siguiente pedido:%0A%0A';
    
    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre} - RD$ ${item.precio.toFixed(2)} x ${item.cantidad}%0A`;
    });
    
    const total = calcularTotal();
    mensaje += `%0ATotal: RD$ ${total.toFixed(2)}%0A%0A`;
    mensaje += 'Forma de pago: Pago contra entrega%0A';
    mensaje += '¡Gracias!';
    
    elementos.whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}`;
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) {
        mostrarNotificacion('Tu carrito está vacío', 'warning');
        return;
    }
    
    // Usar el enlace ya actualizado
    if (elementos.whatsappBtn) {
        window.open(elementos.whatsappBtn.href, '_blank');
        
        // Opcional: vaciar carrito después de enviar
        // setTimeout(() => {
        //     vaciarCarrito();
        //     toggleCarrito();
        // }, 1000);
    }
}

// ===== NAVEGACIÓN Y MENÚ =====
function toggleCarrito() {
    if (elementos.cartSidebar && elementos.cartOverlay) {
        elementos.cartSidebar.classList.toggle('active');
        elementos.cartOverlay.classList.toggle('active');
        document.body.style.overflow = elementos.cartSidebar.classList.contains('active') ? 'hidden' : '';
    }
}

function toggleMenu() {
    if (elementos.mainNav && elementos.menuToggle) {
        elementos.mainNav.classList.toggle('active');
    }
}

function inicializarNavegacionActiva() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (linkPage === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function inicializarScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#' || href.startsWith('#!')) return;
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = 80;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Cerrar menú móvil si está abierto
                    if (elementos.mainNav) {
                        elementos.mainNav.classList.remove('active');
                    }
                }
            }
        });
    });
}

// ===== FILTROS DE PRODUCTOS =====
function inicializarFiltros() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.dataset.filter;
            
            // Actualizar botones activos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar productos
            filtrarProductos(filter);
        });
    });
}

function filtrarProductos(filter) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const category = card.dataset.category;
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ===== NOTIFICACIONES =====
function mostrarNotificacion(mensaje, tipo = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${tipo}`;
    notification.innerHTML = `
        <span class="notification-message">${mensaje}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Estilos de notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${tipo === 'success' ? '#4caf50' : 
                    tipo === 'error' ? '#f44336' : 
                    tipo === 'warning' ? '#ff9800' : '#2196f3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Botón para cerrar
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(150%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// ===== EVENT LISTENERS =====
function inicializarEventListeners() {
    // Carrito
    if (elementos.cartIcon) {
        elementos.cartIcon.addEventListener('click', toggleCarrito);
    }
    
    if (elementos.closeCart) {
        elementos.closeCart.addEventListener('click', toggleCarrito);
    }
    
    if (elementos.cartOverlay) {
        elementos.cartOverlay.addEventListener('click', toggleCarrito);
    }
    
    // Menú móvil
    if (elementos.menuToggle) {
        elementos.menuToggle.addEventListener('click', toggleMenu);
    }
    
    // Checkout WhatsApp
    if (elementos.checkoutBtn) {
        elementos.checkoutBtn.addEventListener('click', enviarPedidoWhatsApp);
    }
    
    // Cerrar menú al hacer clic en enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (elementos.mainNav) {
                elementos.mainNav.classList.remove('active');
            }
        });
    });
    
    // Botones "Añadir al carrito" en productos
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-add-to-cart')) {
            const button = e.target.closest('.btn-add-to-cart');
            const productId = parseInt(button.dataset.id);
            agregarAlCarrito(productId);
        }
        
        if (e.target.closest('.add-to-cart-gallery')) {
            const button = e.target.closest('.add-to-cart-gallery');
            const productId = parseInt(button.dataset.id);
            const quantity = parseInt(document.getElementById('galleryQty')?.value || 1);
            agregarAlCarrito(productId, quantity);
        }
    });
    
    // Prevenir envío de formularios por defecto
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!this.hasAttribute('data-ajax')) {
                e.preventDefault();
            }
        });
    });
    
    // Manejar video de fondo
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo) {
        heroVideo.play().catch(error => {
            console.log('Autoplay prevenido, mostrando poster:', error);
        });
    }
}

// ===== FUNCIONES DE UTILIDAD =====
function formatearPrecio(precio) {
    return new Intl.NumberFormat('es-DO', {
        style: 'currency',
        currency: 'DOP',
        minimumFractionDigits: 2
    }).format(precio);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== INICIALIZACIÓN DE PRODUCTOS DINÁMICOS =====
function inicializarProductosDinamicos() {
    // Esta función se puede extender para cargar productos dinámicamente
    // desde una API o JSON externo
}

// ===== EXPORTAR FUNCIONES PARA USO GLOBAL =====
window.CoralShellsy = {
    agregarAlCarrito,
    eliminarDelCarrito,
    vaciarCarrito,
    toggleCarrito,
    mostrarNotificacion,
    formatearPrecio
};

// ===== MANEJAR EVENTOS DE PÁGINA =====
window.addEventListener('beforeunload', () => {
    // Guardar estado si es necesario
});

// ===== POLYFILLS PARA NAVEGADORES ANTIGUOS =====
if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        var el = this;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}

if (!Element.prototype.matches) {
    Element.prototype.matches = 
        Element.prototype.matchesSelector || 
        Element.prototype.mozMatchesSelector ||
        Element.prototype.msMatchesSelector || 
        Element.prototype.oMatchesSelector || 
        Element.prototype.webkitMatchesSelector ||
        function(s) {
            var matches = (this.document || this.ownerDocument).querySelectorAll(s),
                i = matches.length;
            while (--i >= 0 && matches.item(i) !== this) {}
            return i > -1;
        };
}