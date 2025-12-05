let wrap = document.querySelector('.wrap')
fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => wrap.innerHTML = data.map((product, index) => {
        return (
            `
            <div class="card">
                <div class="card-header">
                    <img src=${product.image} alt="rover" />
                </div>
                <div class="card-body">
                    <span class="tag tag-teal">${product.category}</span>
                    <h4>
                        ${product.title}
                    </h4>
                    <p>
                    ${product.description}                 
                       </p>
                    <div class="price">
                        <h3>${product.price}$</h3>
                    </div>
                    <div class="btn">
                    <a href='detail.html'>
                        <button onclick={addLocalStorageId(${product.id})}>More</button>
                    </a>
                    </div>
                </div>
            </div>          
            `
        )
    }).join(''));

function addLocalStorageId(id) {
    localStorage.setItem('id', id);
}

let main = document.querySelector('.main')

function singleProduct() {
    fetch('https://fakestoreapi.com/products/' + localStorage.getItem('id'))
        .then(response => response.json())
        .then(data => main.innerHTML = `
                <div class="wrapper">
                    <div class="left">
                        <img src=${data.image} alt="">
                    </div>
                    <div class="right">
                        <h4>${data.title}</h4>
                        <h6>${data.category}</h6>
                        <p>${data.description}</p>
                        <h4>${data.price} $</h4>
                    </div>
                </div>
            `);
}
singleProduct()