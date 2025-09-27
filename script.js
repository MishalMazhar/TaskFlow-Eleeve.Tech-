// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Close mobile menu after clicking
      navMenu.classList.remove("active");
    }
  });
});

// Modal logic
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");
const forgotModal = document.getElementById("forgotModal");
const loginBtn = document.getElementById("loginBtn");
const closeBtns = document.querySelectorAll(".close");

// Open login modal
loginBtn.onclick = () => (loginModal.style.display = "flex");

// Close modals
closeBtns.forEach(btn => {
  btn.onclick = () => {
    btn.parentElement.parentElement.style.display = "none";
  };
});

// Switch modals
document.getElementById("showSignup").onclick = e => {
  e.preventDefault();
  loginModal.style.display = "none";
  signupModal.style.display = "flex";
};
document.getElementById("showForgot").onclick = e => {
  e.preventDefault();
  loginModal.style.display = "none";
  forgotModal.style.display = "flex";
};
document.getElementById("backLogin").onclick = e => {
  e.preventDefault();
  signupModal.style.display = "none";
  loginModal.style.display = "flex";
};
document.getElementById("backLogin2").onclick = e => {
  e.preventDefault();
  forgotModal.style.display = "none";
  loginModal.style.display = "flex";
};

// Show/Hide passwords
document.getElementById("showPass").onchange = e => {
  document.getElementById("loginPass").type = e.target.checked ? "text" : "password";
};
document.getElementById("showPass2").onchange = e => {
  document.getElementById("signupPass").type = e.target.checked ? "text" : "password";
};

// Form submissions
document.getElementById("loginModal").querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type='submit']");
  const originalText = btn.textContent;
  btn.textContent = "Loading...";
  btn.disabled = true;
  setTimeout(() => {
    const email = e.target.querySelector("input[type='email']").value;
    const password = e.target.querySelector("input[type='password']").value;
    // Simulate login check
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      alert("Login successful!");
      loginModal.style.display = "none";
    } else {
      alert("Invalid credentials!");
    }
    btn.textContent = originalText;
    btn.disabled = false;
  }, 1000);
});

document.getElementById("signupModal").querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  const name = e.target.querySelector("input[type='text']").value;
  const email = e.target.querySelector("input[type='email']").value;
  const password = e.target.querySelector("input[type='password']").value;
  // Save to localStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created successfully!");
  signupModal.style.display = "none";
  loginModal.style.display = "flex";
});

document.getElementById("forgotModal").querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  const email = e.target.querySelector("input[type='email']").value;
  alert("Password reset link sent to " + email);
  forgotModal.style.display = "none";
  loginModal.style.display = "flex";
});

// Back to top button
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
