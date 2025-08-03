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
        window.location.href = "home.html"
    }
    else{
        alert("Invalid username or password.")
    }
})