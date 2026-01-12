
let savedEmail = "";
let savedPassword = "";

let emailVisible = false;
let passwordVisible = false;

/* FORM SUBMIT */
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // EMAIL CHECK
  if (email === "") {
    swal("Error", "Email empty hai", "error");
    return;
  }

  if (!emailRegex.test(email)) {
    swal("Invalid Email", "Sahi email likho", "warning");
    return;
  }

  // PASSWORD CHECK
  if (password === "") {
    swal("Error", "Password empty hai", "error");
    return;
  }

  if (password.includes(" ")) {
    swal("Error", "Password me space allowed nahi", "error");
    return;
  }

  if (password.length < 6) {
    swal("Weak Password", "Password kam se kam 6 characters ka ho", "warning");
    return;
  }

  // SAVE DATA
  savedEmail = email;
  savedPassword = password;

  // RESET VIEW
  emailVisible = false;
  passwordVisible = false;

  document.getElementById("emailText").innerText = "";
  document.getElementById("passwordText").innerText = "";

  // SHOW OUTPUT / HIDE FORM
  document.getElementById("outputBox").style.display = "block";
  document.getElementById("loginForm").style.display = "none";
});

/* TOGGLE EMAIL */
function showEmail() {
  let emailText = document.getElementById("emailText");

  if (!emailVisible) {
    emailText.innerText = "Email: " + savedEmail;
    emailVisible = true;
  } else {
    emailText.innerText = "";
    emailVisible = false;
  }
}

/* TOGGLE PASSWORD */
function showPassword() {
  let passwordText = document.getElementById("passwordText");

  if (!passwordVisible) {
    passwordText.innerText = "Password: " + savedPassword;
    passwordVisible = true;
  } else {
    passwordText.innerText = "";
    passwordVisible = false;
  }
}

/* EDIT DATA */
function editData() {
  document.getElementById("email").value = savedEmail;
  document.getElementById("password").value = savedPassword;

  document.getElementById("loginForm").style.display = "block";
  document.getElementById("outputBox").style.display = "none";

  window.location.href = "#top";
}

/* DELETE DATA */
function deleteData() {
  savedEmail = "";
  savedPassword = "";

  emailVisible = false;
  passwordVisible = false;

  document.getElementById("email").value = "";
  document.getElementById("password").value = "";

  document.getElementById("emailText").innerText = "";
  document.getElementById("passwordText").innerText = "";

  document.getElementById("outputBox").style.display = "none";
  document.getElementById("loginForm").style.display = "block";

  swal("Deleted", "Data delete ho gaya", "success");
}
