/* ==============================
   FEATURE ANIMATION + DESCRIPTION
   ============================== */
const features = document.querySelectorAll('.feature');

const revealFeatures = () => {
  features.forEach(feature => {
    const pos = feature.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      feature.style.opacity = "1";
      feature.style.transform = "translateY(0)";
    }
  });
};

window.addEventListener('scroll', revealFeatures);
window.addEventListener('load', revealFeatures);

// Toggle feature descriptions
features.forEach(feature => {
  feature.addEventListener('click', () => {
    const desc = feature.querySelector('.feature-desc');
    if (!desc) return;

    if (desc.style.display === 'block') {
      desc.style.display = 'none';
      desc.style.opacity = 0;
    } else {
      // Hide other feature descriptions
      document.querySelectorAll('.feature-desc').forEach(d => {
        d.style.display = 'none';
        d.style.opacity = 0;
      });
      desc.textContent = feature.dataset.desc;
      desc.style.display = 'block';
      setTimeout(() => desc.style.opacity = 1, 50);
    }
  });
});

/* ==============================
   PRICING PLAN SELECTION
   ============================== */
const plans = document.querySelectorAll('.plan');

plans.forEach(plan => {
  plan.addEventListener('click', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
      openModal('loginModal'); // redirect to login if not logged in
      return;
    }

    plans.forEach(p => {
      p.classList.remove('active');
      const btn = p.querySelector('.choose-btn');
      if (btn) btn.classList.remove('active');
    });

    plan.classList.add('active');
    const chooseBtn = plan.querySelector('.choose-btn');
    if (chooseBtn) chooseBtn.classList.add('active');
  });
});

/* ==============================
   FAQ TOGGLE
   ============================== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const answer = item.querySelector('.faq-answer');
  answer.style.display = 'none';
  item.addEventListener('click', () => {
    const isVisible = answer.style.display === 'block';
    // Close all answers first
    document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
    answer.style.display = isVisible ? 'none' : 'block';
  });
});

/* ==============================
   MODALS (LOGIN / REGISTER / FORGOT)
   ============================== */
const modals = document.querySelectorAll('.modal');
const closeModalBtns = document.querySelectorAll('.modal .close');

function openModal(id) {
  modals.forEach(m => m.style.display = 'none'); // close all first
  const modal = document.getElementById(id);
  if (modal) modal.style.display = 'block';
}

// Close modal
closeModalBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal').style.display = 'none';
  });
});

// Close modal on outside click
window.addEventListener('click', e => {
  modals.forEach(modal => {
    if (e.target === modal) modal.style.display = 'none';
  });
});

// Switch modals links
document.getElementById('showRegister')?.addEventListener('click', e => {
  e.preventDefault();
  openModal('registerModal');
});

document.getElementById('showForgot')?.addEventListener('click', e => {
  e.preventDefault();
  openModal('forgotModal');
});

document.getElementById('showLoginFromRegister')?.addEventListener('click', e => {
  e.preventDefault();
  openModal('loginModal');
});

document.getElementById('showLoginFromForgot')?.addEventListener('click', e => {
  e.preventDefault();
  openModal('loginModal');
});

/* ==============================
   LOGIN / LOGOUT
   ============================== */
const loginButton = document.getElementById('loginBtn');
const logoutButton = document.getElementById('logoutBtn');

function updateAuthButtons() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  loginButton.style.display = isLoggedIn ? 'none' : 'inline-block';
  logoutButton.style.display = isLoggedIn ? 'inline-block' : 'none';
}
updateAuthButtons();

loginButton.addEventListener('click', () => openModal('loginModal'));

logoutButton.addEventListener('click', () => {
  localStorage.removeItem('isLoggedIn');
  alert('Logged out successfully');
  updateAuthButtons();
  plans.forEach(p => {
    p.classList.remove('active');
    const btn = p.querySelector('.choose-btn');
    if (btn) btn.classList.remove('active');
  });
});

/* ==============================
   LOGIN FORM
   ============================== */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    if (email && password) {
      localStorage.setItem('isLoggedIn', 'true');
      alert('Login successful');
      modals.forEach(m => m.style.display = 'none');
      updateAuthButtons();
    } else {
      alert('Please enter email and password');
    }
  });
}

/* ==============================
   REGISTER FORM
   ============================== */
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', e => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const country = document.getElementById('country').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirm = document.getElementById('registerConfirmPassword').value.trim();

    if (!fullName || !email || !country || !password || !confirm) {
      alert('Please fill all fields');
      return;
    }
    if (password !== confirm) {
      alert('Passwords do not match');
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    alert('Registration successful');
    modals.forEach(m => m.style.display = 'none');
    updateAuthButtons();
  });
}

/* ==============================
   FORGOT PASSWORD FORM
   ============================== */
// FORGOT PASSWORD FORM
const forgotForm = document.getElementById('forgotForm');
if (forgotForm) {
  forgotForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('forgotEmail').value.trim();
    const newPassword = document.getElementById('forgotNewPassword').value.trim();
    const confirmPassword = document.getElementById('forgotConfirmPassword').value.trim();

    if (!email || !newPassword || !confirmPassword) {
      alert('Please fill all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    // Simulate password reset success
    alert('Password reset successful. Please login with your new password.');
    
    // Close modal
    document.getElementById('forgotModal').style.display = 'none';

    // Optionally, redirect to login modal
    openModal('loginModal');
  });
}


/* ==============================
   HERO BUTTON SCROLL
   ============================== */
const heroBtn = document.getElementById('startFreeTrialBtn');

if (heroBtn) {
  heroBtn.addEventListener('click', () => {
    document.getElementById('pricing').scrollIntoView({
      behavior: 'smooth'
    });
  });
}

