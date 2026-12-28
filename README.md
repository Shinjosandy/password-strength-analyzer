# 🔐 Password Strength Analyzer

A browser-based cybersecurity mini project that evaluates password strength based on length, character complexity, and predictable patterns. It provides real-time feedback, improvement suggestions, and a secure random password generator.

## 🚀 Features

- **Password Length Validation:** Checks whether the password contains at least 12 characters.
- **Character Complexity:** Checks uppercase letters, lowercase letters, numbers, and special characters.
- **Pattern Detection:** Identifies repeated characters and common predictable sequences.
- **Strength Indicator:** Displays password strength using a dynamic visual meter.
- **Improvement Suggestions:** Provides recommendations to strengthen weak passwords.
- **Password Generator:** Generates random passwords using the browser's Web Crypto API.
- **Show/Hide Password:** Allows users to toggle password visibility.
- **Copy Password:** Copies the generated or entered password to the clipboard.
- **Privacy:** Password analysis happens locally in the browser. Passwords are not transmitted or stored by the application.

## 🛠️ Technologies Used

- HTML5 – Application structure
- CSS3 – Styling and responsive user interface
- JavaScript – Password analysis and application functionality
- Web Crypto API – Cryptographically secure random password generation

## 📸 Project Screenshots

The following screenshots demonstrate the different password strength levels and password generation functionality.

\<table>   \<tr>     \<td align="center">       \<b>Weak Password\</b>\<br/>       \<img src="screenshots/weak-password.png" width="100%" alt="Weak password analysis"/>     \</td>     \<td align="center">       \<b>Moderate Password\</b>\<br/>       \<img src="screenshots/moderate-password.png" width="100%" alt="Moderate password analysis"/>     \</td>   \</tr>   \<tr>     \<td align="center">       \<b>Strong Password\</b>\<br/>       \<img src="screenshots/strong-password.png" width="100%" alt="Strong password analysis"/>     \</td>     \<td align="center">       \<b>Generated Password\</b>\<br/>       \<img src="screenshots/generated-password.png" width="100%" alt="Generated password"/>     \</td>   \</tr> \</table>

## 💻 How to Run the Project

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR-USERNAME/password-strength-analyzer.git
   ```

2. Navigate to the project directory:

   ```bash
   cd password-strength-analyzer
   ```

3. Open `index.html` in Chrome, Edge, or Firefox.

4. Enter a fictional password to analyze its strength.

5. Explore the password generator, visibility toggle, and copy functionality.

**Requirements:** A modern web browser. No additional packages or database setup are required.

## 🧪 Suggested Test Cases

| Test Password        | Expected Result |
| -------------------- | --------------- |
| `abc`                | Very Weak       |
| `Welcome123`         | Moderate        |
| `Violet!River8Cloud` | Strong          |
| Generated password   | Strong          |

## 🔒 Security Considerations

This project is an educational demonstration of basic password security concepts, not a complete password auditing solution.

- Passwords are analyzed locally in the browser.
- No password is transmitted to an external server or stored by the application.
- The password generator uses the browser's Web Crypto API.
- The analyzer does not check passwords against breached-password databases or verify password reuse across websites.
- The strength score is a basic rule-based assessment, not a rigorous entropy calculation.

**Note:** Use fictional passwords while testing. Never enter your actual account passwords into demonstration applications.

## 🔮 Future Improvements

- Implement secure password-history management to detect password reuse.
- Integrate privacy-preserving breached-password checking.
- Improve password strength evaluation using entropy-based analysis.
- Add automated unit tests.
- Enhance accessibility and user experience.

## 🎯 Learning Outcomes

Through this project, I gained practical knowledge of:

- Basic password security and complexity requirements.
- JavaScript and regular expressions.
- DOM manipulation and event handling.
- Basic cryptographic concepts.
- Secure random password generation using the Web Crypto API.
- Developing and documenting a browser-based application.

---

**Developed as a Cybersecurity Mini Project**

**Author:** Sandhya Chandel
