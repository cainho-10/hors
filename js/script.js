
const products = [
    { id: 1, name: "Cavalo Árabe", price: 5000, img: "ft/cavalo arabe.webp" },
    { id: 2, name: "Cavalo Quarto de Milha", price: 7000, img: "ft/quarto de milha.jpg" },
    { id: 3, name: "Cavalo Puro Sangue", price: 10000, img: "ft/Mangalarga_Marchador.jpg" }
];

let cart = [];

function renderProducts() {
    const productList = document.getElementById('product-list');
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-md-4';
        card.innerHTML = `
            <div class="card mb-4">
                <img src="${product.img}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">R$ ${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>
                </div>
            </div>
        `;
        productList.appendChild(card);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    
    cartCount.innerText = cart.length;
    cartItems.innerHTML = '';
    
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement('div');
        itemDiv.className = 'd-flex justify-content-between';
        itemDiv.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>R$ ${(item.price * item.quantity).toFixed(2)}</span>
            <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">Remover</button>
        `;
        cartItems.appendChild(itemDiv);
    });
    
    totalPrice.innerText = total.toFixed(2);
}

function removeFromCart(productId) {
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem.quantity > 1) {
        cartItem.quantity--;
    } else {
        cart = cart.filter(item => item.id !== productId);
    }
    
    updateCart();
}

function finalizePurchase() {
    const cartItems = document.getElementById('cart-items').innerHTML;
    const totalPrice = document.getElementById('total-price').textContent;

    localStorage.setItem('cartHTML', cartItems);
    localStorage.setItem('cartTotal', totalPrice);

    $('#cartModal').modal('hide');
    window.location.href = 'carrinho.html';
}

document.addEventListener('DOMContentLoaded', renderProducts);
