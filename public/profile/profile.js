function logOut() {
    localStorage.removeItem('user-token');
    sessionStorage.removeItem('user')
}

// Should almost never trigger, but this acts as a legacy fallback plan
async function checkLoggedIn() {
    const token = localStorage.getItem('user-token');
    const user = sessionStorage.getItem('user');

    const res = await fetch('/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: token })
    });
    console.log(res.ok);

    if (res.ok && user != null) {
        window.location.href = '/profile/profile.html'; // Redirect to profile page if token is valid
    }
}