// =========================================================================
// APLICACIÓN PRINCIPAL DE MAKEUP GLOW CON VUE 3
// =========================================================================
const { createApp } = Vue;

createApp({
    // 1. ESTADO REACTIVO (datos de la aplicación)
    data() {
        return {
            // Almacena la categoría elegida en el <select>
            categoriaSeleccionada: 'Todos',
            // Arreglo de productos agregados al carrito
            carrito: [],
            // Catálogo inicial de productos de Makeup Glow
            productos: [
                {
                    id: 1,
                    nombre: 'Rubor Compacto',
                    descripcion: 'Aporta color y frescura a tus mejillas.',
                    precio: 9.99,
                    categoria: 'Maquillaje',
                    imagen: '/imagenes/Iluminador.jpg'
                },
                {
                    id: 2,
                    nombre: 'Máscara de Pestañas',
                    descripcion: 'Realza y define tus pestañas.',
                    precio: 8.50,
                    categoria: 'Maquillaje',
                    imagen: '/imagenes/Labial.jpg'
                },
                {
                    id: 3,
                    nombre: 'Crema Facial',
                    descripcion: 'Hidrata y cuida tu piel.',
                    precio: 12.99,
                    categoria: 'Facial',
                    imagen: '/imagenes/Crema.jpg'
                },
                {
                    id: 4,
                    nombre: 'Shampoo Capilar',
                    descripcion: 'Limpia y fortalece el cabello.',
                    precio: 10.50,
                    categoria: 'Capilar',
                    imagen: '/imagenes/Shampoo.jpg'
                },
                {
                    id: 5,
                    nombre: 'Labial Matte',
                    descripcion: 'Labial de larga duración con acabado mate.',
                    precio: 8.99,
                    categoria: 'Maquillaje',
                    imagen: '/imagenes/Labial.jpg'
                },
                {
                    id: 6,
                    nombre: 'Base de Maquillaje',
                    descripcion: 'Base ligera para un acabado natural.',
                    precio: 15.99,
                    categoria: 'Maquillaje',
                    imagen: '/imagenes/Base.jpg'
                }
            ]
        };
    },

    // 2. PROPIEDADES COMPUTADAS (se recalculan automáticamente al cambiar datos)
    computed: {
        // Filtra la lista de productos según la categoría seleccionada
        productosFiltrados() {
            if (this.categoriaSeleccionada === 'Todos') {
                return this.productos;
            }
            return this.productos.filter(
                (producto) => producto.categoria === this.categoriaSeleccionada
            );
        },
        // Calcula el monto total a pagar en el carrito
        totalCarrito() {
            return this.carrito.reduce((suma, item) => suma + Number(item.precio), 0);
        },
        // Devuelve la cantidad de artículos en el carrito
        cantidadTotalCarrito() {
            return this.carrito.length;
        }
    },

    // 3. MÉTODOS (acciones disparadas por eventos @click del usuario)
    methods: {
        // Agrega un producto al carrito
        agregarAlCarrito(producto) {
            this.carrito.push(producto);
        },
        // Elimina un producto puntual del carrito por su índice
        eliminarDelCarrito(index) {
            this.carrito.splice(index, 1);
        },
        // Vacía todo el carrito
        vaciarCarrito() {
            this.carrito = [];
        },
        // Abre el modal de Bootstrap con la información detallada del producto
        verDetalles(producto) {
            const titulo = document.getElementById('modal-titulo');
            const texto = document.getElementById('modal-texto');
            const modalEl = document.getElementById('modalProducto');

            if (titulo && texto && modalEl && window.bootstrap) {
                titulo.textContent = producto.nombre;
                texto.innerHTML = `
                    <p><strong>Categoría:</strong> ${producto.categoria}</p>
                    <p>${producto.descripcion}</p>
                    <p class="fs-5 text-primary"><strong>Precio: B/. ${Number(producto.precio).toFixed(2)}</strong></p>
                `;
                const modal = new bootstrap.Modal(modalEl);
                modal.show();
            }
        }
    },

    // 4. CICLO DE VIDA: al montar la app, intenta sincronizar con /api/menu si existe
    async mounted() {
        try {
            const respuesta = await fetch('/api/menu');
            if (respuesta.ok) {
                const datosApi = await respuesta.json();
                if (Array.isArray(datosApi) && datosApi.length > 0) {
                    this.productos = datosApi;
                }
            }
        } catch (error) {
            // Si el endpoint no está activo o usa datos locales, conserva el catálogo local sin romper la app
            console.info('Usando catálogo local de productos.');
        }
    }
}).mount('#app-vue');

// =========================================================================
// FUNCIONALIDADES COMPLEMENTARIAS (Audio, Canvas, Menú móvil y Chart.js)
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // Botón de música de fondo
    const audio = document.getElementById('mi-audio');
    const btnAudio = document.getElementById('btn-audio');
    if (audio && btnAudio) {
        btnAudio.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                btnAudio.textContent = 'Pausar Música';
            } else {
                audio.pause();
                btnAudio.textContent = 'Reproducir Música';
            }
        });
    }

    // Insignia oficial en Canvas
    const canvas = document.getElementById('mi-canvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#d63384';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Makeup Glow', 100, 95);
        ctx.font = '14px sans-serif';
        ctx.fillStyle = '#6c757d';
        ctx.fillText('✨ Belleza & Estilo ✨', 100, 120);
    }

    // Menú responsive (pantalla angosta)
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');
    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('activo');
        });
    }

    // Gráfico de precios con Chart.js
    const ctxGrafico = document.getElementById('grafico-precios');
    if (ctxGrafico && window.Chart) {
        new Chart(ctxGrafico, {
            type: 'bar',
            data: {
                labels: ['Rubor', 'Máscara', 'Crema Facial', 'Shampoo', 'Labial Matte', 'Base'],
                datasets: [{
                    label: 'Precio en B/.',
                    data: [9.99, 8.50, 12.99, 10.50, 8.99, 15.99],
                    backgroundColor: 'rgba(214, 51, 132, 0.6)',
                    borderColor: 'rgba(214, 51, 132, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    }
});