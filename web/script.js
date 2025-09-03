function loginUser(event) {
  event.preventDefault();

  const userType = document.getElementById("userType").value;
  const password = document.getElementById("password").value;
  const errorMsg = document.getElementById("error");

  // Example login credentials
  if (userType === "student" && password === "student123") {
    alert("Student Login Successful! 🎓");
    window.location.href = "student_home.html";
  } 
  else if (userType === "faculty" && password === "faculty123") {
    alert("Faculty Login Successful! 👩‍🏫");
    window.location.href = "faculty_home.html";
  } 
  else if (userType === "admin" && password === "admin123") {
    alert("Admin Login Successful! 🔑");
    window.location.href = "admin_home.html";
  } 
  else {
    errorMsg.textContent = "Invalid role or password!";
  }
}
// Show IST Time
function updateISTTime() {
  const now = new Date();
  // Convert to IST (+5:30)
  const istOffset = 5.5 * 60; // minutes
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const istTime = new Date(utc + (istOffset * 60000));
  document.getElementById("istTime").textContent = istTime.toLocaleString();
}
setInterval(updateISTTime, 1000); // update every second

// Apply Leave
function applyLeave() {
  const reason = document.getElementById("reason").value;
  const days = document.getElementById("days").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;

  if (!reason || !days || !startDate || !endDate) {
    alert("Please fill all fields!");
    return;
  }

  // Save leave request to localStorage (simulating DB)
  const leaveRequest = {
    user: "Student",
    reason,
    days,
    startDate,
    endDate,
    time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  };

  let requests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
  requests.push(leaveRequest);
  localStorage.setItem("leaveRequests", JSON.stringify(requests));

  document.getElementById("statusMsg").textContent = "Leave request submitted ✅";
}
// ---------- STUDENT FUNCTIONS ----------

// Apply Leave
function applyLeave() {
  const reason = document.getElementById("reason").value;
  const days = document.getElementById("days").value;
  const startDate = document.getElementById("startDate").value;
  const endDate = document.getElementById("endDate").value;

  if (!reason || !days || !startDate || !endDate) {
    alert("Please fill all fields!");
    return;
  }

  const leaveRequest = {
    user: "Student",
    reason,
    days,
    startDate,
    endDate,
    time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    status: "Pending"   // default until faculty updates
  };

  let requests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
  requests.push(leaveRequest);
  localStorage.setItem("leaveRequests", JSON.stringify(requests));

  document.getElementById("statusMsg").textContent = "Leave request submitted ✅";
}
