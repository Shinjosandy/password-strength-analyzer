const passwordInput = document.getElementById("password");
const strengthLabel = document.getElementById("strengthLabel");
const meterFill = document.getElementById("meterFill");
const meter = document.getElementById("strengthMeter");
const suggestionBox = document.getElementById("suggestionBox");
const notice = document.getElementById("notice");

const checks = {
  length: document.getElementById("lengthCheck"),
  upper: document.getElementById("upperCheck"),
  lower: document.getElementById("lowerCheck"),
  number: document.getElementById("numberCheck"),
  symbol: document.getElementById("symbolCheck"),
  repeat: document.getElementById("repeatCheck")
};

function hasSimplePattern(password) {
  const lower = password.toLowerCase();
  if (/(.)\1{2,}/.test(password)) return true; // e.g. aaa or 111
  if (/1234|2345|3456|4567|5678|6789|abcd|qwerty|password/i.test(lower)) return true;
  return false;
}

function analyzePassword(password) {
  const result = {
    length: password.length >= 12,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
    repeat: password.length > 0 && !hasSimplePattern(password)
  };

  const passed = Object.values(result).filter(Boolean).length;
  let score = Math.round((passed / 6) * 100);

  // Penalize very short passwords even if they contain varied character types.
  if (password.length < 8) score = Math.min(score, 25);
  else if (password.length < 12) score = Math.min(score, 55);

  let label = "Very weak";
  let color = "#dc2626";
  if (!password) {
    label = "Not evaluated";
    color = "#94a3b8";
    score = 0;
  } else if (score >= 100) {
    label = "Strong";
    color = "#16a34a";
  } else if (score >= 67) {
    label = "Good";
    color = "#65a30d";
  } else if (score >= 34) {
    label = "Moderate";
    color = "#d97706";
  }

  return { result, score, label, color };
}

function updateSuggestions(password, result) {
  if (!password) {
    suggestionBox.textContent = "Enter a password to see improvement suggestions.";
    return;
  }

  const tips = [];
  if (!result.length) tips.push("Use at least 12 characters.");
  if (!result.upper) tips.push("Add an uppercase letter.");
  if (!result.lower) tips.push("Add a lowercase letter.");
  if (!result.number) tips.push("Include a number.");
  if (!result.symbol) tips.push("Include a special character such as !, @, or #.");
  if (!result.repeat) tips.push("Avoid repeated characters and predictable sequences.");

  suggestionBox.textContent = tips.length
    ? "Suggestions: " + tips.join(" ")
    : "Great! Your password meets all the checks in this demo. Consider using a unique passphrase for every account.";
}

function updateUI() {
  const password = passwordInput.value;
  const analysis = analyzePassword(password);

  Object.entries(checks).forEach(([key, element]) => {
    element.classList.toggle("pass", analysis.result[key]);
  });

  strengthLabel.textContent = analysis.label;
  strengthLabel.style.color = analysis.color;
  meterFill.style.width = analysis.score + "%";
  meterFill.style.background = analysis.color;
  meter.setAttribute("aria-valuenow", String(analysis.score));
  updateSuggestions(password, analysis.result);
  notice.textContent = "";
}

passwordInput.addEventListener("input", updateUI);

document.getElementById("togglePassword").addEventListener("click", (event) => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  event.currentTarget.textContent = isHidden ? "Hide" : "Show";
});

function secureRandomIndex(max) {
  const values = new Uint32Array(1);
  const limit = Math.floor(0x100000000 / max) * max;
  let value;
  do {
    crypto.getRandomValues(values);
    value = values[0];
  } while (value >= limit);
  return value % max;
}

function generatePassword(length = 16) {
  const groups = [
    "ABCDEFGHJKLMNPQRSTUVWXYZ",
    "abcdefghijkmnopqrstuvwxyz",
    "23456789",
    "!@#$%^&*()-_=+"
  ];
  const all = groups.join("");
  const chars = groups.map(group => group[secureRandomIndex(group.length)]);
  while (chars.length < length) chars.push(all[secureRandomIndex(all.length)]);

  // Fisher-Yates shuffle using the browser's cryptographic random generator.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

document.getElementById("generateButton").addEventListener("click", () => {
  passwordInput.value = generatePassword();
  updateUI();
  notice.textContent = "A new password was generated in your browser.";
});

document.getElementById("copyButton").addEventListener("click", async () => {
  if (!passwordInput.value) {
    notice.textContent = "Enter or generate a password first.";
    return;
  }
  try {
    await navigator.clipboard.writeText(passwordInput.value);
    notice.textContent = "Password copied to clipboard. Clear it from the clipboard when finished.";
  } catch {
    notice.textContent = "Clipboard access was blocked by your browser. Select and copy the password manually.";
  }
});

updateUI();
