let products = [];
let countProducts = 0;
const ctreateProducts = () =>{
    const name  = document.getElementById('name').value;
    const price  = document.getElementById('price').value;

      countProducts++;
      const newProduct = {
        id: countProducts,
        name: name,
        price: price
      }
      //Add product to array products[]
      products.push(newProduct);
}
const listAllProducts = () =>{
    console.log(products);
     let bodyTable = '';
     products.forEach(element=>{
         bodyTable += '<tr>'+'<td>'+element.id + '</td>'+
                      '<td>'+element.name + '</td>'+ 
                      '<td>'+element.price + '</td>'+
                      '</tr>';   
     })
     document.getElementById('result').innerHTML = bodyTable;
}
const createProduct = () =>{

}

const btnCreate = document.getElementById('create');
btnCreate.addEventListener('click', () =>{
    ctreateProducts();//call to function
    listAllProducts();
})