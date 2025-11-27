const form = document.getElementById("userForm");
const submitBtn = document.getElementById("submitBtn");
let editId = null;

// Load all users
async function loadUsers() {
  const res = await fetch("http://localhost:3000/users");
  const users = await res.json();

  const tbody = document.querySelector("#userTable tbody");
  tbody.innerHTML = "";

  users.forEach((u) => {
    tbody.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>
          <button class="action-btn edit" onclick="editUser(${u.id}, '${u.name}', '${u.email}')">Edit</button>
          <button class="action-btn delete" onclick="deleteUser(${u.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}
loadUsers();

// Submit form
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if (editId) {
    // UPDATE
    await fetch(`http://localhost:3000/update-user/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });

    submitBtn.textContent = "Save";
    editId = null;
  } else {
    // CREATE
    await fetch("http://localhost:3000/add-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email })
    });
  }

  form.reset();
  loadUsers();
});

// Edit user
function editUser(id, name, email) {
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  submitBtn.textContent = "Update";
  editId = id;
}

// Delete user
async function deleteUser(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    await fetch(`http://localhost:3000/delete-user/${id}`, {
      method: "DELETE"
    });
    loadUsers();
  }
}
