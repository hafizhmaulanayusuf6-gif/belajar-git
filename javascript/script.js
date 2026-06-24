document.addEventListener("DOMContentLoaded", function () {
  const loginBox = document.getElementById("loginBox");
  const registerBox = document.getElementById("registerBox");
  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  showRegister.addEventListener("click", function (e) {
    e.preventDefault();
    loginBox.style.display = "none";
    registerBox.style.display = "block";
  });

  showLogin.addEventListener("click", function (e) {
    e.preventDefault();
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  });
});

let users = JSON.parse(localStorage.getItem("users")) || [];

document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirm").value;
    const msg = document.getElementById("registerMessage");

    if (password !== confirm) {
      msg.style.color = "red";
      msg.textContent = "pasword tidak cocok!";
      return;
    }

    if (users.find((u) => u.username === username)) {
      msg.style.color = "red";
      msg.textContent = "Usernama sudah terdaftar";
      return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    msg.style.color = "gren";
    msg.textContent = "Akun berhasil di buat! silahkan login";

    setTimeout(() => {
      document.getElementById("showLogin").click();
    }, 1000);
  });

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMessage");

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    msg.style.color = "gren";
    msg.textContent = "Anda Berhasil Login";
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } else {
    msg.style.color = "red";
    msg.textContent = "Username atau Password salah";
  }
});
