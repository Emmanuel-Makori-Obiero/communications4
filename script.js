const tablebody = document.getElementById("usertablebody");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageNumberLabel = document.getElementById("pageNumber");

const API = "https://charity-minds-backend.onrender.com/api/v1/users";

let allUsers = [];
let currentIndex = 0; // 💡 We start at the very first user (index 0)
const rowsPerPage = 5;

async function FetchUsersFromApi() {
  try {
    const data = await fetch(API);
    const response = await data.json();
    allUsers = response.data;

    DisplayPage(); // Draw the first 5 users
  } catch (error) {
    console.error("Failed to retrieve data", error);
  }
}

function DisplayPage() {
  tablebody.innerHTML = "";

  // 1. Update the label using simple division to show the page number
  pageNumberLabel.textContent = `Page ${currentIndex / rowsPerPage + 1}`;

  // 2. Loop EXACTLY 5 times, starting from our current spot
  for (let i = currentIndex; i < currentIndex + rowsPerPage; i++) {
    // If we reach the absolute end of our data list, stop looping early!
    if (!allUsers[i]) break;

    const user = allUsers[i];
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.firstName}</td>
      <td>${user.lastName}</td>
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>${user.dob}</td>
      <td>${user.gender}</td>
      <td>${user.createdAt}</td>
    `;
    tablebody.appendChild(row);
  }

  // 3. Disable buttons safely
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex + rowsPerPage >= allUsers.length;
}

// 4. BUTTONS: Just add or subtract 5 from our starting position!
prevBtn.addEventListener("click", () => {
  currentIndex -= rowsPerPage; // Shift view backward by 5 users
  DisplayPage();
});

nextBtn.addEventListener("click", () => {
  currentIndex += rowsPerPage; // Shift view forward by 5 users
  DisplayPage();
});

FetchUsersFromApi();
