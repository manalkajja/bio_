

let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCart();
}


function updateCart() {
    const cartList = document.getElementById('cart');
    cartList.innerHTML = '';
    total = 0;
    cart.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.textContent = `${item.name} - ${item.price.toFixed(9)} MAD`;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-danger btn-sm';
        removeBtn.textContent = 'Supprimer';
        removeBtn.onclick = () => removeItem(index);
        li.appendChild(removeBtn);

        cartList.appendChild(li);
        total += item.price;
    });
    document.getElementById('total').textContent = total.toFixed(9);
}


function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}


function pay() {
    if(cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }
    alert(`Merci pour votre achat ! Total : ${total.toFixed(9)} MAD`);
    cart = [];
    updateCart();
}


function filterProducts(category) {
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
        if(category === 'all') {
            product.style.display = 'block';
        } else if(product.classList.contains(category)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

