const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");


// Fetch Users Function
async function fetchUsers() {
userContainer.innerHTML = "<p>Loading...</p>";


try {
const response = await fetch("https://jsonplaceholder.typicode.com/users");


if (!response.ok) {
throw new Error("Failed to fetch data");
}


const users = await response.json();
displayUsers(users);


} catch (error) {
userContainer.innerHTML = `<p class="error-message">Error: Unable to load data. Check your internet connection.</p>`;
console.error(error);
}
}


// Display Users
function displayUsers(users) {
userContainer.innerHTML = "";


users.forEach(user => {
const card = document.createElement("div");
card.className = "user-card";


card.innerHTML = `
<h3>${user.name}</h3>
<p><strong>Email:</strong> ${user.email}</p>
<p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
`;


userContainer.appendChild(card);
});
}


// Reload button
reloadBtn.addEventListener("click", fetchUsers);


// Fetch on page load
fetchUsers();