// fitur login
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const pass = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

    if (!email || !pass) {
        message.textContent = "Email dan password harus diisi!";
        message.style.color = "red";
        } else if (!email.includes("@")) {
        message.textContent = "Format email tidak valid!";
        message.style.color = "red";
        } else {
        message.textContent = "Login berhasil!";
        message.style.color = "green";
        }
    });
    }

    // fitur sign up
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fullname = document.getElementById("fullname").value;
        const email = document.getElementById("signupEmail").value;
        const pass = document.getElementById("signupPassword").value;
        const confirm = document.getElementById("confirmPassword").value;
        const phone = document.getElementById("phone").value;
        const message = document.getElementById("signupMessage");

        if (!fullname || !email || !pass || !confirm || !phone) {
        message.textContent = "Semua field harus diisi!";
        message.style.color = "red";
        } else if (fullname.length < 3 || /\d/.test(fullname)) {
        message.textContent = "Nama tidak valid!";
        message.style.color = "red";
        } else if (!email.includes("@")) {
        message.textContent = "Email tidak valid!";
        message.style.color = "red";
        } else if (pass.length < 8) {
        message.textContent = "Password minimal 8 karakter!";
        message.style.color = "red";
        } else if (pass !== confirm) {
        message.textContent = "Konfirmasi password tidak cocok!";
        message.style.color = "red";
        } else if (!/^08\d{8,14}$/.test(phone)) {
        message.textContent = "Nomor HP harus diawali 08 dan 10-16 digit!";
        message.style.color = "red";
        } else {
        message.textContent = "Sign Up berhasil!";
        message.style.color = "green";
        }
    });
    }
});
