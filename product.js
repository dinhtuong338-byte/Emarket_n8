window.onload = () => {

    const branch =
    localStorage.getItem(
        "idBranch"
    );

    if(branch){

        document
        .getElementById("branchModal")
        .style.display =
        "none";

        loadProducts();

    }else{

        loadBranches();
    }
};

async function loadBranches(){

    const response =
    await fetch(
        API_URL +
        "/branches"
    );

    const branches =
    await response.json();

    let html = "";

    branches.forEach(branch => {

        html += `
        <div class="branch-card">

            <h3>
                ${branch.name}
            </h3>

            <p>
                ${branch.ward},
                ${branch.district},
                ${branch.city}
            </p>

            <button
                onclick="
                chooseBranch(
                ${branch.idBranch}
                )">

                Chọn

            </button>

        </div>
        `;
    });

    document
    .getElementById(
        "branchList"
    )
    .innerHTML = html;
}

function chooseBranch(idBranch){

    localStorage.setItem(
        "idBranch",
        idBranch
    );

    location.reload();
}

async function loadProducts(){

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const response =
    await fetch(
        API_URL +
        "/products?idBranch="
        + idBranch
    );

    const data =
    await response.json();

    renderProducts(
        data.content
    );
}

async function searchProduct(){

    const keyword =
    document
    .getElementById(
        "keyword"
    )
    .value;

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const response =
    await fetch(
        API_URL +
        "/products?keyword="
        + keyword +
        "&idBranch="
        + idBranch
    );

    const data =
    await response.json();

    renderProducts(
        data.content
    );
}

function renderProducts(products){

    let html = "";

    products.forEach(product => {

        html += `
        <div class="product-card">

            <img
                src="${product.imageUrl}">

            <h3>
                ${product.name}
            </h3>

            <p>
                ${product.price}
                đ/${product.unit}
            </p>

            <p>
                Tồn kho:
                ${product.stockQuantity}
            </p>

            <input
                type="number"
                min="1"
                value="1"
                id="qty-${product.idProduct}">

            <button
                onclick="
                addToCart(
                ${product.idProduct}
                )">

                Thêm vào giỏ

            </button>

        </div>
        `;
    });

    document
    .getElementById(
        "productList"
    )
    .innerHTML = html;
}

async function addToCart(idProduct){

    const token =
    localStorage.getItem(
        "token"
    );

    if(!token){

        alert(
            "Vui lòng đăng nhập"
        );

        location.href =
        "login.html";

        return;
    }

    const quantity =
    document
    .getElementById(
        `qty-${idProduct}`
    )
    .value;

    const idBranch =
    localStorage.getItem(
        "idBranch"
    );

    const response =
    await fetch(
        API_URL +
        "/carts/add",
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

                idProduct:
                idProduct,

                quantity:
                Number(quantity),

                idBranch:
                Number(idBranch)
            })
        }
    );

    alert(
        await response.text()
    );
}