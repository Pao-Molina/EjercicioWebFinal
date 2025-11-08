let valor = [
    {
        usuario: "Admin",
        contraseña: "password",
        nombre: "Jaime Zapata"
    },
        {
        usuario: "cliente",
        contraseña: "password",
        nombre: "Paola Arismendy"
    },

        {
        usuario: "Cliente",
        contraseña: "password",
        nombre: "Andrea Caldas"
    }
]

/*Importaciones*/ 
import {consultarLocalStorage, guardarlocalStorage } from "../helpers/localstorage.js";
guardarlocalStorage("usuarios", valor)
import alertaGeneral from "../helpers/alertas.js";


/** Consultas y Validación de datos*/
let formulario = document.getElementById("formLogin")
formulario.addEventListener("submit", (e) => {
    e.preventDefault()

    let data = new FormData(formulario)
    console.log(data)

    let user = Object.fromEntries(data)
    console.log(user)

    let dataBase = consultarLocalStorage("usuarios")
    let auth = dataBase.find((item) => item.usuario == user.email && item.contraseña == user.password)
    console.log(auth)
        if(auth){
            alertaGeneral("Bienvednido!","Será redireccionado","success")
            setTimeout(()=>{
                window.location.href = "./dashboard.html"}, 3000)    
         } else{
            alertaGeneral("Error","Usuario y/o Contraseña Incorrecto","error")

        }
})
