import React, { useState, useEffect, useRef } from 'react';
import TranscriptionDisplay from './components/TranscriptionDisplay';
import { startTranscription, stopTranscription, switchInputSource, getStatus } from './services/api';
import './App.css';

const App = () => {
    const [transcriptions, setTranscriptions] = useState([]);
    const [inputSource, setInputSource] = useState('speakers');
    const [isRecording, setIsRecording] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState('disconnected');
    const [error, setError] = useState(null);
    const wsRef = useRef(null);

    // WebSocket connection
    useEffect(() => {
        const connectWebSocket = () => {
            try {
                wsRef.current = new WebSocket('ws://localhost:4000');
                
                wsRef.current.onopen = () => {
                    console.log('✅ WebSocket connected');
                    setConnectionStatus('connected');
                    setError(null);
                };

                wsRef.current.onmessage = (event) => {
                    try {
                        const data = JSON.parse(event.data);
                        if (data.type === 'transcription') {
                            setTranscriptions(prev => [data, ...prev].slice(0, 100)); // Keep last 100
                        }
                    } catch (err) {
                        console.error('Error parsing WebSocket message:', err);
                    }
                };

                wsRef.current.onclose = () => {
                    console.log('🔌 WebSocket disconnected');
                    setConnectionStatus('disconnected');
                    // Attempt to reconnect after 3 seconds
                    setTimeout(connectWebSocket, 3000);
                };

                wsRef.current.onerror = (error) => {
                    console.error('❌ WebSocket error:', error);
                    setConnectionStatus('error');
                    setError('WebSocket connection failed');
                };
            } catch (err) {
                console.error('Failed to create WebSocket connection:', err);
                setError('Failed to connect to server');
            }
        };

        connectWebSocket();

        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, []);

    const handleStartRecording = async () => {
        try {
            setError(null);
            const response = await startTranscription(inputSource);
            if (response.success !== false) {
                setIsRecording(true);
                console.log('🎙️ Recording started');
            }
        } catch (err) {
            console.error('Failed to start recording:', err);
            setError('Failed to start recording: ' + err.message);
        }
    };

    const handleStopRecording = async () => {
        try {
            setError(null);
            await stopTranscription();
            setIsRecording(false);
            console.log('⏹️ Recording stopped');
        } catch (err) {
            console.error('Failed to stop recording:', err);
            setError('Failed to stop recording: ' + err.message);
        }
    };

    const handleInputSourceChange = async (newSource) => {
        try {
            setError(null);
            if (isRecording) {
                await switchInputSource(newSource);
            }
            setInputSource(newSource);
            console.log(`🔄 Input source changed to: ${newSource}`);
        } catch (err) {
            console.error('Failed to switch input source:', err);
            setError('Failed to switch input source: ' + err.message);
        }
    };

    const clearTranscriptions = () => {
        setTranscriptions([]);
    };

    const copyAllText = () => {
        const allText = transcriptions.map(t => t.text).reverse().join(' ');
        navigator.clipboard.writeText(allText).then(() => {
            alert('Text copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy text:', err);
        });
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>🎙️ Real-Time Audio Transcription</h1>
                <div className="status-indicator">
                    <span className={`status-dot ${connectionStatus}`}></span>
                    <span>WebSocket: {connectionStatus}</span>
                </div>
            </header>

            {error && (
                <div className="error-banner">
                    ❌ {error}
                </div>
            )}

            <div className="controls">
                <div className="recording-controls">
                    <button 
                        onClick={isRecording ? handleStopRecording : handleStartRecording}
                        className={`record-button ${isRecording ? 'recording' : ''}`}
                        disabled={connectionStatus !== 'connected'}
                    >
                        {isRecording ? '⏹️ Stop Recording' : '🎙️ Start Recording'}
                    </button>
                </div>

                <div className="input-source-controls">
                    <label>Audio Source:</label>
                    <div className="radio-group">
                        <label>
                            <input
                                type="radio"
                                value="speakers"
                                checked={inputSource === 'speakers'}
                                onChange={(e) => handleInputSourceChange(e.target.value)}
                            />
                            🔊 Speakers
                        </label>
                        <label>
                            <input
                                type="radio"
                                value="microphone"
                                checked={inputSource === 'microphone'}
                                onChange={(e) => handleInputSourceChange(e.target.value)}
                            />
                            🎤 Microphone
                        </label>
                    </div>
                </div>

                <div className="utility-controls">
                    <button onClick={clearTranscriptions} className="clear-button">
                        🗑️ Clear
                    </button>
                    <button 
                        onClick={copyAllText} 
                        className="copy-button"
                        disabled={transcriptions.length === 0}
                    >
                        📋 Copy All
                    </button>
                </div>
            </div>

            <TranscriptionDisplay 
                transcriptions={transcriptions}
                isRecording={isRecording}
                inputSource={inputSource}
            />
        </div>
    );
};

export default App;