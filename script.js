// ======= PRODUCTOS =======
const productos = [
    {
        nombre: "Sweet Like Candy Ariana Grande",
        descripcion: "3.4 onzas, No probado en animales",
        precio: "-65% $670.00",
        imagen: "perfume1.jpeg"
    },
    {
        nombre: "ARIANA GRANDE - Cloud DAMA",
        descripcion: "100 ml EDP Spray, Larga duración",
        precio: "-46% $1,049.00",
        imagen: "perfume2.jpeg"
    },
    {
        nombre: "Thank U Next For Women By Ariana Grande",
        descripcion: "100 ml (Paquete de 1), Sexy",
        precio: "-11% $1,055.00",
        imagen: "perfume3.jpeg"
    },
    {
        nombre: "Ariana Grande - Ari Spray para mujer",
        descripcion: "3.4 onzas, No probado en animales",
        precio: "-65% $670.00",
        imagen: "perfume4.jpeg"
    },
    { 
        nombre: "Ariana Grande R.E.M. 100Ml Edp Spray",
        descripcion: "100Ml Edp Spray, Larga duración",
        precio: "-37% $1,096.45",
        imagen: "perfume5.jpeg"
    }
];

// ======= ESTRUCTURA HTML =======
document.body.innerHTML = `
    <header>
        <h1 id="titulo"> Perfumes de Ariana Grande </h1>
        <p>Descubre tu fragancia ideal — dulce, elegante y única </p>
    </header>

    <main id="catalogo"></main>

  
`;

// ======= INYECTAR PRODUCTOS =======
const contenedor = document.getElementById("catalogo");

productos.forEach(prod => {
    const tarjeta = document.createElement("div");
    tarjeta.classList.add("card");

    tarjeta.innerHTML = `
        <img src="${prod.imagen}" alt="${prod.nombre}">
        <h2>${prod.nombre}</h2>
        <p>${prod.descripcion}</p>
        <p class="precio">${prod.precio}</p>
        <button class="boton">Comprar</button>
    `;

    contenedor.appendChild(tarjeta);
});

// ======= ESTILOS =======
const estilo = document.createElement("style");
estilo.innerHTML = `
    body {
        font-family: 'Poppins', sans-serif;
        background: linear-gradient(135deg, #f5d0ff, #fbe0ff, #fef4ff);
        color: #4a235a;
        margin: 0;
        padding: 0;
    }

    header {
        background-color: #b566d3;
        color: white;
        text-align: center;
        padding: 30px 0;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    }

    /* ===== ANIMACIÓN DEL TÍTULO ===== */
    #titulo {
        display: inline-block;
        font-size: 2.5rem;
        letter-spacing: 2px;
        animation: moverTitulo 3s ease-in-out infinite alternate;
    }

    @keyframes moverTitulo {
        0% {
            transform: translateX(-20px);
            color: #ffffff;
        }
        50% {
            transform: translateX(20px);
            color: #ffd6f9;
        }
        100% {
            transform: translateX(-20px);
            color: #fff0fb;
        }
    }

    #catalogo {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
        padding: 40px;
        max-width: 1200px;
        margin: auto;
    }

    .card {
        background-color: white;
        border-radius: 15px;
        overflow: hidden;
        text-align: center;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }

    .card:hover {
        transform: translateY(-8px);
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    }

    .card img {
        width: 100%;
        height: 280px;
        object-fit: cover;
    }

    .card h2 {
        font-size: 1.2rem;
        margin: 10px 0;
        color: #6b2c91;
    }

    .card p {
        margin: 5px 15px;
    }

    .precio {
        font-weight: bold;
        color: #e75480;
        font-size: 1.1rem;
    }

    .boton {
        background-image: linear-gradient(315deg, #c471ed 0%, #f64f59 74%);
        color: white;
        border: none;
        padding: 10px 20px;
        margin-bottom: 15px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: bold;
        transition: all 0.3s ease;
    }

    .boton:hover {
        background-image: linear-gradient(315deg, #f64f59 0%, #c471ed 74%);
        transform: scale(1.05);
    }

    footer {
        background-color: #b566d3;
        color: white;
        text-align: center;
        padding: 20px;
        font-size: 0.9rem;
    }

    footer a {
        color: #ffe6fa;
        text-decoration: none;
        font-weight: bold;
    }

    footer a:hover {
        text-decoration: underline;
    }
`;

document.head.appendChild(estilo);

