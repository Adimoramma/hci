import React, { useState, useRef } from 'react';
import { useEmotion } from '../context/EmotionContext';
import '../styles/EmotionInput.css';

/**
 * EmojiSelector Component
 * Allows users to select emotions using emoji representations
 */
export function EmojiSelector() {
  const { updateEmotion, EMOTIONS } = useEmotion();

  return (
    <div className="emotion-input-section">
      <h2 className="section-title">How are you feeling today?</h2>
      <div className="emoji-grid" role="group" aria-label="Emotion selector">
        {Object.values(EMOTIONS).map(emotion => (
          <button
            key={emotion.id}
            className="emoji-button"
            onClick={() => updateEmotion(emotion.id)}
            aria-label={`Select ${emotion.label}`}
            title={emotion.label}
          >
            <span className="emoji-display">{emotion.emoji}</span>
            <span className="emotion-label">{emotion.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * MoodSlider Component
 * Allows users to adjust emotional intensity (1-10 scale)
 * Demonstrates affective feedback through interactive slider
 */
export function MoodSlider() {
  const { moodIntensity, updateMoodIntensity } = useEmotion();

  const handleChange = (e) => {
    updateMoodIntensity(parseInt(e.target.value));
  };

  const getIntensityLabel = (value) => {
    if (value <= 2) return 'Very Low';
    if (value <= 4) return 'Low';
    if (value <= 6) return 'Moderate';
    if (value <= 8) return 'High';
    return 'Very High';
  };

  return (
    <div className="emotion-input-section">
      <h3 className="section-subtitle">Intensity of Your Emotion</h3>
      
      <div className="slider-container">
        <div className="slider-labels">
          <span>1 (Minimal)</span>
          <span>10 (Maximum)</span>
        </div>
        
        <input
          type="range"
          min="1"
          max="10"
          value={moodIntensity}
          onChange={handleChange}
          className="mood-slider"
          aria-label="Emotion intensity"
          aria-valuenow={moodIntensity}
          aria-valuemin="1"
          aria-valuemax="10"
        />
        
        <div className="intensity-display">
          <span className="intensity-number">{moodIntensity}</span>
          <span className="intensity-label">{getIntensityLabel(moodIntensity)}</span>
        </div>
      </div>

      <div className="intensity-visual" role="status" aria-live="polite">
        <div className="intensity-bar-container">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`intensity-bar ${i < moodIntensity ? 'active' : ''}`}
              style={{
                backgroundColor: getIntensityColor(moodIntensity),
                opacity: i < moodIntensity ? 1 : 0.2
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * SentimentTextInput Component
 * Allows users to express emotions through text
 * Uses simple sentiment analysis to map text to emotions
 */
export function SentimentTextInput() {
  const { processTextSentiment, currentEmotion } = useEmotion();
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      processTextSentiment(inputValue);
      setInputValue('');
      inputRef.current?.focus();
    }
  };

  return (
    <div className="emotion-input-section">
      <h3 className="section-subtitle">Express Through Words</h3>
      <p className="helper-text">
        Share how you're feeling in a sentence (e.g., "I'm feeling great today!" or "I'm worried about the deadline")
      </p>
      
      <form onSubmit={handleSubmit} className="sentiment-form">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your feelings here..."
          className="sentiment-input"
          aria-label="Express your feelings through text"
          maxLength="200"
        />
        <button
          type="submit"
          className="submit-button"
          aria-label="Analyze sentiment"
        >
          Analyze & Reflect
        </button>
      </form>

      {currentEmotion && (
        <div className="sentiment-feedback" role="status" aria-live="polite">
          <p className="feedback-text">
            I understand you're feeling <strong>{currentEmotion.label}</strong>. 
            That's a valid emotion! 💭
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * Helper function to get intensity color gradient
 */
function getIntensityColor(intensity) {
  // Green (calm) -> Yellow (moderate) -> Red (intense)
  if (intensity <= 3) return '#4CAF50'; // Green
  if (intensity <= 5) return '#FFC107'; // Yellow
  if (intensity <= 7) return '#FF9800'; // Orange
  return '#F44336'; // Red
}

/**
 * EmotionInput Component - Main input layer
 * Combines all input methods in one unified interface
 */
export default function EmotionInput() {
  const [activeTab, setActiveTab] = useState('emoji');

  return (
    <div className="emotion-input-container">
      <div className="input-tabs">
        <button
          className={`tab-button ${activeTab === 'emoji' ? 'active' : ''}`}
          onClick={() => setActiveTab('emoji')}
          aria-selected={activeTab === 'emoji'}
        >
          🎭 Emoji
        </button>
        <button
          className={`tab-button ${activeTab === 'slider' ? 'active' : ''}`}
          onClick={() => setActiveTab('slider')}
          aria-selected={activeTab === 'slider'}
        >
          📊 Intensity
        </button>
        <button
          className={`tab-button ${activeTab === 'text' ? 'active' : ''}`}
          onClick={() => setActiveTab('text')}
          aria-selected={activeTab === 'text'}
        >
          ✍️ Express
        </button>
      </div>

      <div className="input-content">
        {activeTab === 'emoji' && <EmojiSelector />}
        {activeTab === 'slider' && <MoodSlider />}
        {activeTab === 'text' && <SentimentTextInput />}
      </div>
    </div>
  );
}
