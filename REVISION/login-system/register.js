document.getElementById("registerForm").addEventListener("submit", function(e)  {
    e.preventDefault()

    const username = document.getElementById('regUsername').value.trim()
    const password = document.getElementById('regPassword').value

    if(username && password) {
        const user = {username, password}
        localStorage.setItem("user", JSON.stringify(user))
        alert("Registration successfull!")
        window.location.href = "login.html"
    }
    else {

        alert("Please enter your username and password")
    }
    
})