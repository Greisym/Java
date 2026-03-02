let boton = document.getElementById("miboton");

boton.addEventListener("click", function(){
    alert("Hiciste clic en el boton.")

    let texto = document.getElementById("miboton", function(){

        texto = texto.replace(/á/g, "a")
                     .replace(/é/g, "e")
                     .replace(/í/g, "i")
    })               .replace(/ó/g, "o")
                     .replace(/ú/g, "u")
});