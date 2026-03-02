let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateCorreo = ()=>{
    let correo = document.getElementById('correo').value;
    
    if(regex.test(correo)){
        document.getElementById("gmail").innerHTML="Correo valido 😍";
    }else{
        document.getElementById("gmail").innerHTML="Correo invalido 🤦‍♀️";
    }
 document.getElementById("gmail").innerHTML;
};

const btnEnviar = document.getElementById('btnEnviar'); 
btnEnviar.addEventListener("click", validateCorreo);     