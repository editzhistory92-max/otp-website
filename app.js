import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// 🔹 Firebase Config (replace with yours from Firebase Console)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
  size: 'invisible'
});

const phoneEl = document.getElementById('phone');
const sendBtn = document.getElementById('sendBtn');
const otpEl = document.getElementById('otp');
const verifyBtn = document.getElementById('verifyBtn');
const otpBlock = document.getElementById('otp-block');
const message = document.getElementById('message');

let confirmationResult = null;

sendBtn.onclick = async () => {
  const phone = phoneEl.value;
  try {
    confirmationResult = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
    otpBlock.style.display = 'block';
    message.innerText = "OTP sent!";
  } catch (e) {
    message.innerText = "Error: " + e.message;
  }
};

verifyBtn.onclick = async () => {
  const code = otpEl.value;
  try {
    const result = await confirmationResult.confirm(code);
    message.innerText = "Verified: " + result.user.phoneNumber;
  } catch (e) {
    message.innerText = "Invalid code!";
  }
};
