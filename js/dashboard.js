// Check Login
if (sessionStorage.getItem("isLoggedIn") !== "true") {
  alert("⚠️ Please login first!");
  window.location.href = "index.html";
}

document.getElementById("welcomeText").innerText =
  "👋 Hello, " + sessionStorage.getItem("currentUser");

// Variables
let subjects = [];

// Add Marks
document.getElementById("marksForm").addEventListener("submit", e => {
  e.preventDefault();
  let subject = document.getElementById("subject").value.trim();
  let marks = parseFloat(document.getElementById("marksInput").value);

  if (!subject || isNaN(marks)) return alert("⚠️ Enter valid subject and marks!");
  if (marks < 0 || marks > 100) return alert("⚠ Marks must be between 0 and 100!");
  if (subjects.find(s => s.subject.toLowerCase() === subject.toLowerCase()))
    return alert("⚠ Duplicate subject name!");

  subjects.push({ subject, marks });
  displaySubjects();
  calculateResults();

  document.getElementById("subject").value = "";
  document.getElementById("marksInput").value = "";
});

// Display Subjects
function displaySubjects() {
  let list = document.getElementById("marksList");
  list.innerHTML = "";
  subjects.forEach((s, i) => {
    list.innerHTML += `<li>${s.subject}: ${s.marks} 
      <button onclick="deleteSubject(${i})">🗑 Delete</button></li>`;
  });
}

// Delete Subject
function deleteSubject(i) {
  if (confirm("🗑 Delete this subject?")) {
    subjects.splice(i, 1);
    displaySubjects();
    calculateResults();
  }
}

// Calculate Results
function calculateResults() {
  if (subjects.length === 0) {
    document.getElementById("total").innerText = "Total: 0";
    document.getElementById("average").innerText = "Average: 0";
    document.getElementById("percentage").innerText = "Percentage: 0%";
    document.getElementById("feedback").innerText = "Feedback: -";
    return;
  }

  let total = subjects.reduce((sum, s) => sum + s.marks, 0);
  let avg = (total / subjects.length).toFixed(2);
  let percent = ((total / (subjects.length * 100)) * 100).toFixed(2);

  document.getElementById("total").innerText = "Total: " + total;
  document.getElementById("average").innerText = "Average: " + avg;
  document.getElementById("percentage").innerText = "Percentage: " + percent + "%";

  let feedback = percent >= 80 ? "🌟 Excellent Performance!"
              : percent >= 50 ? "🙂 Good! Keep Improving!"
              : "⚠ Needs Serious Improvement!";
  document.getElementById("feedback").innerText = "Feedback: " + feedback;
}

// Save Record
function saveRecord() {
  if (subjects.length === 0) return alert("⚠ Enter subjects first!");

  let total = subjects.reduce((sum, s) => sum + s.marks, 0);
  let percent = ((total / (subjects.length * 100)) * 100).toFixed(2);
  let feedback = percent >= 80 ? "🌟 Excellent"
              : percent >= 50 ? "🙂 Good"
              : "⚠ Poor";

  let record = {
    subjects: subjects.map(s => `${s.subject}: ${s.marks}`).join(", "),
    total,
    percentage: percent,
    feedback
  };

  let records = JSON.parse(localStorage.getItem("records")) || [];
  records.push(record);
  localStorage.setItem("records", JSON.stringify(records));

  alert("✅ Record Saved!");
  subjects = [];
  displaySubjects();
  calculateResults();
  loadRecords();
}

// Load Records
function loadRecords() {
  let records = JSON.parse(localStorage.getItem("records")) || [];
  let table = document.getElementById("recordsTable");
  table.innerHTML = `<tr><th>Subjects</th><th>Total</th><th>Percentage</th><th>Feedback</th><th>Action</th></tr>`;
  records.forEach((r, i) => {
    table.innerHTML += `<tr>
      <td>${r.subjects}</td>
      <td>${r.total}</td>
      <td>${r.percentage}%</td>
      <td>${r.feedback}</td>
      <td><button onclick="deleteRecord(${i})">🗑 Delete</button></td>
    </tr>`;
  });
}

// Delete Record
function deleteRecord(i) {
  if (!confirm("🗑 Are you sure you want to delete this record?")) return;
  let records = JSON.parse(localStorage.getItem("records")) || [];
  records.splice(i, 1);
  localStorage.setItem("records", JSON.stringify(records));
  loadRecords();
}

// Tabs
document.getElementById("tabHome").addEventListener("click", () => showSection("home", "tabHome"));
document.getElementById("tabMarks").addEventListener("click", () => showSection("marks", "tabMarks"));
document.getElementById("tabRecords").addEventListener("click", () => { showSection("records", "tabRecords"); loadRecords(); });

function showSection(id, tabId) {
  ["home", "marks", "records"].forEach(s => document.getElementById(s).style.display = "none");
  document.getElementById(id).style.display = "block";
  document.querySelectorAll(".sidebar a").forEach(a => a.classList.remove("active"));
  if (tabId) document.getElementById(tabId).classList.add("active");
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  if (confirm("🚪 Do you really want to logout?")) {
    sessionStorage.clear();
    alert("👋 Logged out!");
    window.location.href = "index.html";
  }
});
// ==========================
// 📱 Sidebar Toggle (Mobile)
// ==========================
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // stop event bubbling
  sidebar.classList.toggle("show");
});

// Close sidebar if user clicks outside (mobile)
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
      sidebar.classList.remove("show");
    }
  }
});

// ==========================
// 🧭 Tab Navigation
// ==========================
const tabs = document.querySelectorAll(".sidebar a");
const sections = {
  tabHome: document.getElementById("home"),
  tabMarks: document.getElementById("marks"),
  tabRecords: document.getElementById("records")
};

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    Object.values(sections).forEach(sec => sec.style.display = "none");
    const section = sections[tab.id];
    section.style.display = "block";

    // Auto close sidebar on mobile
    sidebar.classList.remove("show");
  });
});

