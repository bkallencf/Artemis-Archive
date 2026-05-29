document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent the default form submission behavior

    sessionStorage.setItem('user', document.getElementById('username').value);
    
    const res = await fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: document.getElementById('username').value,
            password: document.getElementById('password').value
        })
    });
    const data = await res.json();

    localStorage.setItem('user-token', data.token);

    if (res.ok) {
        window.location.href = '/profile/profile.html'; // Redirect to profile page on successful login
    } else {
        const errorMessage = document.getElementById('errorMessage');
        const errorData = await res.json();
        errorMessage.textContent = 'Invalid username or password. Please try again.';
        errorMessage.style.color = 'red';
    }
});