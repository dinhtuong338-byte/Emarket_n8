async function register(){

    const response =
    await fetch(
        API_URL +
        "/auth/customer/register",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                name:
                document.getElementById("name").value,

                email:
                document.getElementById("email").value,

                phone:
                document.getElementById("phone").value,

                age:
                Number(
                    document.getElementById("age").value
                ),

                password:
                document.getElementById("password").value
            })
        }
    );

    alert(await response.text());
}

async function login(){

    const response =
    await fetch(
        API_URL +
        "/auth/customer/login",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                email:
                document.getElementById("email").value,

                password:
                document.getElementById("password").value
            })
        }
    );

    const data =
    await response.json();

    localStorage.setItem(
        "token",
        data.token
    );

    location.href =
    "index.html";
}