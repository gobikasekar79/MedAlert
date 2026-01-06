function login(event) {
  event.preventDefault();

  const role = document.getElementById("role").value;

  if (!role) {
    alert("Please select a role");
    return;
  }

  // Save role (frontend simulation)
  localStorage.setItem("userRole", role);

  // Redirect to dashboard
  window.location.href = "dashboard.html";
}
// DASHBOARD LOGIC
const role = localStorage.getItem("userRole");

const roleTitle = document.getElementById("roleTitle");
const dashboardCards = document.getElementById("dashboardCards");

if (roleTitle && dashboardCards) {

  if (!role) {
    window.location.href = "login.html";
  }

  if (role === "admin") {
    roleTitle.innerText = "Admin Dashboard";

    dashboardCards.innerHTML = `
      <div class="dashboard-card">
        <h3>Manage Pharmacies</h3>
        <p>View and control registered pharmacies.</p>
        <a href="admin.html">Open</a>
      </div>
    `;
  }

  if (role === "pharmacy") {
    roleTitle.innerText = "Pharmacy Dashboard";

    dashboardCards.innerHTML = `
      <div class="dashboard-card">
        <h3>Inventory Management</h3>
        <p>Add medicines and update stock details.</p>
        <a href="inventory.html">Open</a>
      </div>

      <div class="dashboard-card">
        <h3>Expiry Alerts</h3>
        <p>View medicines nearing expiry.</p>
        <a href="alerts.html">Open</a>
      </div>
    `;
  }

  if (role === "patient") {
    roleTitle.innerText = "Patient Dashboard";

    dashboardCards.innerHTML = `
      <div class="dashboard-card">
        <h3>Search Medicine</h3>
        <p>Find medicines available nearby.</p>
        <a href="search.html">Open</a>
      </div>
    `;
  }
}

// LOGOUT
function logout() {
  localStorage.removeItem("userRole");
}
// DUMMY PHARMACY DATA
const pharmacies = [
  {
    name: "ABC Pharmacy",
    city: "Chennai",
    lat: 13.0827,
    lng: 80.2707,
    medicines: [
      { name: "Paracetamol", qty: 20, expiry: "2026-01-10" },
      { name: "Amoxicillin", qty: 5, expiry: "2026-01-06" }
    ]
  },
  {
    name: "HealthPlus",
    city: "Coimbatore",
    lat: 11.0168,
    lng: 76.9558,
    medicines: [
      { name: "Paracetamol", qty: 10, expiry: "2026-02-01" }
    ]
  }
];

function searchMedicine() {
  const name = document.getElementById("searchInput").value.toLowerCase();
  const city = document.getElementById("cityFilter").value;
  const results = document.getElementById("results");

  results.innerHTML = "";

  pharmacies.forEach(ph => {
    if (city && ph.city !== city) return;

    ph.medicines.forEach(med => {
      if (med.name.toLowerCase().includes(name)) {
        results.innerHTML += `
          <div class="search-card">
            <h3>${med.name}</h3>
            <p>${ph.name} - ${ph.city}</p>
            <p>Quantity: ${med.qty}</p>
            <button onclick="openMap(${ph.lat},${ph.lng})">View on Map</button>
          </div>
        `;
      }
    });
  });

  if (results.innerHTML === "") {
    results.innerHTML = "<p style='text-align:center;color:#555;'>No results found</p>";
  }
}

function openMap(lat, lng) {
  window.open(`https://www.google.com/maps?q=${lat},${lng}`);
}
function addMedicine() {
  const name = document.getElementById("medName").value;
  const qty = document.getElementById("medQty").value;
  const exp = document.getElementById("medExpiry").value;

  if (!name || !qty || !exp) {
    alert("Please fill all fields");
    return;
  }

  const table = document.getElementById("inventoryTable");
  const row = table.insertRow();

  row.innerHTML = `
    <td>${name}</td>
    <td>${qty}</td>
    <td>${exp}</td>
  `;

  alert("Medicine added (frontend simulation)");

  document.getElementById("medName").value = "";
  document.getElementById("medQty").value = "";
  document.getElementById("medExpiry").value = "";
}
const alertsContainer = document.getElementById("alertsContainer");

if (alertsContainer) {
  const today = new Date();

  pharmacies.forEach(ph => {
    ph.medicines.forEach(med => {
      const exp = new Date(med.expiry);
      const daysLeft = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));

      if (daysLeft <= 7) {
        alertsContainer.innerHTML += `
          <div class="alert-box">
            ⚠ <strong>${med.name}</strong> at <strong>${ph.name}</strong>
            expires in <strong>${daysLeft}</strong> days
          </div>
        `;
      }
    });
  });

  if (alertsContainer.innerHTML === "") {
    alertsContainer.innerHTML =
      "<p style='text-align:center;color:#555;'>No expiry alerts</p>";
  }
}
// Admin enable/disable simulation
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("small")) {
    alert("Status updated (frontend simulation)");
  }
});
