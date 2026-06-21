window.onload = async () => {

    let idBranch =
        localStorage.getItem("idBranch");

    if(!idBranch){

    idBranch = 1;

    localStorage.setItem(
        "idBranch",
        idBranch
    );
}

    loadProducts();
};

async function loadProducts(){

    const idBranch =
        localStorage.getItem("idBranch");

    try{

        const response =
            await fetch(
                API_URL +
                "/products?idBranch=" +
                idBranch
            );

        const data =
            await response.json();

        renderProducts(
            data.content
        );

    }catch(error){

        console.log(error);
    }
}

function renderProducts(products){

    let html = "";

    products.forEach(product => {

        html += `
        <div class="card">

            <img src="${product.imageUrl}">

            <h3>${product.name}</h3>

            <p>${product.price} đ</p>

            <button
            onclick="addToCart(${product.idProduct})">

                Thêm giỏ hàng

            </button>

        </div>
        `;
    });

    document.getElementById(
        "products"
    ).innerHTML = html;
}

function logout(){

    localStorage.clear();

    window.location.href =
        "login.html";
}
async function addToCart(idProduct){

    const token =
        localStorage.getItem("token");

    const idBranch =
        localStorage.getItem("idBranch");

    const response =
        await fetch(
            API_URL + "/carts/add",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json",
                    "Authorization":
                        "Bearer " + token
                },

                body:JSON.stringify({
                    idProduct:idProduct,
                    quantity:1,
                    idBranch:idBranch
                })
            }
        );

    const result =
        await response.text();

    alert(result);
}