/*=========================================
        PEDIR POR WHATSAPP
=========================================*/

function pedir(producto){

    const telefono = "4291162800"; // Cambia por tu número

    const mensaje =
`¡Hola! 😊

Me gustaría pedir una ${producto}.

¿Está disponible? 🍰`;

    const url = "https://wa.me/" + 4291162800 + "?text=" + encodeURIComponent(mensaje);

    window.open(url,"_blank");

}


/*=========================================
        CAMBIAR COLOR DEL MENÚ
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.background = "#ffffff";
        header.style.boxShadow = "0px 5px 20px rgba(0,0,0,.15)";

    }

    else{

        header.style.background = "rgba(255,255,255,.95)";
        header.style.boxShadow = "0px 5px 20px rgba(0,0,0,.08)";

    }

});


/*=========================================
        APARICIÓN AL HACER SCROLL
=========================================*/

const elementos = document.querySelectorAll(".card,.contenedorInfo div");

const observar = new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0px)";

        }

    });

},{threshold:.20});


elementos.forEach((elemento)=>{

    elemento.style.opacity="0";

    elemento.style.transform="translateY(80px)";

    elemento.style.transition=".8s";

    observar.observe(elemento);

});


/*=========================================
        EFECTO EN BOTONES
=========================================*/

const botones = document.querySelectorAll("button");

botones.forEach((boton)=>{

    boton.addEventListener("mouseenter",()=>{

        boton.style.transform="scale(1.05)";

    });

    boton.addEventListener("mouseleave",()=>{

        boton.style.transform="scale(1)";

    });

});


/*=========================================
        EFECTO PARALLAX
=========================================*/

window.addEventListener("scroll",()=>{

    const hero = document.querySelector(".hero");

    let desplazamiento = window.pageYOffset;

    hero.style.backgroundPositionY = desplazamiento * 0.5 + "px";

});


/*=========================================
        BOTÓN WHATSAPP LATIDO
=========================================*/

const whatsapp = document.querySelector(".whatsapp");

setInterval(()=>{

    whatsapp.animate([

        {transform:"scale(1)"},
        {transform:"scale(1.12)"},
        {transform:"scale(1)"}

    ],{

        duration:900

    });

},3000);


/*=========================================
        EFECTO ESCRITURA
=========================================*/

const titulo = document.querySelector(".hero h1");

const texto = titulo.innerText;

titulo.innerHTML="";

let i=0;

function escribir(){

    if(i < texto.length){

        titulo.innerHTML += texto.charAt(i);

        i++;

        setTimeout(escribir,55);

    }

}

window.onload=escribir;


/*=========================================
        SCROLL SUAVE DEL MENÚ
=========================================*/

document.querySelectorAll('nav a').forEach(enlace=>{

    enlace.addEventListener('click',function(e){

        e.preventDefault();

        const destino=document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({

            behavior:'smooth'

        });

    });

});


/*=========================================
        TARJETAS 3D
=========================================*/

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((card)=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const centroX=rect.width/2;

        const centroY=rect.height/2;

        const rotarX=(y-centroY)/18;

        const rotarY=(centroX-x)/18;

        card.style.transform=
        `rotateX(${rotarX}deg) rotateY(${rotarY}deg) scale(1.05)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="rotateX(0deg) rotateY(0deg) scale(1)";

    });

});


/*=========================================
        AÑO AUTOMÁTICO (OPCIONAL)
=========================================*/

const año = new Date().getFullYear();

console.log("Carlotas Cremia © " + año);

/*=========================================
        ANIMACIÓN UBICACIÓN
=========================================*/

const seccionUbicacion = document.querySelector(".ubicacion");

if(seccionUbicacion){

    seccionUbicacion.style.opacity = "0";
    seccionUbicacion.style.transform = "translateY(80px)";
    seccionUbicacion.style.transition = "all .8s ease";

    const observerUbicacion = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{

        threshold:0.2

    });

    observerUbicacion.observe(seccionUbicacion);

}