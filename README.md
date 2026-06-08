<div align="center">
  <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/sparkles.svg" width="80" alt="Logo">
  
  # 🤖 AI Agent Dashboard
  
  **A futuristic, glassmorphic personal dashboard powered by Google Gemini AI.**
  
  <p align="center">
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite"></a>
    <a href="https://deepmind.google/technologies/gemini/"><img src="https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini"></a>
    <a href="https://github.com/pmndrs/zustand"><img src="https://img.shields.io/badge/Zustand-4A4A55?style=for-the-badge&logo=react&logoColor=white" alt="Zustand"></a>
  </p>
</div>

---

## ✨ Overview

This project is a state-of-the-art **Personal AI Dashboard** built as a technical assessment. It features a modern, glassmorphic UI designed for an IT professional, equipped with real-time widgets and an intelligent AI agent that can execute tasks and fetch live data using tool calling.

The dashboard is specifically localized for **Hyderabad, India**, offering real-time regional tech news, localized weather, and cryptocurrency/gold prices in INR.

## 🚀 Features

- 🧠 **Autonomous AI Agent:** Powered by Gemini 3.5 Flash with tool-calling capabilities.
- ⛅ **Real-Time Weather:** Live weather tracking for Hyderabad via Open-Meteo.
- 🪙 **Crypto & Gold Markets:** Live tracking for BTC, ETH, SOL, and Gold (via PAXG) in Indian Rupees (INR).
- 📰 **Localized Tech News:** Real-time technology headlines from Google News RSS focused on the Hyderabad region.
- ✅ **Task Management:** Persistent priority task tracking managed locally or via AI.
- 💻 **System Monitor:** Simulated system telemetry with dynamic charts.
- 🎨 **Glassmorphic UI:** A stunning, CSS-variable driven dark mode with smooth Framer Motion animations.

---

## 🤖 What Can the AI Agent Do?

The AI Agent acts as your personal dashboard assistant, equipped with **tool-calling** (Function Calling) capabilities. This means it doesn't just generate text—it can actively query real-time external APIs and modify your dashboard state!

Here is exactly what the agent is capable of doing:

1. **Check Live Weather:** 
   - *Example Prompt:* "What's the temperature near me right now?" or "Do I need an umbrella in Hyderabad today?"
   - *What it does:* The agent calls the `get_weather` tool, queries the Open-Meteo API for live temperature and weather codes in Hyderabad, and gives you a localized summary.

2. **Check Crypto & Gold Market Prices:**
   - *Example Prompt:* "What is the price of Gold in India?" or "How is Bitcoin doing today?"
   - *What it does:* The agent calls the `get_crypto_price` tool. By cleverly querying the `pax-gold` ticker via the CoinGecko API, it provides you with the real-time physical price of Gold in INR. It can also check any major cryptocurrency.

3. **Manage Your Priority Tasks:**
   - *Example Prompt:* "Remind me to review the server logs at 5 PM.", "Add a task to email the client.", or "Clear all my tasks."
   - *What it does:* The agent parses your request, calls the `add_task` or `clear_all_tasks` tool, and injects a new persistent to-do item directly into your Dashboard's **Priority Tasks** widget or wipes the list clean instantly.

4. **Check System Time:**
   - *Example Prompt:* "What time is it?"
   - *What it does:* Uses the `get_system_time` tool to pull your machine's exact local time.

5. **Search Specific News Topics:**
   - *Example Prompt:* "What's the latest news about Artificial Intelligence?" or "Search for Apple announcements."
   - *What it does:* Uses the `search_news` tool to dynamically query the live Google News RSS feed for the specific topic you requested and returns a curated summary of the top headlines.

---

## 📂 Project Structure & File Details

### Core Application
- **`src/main.jsx`**  
  The entry point of the React application. Bootstraps the app and injects it into the DOM.
- **`src/App.jsx`**  
  The main layout container. Arranges all the widgets and the AI chat panel using CSS Grid and manages the Settings modal visibility.
- **`src/index.css`**  
  The global design system. Contains the beautiful glassmorphism CSS tokens, color palettes, animations, and typography rules.
- **`src/store/useStore.js`**  
  The Zustand state manager. Handles persistent data (using `localStorage`) such as the user's Gemini API Key and their task list.

### Intelligent Components
- **`src/components/AiAgent.jsx`**  
  *The Brain of the Dashboard.* Integrates the `@google/generative-ai` SDK. It initializes the Gemini model, declares specific functions (`get_weather`, `get_crypto_price`, `add_task`), and handles the recursive function-calling loop allowing the AI to autonomously query real-time data for the user.
- **`src/components/AiAgent.css`**  
  Specific scoping for the chat panel's message bubbles, typing indicators, and input fields.
- **`src/components/SettingsModal.jsx`**  
  A sleek modal that securely allows the user to input and save their Google Cloud Gemini API key.

### Dashboard Widgets
- **`src/components/WeatherWidget.jsx`**  
  Fetches live meteorological data for Hyderabad (Lat: 17.3850, Lon: 78.4867) via the keyless Open-Meteo API. Maps WMO weather codes to beautiful Lucide React icons.
- **`src/components/CryptoWidget.jsx`**  
  Interfaces with the CoinGecko API to pull live market prices and 24h trends for Bitcoin, Ethereum, and Solana, formatting them perfectly into INR (`₹`).
- **`src/components/NewsWidget.jsx`**  
  Queries the live Google News RSS feed for "Hyderabad Technology", passes it through the RSS2JSON API, and parses the headlines to provide regional, up-to-date tech highlights.
- **`src/components/TaskWidget.jsx`**  
  A checklist widget tied to the Zustand store. Allows users to manually complete/add tasks, which can also be controlled autonomously by the AI Agent.
- **`src/components/SystemMonitor.jsx`**  
  A visual telemetry component providing an aesthetic representation of System RAM, CPU, and Network usage using simulated polling data.

---

## 🛠️ Tech Stack Justification

- **Vite & React:** Unmatched developer experience, blazing-fast HMR, and component-based architecture perfect for a modular dashboard.
- **Vanilla CSS:** Chosen over Tailwind to provide maximum control over complex CSS properties like `backdrop-filter`, radial gradients, and dynamic pseudo-elements required for premium glassmorphism.
- **Zustand:** Chosen over Redux for its incredibly lightweight, boilerplate-free approach to managing global state and `localStorage` persistence.
- **Framer Motion:** Used to inject premium, physics-based micro-animations that make the interface feel alive and highly responsive.
- **Google Gemini API:** Utilized for its incredible speed and state-of-the-art function-calling schema, perfectly suited for an autonomous dashboard assistant.

---

## 🚦 Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```

3. **Configure API Key:**
   Open the application in your browser, click the **Settings** (⚙️) icon, and enter a valid Google AI Studio API Key. Ensure your Google Cloud Project has billing enabled or quota available for Gemini Flash models.

---
<div align="center">
  <i>Built with ❤️ for the Technical Assessment</i>
</div>
