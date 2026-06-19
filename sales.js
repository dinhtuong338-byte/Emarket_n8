async function salesLogin(){

    const response =
    await fetch(
        API_URL +
        "/auth/sales/login",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                email:
                document.getElementById(
                    "email"
                ).value,

                password:
                document.getElementById(
                    "password"
                ).value
            })
        }
    );

    const data =
    await response.json();

    localStorage.setItem(
        "token",
        data.token
    );

    localStorage.setItem(
        "idBranch",
        data.idBranch
    );

    localStorage.setItem(
        "role",
        "ROLE_SALES"
    );

    location.href =
    "sales-orders.html";
}

if(
    window.location.pathname
    .includes(
        "sales-orders.html"
    )
){
    window.onload =
    loadOrders;
}

async function loadOrders(){

    const token =
    localStorage.getItem(
        "token"
    );

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const status =
    document.getElementById(
        "statusFilter"
    ).value;

    let url =
    API_URL +
    "/sales/orders/branch/"
    + idBranch;

    if(status){

        url +=
        "?status=" +
        status;
    }

    const response =
    await fetch(
        url,
        {
            headers:{
                Authorization:
                "Bearer " + token
            }
        }
    );

    const orders =
    await response.json();

    renderSalesOrders(
        orders
    );
}

function renderSalesOrders(
    orders
){

    let html = "";

    orders.forEach(order => {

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

                Trạng thái:

                ${order.status}

            </p>

            <p>

                Tổng tiền:

                ${order.total}
                đ

            </p>

            <select
                onchange="
                updateStatus(
                ${order.idOrders},
                this.value
                )">

                <option>
                    Chọn trạng thái
                </option>

                <option value="PREPARING">
                    PREPARING
                </option>

                <option value="SHIPPING">
                    SHIPPING
                </option>

                <option value="DELIVERED">
                    DELIVERED
                </option>

                <option value="CANCELLED">
                    CANCELLED
                </option>

            </select>

        </div>
        `;
    });

    document
    .getElementById(
        "salesOrderList"
    )
    .innerHTML = html;
}

async function updateStatus(
    idOrder,
    newStatus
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

        "/sales/orders/" +
        idOrder +

        "/status?newStatus=" +
        newStatus +

        "&idBranch=" +
        idBranch,

        {
            method:"PUT",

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