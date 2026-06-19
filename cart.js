window.onload = loadCart;

async function loadCart(){

    const token =
    localStorage.getItem(
        "token"
    );

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const response =
    await fetch(
        API_URL +
        "/carts/my-cart?idBranch="
        + idBranch,
        {
            headers:{
                Authorization:
                "Bearer "
                + token
            }
        }
    );

    const cart =
    await response.json();

    renderCart(cart);
}

function renderCart(cart){

    let html = "";

    cart.items.forEach(item => {

        html += `
        <div class="cart-item">

            <img
                src="${item.imageUrl}">

            <div class="cart-info">

                <h3>
                    ${item.productName}
                </h3>

                <p>
                    Giá:
                    ${item.price.toLocaleString()}
                    đ
                </p>

                <p>
                    Thành tiền:
                    ${item.subTotal.toLocaleString()}
                    đ
                </p>

                <p>
                    Tồn kho:
                    ${item.maxAvailable}
                </p>

            </div>

            <input
                class="qty-box"
                type="number"

                min="1"

                max="${item.maxAvailable}"

                value="${item.quantity}"

                onchange="
                updateQuantity(
                ${item.idProduct},
                this.value
                )">

            <button

                class="delete-btn"

                onclick="
                removeItem(
                ${item.idProduct}
                )">

                Xóa

            </button>

        </div>
        `;
    });

    document
    .getElementById(
        "cartItems"
    )
    .innerHTML = html;

    document
    .getElementById(
        "totalPrice"
    )
    .innerHTML =
    cart.totalPrice
    .toLocaleString();
}

async function updateQuantity(
    idProduct,
    quantity
){

    const token =
    localStorage.getItem(
        "token"
    );

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const response =
    await fetch(

        API_URL +

        "/carts/update" +

        "?idProduct=" +
        idProduct +

        "&idBranch=" +
        idBranch +

        "&newQuantity=" +
        quantity,

        {
            method:"PUT",

            headers:{
                Authorization:
                "Bearer "
                + token
            }
        }
    );

    alert(
        await response.text()
    );

    loadCart();
}

async function removeItem(
    idProduct
){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(

        API_URL +

        "/carts/remove?idProduct=" +
        idProduct,

        {
            method:"DELETE",

            headers:{
                Authorization:
                "Bearer "
                + token
            }
        }
    );

    alert(
        await response.text()
    );

    loadCart();
}