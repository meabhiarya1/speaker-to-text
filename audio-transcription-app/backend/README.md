# Backend README.md

# Audio Transcription App - Backend

This is the backend part of the Audio Transcription App, which transcribes audio from either speakers or a microphone into text in real time.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd audio-transcription-app/backend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the server:**
   ```
   node src/server.js
   ```

   The server will start on `http://localhost:5000` by default.

## API Usage

### Start Transcription

- **Endpoint:** `POST /api/transcription/start`
- **Description:** Starts the audio transcription process.
- **Request Body:** 
  ```json
  {
    "inputSource": "microphone" | "speakers"
  }
  ```

### Stop Transcription

- **Endpoint:** `POST /api/transcription/stop`
- **Description:** Stops the audio transcription process.

### Switch Input Source

- **Endpoint:** `POST /api/transcription/switch`
- **Description:** Switches the input source for transcription.
- **Request Body:** 
  ```json
  {
    "inputSource": "microphone" | "speakers"
  }
  ```

## Dependencies

- **Express:** Web framework for Node.js.
- **Audio Processing Libraries:** Libraries for handling audio input and transcription.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes.