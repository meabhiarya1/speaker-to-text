import React, { useEffect, useRef } from 'react';

const TranscriptionDisplay = ({ transcriptions, isRecording, inputSource }) => {
    const displayRef = useRef(null);

    // Auto-scroll to top when new transcriptions arrive
    useEffect(() => {
        if (displayRef.current && transcriptions.length > 0) {
            displayRef.current.scrollTop = 0;
        }
    }, [transcriptions]);

    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString();
    };

    const getConfidenceColor = (confidence) => {
        if (confidence >= 0.8) return '#4CAF50'; // Green
        if (confidence >= 0.6) return '#FF9800'; // Orange
        return '#F44336'; // Red
    };

    if (transcriptions.length === 0) {
        return (
            <div className="transcription-display">
                <div className="empty-state">
                    {isRecording ? (
                        <div className="listening-indicator">
                            <div className="pulse-dot"></div>
                            <p>🎧 Listening for audio from {inputSource}...</p>
                            <p className="hint">Speak or play audio to see transcriptions appear here</p>
                        </div>
                    ) : (
                        <div className="idle-state">
                            <p>🎙️ Click "Start Recording" to begin transcription</p>
                            <p className="hint">Audio from {inputSource} will be transcribed in real-time</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="transcription-display">
            <div className="transcription-header">
                <h2>📝 Live Transcriptions</h2>
                <div className="transcription-count">
                    {transcriptions.length} transcription{transcriptions.length !== 1 ? 's' : ''}
                </div>
            </div>
            
            <div className="transcriptions-container" ref={displayRef}>
                {transcriptions.map((transcription, index) => (
                    <div key={index} className="transcription-item">
                        <div className="transcription-header-item">
                            <span className="transcription-time">
                                {formatTime(transcription.timestamp)}
                            </span>
                            <span className="transcription-source">
                                {transcription.source === 'speakers' ? '🔊' : '🎤'} {transcription.source}
                            </span>
                            <span 
                                className="transcription-confidence"
                                style={{ color: getConfidenceColor(transcription.confidence) }}
                            >
                                {Math.round(transcription.confidence * 100)}%
                            </span>
                        </div>
                        <div className="transcription-text">
                            {transcription.text}
                        </div>
                    </div>
                ))}
            </div>

            {isRecording && (
                <div className="recording-indicator">
                    <div className="recording-pulse"></div>
                    <span>Recording from {inputSource}...</span>
                </div>
            )}
        </div>
    );
};

export default TranscriptionDisplay;