
// ---------------- Registration ----------------
function registerUser() {
    const fullName = document.querySelector('input[type="text"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const phoneEthio = document.getElementById('phoneEthio').value.trim();
    const phoneSafari = document.getElementById('phoneSafari').value.trim();
    const password = document.getElementById("password").value.trim();
    const security = document.getElementById("securityQuestion").value.trim();
    const monthlyPay = document.getElementById("Monthly").value;

    let users = JSON.parse(localStorage.getItem("ekubUsers")) || [];

    // Check duplicates
    let duplicate = users.find(u =>
        u.email === email || 
        u.phoneEthio === phoneEthio || 
        u.phoneSafari === phoneSafari
    );
    if (!fullName || !email || !phoneEthio || !phoneSafari || !password || !security || !monthlyPay) {
        alert("Please fill all required fields!");
        return;
    } 
    if (duplicate) {
        alert("You already have an account with this email or phone number!");
        return;
    }

    function validatePhones() {
    const phoneEthio = document.getElementById("phoneEthio").value.trim();
    const phoneSafari = document.getElementById("phoneSafari").value.trim();

    // Ethiopian Telebirr number: exactly 8 digits after +2519
    if (!/^\d{8}$/.test(phoneEthio)) {
        alert("Ethiotele number must have exactly 8 digits after +2519.");
        return false;
    }

    // Safari number: exactly 8 digits after +2517
    if (!/^\d{8}$/.test(phoneSafari)) {
        alert("Safari number must have exactly 8 digits after +2517.");
        return false;
    }

    return true; // both numbers are valid
}

// Usage in register function
function registerUser() {
    if (!validatePhones()) return;

    // proceed with saving user as before...
}


    if (!monthlyPay) {
        alert("Please select a monthly pay range.");
        return;
    }

    // Group limit check
    let groupMembers = users.filter(u => u.monthlyPay === monthlyPay);
    if (groupMembers.length >= 12) {
        alert("This group already has 12 members. Choose another monthly pay range.");
        return;
    }

    // Save user
    users.push({ fullName, email, phoneEthio, phoneSafari, password, security, monthlyPay });
    localStorage.setItem("ekubUsers", JSON.stringify(users));

    alert("You have successfully registered!");
    showLogin(); // redirect to login form
}

// ---------------- Login ----------------
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const users = JSON.parse(localStorage.getItem("ekubUsers")) || [];

    let user = users.find(u => u.email === email && u.password === password);
    if (user) {
        alert("Login successful!");
        window.location.href = "home.html";
    } else {
        alert("Incorrect email or password.");
    }
});

// ---------------- Password recovery ----------------
function recoverPassword() {
    const users = JSON.parse(localStorage.getItem("ekubUsers")) || [];
    const email = prompt("Enter your registered email for password recovery:");
    const user = users.find(u => u.email === email);

    if (user) {
        const answer = prompt("Answer your security question:\n" + user.security);
        if (answer === user.security) {
            alert("Your password is: " + user.password);
        } else {
            alert("Wrong answer. Cannot recover password.");
        }
    } else {
        alert("Email not found.");
    }
}

// ---------------- Toggle between login and register ----------------
function showRegister() {
    document.getElementById('loginBox').style.display = 'none';
    document.getElementById('regist').style.display = 'block';
}
function showLogin() {
    document.getElementById('loginBox').style.display = 'block';
    document.getElementById('regist').style.display = 'none';
}
