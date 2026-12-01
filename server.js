const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Sirve los archivos estáticos (index.html, estilos.css, js/app.js, etc.) desde la carpeta raíz
app.use(express.static(__dirname));

// Endpoint de ejemplo /api/menu
app.get('/api/menu', (req, res) => {
  res.json([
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
      imagen: '/imagenes/LabialP.jpg'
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
      imagen: '/imagenes/LabialM.jpg'
    },
    {
      id: 6,
      nombre: 'Base de Maquillaje',
      descripcion: 'Base ligera para un acabado natural.',
      precio: 15.99,
      categoria: 'Maquillaje',
      imagen: '/imagenes/Base.jpg'
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
//Actualización del portafolio de Mariam