let carrito = JSON.parse(localStorage.getItem('cart')) || [];

function guardarCarrito() {
    localStorage.setItem('cart', JSON.stringify(carrito));
    actualizarInterfazCarrito();
}

function agregarAlCarrito(producto) {
    const existente = carrito.find(item => item.id === producto.id);
    existente ? existente.cantidad++ : carrito.push({ ...producto, cantidad: 1 });
    guardarCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
}

function actualizarCantidad(id, cambio) {
    const item = carrito.find(i => i.id === id);
    if (item) {
        item.cantidad = Math.max(1, item.cantidad + cambio);
        guardarCarrito();
    }
}

function actualizarInterfazCarrito() {
    const contador = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = contador);

    const itemsCarrito = document.getElementById('cart-items');
    if (!itemsCarrito) return;

    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    document.getElementById('cart-total').textContent = `S/ ${total.toFixed(2)}`;
    document.getElementById('checkout-btn').disabled = carrito.length === 0;

    itemsCarrito.innerHTML = carrito.length === 0 
        ? '<div class="text-center" style="padding: 3rem 0;"><p style="color: var(--secondary); margin-bottom: 1rem;">Tu carrito está vacío</p><a href="productos.html" class="boton boton-primero">Ir a Productos</a></div>'
        : carrito.map(item => `
            <div class="item-carrito">
                <div style="display: flex; flex-direction: column;">
                    <div style="display: flex; padding: 1rem; align-items: center;">
                        <img src="assets/img/${item.img || 'placeholder.jpg'}" style="width: 100px; height: 80px; object-fit: cover; border-radius: 0.375rem; margin-right: 1rem;" alt="${item.nombre}">
                        <div style="flex: 1;">
                            <h6 style="margin: 0 0 0.5rem 0;">${item.nombre}</h6>
                            <small style="color: var(--secondary);">S/ ${item.precio} ${item.especificacion || 'c/u'}</small>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <button class="boton" onclick="actualizarCantidad('${item.id}', -1)" style="padding: 0.25rem 0.5rem;">-</button>
                            <span style="font-weight: bold; min-width: 30px; text-align: center;">${item.cantidad}</span>
                            <button class="boton" onclick="actualizarCantidad('${item.id}', 1)" style="padding: 0.25rem 0.5rem;">+</button>
                            <button class="boton" onclick="eliminarDelCarrito('${item.id}')" style="background: var(--rojo); color: white; padding: 0.25rem 0.5rem; margin-left: 0.5rem;"><i class="bi bi-trash"></i></button>
                        </div>
                    </div>
                    <div style="padding: 1rem; background: var(--light); text-align: right;">
                        <strong>S/ ${(item.precio * item.cantidad).toFixed(2)}</strong>
                    </div>
                </div>
            </div>
        `).join('');
}

document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (confirm('¿Confirmar compra?')) {
        alert('¡Compra realizada con éxito! Te enviaremos un correo de confirmación.');
        carrito = [];
        guardarCarrito();
        window.location.href = 'index.html';
    }
});

function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 9999; background: var(--success); color: white; padding: 1rem; border-radius: 0.375rem; box-shadow: 0 4px 12px rgba(0,0,0,0.3);';
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    setTimeout(() => notificacion.remove(), 3000);
}

document.addEventListener('DOMContentLoaded', actualizarInterfazCarrito);