# Skyflow Weather App

Skyflow is a responsive, glassmorphic weather dashboard built using React.js, Vite, and CSS. It supports searching for real-time weather details and features a Demo Simulator mode to test all functionalities without requiring an API key.

## Project Structure

```text
c:\Users\husna\Desktop\Wheather-project\
├── src/
│   ├── components/
│   │   └── Weather.jsx      # Weather state, search, API integration & Demo Mode
│   ├── App.jsx              # Main container component & weather theme managers
│   ├── App.css              # Custom layout, card styles, and animations
│   ├── index.css            # Global styling resets & variables
│   └── main.jsx             # React entry mount point
├── .env                     # Template environment file for API keys
├── index.html               # Main webpage structure, Google Font links & metadata
├── package.json             # NPM package scripts & dependencies
└── vite.config.js           # Vite dev build configurations
```

## Running the Application Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure API Key** (Optional):
   Paste your OpenWeatherMap key inside the `.env` file:
   ```env
   VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
   ```
   *Note: If you leave this empty, the application will provide a "Demo Simulator" option on the setup screen.*

3. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   Open your browser to `http://localhost:5173/`.

4. **Code Lint check**:
   ```bash
   npm run lint
   ```
