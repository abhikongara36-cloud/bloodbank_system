// BloodLink Portal - Admin Login
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

// Configure this with your admin email (set via environment variable or config file)
const ADMIN_EMAIL = window.ADMIN_EMAIL || "admin@example.com";

// Load from config.js - see public/config.example.js
const firebaseConfig = window.firebaseConfig || {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com"
};

let app, auth;

const qs = (sel) => document.querySelector(sel);
const qsa = (sel) => Array.from(document.querySelectorAll(sel));

function initFirebase() {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
}

function showMessage(el, msg, tone = 'muted') {
  el.textContent = msg;
  el.className = `toast ${tone}`;
}

function setupPasswordToggles() {
  qsa('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const input = qs(`#${targetId}`);
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.querySelector('.eye-icon').textContent = isPassword ? 'Hide' : 'Show';
    });
  });
}

function setupListeners() {
  setupPasswordToggles();

  qs('#admin-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = qs('#admin-email').value.trim();
    const password = qs('#admin-password').value;

    if (email.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      showMessage(qs('#admin-login-message'), 'Invalid admin credentials. Access denied.', 'error');
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      sessionStorage.setItem('adminAuth', 'true');
      showMessage(qs('#admin-login-message'), 'Admin login successful. Redirecting...', 'success');
      setTimeout(() => window.location.href = 'admin.html', 1000);
    } catch (err) {
      showMessage(qs('#admin-login-message'), 'Login failed: ' + err.message, 'error');
    }
  });
}

function bootstrap() {
  initFirebase();
  setupListeners();
}

document.addEventListener('DOMContentLoaded', bootstrap);
