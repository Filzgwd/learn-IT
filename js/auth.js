// ===============================
// INITIALIZE ADMIN ACCOUNT
// ===============================

function initializeAdmin() {
  const adminAccount = {
    namaLengkap: "Administrator",
    email: "admin@informatika.com",
    password: "admin123",
    role: "admin",
    tglDaftar: new Date().toISOString(),
    quizScores: {}
  };

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const adminExists = users.some(
    (u) => u.email === "admin@informatika.com"
  );

  if (!adminExists) {
    users.push(adminAccount);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );
  }
}

// Jalankan admin
initializeAdmin();


// ===============================
// REGISTER
// ===============================

const registerForm =
  document.getElementById("registerForm");

const registerMessage =
  document.getElementById("registerMessage");

if (registerForm) {

  registerForm.addEventListener(
    "submit",
    function (e) {

      e.preventDefault();

      const namaLengkap =
        document
          .getElementById("registerName")
          .value.trim();

      const email =
        document
          .getElementById("registerEmail")
          .value.trim();

      const password =
        document
          .getElementById("registerPassword")
          .value.trim();

      let users =
        JSON.parse(localStorage.getItem("users")) || [];

      // CEK EMAIL
      if (users.some((u) => u.email === email)) {

        registerMessage.textContent =
          "Email sudah terdaftar.";

        registerMessage.className =
          "form-message error";

        return;
      }

      // USER BARU
      const newUser = {
        namaLengkap,
        email,
        password,
        role: "student",
        tglDaftar: new Date().toISOString(),
        quizScores: {}
      };

      // SIMPAN USER
      users.push(newUser);

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      // MESSAGE
      registerMessage.textContent =
        "Registrasi berhasil.";

      registerMessage.className =
        "form-message success";

      // RESET FORM
      registerForm.reset();

      // =========================
      // SHOW POPUP
      // =========================

      const popup =
        document.getElementById("successPopup");

      if (popup) {
        popup.classList.add("show");
      }
    }
  );
}


// ===============================
// POPUP BUTTON
// ===============================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const successPopup =
      document.getElementById("successPopup");

    const closePopup =
      document.getElementById("closePopup");

    if (closePopup && successPopup) {

      closePopup.addEventListener(
        "click",
        () => {

          successPopup.classList.remove("show");

          // REDIRECT LOGIN
          window.location.href =
            "login.html";
        }
      );
    }
  }
);


// ===============================
// LOGIN
// ===============================

const loginForm =
  document.getElementById("loginForm");

const loginMessage =
  document.getElementById("loginMessage");

if (loginForm) {

  loginForm.addEventListener(
    "submit",
    function (e) {

      e.preventDefault();

      const email =
        document
          .getElementById("loginEmail")
          .value.trim();

      const password =
        document
          .getElementById("loginPassword")
          .value.trim();

      let users =
        JSON.parse(localStorage.getItem("users")) || [];

      const user =
        users.find((u) => u.email === email);

      // USER TIDAK ADA
      if (!user) {

        loginMessage.textContent =
          "Akun belum terdaftar.";

        loginMessage.className =
          "form-message error";

        return;
      }

      // LOGIN BERHASIL
      if (
        email === user.email &&
        password === user.password
      ) {

        localStorage.setItem(
          "isLoggedIn",
          "true"
        );

        localStorage.setItem(
          "currentUser",
          JSON.stringify(user)
        );

        localStorage.setItem(
          "activeUserName",
          user.namaLengkap || user.name || user.email
        );

        loginMessage.textContent =
          "Login berhasil.";

        loginMessage.className =
          "form-message success";

        setTimeout(() => {

          // ROLE
          if (user.role === "admin") {

            window.location.href =
              "admin.html";

          } else {

            window.location.href =
              "dashboard.html";
          }

        }, 1000);

      } else {

        // PASSWORD SALAH
        loginMessage.textContent =
          "Email atau password salah.";

        loginMessage.className =
          "form-message error";
      }
    }
  );
}
