// SIMPAN FOTO PROFIL KE LOCAL STORAGE
document.getElementById("uploadFoto").addEventListener("change", function () {

    let file = this.files[0];
    let reader = new FileReader();

    reader.onload = function () {
        document.getElementById("avatar").src = reader.result;
        localStorage.setItem("fotoProfil", reader.result); // SIMPAN
    };

    if (file) {
        reader.readAsDataURL(file);
    }
});

// TAMPILKAN FOTO PROFIL JIKA ADA DI LOCAL STORAGE
window.onload = function () {
    let savedFoto = localStorage.getItem("fotoProfil");
    if (savedFoto) {
        document.getElementById("avatar").src = savedFoto;
    }
};

// TOMBOL LOGOUT
document.getElementById("logoutBtn").addEventListener("click", function () {
    alert("Berhasil Log Out!");
    window.location.href = "login.html";
});
