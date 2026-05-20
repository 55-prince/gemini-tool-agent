Markdown
# Gemini Tool Agent

A command-line interface (CLI) chatbot powered by Google's **Gemini 2.5 Flash** model. This project demonstrates how to use **Function Calling** (Tool Use) to give the AI access to real-time data from external APIs.

When you ask a question, the AI decides whether to answer from its general knowledge or execute a function to fetch live data (like weather or cryptocurrency prices) before responding.

## Features
* **Interactive Chat Loop:** Built with `readline-sync` for continuous terminal conversation.
* **Weather API Integration:** Fetches real-time weather for any city.
* **Crypto API Integration:** Fetches live cryptocurrency prices using CoinGecko.
* **Secure Credentials:** Uses `dotenv` to keep API keys hidden and secure.

## Prerequisites
* [Node.js](https://nodejs.org/) installed on your machine.
* A [Gemini API Key](https://aistudio.google.com/app/apikey).

## Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_GITHUB_USERNAME/gemini-tool-agent.git](https://github.com/55_prince/gemini-tool-agent.git)
   cd gemini-tool-agent
Install dependencies:

Bash
npm install


3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
Usage
Run the agent in your terminal:

Bash
node index.js
Example Prompts to try:

"What is the weather like in London today?"

"What is the current price of bitcoin?"

"Should I wear a jacket in Goa right now?"

"exit" (to close the chat)

How it Works
The user inputs a prompt.

The Gemini model analyzes the prompt alongside the provided tools schema.

If the model determines it needs external data, it pauses and returns a functionCall.

The application executes the corresponding local JavaScript function (get_weather_info or get_cryptocurrency) to fetch the JSON data.

The application returns the fetched data to the model.

The model uses the new data to formulate a natural language response to the user.