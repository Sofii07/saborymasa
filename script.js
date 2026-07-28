let carrito = [];

function agregar(nombre, precio){

    let producto = carrito.find(item => item.nombre === nombre);

    if(producto){

        producto.cantidad++;

    }else{

        carrito.push({
            nombre:nombre,
            precio:precio,
            cantidad:1
        });

    }

    actualizarCarrito();

}

function sumar(index){

    carrito[index].cantidad++;

    actualizarCarrito();

}

function restar(index){

    carrito[index].cantidad--;

    if(carrito[index].cantidad <= 0){

        carrito.splice(index,1);

    }

    actualizarCarrito();

}

function vaciarCarrito(){

    carrito=[];

    actualizarCarrito();

}

function actualizarCarrito(){

    let lista=document.getElementById("lista");

    lista.innerHTML="";

    let total=0;

    carrito.forEach((producto,index)=>{

        total += producto.precio * producto.cantidad;

        lista.innerHTML += `
        <div class="item-carrito">

            <div>

                <h4>${producto.nombre}</h4>

                <small>$${producto.precio.toFixed(2)} c/u</small>

            </div>

            <div class="controles">

                <button onclick="restar(${index})">-</button>

                <span>${producto.cantidad}</span>

                <button onclick="sumar(${index})">+</button>

            </div>

            <div>

                <strong>$${(producto.precio*producto.cantidad).toFixed(2)}</strong>

            </div>

        </div>
        `;

    });

    document.getElementById("contador").innerText =
    carrito.reduce((a,b)=>a+b.cantidad,0);

    document.getElementById("total").innerText =
    "$"+total.toFixed(2);

}

function enviarWhatsapp(){

    if(carrito.length==0){

        alert("Tu carrito está vacío.");

        return;

    }

    let mensaje="Hola, quisiera realizar el siguiente pedido:%0A%0A";

    let total=0;

    carrito.forEach(producto=>{

        mensaje +=
        `• ${producto.nombre} x${producto.cantidad} = $${(producto.precio*producto.cantidad).toFixed(2)}%0A`;

        total += producto.precio*producto.cantidad;

    });

    mensaje += "%0A";
    mensaje += "Total: $" + total.toFixed(2);

    let numero="50763482169";

    window.open(`https://wa.me/${numero}?text=${mensaje}`);

}