# Testing Instructions
To run this web application in your local setting, follow the step-by-step instruction.
1. Download necessary modules by running `npm install`
2. Add your personal configurations to `/src/scripts/fetcher.js`

## Key points to consider
Variable `MODEL` in `/src/scripts/fetcher.js` should contain the Gemini model version you intend to use while execution. Variable `URL` should contain the API url you intend to send through a POST method. Try to find the url that starts with "https://generativelanguage.googleapis.com/" in your Gemini API Documentation.