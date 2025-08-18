# Audio Transcription App - Frontend

This is the frontend part of the Audio Transcription App, built using React. The application transcribes audio from either a microphone or speakers into text and displays it in real time.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd audio-transcription-app/frontend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm start
   ```

   This will start the development server and open the application in your default web browser.

## Folder Structure

- `public/`: Contains the static files for the frontend application.
- `src/`: Contains the React components and services.
  - `App.jsx`: The main component that manages the transcription state.
  - `components/TranscriptionDisplay.jsx`: Displays the transcribed text in real time.
  - `services/api.js`: Contains functions for making API calls to the backend.

## Features

- Real-time audio transcription from microphone or speakers.
- Display of transcribed text with options to select and copy.
- Toggle button to switch between input sources.

## Dependencies

This project uses the following dependencies:
- React
- ReactDOM

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.