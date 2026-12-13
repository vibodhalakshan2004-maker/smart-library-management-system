
// ===================================
// SMART LIBRARY MANAGEMENT SYSTEM
// STEP 1 - LOGIN AND DASHBOARD
// ===================================

// Demo admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "12345";

// Get HTML elements
const loginPage = document.getElementById("loginPage");
const mainApp = document.getElementById("mainApp");

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

const logoutBtn = document.getElementById("logoutBtn");


// ===================================
// ADMIN LOGIN
// ===================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    // Check username and password
    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        // Save login status
        sessionStorage.setItem("adminLoggedIn", "true");

        loginError.textContent = "";

        showDashboard();

    } else {

        loginError.textContent =
            "Invalid username or password!";

    }

});


// ===================================
// SHOW DASHBOARD
// ===================================

function showDashboard() {

    loginPage.classList.add("hidden");

    mainApp.classList.remove("hidden");

    updateDashboard();

}


// ===================================
// LOGOUT
// ===================================

logoutBtn.addEventListener("click", function() {

    sessionStorage.removeItem("adminLoggedIn");

    mainApp.classList.add("hidden");

    loginPage.classList.remove("hidden");

    loginForm.reset();

    loginError.textContent = "";

});


// ===================================
// CHECK LOGIN STATUS
// ===================================

window.addEventListener("DOMContentLoaded", function() {

    const isLoggedIn =
        sessionStorage.getItem("adminLoggedIn");

    if (isLoggedIn === "true") {

        showDashboard();

    }

});


// ===================================
// DASHBOARD STATISTICS
// ===================================

function updateDashboard() {

    const books =
        JSON.parse(localStorage.getItem("books")) || [];

    const members =
        JSON.parse(localStorage.getItem("members")) || [];

    const issued =
        JSON.parse(localStorage.getItem("issuedBooks")) || [];

    // Calculate total books
    const total = books.reduce(
        (sum, book) => sum + Number(book.quantity || 0),
        0
    );

    // Calculate issued book copies
    const issuedCount = issued.reduce(
        (sum, item) => sum + Number(item.quantity || 1),
        0
    );

    // Update dashboard values
    document.getElementById("totalBooks").textContent =
        total;

    document.getElementById("totalMembers").textContent =
        members.length;

    document.getElementById("issuedBooks").textContent =
        issuedCount;

    document.getElementById("availableBooks").textContent =
        Math.max(0, total - issuedCount);

}


// ===================================
// SIDEBAR NAVIGATION
// ===================================

const menuLinks =
    document.querySelectorAll(".menu-link");

const pageSections =
    document.querySelectorAll(".page-section");

const pageTitle =
    document.getElementById("pageTitle");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Remove active class
        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        // Add active class
        this.classList.add("active");

        // Get selected page
        const page = this.dataset.page;

        // Hide all sections
        pageSections.forEach(function(section) {
            section.classList.add("hidden");
        });

        // Show selected section
        document.getElementById(page).classList.remove("hidden");

        // Update page title
        pageTitle.textContent =
            this.textContent.trim();

    });

});
