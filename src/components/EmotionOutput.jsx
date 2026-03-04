import React, { useEffect, useState } from 'react';
import { useEmotion } from '../context/EmotionContext';
import '../styles/EmotionOutput.css';

/**
 * EmpathicMessage Component
 * Displays emotionally intelligent messages that respond to the user's state
 */
export function EmpathicMessage() {
  const { currentEmotion, moodIntensity } = useEmotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(true);
  }, [currentEmotion]);

  return (
    <div
      className={`empathic-message ${isVisible ? 'slide-in' : ''}`}
      role="region"
      aria-live="polite"
      aria-label="Empathetic message"
      style={{
        borderColor: currentEmotion.color,
        backgroundColor: currentEmotion.bgColor
      }}
    >
      <span className="message-emoji">{currentEmotion.emoji}</span>
      <p className="message-text">{currentEmotion.message}</p>
      <span className="intensity-indicator">
        Intensity: {moodIntensity}/10
      </span>
    </div>
  );
}

/**
 * AdaptiveColorScheme Component
 * Changes interface colors based on emotional state
 */
export function AdaptiveColorScheme({ children }) {
  const { currentEmotion, moodIntensity, accessibility } = useEmotion();
  const intensityFactor = moodIntensity / 10;

  const adaptiveStyle = {
    '--primary-color': currentEmotion.color,
    '--bg-color': currentEmotion.bgColor,
    '--text-color': accessibility.highContrast 
      ? (parseInt(currentEmotion.color.slice(1), 16) > 0xffffff / 2 ? '#000' : '#fff')
      : '#333',
    '--border-width': `${2 + intensityFactor * 3}px`,
    '--animation-duration': `${1 - intensityFactor * 0.5}s`,
    '--scale': 1 + intensityFactor * 0.1
  };

  return (
    <div className="adaptive-container" style={adaptiveStyle}>
      {children}
    </div>
  );
}

/**
 * AnimatedFeedback Component
 * Displays animations that match emotional intensity
 */
export function AnimatedFeedback() {
  const { currentEmotion, moodIntensity, accessibility } = useEmotion();

  const animationClass = accessibility.reduceMotion ? 'no-animation' : currentEmotion.animation;

  return (
    <div className="animated-feedback-container">
      <div
        className={`emotion-visual ${animationClass}`}
        style={{
          color: currentEmotion.color,
          fontSize: `${3 + moodIntensity * 0.3}em`,
          animation: accessibility.reduceMotion ? 'none' : undefined
        }}
        aria-hidden="true"
      >
        {currentEmotion.emoji}
      </div>
      
      <div className="animation-description" role="status">
        <span className="sr-only">
          Showing {currentEmotion.label} emotion with {animationClass} animation
        </span>
      </div>
    </div>
  );
}

/**
 * RecommendationPanel Component
 * Suggests actions based on current emotional state
 */
export function RecommendationPanel() {
  const { getAdaptiveResponse, accessibility } = useEmotion();
  const response = getAdaptiveResponse();

  return (
    <div className="recommendation-panel">
      <h3 className="panel-title">💡 Suggestions for You</h3>
      
      <ul
        className="recommendations-list"
        role="region"
        aria-label="Recommendations based on your emotional state"
        style={{
          fontSize: accessibility.largeFonts ? '1.2em' : '1em'
        }}
      >
        {response.recommendations.map((rec, idx) => (
          <li key={idx} className="recommendation-item">
            <span className="rec-bullet">✨</span>
            <span className="rec-text">{rec}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * JourneyIndicator Component
 * Shows emotional journey over time
 */
export function JourneyIndicator() {
  const { emotionHistory, EMOTIONS } = useEmotion();

  if (emotionHistory.length === 0) {
    return (
      <div className="journey-indicator">
        <p className="journey-empty">Start sharing your emotions to see your journey! 🚀</p>
      </div>
    );
  }

  const recentEmotions = emotionHistory.slice(-5);

  return (
    <div className="journey-indicator">
      <h4 className="journey-title">Your Emotional Journey</h4>
      <div
        className="journey-path"
        role="region"
        aria-label="Recent emotional states"
      >
        {recentEmotions.map((entry, idx) => {
          const emotion = EMOTIONS[entry.emotion];
          return (
            <div
              key={idx}
              className="journey-point"
              style={{ backgroundColor: emotion.color }}
              title={`${emotion.label} (${entry.timestamp.toLocaleTimeString()})`}
              aria-label={`${emotion.label} at ${entry.timestamp.toLocaleTimeString()}`}
            >
              <span className="journey-emoji">{emotion.emoji}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * AccessibilityControls Component
 * Provides options for accessibility features
 */
export function AccessibilityControls() {
  const { accessibility, toggleAccessibility } = useEmotion();

  return (
    <div className="accessibility-controls">
      <h4 className="controls-title">♿ Accessibility Options</h4>
      <div className="controls-grid">
        <label className="control-label">
          <input
            type="checkbox"
            checked={accessibility.reduceMotion}
            onChange={() => toggleAccessibility('reduceMotion')}
            aria-label="Toggle reduce motion"
          />
          <span>Reduce Motion</span>
        </label>

        <label className="control-label">
          <input
            type="checkbox"
            checked={accessibility.highContrast}
            onChange={() => toggleAccessibility('highContrast')}
            aria-label="Toggle high contrast"
          />
          <span>High Contrast</span>
        </label>

        <label className="control-label">
          <input
            type="checkbox"
            checked={accessibility.largeFonts}
            onChange={() => toggleAccessibility('largeFonts')}
            aria-label="Toggle large fonts"
          />
          <span>Larger Fonts</span>
        </label>

        <label className="control-label">
          <input
            type="checkbox"
            checked={accessibility.hapticFeedback}
            onChange={() => toggleAccessibility('hapticFeedback')}
            aria-label="Toggle haptic feedback"
          />
          <span>Haptic Feedback</span>
        </label>
      </div>
    </div>
  );
}

/**
 * EmotionOutput Component - Main output layer
 * Displays adaptive feedback and empathetic responses
 */
export default function EmotionOutput() {
  return (
    <AdaptiveColorScheme>
      <div className="emotion-output-container">
        <div className="output-main">
          <AnimatedFeedback />
          <EmpathicMessage />
        </div>

        <div className="output-secondary">
          <RecommendationPanel />
          <JourneyIndicator />
        </div>

        <AccessibilityControls />
      </div>
    </AdaptiveColorScheme>
  );
}
