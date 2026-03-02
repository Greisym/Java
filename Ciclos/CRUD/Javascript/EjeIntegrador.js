let mensaje = document.getElementById('mensaje')
parrafo = document.createElement("p")
resultado = document.getElementById("resultado")

const boton = document.querySelector("#btnEnviar")



boton.addEventListener("click", () =>{
    let nombre = document.getElementById('nombre').value
    let edad = document.getElementById('edad').value

    if((nombre && edad)){
        if(edad <= 0){
            mensaje.classList.add("peligro")
            mensaje.appendChild(document.createTextNode("La edad debe de ser mayor que 0"))
            setTimeout(()=>{
                mensaje.removeChild(mensaje.lastChild)
                document.querySelector("#edad").value = "" 
                mensaje.classList.remove("peligro")
            }, 2000)
        }else{
            mensaje.classList.add("correcto")
            mensaje.appendChild(document.createTextNode("guardado"))
            setTimeout(()=>{
                mensaje.removeChild(mensaje.lastChild)
                document.querySelector("nombre").value = ""
                document.querySelector("#edad").value = "" 
                mensaje.classList.add("correcto")
            }, 2000)
        }
    }
    else{
            mensaje.classList.add("error")
            mensaje.appendChild(document.createTextNode("Por favor llena todos los campos"))
            setTimeout(()=>{
                mensaje.removeChild(mensaje.lastChild)
                mensaje.classList.remove("error")
            }, 2000)
    }
})



