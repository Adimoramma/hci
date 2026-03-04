import React from 'react';
import { EmotionProvider } from './context/EmotionContext';
import EmotionInput from './components/EmotionInput';
import EmotionOutput from './components/EmotionOutput';
import './App.css';

/**
 * Main App Component
 * 
 * ARCHITECTURE OVERVIEW:
 * 
 * ┌─────────────────────────────────────────────────┐
 * │           EMOTIONAL SYSTEM ARCHITECTURE          │
 * ├─────────────────────────────────────────────────┤
 * │                                                   │
 * │  ┌─── INPUT LAYER ───┐                          │
 * │  │ • Emoji Selector  │                          │
 * │  │ • Mood Slider     │                          │
 * │  │ • Sentiment Text  │                          │
 * │  └───────────────────┘                          │
 * │           │                                      │
 * │           ↓                                      │
 * │  ┌─── PROCESSING LAYER ───┐                    │
 * │  │ • Emotion Context       │                    │
 * │  │ • Sentiment Analysis    │                    │
 * │  │ • State Management      │                    │
 * │  │ • Response Generation   │                    │
 * │  └─────────────────────────┘                    │
 * │           │                                      │
 * │           ↓                                      │
 * │  ┌─── OUTPUT LAYER ───┐                         │
 * │  │ • Adaptive Colors   │                        │
 * │  │ • Empathic Messages │                        │
 * │  │ • Animations        │                        │
 * │  │ • Recommendations   │                        │
 * │  │ • Accessibility     │                        │
 * │  └─────────────────────┘                        │
 * │                                                   │
 * └─────────────────────────────────────────────────┘
 * 
 * EMOTIONAL INTELLIGENCE FEATURES:
 * ✓ Real-time emotion tracking
 * ✓ Adaptive UI responses
 * ✓ Empathetic messaging
 * ✓ Intensity-based recommendations
 * ✓ Emotion history tracking
 * ✓ Accessibility-first design
 * ✓ Multiple input modalities
 * ✓ Scalable state management
 */
function App() {
  return (
    <EmotionProvider>
      <div className="app-container">
        <header className="app-header">
          <h1>💭 Emotional Intelligence System</h1>
          <p className="subtitle">An HCI-focused interactive emotional system with adaptive responses</p>
        </header>

        <main className="app-main">
          <section className="app-section input-section">
            <EmotionInput />
          </section>

          <section className="app-section output-section">
            <EmotionOutput />
          </section>
        </main>

        <footer className="app-footer">
          <p>
            🌟 This system demonstrates HCI principles: accessibility, empathy, and adaptive interfaces
          </p>
        </footer>
      </div>
    </EmotionProvider>
  );
}

export default App;
