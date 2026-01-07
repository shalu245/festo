// ---------- LOGIN ----------
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  fetch("http://localhost:3000/role-login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
  .then(res => res.json())
  .then(user => {
    if (user.error) {
      document.getElementById("loginMsg").innerText = "❌ Invalid login";
      return;
    }

    if (user.role === "admin") location.href = "admin.html";
    else if (user.role === "coordinator") location.href = "coordinator.html";
    else location.href = "index.html";
  });
}
function openLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}


// 🔹 STUDENT REGISTRATION
function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const event = document.getElementById("event").value;
  const college = document.getElementById("college").value;

  if (!name || !email || !event || !college) {
    showMessage("All fields are required", "error");
    return;
  }

  fetch("http://localhost:3000/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, event, college })
  })
    .then(res => res.text())
    .then(() => {
      showMessage("Registration Successful 🎉", "success");

      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("college").value = "";
      document.getElementById("event").value = "";
    })
    .catch(() => {
      showMessage("Server error. Try again later", "error");
    });
}

  
    function showMessage(text, type) {
  const msg = document.getElementById("msg");
  msg.innerText = text;
  msg.className = type; // success OR error
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 3000);
}

// 🔹 ADMIN LOAD DATA
function loadData() {
  fetch("http://localhost:3000/registrations")
    .then(res => res.json())
    .then(data => {
      showEventCounts(data);

      let rows = "";
      data.forEach(r => {
        rows += `<tr>
          <td>${r.name}</td>
          <td>${r.email}</td>
          <td>${r.event}</td>
          <td>${r.college}</td>
          <td>
            <button onclick="deleteData(${r.id})">Delete</button>
          </td>
        </tr>`;
      });
      document.getElementById("data").innerHTML = rows;
    });
}

// 🔹 ADMIN DELETE
function deleteData(id) {
  fetch(`http://localhost:3000/delete/${id}`, {
    method: "DELETE"
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    loadData();
  });
}
function openRegister() {
  document.getElementById("registerModal").style.display = "block";
}

function closeRegister() {
  document.getElementById("registerModal").style.display = "none";
}
function searchTable() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let rows = document.querySelectorAll("tbody tr");

  rows.forEach(row => {
    let text = row.innerText.toLowerCase();
    row.style.display = text.includes(input) ? "" : "none";
  });
}

function markAttendance(select) {
  alert("Attendance marked: " + select.value);
}
// EVA CHATBOT SCRIPT

function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatBody = document.getElementById("chatBody");

  const userMsg = input.value.trim();
  if (userMsg === "") return;

  // User message
  chatBody.innerHTML += `
    <div class="user-msg">${userMsg}</div>
  `;

  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  // Eva reply after delay
  setTimeout(() => {
    const reply = evaReply(userMsg.toLowerCase());

    chatBody.innerHTML += `
      <div class="bot-msg">
        <b>Eva 🤖:</b> ${reply}
      </div>
    `;
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 800);
}

// Eva brain 🧠
function evaReply(msg) {

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello 👋 I am Eva, How can I help you with Tech Fest 2026?";
  }

  if (msg.includes("tech fest")) {
    return "🎉 Tech Fest 2026 will be held on 5 March 2026 at the College Auditorium. It includes coding contests, project expo and tech talks.";
  }

  if (msg.includes("events")) {
    return "We have Tech Fest, Hackathon, Cultural Night and Speech Competition. Which one are you interested in?";
  }

  if (msg.includes("hackathon")) {
    return "💻 Hackathon is on 10 May 2026. Team size: 2–4 members. You will build real-world solutions in 24 hours.";
  }

  if (msg.includes("cultural")) {
    return "🎭 Cultural Night is on 20 March 2026 at the Main Ground. Dance, music and drama performances are included.";
  }

  if (msg.includes("speech")) {
    return "🎤 Speech Competition is on 10 Jan 2026. Individual participation only. Topics will be provided on the spot.";
  }

  if (msg.includes("register")) {
    return "📝 You can register by clicking on the Register button on the website. Fill all details carefully.";
  }

  if (msg.includes("contact")) {
    return "📞 For any help, please contact the event coordinator or visit the admin desk.";
  }

  return "😊 Sorry, I didn't understand that. You can ask me about Tech Fest, events, dates or registration.";
}

// Enter key support
document.getElementById("chatInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
function showEventCounts(data) {
  const counts = {};

  data.forEach(item => {
    counts[item.event] = (counts[item.event] || 0) + 1;
  });

  let html = "<h3>Event-wise Registrations</h3>";
  for (let event in counts) {
    html += `<p><b>${event}</b> : ${counts[event]}</p>`;
  }

  document.getElementById("eventCountBox").innerHTML = html;
}


    // ROLE BASED REDIRECT
    if (user.role === "admin") {
      window.location.href = "admin.html";
    }
    else if (user.role === "coordinator") {
      localStorage.setItem("event", user.event);
      window.location.href = "coordinator.html";
    }
    else {
      window.location.href = "index.html";
    }