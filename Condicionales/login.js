function verify(){
    const userC = "admin"
    const password = "1635"

    let user = document.getElementById("user").value;
    let pass = document.getElementById("password").value;

    if (user === userC && pass === password){
       document.getElementById("Message").innerHTML = "Bienvenido";  
    }else{
        document.getElementById("Message").innerHTML = "Los datos son incorrectos"
    }
}
