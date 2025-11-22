const productos = [
    //frutas
    { id: '1', nombre: 'Mango Kent', precio: 6.00, especificacion: 'el Kg', categoria: 'frutas', img: 'mango kent.jpg' },
    { id: '2', nombre: 'Lúcuma', precio: 12.00, especificacion: 'el Kg', categoria: 'frutas', img: 'Lúcuma.jpg' },
    { id: '3', nombre: 'Palta Hass', precio: 9.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Palta Hass.jpg' },
    { id: '4', nombre: 'Mandarina', precio: 5.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Mandarina.jpg' },
    { id: '5', nombre: 'Limón S', precio: 4.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Limón S.jpg' },
    { id: '6', nombre: 'Uva Red Globe', precio: 7.90, especificacion: 'el Kg', categoria: 'frutas', img: 'Uva Red Globe.jpg' },
    { id: '7', nombre: 'Granada', precio: 6.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Granada.jpg' },
    { id: '8', nombre: 'Higo', precio: 10.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Higo.jpg' },
    { id: '9', nombre: 'Maracuyá', precio: 8.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Maracuyá.jpg' },
    { id: '10', nombre: 'Tumbo', precio: 7.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Tumbo.jpg' },
    { id: '11', nombre: 'Aguaymanto (Golden Berry)', precio: 15.00, especificacion: 'el Kg', categoria: 'frutas', img: 'Aguaymanto (Golden Berry).jpg' },
    { id: '12', nombre: 'Chirimoya', precio: 11.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Chirimoya.jpg' },
    { id: '13', nombre: 'Tuna', precio: 4.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Tuna.jpg' },
    { id: '14', nombre: 'Coco', precio: 2.00, especificacion: 'la unidad', categoria: 'frutas', img: 'coco.jpg' },
    { id: '15', nombre: 'Pepino Dulce', precio: 5.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Pepino Dulce.jpg' },
    { id: '16', nombre: 'Mora Andina', precio: 9.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Mora Andina.jpg' },
    { id: '17', nombre: 'Capulí', precio: 8.90, especificacion: 'el Kg', categoria: 'frutas', img: 'Capulí.jpg' },
    { id: '18', nombre: 'Granadilla', precio: 12.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Granadilla.jpg' },
    { id: '19', nombre: 'Ciruela', precio: 7.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Ciruela.jpg' },
    { id: '20', nombre: 'Durazno', precio: 8.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Durazno.jpg' },
    { id: '21', nombre: 'Plátano', precio: 3.50, especificacion: 'el manojo', categoria: 'frutas', img: 'Platano.jpg' },
    { id: '22', nombre: 'Cocona', precio: 6.80, especificacion: 'el Kg', categoria: 'frutas', img: 'Cocona.jpg' },
    { id: '23', nombre: 'Camu Camu', precio: 18.00, especificacion: 'el Kg', categoria: 'frutas', img: 'Camu Camu.jpg' },
    { id: '24', nombre: 'Aguaje', precio: 9.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Aguaje.jpg' },
    { id: '25', nombre: 'Pijuayo', precio: 7.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Pijuayo.jpg' },
    { id: '26', nombre: 'Carambola', precio: 8.90, especificacion: 'el Kg', categoria: 'frutas', img: 'Carambola.jpg' },
    { id: '27', nombre: 'Pacay', precio: 5.00, especificacion: 'el Kg', categoria: 'frutas', img: 'Pacay.png' },
    { id: '28', nombre: 'Cacao', precio: 30.00, especificacion: 'el Kg', categoria: 'frutas', img: 'cacao.jpg' },
    { id: '29', nombre: 'Guayaba', precio: 6.50, especificacion: 'el Kg', categoria: 'frutas', img: 'Guayaba.jpg' },
    { id: '30', nombre: 'Caimito', precio: 8.20, especificacion: 'el Kg', categoria: 'frutas', img: 'Caimito.jpg' },

    //verduras
    { id: '31', nombre: 'Lechuga Crespa', precio: 3.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Lechuga Crespa.jpg' },
    { id: '32', nombre: 'Repollo', precio: 4.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Repollo.jpg' },
    { id: '33', nombre: 'Espinaca', precio: 3.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Espinaca.jpg' },
    { id: '34', nombre: 'Culantro', precio: 3.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Culantro.jpg' },
    { id: '35', nombre: 'Coliflor', precio: 6.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Coliflor.jpg' },
    { id: '36', nombre: 'Brócoli', precio: 5.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Brócoli.jpg' },
    { id: '37', nombre: 'Apio', precio: 2.90, especificacion: 'el Kg', categoria: 'verduras', img: 'Apio.jpg' },
    { id: '38', nombre: 'Perejil', precio: 2.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Perejil.jpg' },
    { id: '39', nombre: 'Cilantro', precio: 2.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Cilantro.jpg' },
    { id: '40', nombre: 'Albahaca', precio: 3.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Albahaca.jpg' },
    { id: '41', nombre: 'Col China', precio: 4.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Col China.jpg' },
    { id: '42', nombre: 'Col Morada', precio: 5.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Col Morada.jpg' },
    { id: '43', nombre: 'Col Rizada', precio: 4.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Col Rizada.jpg' },
    { id: '44', nombre: 'Rúcula', precio: 4.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Rúcula.jpg' },
    { id: '45', nombre: 'Choclo', precio: 5.50, especificacion: 'el Kg', categoria: 'verduras', img: 'choclo.jpg' },
    { id: '46', nombre: 'Berro', precio: 3.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Berro.jpg' },
    { id: '47', nombre: 'Hinojo', precio: 4.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Hinojo.jpg' },
    { id: '49', nombre: 'Mostaza Verde', precio: 3.90, especificacion: 'el Kg', categoria: 'verduras', img: 'Mostaza Verde.jpg' },
    { id: '51', nombre: 'Alcachofa', precio: 7.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Alcachofa.jpg' },
    { id: '52', nombre: 'Espárrago', precio: 12.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Espárrago.jpg' },
    { id: '53', nombre: 'Pimiento Rojo', precio: 6.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Pimiento Rojo.jpg' },
    { id: '54', nombre: 'Pimiento Verde', precio: 5.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Pimiento Verde.jpg' },
    { id: '55', nombre: 'Pimiento Amarillo', precio: 6.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Pimiento Amarillo.jpg' },
    { id: '56', nombre: 'Pepino', precio: 3.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Pepino.jpg' },
    { id: '57', nombre: 'Calabacín', precio: 4.50, especificacion: 'el Kg', categoria: 'verduras', img: 'Calabacín.jpg' },
    { id: '58', nombre: 'Berenjena', precio: 5.20, especificacion: 'el Kg', categoria: 'verduras', img: 'Berenjena.jpg' },
    { id: '59', nombre: 'Okra', precio: 6.80, especificacion: 'el Kg', categoria: 'verduras', img: 'Okra.jpg' },
    { id: '60', nombre: 'Chayote', precio: 3.90, especificacion: 'el Kg', categoria: 'verduras', img: 'Chayote.jpg' },

    //hortalizas
    { id: '61', nombre: 'Papa Amarilla', precio: 4.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Papa Amarilla.jpg' },
    { id: '62', nombre: 'Papa Nativa', precio: 5.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Papa Nativa.jpg' },
    { id: '63', nombre: 'Papa Huayro', precio: 4.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Papa Huayro.jpg' },
    { id: '64', nombre: 'Papa Canchán', precio: 4.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Papa Canchán.jpg' },
    { id: '65', nombre: 'Camote', precio: 3.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Camote.jpg' },
    { id: '66', nombre: 'Yuca', precio: 3.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Yuca.jpg' },
    { id: '67', nombre: 'Zanahoria', precio: 2.90, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Zanahoria.jpg' },
    { id: '68', nombre: 'Rábano', precio: 2.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Rábano.jpg' },
    { id: '69', nombre: 'Betarraga', precio: 3.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Betarraga.jpg' },
    { id: '70', nombre: 'Pituca', precio: 4.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'pituca.jpg' },
    { id: '71', nombre: 'Tomate Cherry', precio: 8.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Tomate Cherry.jpg' },
    { id: '72', nombre: 'Tomate Limatino', precio: 5.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Tomate Limatino.jpg' },
    { id: '73', nombre: 'Tomate Perita', precio: 4.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Tomate Perita.jpg' },
    { id: '74', nombre: 'Pepinillo', precio: 6.20, especificacion: 'el tarro', categoria: 'hortalizas', img: 'Pepinillo.jpg' },
    { id: '75', nombre: 'Zapallo Loche', precio: 7.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Zapallo Loche.png' },
    { id: '76', nombre: 'Zapallo Macre', precio: 6.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Zapallo Macre.png' },
    { id: '77', nombre: 'Ají Limo', precio: 9.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Ají Limo.jpg' },
    { id: '78', nombre: 'Ají Amarillo', precio: 8.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Ají Amarillo.jpg' },
    { id: '79', nombre: 'Ají Panca', precio: 8.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Ají Panca.jpg' },
    { id: '80', nombre: 'Rocoto', precio: 10.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Rocoto.jpg' },
    { id: '81', nombre: 'Cebolla Roja', precio: 3.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Cebolla Roja.jpg' },
    { id: '82', nombre: 'Cebolla Amarilla', precio: 3.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Cebolla Amarilla.jpg' },
    { id: '83', nombre: 'Ajo', precio: 12.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Ajo.webp' },
    { id: '84', nombre: 'Cebolla China', precio: 4.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Cebolla China.jpg' },
    { id: '86', nombre: 'Cúrcuma', precio: 14.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Cúrcuma.jpg' },
    { id: '87', nombre: 'Kion o jengibre', precio: 13.50, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Kion.jpg' },
    { id: '88', nombre: 'Poro', precio: 5.80, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Poro.jpg' },
    { id: '89', nombre: 'Nabo', precio: 4.20, especificacion: 'el Kg', categoria: 'hortalizas', img: 'Nabo.jpg' },

    // otros
    { id: '91', nombre: 'Miel Pura de Abeja', precio: 25.00, especificacion: 'el tarro de 1L', categoria: 'naturales', img: 'Miel Pura de Abeja.jpg' },
    { id: '92', nombre: 'Café Orgánico Molido', precio: 18.00, especificacion: 'el tarro de 300g', categoria: 'naturales', img: 'Café Orgánico Molido.jpg' },
    { id: '93', nombre: 'Aceite de Coco Virgen', precio: 22.00, especificacion: 'el pomo de 500ml', categoria: 'naturales', img: 'Aceite de Coco Virgen.jpg' },
    { id: '95', nombre: 'Quinua Real Blanca', precio: 7.00, especificacion: 'el Kg', categoria: 'naturales', img: 'Quinua Real Blanca.jpg' },
    { id: '96', nombre: 'Kiwicha Orgánica', precio: 10.00, especificacion: 'el Kg', categoria: 'naturales', img: 'Kiwicha Orgánica.jpg' },
    { id: '97', nombre: 'Cañihua Tostada', precio: 8.50, especificacion: 'el Kg', categoria: 'naturales', img: 'Cañihua Tostada.jpg' },
    { id: '98', nombre: 'Harina de Plátano', precio: 10.00, especificacion: 'el Kg', categoria: 'naturales', img: 'Harina de Plátano.jpg' },
    { id: '99', nombre: 'Maca en Polvo', precio: 9.00, especificacion: 'el Kg', categoria: 'naturales', img: 'Maca en Polvo.png' },
];


document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('productos-container');
    const filtros = document.querySelectorAll('.boton-filtro');

    const mostrarProductos = (filtro = 'all') => {
        contenedor.innerHTML = '';
        const productosFiltrados = filtro === 'all' ? productos : productos.filter(p => p.categoria === filtro);

        productosFiltrados.forEach(producto => {
            const columna = document.createElement('div');
            columna.className = 'tarjeta-producto';
            columna.innerHTML = `
                <img src="assets/img/${producto.img}" class="imagen-producto" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/300x200/28a745/ffffff?text=${encodeURIComponent(producto.nombre)}'">
                <div class="cuerpo-tarjeta">
                    <h5>${producto.nombre}</h5>
                    <p class="precio">S/ ${producto.precio} ${producto.especificacion}</p>
                    <button class="boton boton-secundario agregar-carrito" 
                            data-id="${producto.id}" 
                            data-name="${producto.nombre}" 
                            data-price="${producto.precio}"
                            data-especificacion="${producto.especificacion}"
                            data-img="${producto.img}">
                        Agregar al carrito
                    </button>
                </div>
            `;
            contenedor.appendChild(columna);
        });
    };

    filtros.forEach(boton => {
        boton.addEventListener('click', () => {
            filtros.forEach(b => b.classList.remove('activo'));
            boton.classList.add('activo');
            const filtro = boton.getAttribute('data-filter');
            mostrarProductos(filtro);
        });
    });

    
    mostrarProductos();

    // registrar producto
    contenedor.addEventListener('click', e => {
        if (e.target.classList.contains('agregar-carrito')) {
            const id = e.target.dataset.id;
            const nombre = e.target.dataset.name;
            const precio = e.target.dataset.price;
            const especificacion = e.target.dataset.especificacion;
            const img = e.target.dataset.img;
            
            // agregar al carro
            if (typeof agregarAlCarrito === 'function') {
                agregarAlCarrito({ id, nombre, precio: parseFloat(precio), especificacion, img });
            }
        }
    });
});