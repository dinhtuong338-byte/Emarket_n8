async function login(){

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try{

        const response =
            await fetch(
                API_URL + "/auth/customer/login",
                {
                    method:"POST",

                    headers:{
                        "Content-Type":"application/json"
                    },

                    body:JSON.stringify({
                        email,
                        password
                    })
                }
            );

        if(!response.ok){

            alert("Sai email hoặc mật khẩu");

            return;
        }

        const data =
            await response.json();

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "idUser",
            data.idUser
        );

        alert("Đăng nhập thành công");

        window.location.href =
            "index.html";

    }
    catch(error){

        console.log(error);

        alert(
            "Không kết nối được backend"
        );
    }
}   