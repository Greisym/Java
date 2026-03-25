async function productos(){
    const products = await fetch('https://fakestoreapi.com/products')
    const users = await products.json()
    let body = document.querySelector("#tableUsers")

    users.forEach(element => {
        const {id,title,price,category} = element
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${id}</td><td>${title}</td><td>${price}</td><td>${category}</td>`
        body.appendChild(tr)
    });

}
const printAppi = () => {
    const prinTabla = document.querySelector('#tableUsers')
    productos()
}


productos();