// تسجيل مستخدم جديد
function registerUser(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let msg = document.getElementById("registerMsg");

  if (!name || !email || !password) {
    msg.innerText = "All fields are required!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let existingUser = users.find(u => u.email === email);
  if (existingUser) {
    msg.innerText = "This email is already registered!";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  window.location.href = "index.html";
}

// تسجيل الدخول
function loginUser(event) {
  event.preventDefault();

  let email = document.getElementById("loginEmail").value.trim();
  let password = document.getElementById("loginPassword").value.trim();
  let msg = document.getElementById("loginMsg");

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    msg.innerText = "Email or password is incorrect!";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "home.html";
}

// الصفحة الرئيسية
window.onload = function() {
  if (document.getElementById("userName")) {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) {
      window.location.href = "index.html";
    } else {
      document.getElementById("userName").innerText = user.name;
    }
  }
};

// تسجيل خروج
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
