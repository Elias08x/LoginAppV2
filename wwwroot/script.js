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
const userGreeting = document.getElementById('userGreeting');
if (userGreeting) {
    const user = sessionStorage.getItem('username') || 'Guest';
    userGreeting.textContent = `Velkommen, ${user}! Velg en app nedenfor.`;
}

// BUTTONS FOR NAVIGATION
const calculatorBtn = document.getElementById('calculatorBtn');
if (calculatorBtn) {
    calculatorBtn.addEventListener('click', () => {
        window.location.href = 'Components/Calculator/Calc.html';
    });
}

const todoListBtn = document.getElementById('todoListBtn');
if (todoListBtn) {
    todoListBtn.addEventListener('click', () => {
        window.location.href = 'Components/Min To-Do List/ToDo.html';
    });
}

const stopwatchBtn = document.getElementById('stopwatchBtn');
if (stopwatchBtn) {
    stopwatchBtn.addEventListener('click', () => {
        window.location.href = 'Components/Stoppeklokke/Klokke.html';
    });
}

const stivKulingBtn = document.getElementById('stivKulingBtn');
if (stivKulingBtn) {
    stivKulingBtn.addEventListener('click', () => {
        window.location.href = 'Components/Stiv_Kuling/Stiv.html';
    });
}
