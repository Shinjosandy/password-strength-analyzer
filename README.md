# Password Strength Analyzer

## Overview
A browser-based mini project that evaluates a user-entered password using basic length, character variety, and predictable-pattern checks. It provides improvement suggestions and can generate a random password using the browser's Web Crypto API.

## Features
- Password length and character-type checks
- Repeated-character and common-sequence checks
- Strength label and visual meter
- Improvement suggestions
- Strong password generator
- Show/hide and copy controls
- Local-only analysis; no password is transmitted or stored

## Requirements
A modern web browser. No package installation or database is required.

## How to run
1. Extract the project folder.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Enter a test password and review the checklist.
4. Try the generator and copy button.

## Important security note
This is an educational demonstration, not a complete password-auditing service. It does not check passwords against breached-password databases, estimate entropy rigorously, or verify reuse across websites. Never enter a real account password into a demo application. Use a fictional test password.

## Suggested test cases
- `abc` — should be very weak
- `Welcome123` — should receive improvement suggestions
- `Violet!River8Cloud` — should pass the demo checks
- A generated password — should pass the demo checks

## Future improvements
- Add a backend with secure password-history handling if reuse detection is required.
- Add a breached-password check using a privacy-preserving service.
- Add automated unit tests and accessibility testing.
