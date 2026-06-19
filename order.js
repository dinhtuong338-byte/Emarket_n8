window.onload = loadOrders;

async function loadOrders(){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(
        API_URL +
        "/orders/history",
        {
            headers:{
                Authorization:
                "Bearer " + token
            }
        }
    );

    const orders =
    await response.json();

    renderOrders(
        orders
    );
}

function renderOrders(
    orders
){

    let html = "";

    orders.forEach(order => {

        let itemsHtml = "";

        order.items.forEach(item => {

            itemsHtml += `
            <li>

                ${item.productName}

                x

                ${item.quantity}

                -

                ${item.price.toLocaleString()}
                đ

            </li>
            `;
        });

        html += `
        <div class="order-card">

            <h3>
                Đơn #${order.idOrders}
            </h3>

            <p>

                Người nhận:

                ${order.receiverName}

            </p>

            <p>

                SĐT:

                ${order.receiverPhone}

            </p>

            <p>

                Địa chỉ:

                ${order.shippingAddress}

            </p>

            <p>

                Thanh toán:

                ${order.paymentMethod}

            </p>

            <p class="order-status">

                Trạng thái:

                ${order.status}

            </p>

            <p>

                Tổng tiền:

                ${order.total.toLocaleString()}
                đ

            </p>

            <ul class="order-items">

                ${itemsHtml}

            </ul>

            ${
                order.status ===
                "PREPARING"

                ?

                `
                <button
                class="cancel-btn"

                onclick="
                cancelOrder(
                ${order.idOrders}
                )">

                Hủy đơn

                </button>
                `

                :

                ""
            }

        </div>
        `;
    });

    document
    .getElementById(
        "orderList"
    )
    .innerHTML = html;
}

async function cancelOrder(
    idOrder
){

    const token =
    localStorage.getItem(
        "token"
    );

    if(
        !confirm(
            "Bạn chắc chắn muốn hủy đơn?"
        )
    ){
        return;
    }

    const response =
    await fetch(

        API_URL +

        "/orders/cancel?idOrder=" +
        idOrder,

        {
            method:"POST",

            headers:{
                Authorization:
                "Bearer " + token
            }
        }
    );

    alert(
        await response.text()
    );

    loadOrders();
}