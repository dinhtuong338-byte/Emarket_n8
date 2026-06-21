window.onload = loadAddresses;

async function loadAddresses(){

    const token =
        localStorage.getItem("token");

    const response =
        await fetch(
            API_URL +
            "/addresses/my-addresses",
            {
                headers:{
                    Authorization:
                        "Bearer " + token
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

    document.getElementById(
        "address"
    ).innerHTML = html;
}

async function checkout(){

    const token =
        localStorage.getItem("token");

    const idBranch =
        localStorage.getItem("idBranch");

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
                        "Bearer " + token
                },

                body:JSON.stringify({

                    idAddress:
                        address.value,

                    idBranch:
                        idBranch,

                    paymentMethod:
                        paymentMethod.value,

                    note:
                        note.value
                })
            }
        );

    const result =
        await response.text();

    alert(result);

    if(response.ok){

        window.location.href =
            "orders.html";
    }
}