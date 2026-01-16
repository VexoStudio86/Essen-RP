const ADMIN_CODE = "essen-rp-v1";

// Daten laden
let announcements = JSON.parse(localStorage.getItem("announcements")) || [];

// === STARTSEITE ===
const latestBox = document.getElementById("latestAnnouncement");
if (latestBox && announcements.length > 0) {
  const a = announcements[announcements.length - 1];
  latestBox.innerHTML = renderAnnouncement(a, announcements.length - 1, false);
}

// === ALLE ANKÜNDIGUNGEN ===
const list = document.getElementById("announcementList");
if (list) {
  list.innerHTML = announcements.map((a, i) =>
    renderAnnouncement(a, i, true)
  ).reverse().join("");
}

// === ADMIN LOGIN ===
function checkAdmin() {
  const code = document.getElementById("adminCode").value;
  if (code === ADMIN_CODE) {
    alert("Admin Zugriff gewährt");
    showAdminPanel();
  } else {
    alert("Falscher Code");
  }
}

// === ADMIN PANEL ===
function showAdminPanel() {
  const text = prompt("Neue Ankündigung eingeben:");
  if (!text) return;

  announcements.push({ text, likes: 0 });
  localStorage.setItem("announcements", JSON.stringify(announcements));
  location.reload();
}

// === LIKE SYSTEM ===
function likeAnnouncement(index) {
  const key = `liked_${index}`;
  if (localStorage.getItem(key)) return;

  announcements[index].likes++;
  localStorage.setItem(key, "true");
  localStorage.setItem("announcements", JSON.stringify(announcements));
  location.reload();
}

// === RENDER ===
function renderAnnouncement(a, index, allowDelete) {
  return `
    <div class="announcement">
      <p>${a.text}</p>
      <div class="ann-footer">
        <span onclick="likeAnnouncement(${index})">❤️ ${a.likes}</span>
        ${allowDelete ? `<button onclick="deleteAnnouncement(${index})">🗑️</button>` : ""}
      </div>
    </div>
  `;
}

// === DELETE ===
function deleteAnnouncement(index) {
  announcements.splice(index, 1);
  localStorage.setItem("announcements", JSON.stringify(announcements));
  location.reload();
}
