document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    // eto yung papaltan ng pass para makapag login
    if (username === 'my allyza' && password === '72225') {
        // Redirect to main page
        window.location.href = 'main.html';
    } else {
        alert('Invalid credentials');
    }
 });