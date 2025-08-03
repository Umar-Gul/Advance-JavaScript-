export async function fetchUsers() {
let response = await fetch("https://jsonplaceholder.typicode.com/users/10")
return await response.json()
}