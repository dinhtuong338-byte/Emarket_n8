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

    const data =
        await response.json();
    console.log(data);

    let html = "";

    data.forEach(address => {

        html += `
        <div class="cart-card">

            <div>

                ${address.houseNumber},
                ${address.ward},
                ${address.district},
                ${address.city}

            </div>

        </div>
        `;
    });

    document.getElementById(
        "addresses"
    ).innerHTML = html;
}

async function addAddress(){

    const token =
        localStorage.getItem("token");

    const response =
        await fetch(
            API_URL +
            "/addresses/add",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    Authorization:
                        "Bearer " + token
                },

                body:JSON.stringify({
                    houseNumber:
                        houseNumber.value,

                    ward:
                        ward.value,

                    district:
                        district.value,

                    city:
                        city.value
                })
            }
        );

    alert(
        await response.text()
    );

    loadAddresses();
}