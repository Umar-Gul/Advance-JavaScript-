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

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault()

    const loginUser = document.getElementById('loginUsername').value.trim()
    const loginPass = document.getElementById('loginPassword').value

    const saveUser = JSON.parse(localStorage.getItem("user"))

    if(!saveUser) {
        alert("No user found. Please register first.")
        return
    }

    if(
        loginUser === saveUser.username &&
        loginPass === saveUser.password
    ) {
        alert("Log in successfull !")
    }
    else{
        alert("Invalid username or password.")
    }
})