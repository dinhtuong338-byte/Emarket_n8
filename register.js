async function register(){

    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const age =
        document.getElementById("age").value;

    const password =
        document.getElementById("password").value;

    const response =
        await fetch(
            API_URL +
            "/auth/customer/register",
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    name,
                    email,
                    phone,
                    age,
                    password
                })
            }
        );

    const result =
        await response.text();

    alert(result);

    if(response.ok){

        window.location.href =
            "login.html";
    }
}