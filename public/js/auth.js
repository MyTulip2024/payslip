// ============================================
// AUTHENTICATION FUNCTIONS
// Para sa login, signup, at session management
// ============================================

// Simple password hashing simulation (for demo purposes)
function simpleHash(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return "hash_" + Math.abs(hash).toString(16);
}

// ============================================
// LOGIN FUNCTION (FIXED VERSION)
// ============================================
function authenticateUser(employeeNo, password) {
  // Check if employee exists (from data.js)
  const employee = window.getEmployeeData(employeeNo);
  if (!employee) {
    return { success: false, message: "Employee number not found" };
  }

  // Get registered users
  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

  // Check if this employee already has an account
  const user = registeredUsers.find((u) => u.employee_no === employeeNo);

  // ❗ NEW FIX: Require registration before login
  if (!user) {
    return { success: false, message: "You must register first before logging in" };
  }

  // Check password
  if (user.password !== simpleHash(password)) {
    return { success: false, message: "Invalid password" };
  }

  // If password correct → login success
  const loggedInUser = {
    employee_no: employee.employee_no,
    name: employee.name,
  };

  // Save session
  sessionStorage.setItem("currentUser", JSON.stringify(loggedInUser));

  return { success: true, user: loggedInUser };
}

// ============================================
// REGISTER FUNCTION
// ============================================
function registerUser(employeeNo, password) {
  const employee = window.getEmployeeData(employeeNo);
  if (!employee) {
    return { success: false, message: "Employee number not found in our records" };
  }

  // Get current registered users
  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");

  // Check if already registered
  if (registeredUsers.some((u) => u.employee_no === employeeNo)) {
    return { success: false, message: "This employee already has an account" };
  }

  // Save new account
  registeredUsers.push({
    employee_no: employeeNo,
    password: simpleHash(password),
    created_at: new Date().toISOString(),
  });

  localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

  return { success: true, message: "Account created successfully" };
}

// ============================================
// RESET PASSWORD
// ============================================
function resetPassword(employeeNo, newPassword) {
  const employee = window.getEmployeeData(employeeNo);
  if (!employee) {
    return { success: false, message: "Employee number not found" };
  }

  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
  const index = registeredUsers.findIndex((u) => u.employee_no === employeeNo);

  if (index >= 0) {
    // Update existing user
    registeredUsers[index].password = simpleHash(newPassword);
  } else {
    // Auto-create account if not yet registered
    registeredUsers.push({
      employee_no: employeeNo,
      password: simpleHash(newPassword),
      created_at: new Date().toISOString(),
    });
  }

  localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));

  return { success: true, message: "Password updated successfully" };
}

// ============================================
// CHECK AUTH SESSION
// ============================================
function checkAuth() {
  const userData = sessionStorage.getItem("currentUser");
  return userData ? JSON.parse(userData) : null;
}

// ============================================
// LOGOUT
// ============================================
function logout() {
  sessionStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
