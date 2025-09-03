# Adaptive Organizational Nervous System (AONS)

## Core Idea
AONS is a sophisticated dashboard simulating a self-learning, real-time organizational intelligence network. It mimics a biological nervous system, designed to continuously sense, interpret, and respond to internal and external signals across a company. Unlike traditional analytics tools that simply report data, AONS is conceptualized to *act*, autonomously adapting workflows, communication, and strategy in real-time.

This web application provides a user interface to visualize the state of the organization and interact with its core intelligence, powered by the Google Gemini API.

## Live Demo Features

The interactive dashboard showcases the primary capabilities of AONS through several key modules:

*   **Real-Time Metrics:** At-a-glance cards display vital organizational health indicators:
    *   **Cultural Morale:** The overall mood and satisfaction of the workforce.
    *   **Innovation Velocity:** The speed at which new ideas are developed and implemented.
    *   **Operational Efficiency:** The effectiveness of business processes.
    *   **System Integrity:** The stability and health of the AONS network itself.

*   **Organizational Network Visualization:** A dynamic, animated graph illustrates the relationships and data flow between different departments (R&D, Marketing, Engineering, etc.) and the AONS core. This visualizes the "nervous system" in action.

*   **Real-time Cultural Pulse (EKG):** A line chart tracks key cultural metrics—Morale, Productivity, and Collaboration—over time, providing an "EKG" for the organization's health.

*   **Alerts & Reflexes Feed:** Displays a live feed of system-generated alerts categorized by severity (Info, Warning, Critical). This demonstrates the system's ability to sense and flag important events, from positive spikes in innovation to critical supply chain risks.

*   **AONS Command Interface (Powered by Gemini):** This is the core interactive feature of the application.
    *   Users can input any organizational scenario (e.g., "Sudden market downturn in the EU sector," or "Key competitor launches a new product").
    *   Upon submission, the app sends the scenario to the Google Gemini API (`gemini-2.5-flash` model).
    *   AONS then generates a structured, intelligent response, outlining:
        *   **Immediate Reflexes:** Automated actions to mitigate risks or seize opportunities.
        *   **Workflow Adaptations:** Dynamic changes to team structures and processes.
        *   **Predicted Cultural Impact:** An analysis of how the event and the response will affect the organization's culture.

## Technology Stack

*   **Frontend:** Built with **React** and **TypeScript** for a robust, type-safe user interface.
*   **Styling:** Styled using **Tailwind CSS** for a modern, responsive, and utility-first design.
*   **AI & Core Logic:** Leverages the **Google Gemini API** to simulate intelligent, context-aware responses to user-defined scenarios. The application requests a structured JSON output to ensure the response is parsed and displayed correctly.
*   **Data Visualization:**
    *   **Recharts:** Used for creating the responsive "Cultural Pulse EKG" line chart.
    *   **Custom SVG & CSS:** Powers the animated and interactive Organizational Network graph.

## How to Run Locally

1.  **Prerequisites:**
    *   Node.js and npm (or yarn) installed.
    *   A valid Google Gemini API key.

2.  **Installation:**
    *   Clone the repository.
    *   Install dependencies:
        ```bash
        npm install
        ```

3.  **Environment Variables:**
    *   This project expects the Gemini API key to be available as an environment variable (`process.env.API_KEY`). In a real development environment, you would use a `.env` file and a library like `dotenv`.

4.  **Start the application:**
    ```bash
    npm start
    ```
    This will run the app in development mode. Open [http://localhost:3000](http://localhost:3000) (or the specified port) to view it in your browser.
