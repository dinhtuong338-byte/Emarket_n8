window.onload = loadAddresses;

async function loadAddresses(){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(
        API_URL +
        "/addresses/my-addresses",
        {
            headers:{
                Authorization:
                "Bearer "
                + token
            }
        }
    );

    const addresses =
    await response.json();

    let html = "";

    addresses.forEach(address => {

        html += `
        <option
            value="${address.idAddress}">

            ${address.houseNumber},
            ${address.ward},
            ${address.district},
            ${address.city}

        </option>
        `;
    });

    document
    .getElementById(
        "addressSelect"
    )
    .innerHTML = html;
}

async function checkout(){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(
        API_URL +
        "/orders/checkout",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json",

                Authorization:
                "Bearer "
                + token
            },

            body:JSON.stringify({

                idAddress:
                Number(
                    document.getElementById(
                        "addressSelect"
                    ).value
                ),

                idVoucher:null,

                idBranch:
                Number(
                    localStorage.getItem(
                        "idBranch"
                    )
                ),

                paymentMethod:
                document.getElementById(
                    "paymentMethod"
                ).value,

                note:
                document.getElementById(
                    "note"
                ).value
            })
        }
    );

    const message =
    await response.text();

    alert(message);

    location.href =
    "orders.html";
}