alert("bienvenidos a coffe house");


const boton = document.getElementById("btnMenu");


boton.addEventListener("click", function(){

    document.getElementById("productos").scrollIntoView({
        behavior: "smooth"


    });
})

//optener formulario
const formulario = document.getElementById("ormcontacto");

//detener envio


