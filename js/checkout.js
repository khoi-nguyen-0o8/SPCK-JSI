const orderSummary = document.getElementById('order-summary');
const totalAmount = document.getElementById('total-amount');

function renderCheckout() {
    const cart = JSON.parse(localStorage.getItem('sky_cart')) || [];
    let total = 0;
    orderSummary.innerHTML = "";

    if (cart.length === 0) {
        orderSummary.innerHTML = "<li class='list-group-item'>Giỏ hàng trống</li>";
        totalAmount.innerText = "0đ";
        return;
    }

    cart.forEach((item, index) => {
        const itemPrice = Number(item.price);
        total += itemPrice * item.quantity;

        orderSummary.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" width="40" class="me-2">
                    <div>
                        <h6 class="my-0">${item.name}</h6>
                        <small>SL: ${item.quantity}</small>
                    </div>
                </div>
                <div class="text-end">
                    <span class="text-muted d-block">${(itemPrice * item.quantity).toLocaleString()}đ</span>
                    <button class="btn btn-sm text-danger p-0" onclick="removeItem(${index})">Xóa</button>
                </div>
            </li>`;
    });

    totalAmount.innerText = total.toLocaleString() + "đ";
}

window.removeItem = (index) => {
    let cart = JSON.parse(localStorage.getItem('sky_cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('sky_cart', JSON.stringify(cart));
    renderCheckout();
};

renderCheckout();