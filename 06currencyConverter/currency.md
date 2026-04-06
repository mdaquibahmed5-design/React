# Currency Converter Documentation

## Purpose
This document provides details about the Currency Converter app in the 06currencyConverter project.

## Main Features
- Convert between different currencies using real-time exchange rates.
- User-friendly input via the InputBox component.
- Fetches rates using a custom React hook (useCurrencyInfo).

## API Reference
- The app uses: https://api.exchangerate-api.com/v4/latest/{currency}
  - Replace {currency} with the base currency code (e.g., INR, USD).
  - Example: https://api.exchangerate-api.com/v4/latest/INR

## Components
- **InputBox.jsx**: Handles user input for amount and currency selection.
- **useCurrencyInfo.js**: Fetches and provides currency rates.

## Usage Notes
- Requires internet connection for live rates.
- Extend InputBox for more features (validation, dropdowns, etc.).

---
Add more documentation as your app grows.
