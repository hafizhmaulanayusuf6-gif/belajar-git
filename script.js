document.getElementById("loginForm").addEventListener("submit", function(event){
    event.preventDefault(); // mencegah refresh halaman

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let msg = document.getElementById("message");

    if(user === "admin" && pass === "12345"){
        msg.style.color = "green";
        msg.textContent = "Login berhasil";

        setTimeout(function(){
            window.location.href = "dashboard.html";
        }, 1000);
    } else {
        msg.style.color = "red";
        msg.textContent = "Username atau Password salah";
    }
});