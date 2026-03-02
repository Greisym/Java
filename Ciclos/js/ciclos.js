// const GenerateNumbers = () =>{
//      //cicle for
//      for(i=1;i<=10;i++){
//          console.log(i);
//            alert(i);
//           result = result + '<h1>' +i + '<h1>';
//      }
//      console.log(result);
//      document.getElementById('result').innerHTML = result;
//  }
//Realice un  programa que a partir de java genere los primeros terminos de la serie de fibbonaci
// al adar clic en un boton html debera generarse la serie y mostrarla en html

//Ciclo fibbonacci solucion
// function fibbonacci(){
//     let n = document.getElementById("numero").value;
//     n = parseInt(n)

//     let n1 = 0
//     let n2 = 1
//     let serie = "";
//     console.log("Serie: ");
//     for (let i = 0; i < n; i++){
//         console.log(n1);
//         serie += n1 + " ";
//         let siguiente = n1 + n2;
//         n1 = n2;
//         n2 = siguiente;
        

//     }
//     document.getElementById("result").value = serie;
// }
//Este ejercicio es un mientras en java
// const Countwords = () => {
//     let word = "";
//     let counterWords = -1;
//     while (word != "fin"){
//         word = prompt("Digite una palabra") //prompt se usa para tipo string 
//         counterWords++;
//     }
//    alert("Ingresaste "+ counterWords + " palabras antes de digitar") 
// }
//1. Crear en html y java un conversor de monedas que permita convertir una cantidad de dolares americanos ingresados en una caja de texto a pesos colombianos
//mostrar el resultado en un div:
//El valor del dolar en u a constante
// 2.Realizar en html y jav un programa que permita ingresar un numero mientras no se digite 99.
//Calcular y mostrar :
//Catidad de numeros positivos
//Cantidad de numeros negativos 
// Suma de numeros positivos 
//Promedio de numeros positivos 
//Valor maximo 
//Valor minimo

//Solucion
// 1. 
// const convert = () =>{
//   let dolar = document.getElementById("dolar").value;
//   dolar = parseFloat(dolar);
//   const pesos = 3600;
//   let resultado = dolar * pesos;
  
//   document.getElementById("resultado").value = resultado;
// }

//2.
const GenerateNumbers = () =>{
 let positivos = 0;
 let negativos = 0;
 let suma = 0;

 let numero = parseInt(prompt("Ingrese el numero (99 para finalizar)"));
 let max = numero; 
 let min = numero;
 while (numero != 99){

    if(numero > 0){
        positivos = positivos + 1;
        suma = suma + numero;
    }

    if (numero < 0){
       negativos = negativos + 1;

    }

    if (numero > max){
        max = numero;
    }

    if (numero < min){
        min = numero
    }
 
    numero = parseInt(prompt("Ingrese el numero (99 para finalizar)"));

}

let promedio = 0;
if (positivos > 0){
    promedio = suma / positivos;
}

document.getElementById("resultado").innerHTML =
"Positivos: " + positivos + "<br>" +
"Negativos: " + negativos + "<br>" +
"Suma positivos: " + suma + "<br>" +
"Promedio positivos: " + promedio + "<br>" + 
"Maximo: " + max + "<br>" +
"Minimo: " + min ;

}

