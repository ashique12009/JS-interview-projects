const button = document.getElementById("loadUsersBtn");
const userList = document.getElementById("userList");
const loadingMessage = document.getElementById("loadingMessage");

button.addEventListener("click", async () => {
  const API_URL = "https://jsonplaceholder.typicode.com/users";

  try {
    // Show loading message
    loadingMessage.style.display = "block";

    // Fetch data from API
    const response = await fetch(API_URL);
    const users = await response.json();

    // Clear existing list
    userList.innerHTML = "";

    // DIsplay only first 3 users
    users.slice(0, 3).forEach(user => {
      const listItem = document.createElement("li");
      listItem.textContent = `${user.name} (${user.email})`;
      userList.appendChild(listItem);
    });
  }
  catch (error) {
    console.error("Error fetching users:", error);
  }
  finally {
    // Hide loading message
    loadingMessage.style.display = "none";
  }
});