// LOGIN
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const result = await response.json();
            const message = document.getElementById('message');

            if (response.ok) {
                message.textContent = result.message || 'Login successful!';
                message.style.color = "green";

                // Lagre brukernavn i sessionStorage
                sessionStorage.setItem('username', username);
                // Gå til welcome-siden
                window.location.href = 'welcome.html';
            } else {
                message.textContent = result.message || 'Login failed!';
                message.style.color = "red";
            }
        } catch (err) {
            console.error(err);
        }
    });
}

// REGISTER
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;

        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            const result = await response.json();
            const message = document.getElementById('regMessage');

            if (response.ok) {
                message.textContent = result.message || 'User registered!';
                message.style.color = 'green';
                // Send tilbake til login etter 1 sekund
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                message.textContent = result.message || 'Registration failed!';
                message.style.color = 'red';
            }
        } catch (err) {
            console.error(err);
        }
    });
}

// WELCOME PAGE
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('username');
        window.location.href = 'index.html';
    });
}

// Sett velkomstmelding
const welcomeText = document.getElementById('welcomeText');
if (welcomeText) {
    const user = sessionStorage.getItem('username') || 'Guest';
    welcomeText.textContent = `Velkommen, ${user}! Velg spill nedenfor.`;
}
