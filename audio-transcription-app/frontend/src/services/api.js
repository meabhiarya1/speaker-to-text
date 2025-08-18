import axios from 'axios';

const API_URL = 'http://localhost:4000/api'; // Updated to match our backend port

export const startTranscription = async (inputSource = 'speakers') => {
    try {
        const response = await axios.post(`${API_URL}/start`, { 
            inputSource 
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error starting transcription:', error);
        throw error;
    }
};

export const stopTranscription = async () => {
    try {
        const response = await axios.post(`${API_URL}/stop`, {}, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error stopping transcription:', error);
        throw error;
    }
};

export const switchInputSource = async (inputSource) => {
    try {
        const response = await axios.post(`${API_URL}/switch-input`, { 
            inputSource 
        }, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error switching input source:', error);
        throw error;
    }
};

export const getStatus = async () => {
    try {
        const response = await axios.get(`${API_URL}/status`);
        return response.data;
    } catch (error) {
        console.error('Error getting status:', error);
        throw error;
    }
};