window.onload = loadCart;

async function loadCart(){

    const token =
        localStorage.getItem("token");

    const idBranch =
        localStorage.getItem("idBranch");

    const response =
        await fetch(
            API_URL +
            "/carts/my-cart?idBranch=" +
            idBranch,
            {
                headers:{
                    "Authorization":
                        "Bearer " + token
                }
            }
        );

    const cart =
        await response.json();
    console.log(cart);

    console.log(cart);

    renderCart(cart);
}
function renderCart(cart){

    let html = "";

    cart.items.forEach(item => {

        html += `
        <div class="cart-card">

            <div class="cart-info">

                <h3>${item.productName}</h3>

                <p>Số lượng: ${item.quantity}</p>

                <p>Đơn giá: ${item.price.toLocaleString()} đ</p>

            </div>

            <div class="cart-price">

                ${item.subTotal.toLocaleString()} đ

            </div>

        </div>
        `;
    });

    html += `
        <div class="cart-total">

            Tổng tiền:
            ${cart.totalPrice.toLocaleString()} đ

        </div>
    `;

    document.getElementById(
        "cartItems"
    ).innerHTML = html;
}