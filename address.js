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
        <div class="card">

            <h3>
                Địa chỉ #${address.idAddress}
            </h3>

            <p>
                ${address.houseNumber},
                ${address.ward},
                ${address.district},
                ${address.city}
            </p>

            <button
                onclick="
                deleteAddress(
                ${address.idAddress}
                )">

                Xóa

            </button>

        </div>
        `;
    });

    document
    .getElementById(
        "addressList"
    )
    .innerHTML = html;
}

async function addAddress(){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(
        API_URL +
        "/addresses/add",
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

                houseNumber:
                document.getElementById(
                    "houseNumber"
                ).value,

                ward:
                document.getElementById(
                    "ward"
                ).value,

                district:
                document.getElementById(
                    "district"
                ).value,

                city:
                document.getElementById(
                    "city"
                ).value
            })
        }
    );

    alert(
        await response.text()
    );

    loadAddresses();
}

async function deleteAddress(
    idAddress
){

    const token =
    localStorage.getItem(
        "token"
    );

    const response =
    await fetch(
        API_URL +
        "/addresses/delete/" +
        idAddress,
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

    loadAddresses();
}