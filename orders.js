window.onload = loadOrders;

async function loadOrders(){

    const token =
        localStorage.getItem("token");
        if(!token){
    window.location.href = "login.html";
    return;
}

    const response =
        await fetch(
            API_URL + "/orders/history",
            {
                headers:{
                    Authorization:
                        "Bearer " + token
                }
            }
        );

    const orders =
        await response.json();

    renderOrders(orders);
}

function renderOrders(orders){

    let html = "";

    if(orders.length === 0){

        html = `
            <div class="empty-cart">
                Chưa có đơn hàng nào
            </div>
        `;

        document.getElementById(
            "orders"
        ).innerHTML = html;

        return;
    }

    orders.forEach(order => {

        html += `
        <div class="order-card">

            <h3>
                Đơn #${order.idOrders}
            </h3>

            <p>
                Trạng thái:
                <b>${order.status}</b>
            </p>

            <p>
                Thanh toán:
                ${order.paymentMethod}
            </p>

            <p>
                Tổng tiền:
                ${order.total.toLocaleString()} đ
            </p>

            <p>
                Ngày tạo:
                ${order.createdAt}
            </p>

        </div>
        `;
    });

    document.getElementById(
        "orders"
    ).innerHTML = html;
}