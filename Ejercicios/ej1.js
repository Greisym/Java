let formulario = document.getElementById("form"); // Conecta el formulario con el js.
let btnRegistrar = document.getElementById("btnRegistrar");//Boton que valida el forulario.
let usuarios = []; //Esto es un array para guardar cada usuario registrado

let regexNombre = /^[A-Za-z\s]+$/;
let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  // Estas son las expresiones regulares para poder validar que lo que ingrese el usuario sea correcto.
let regexTelefono = /^\d{10}$/;
let regexPassword = /^(?=.*\d).{8,}$/;

formulario.addEventListener("input", validarForm); // validarForm es la que muestra los colores o mensajes mientras el usuario ingresa

formulario.addEventListener("submit", function(e){
    e.preventDefault(); // evita que la pagina se recargue 

    let nombre = document.getElementById("name").value.trim();// Quita espacios de inicio y final 
    let email = document.getElementById("correo").value.trim();      //valores de los imputs
    let celular = document.getElementById("telefono").value.trim();
    let password = document.getElementById("pass").value.trim();

    usuarios.push({ nombre, email, celular, password });
    mostrarUsuarios(); // aca es donde se muestra cada usuario registrado 

    formulario.reset();// para limpiar el formulario
    btnRegistrar.disabled = true; // Desabilita el boton hasta qvuelvan a ser validos los campos
    document.getElementById("mensaje").textContent = "Usuario registrado con éxito!";

    document.querySelectorAll("input").forEach(input => input.classList.remove("valid","error"));
    document.querySelectorAll("p").forEach(p => p.textContent = "");     //  Estos dos limpian los bordes y mensajes de error
});

function validarForm(){
    let nombre = document.getElementById("name").value.trim();
    let email = document.getElementById("correo").value.trim();
    let celular = document.getElementById("telefono").value.trim();
    let password = document.getElementById("pass").value.trim();

    let formValido = true;   // Vuelve a validar mientras escribes para que  todo este correcto
   

    // aca valida cada campo individualmente 
    // Valida el nombre 
    if(!regexNombre.test(nombre)){
        document.getElementById("nom").textContent = "Nombre inválido, solo letras y espacios";
        document.getElementById("name").classList.add("error");
        document.getElementById("name").classList.remove("valid");
        formValido = false;
    } else {
        document.getElementById("nom").textContent = "";
        document.getElementById("name").classList.remove("error");
        document.getElementById("name").classList.add("valid");
    }

    // Valida el orreo
    if(!regexCorreo.test(email)){
        document.getElementById("cor").textContent = "Correo inválido";
        document.getElementById("correo").classList.add("error");
        document.getElementById("correo").classList.remove("valid");
        formValido = false;
    } else {
        document.getElementById("cor").textContent = "";
        document.getElementById("correo").classList.remove("error");
        document.getElementById("correo").classList.add("valid");
    }

    // Valida el teléfono
    if(!regexTelefono.test(celular)){
        document.getElementById("tel").textContent = "Teléfono inválido, debe tener 10 dígitos";
        document.getElementById("telefono").classList.add("error");
        document.getElementById("telefono").classList.remove("valid");
        formValido = false;
    } else {
        document.getElementById("tel").textContent = "";
        document.getElementById("telefono").classList.remove("error");
        document.getElementById("telefono").classList.add("valid");
    }

    // Validar Contraseña
    if(!regexPassword.test(password)){
        document.getElementById("pas").textContent = "Contraseña inválida, mínimo 8 caracteres y un número";
        document.getElementById("pass").classList.add("error");
        document.getElementById("pass").classList.remove("valid");
        formValido = false;
    } else {
        document.getElementById("pas").textContent = "";
        document.getElementById("pass").classList.remove("error");
        document.getElementById("pass").classList.add("valid");
    }

    btnRegistrar.disabled = !formValido; // indica si el botones esta activado o desactivado
}

function mostrarUsuarios(){ // Toma las listas
    let lista = document.getElementById("listaUsuarios"); // Crea un espacio en un  <ul> 
    lista.innerHTML = ""; //Limpia la lista anterior para que no se repita
    usuarios.forEach(u => {  // crea li para cada usuario nuevo que ingrese
        let li = document.createElement("li"); // 1 
        li.textContent = `${u.nombre} - ${u.email} - ${u.celular}`; // Mete los datos en en <li> 
        lista.appendChild(li);// Toma el li lleno y lo mada al <ul> vacido
    });
}
      
    
