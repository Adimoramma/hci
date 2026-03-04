import React, { createContext, useContext, useState, useCallback } from 'react';

/**
 * EmotionContext - Manages emotional state and processing
 * Provides centralized state management for the emotional system across components
 */
const EmotionContext = createContext();

/**
 * Emotion states with their properties
 */
export const EMOTIONS = {
  happy: {
    id: 'happy',
    emoji: '😊',
    label: 'Happy',
    color: '#FFD700',
    bgColor: '#FFF8DC',
    message: 'Your joy is inspiring! Keep spreading that positivity! ✨',
    animation: 'bounce',
    intensity: 8,
    soundFile: 'happy.mp3'
  },
  sad: {
    id: 'sad',
    emoji: '😢',
    label: 'Sad',
    color: '#4169E1',
    bgColor: '#E6F0FF',
    message: 'It\'s okay to feel down. Remember, this moment is temporary. 💙',
    animation: 'pulse',
    intensity: 3,
    soundFile: 'sad.mp3'
  },
  anxious: {
    id: 'anxious',
    emoji: '😰',
    label: 'Anxious',
    color: '#FF6347',
    bgColor: '#FFE6E6',
    message: 'Take a deep breath. You\'ve overcome challenges before. You can do this! 🌟',
    animation: 'shake',
    intensity: 4,
    soundFile: 'anxious.mp3'
  },
  excited: {
    id: 'excited',
    emoji: '🤩',
    label: 'Excited',
    color: '#FF1493',
    bgColor: '#FFE6F0',
    message: 'Amazing! Your energy is contagious! Keep that momentum going! 🚀',
    animation: 'pulse',
    intensity: 9,
    soundFile: 'excited.mp3'
  },
  calm: {
    id: 'calm',
    emoji: '😌',
    label: 'Calm',
    color: '#20B2AA',
    bgColor: '#E0FFFF',
    message: 'Beautiful peace. Embrace this moment of serenity. 🧘',
    animation: 'float',
    intensity: 7,
    soundFile: 'calm.mp3'
  },
  frustrated: {
    id: 'frustrated',
    emoji: '😤',
    label: 'Frustrated',
    color: '#FF8C00',
    bgColor: '#FFE6CC',
    message: 'This feeling is valid. Take a break, and come back refreshed! 💪',
    animation: 'shake',
    intensity: 5,
    soundFile: 'frustrated.mp3'
  },
  loved: {
    id: 'loved',
    emoji: '🥰',
    label: 'Loved',
    color: '#FF69B4',
    bgColor: '#FFE6F5',
    message: 'You are appreciated and valued! Spread that love around! 💖',
    animation: 'heart-pulse',
    intensity: 9,
    soundFile: 'loved.mp3'
  },
  neutral: {
    id: 'neutral',
    emoji: '😐',
    label: 'Neutral',
    color: '#808080',
    bgColor: '#F0F0F0',
    message: 'It\'s okay to feel neutral. Sometimes, stillness is exactly what you need. ⏸️',
    animation: 'fade',
    intensity: 5,
    soundFile: 'neutral.mp3'
  }
};

/**
 * EmotionProvider component
 */
export function EmotionProvider({ children }) {
  const [currentEmotion, setCurrentEmotion] = useState(EMOTIONS.calm);
  const [moodIntensity, setMoodIntensity] = useState(5);
  const [emotionHistory, setEmotionHistory] = useState([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [accessibility, setAccessibility] = useState({
    reduceMotion: false,
    highContrast: false,
    largeFonts: false,
    hapticFeedback: true
  });

  /**
   * Update current emotion
   */
  const updateEmotion = useCallback((emotionId) => {
    if (EMOTIONS[emotionId]) {
      const emotion = EMOTIONS[emotionId];
      setCurrentEmotion(emotion);
      
      // Add to history
      setEmotionHistory(prev => [...prev, {
        emotion: emotion.id,
        timestamp: new Date(),
        intensity: moodIntensity
      }]);
    }
  }, [moodIntensity]);

  /**
   * Update mood intensity (1-10)
   */
  const updateMoodIntensity = useCallback((intensity) => {
    const clampedIntensity = Math.max(1, Math.min(10, intensity));
    setMoodIntensity(clampedIntensity);
  }, []);

  /**
   * Process sentiment from text input
   * Simple sentiment analysis
   */
  const processTextSentiment = useCallback((text) => {
    if (!text || text.length === 0) return;

    const lowerText = text.toLowerCase();
    
    // Positive keywords
    if (/great|amazing|wonderful|fantastic|love|brilliant|excellent|awesome/.test(lowerText)) {
      updateEmotion('happy');
    }
    // Negative keywords
    else if (/bad|terrible|awful|horrible|hate|awful|worst/.test(lowerText)) {
      updateEmotion('sad');
    }
    // Anxious keywords
    else if (/worried|anxious|stressed|nervous|afraid|scared/.test(lowerText)) {
      updateEmotion('anxious');
    }
    // Excited keywords
    else if (/excited|thrilled|eager|can't wait|looking forward/.test(lowerText)) {
      updateEmotion('excited');
    }
    // Frustrated keywords
    else if (/frustrated|annoyed|irritated|disappointed/.test(lowerText)) {
      updateEmotion('frustrated');
    }
    // Calm keywords
    else if (/calm|peaceful|relaxed|zen|serene|tranquil/.test(lowerText)) {
      updateEmotion('calm');
    }
  }, [updateEmotion]);

  /**
   * Toggle accessibility feature
   */
  const toggleAccessibility = useCallback((feature) => {
    setAccessibility(prev => ({
      ...prev,
      [feature]: !prev[feature]
    }));
  }, []);

  /**
   * Get adaptive response based on current emotion and intensity
   */
  const getAdaptiveResponse = useCallback(() => {
    const intensityFactor = moodIntensity / 10;
    return {
      emotion: currentEmotion,
      intensityFactor,
      recommendations: getRecommendations(currentEmotion.id, moodIntensity),
      adaptiveStyles: getAdaptiveStyles(currentEmotion, intensityFactor)
    };
  }, [currentEmotion, moodIntensity]);

  const value = {
    currentEmotion,
    moodIntensity,
    emotionHistory,
    soundEnabled,
    accessibility,
    EMOTIONS,
    updateEmotion,
    updateMoodIntensity,
    processTextSentiment,
    toggleAccessibility,
    setSoundEnabled,
    getAdaptiveResponse
  };

  return (
    <EmotionContext.Provider value={value}>
      {children}
    </EmotionContext.Provider>
  );
}

/**
 * Hook to use emotion context
 */
export function useEmotion() {
  const context = useContext(EmotionContext);
  if (!context) {
    throw new Error('useEmotion must be used within EmotionProvider');
  }
  return context;
}

/**
 * Get recommendations based on emotion and intensity
 */
function getRecommendations(emotionId, intensity) {
  const recommendations = {
    happy: [
      'Keep this momentum going!',
      'Share your joy with others',
      'Document this moment',
      'Help someone else smile'
    ],
    sad: [
      'Reach out to someone you trust',
      'Take a calming walk',
      'Practice self-compassion',
      'Remember, this feeling is temporary'
    ],
    anxious: [
      'Try a grounding exercise (5-4-3-2-1)',
      'Take slow, deep breaths',
      'Break tasks into smaller steps',
      'Move your body gently'
    ],
    excited: [
      'Channel this energy into your goals',
      'Share this enthusiasm with your team',
      'Celebrate your wins',
      'Plan your next exciting step'
    ],
    calm: [
      'Continue with your current activity',
      'Deepen your meditation',
      'Enjoy this peaceful moment',
      'Practice gratitude'
    ],
    frustrated: [
      'Step away for 5 minutes',
      'Write down what\'s bothering you',
      'Focus on what you can control',
      'Ask for help if needed'
    ],
    loved: [
      'Express your appreciation',
      'Spend time with loved ones',
      'Practice gratitude',
      'Pay it forward'
    ],
    neutral: [
      'Observe your surroundings',
      'Reflect on your day',
      'Take a moment to check in',
      'Transition to your next activity'
    ]
  };

  const baseRecommendations = recommendations[emotionId] || [];
  
  // Adjust recommendations based on intensity
  if (intensity >= 8) {
    return baseRecommendations.slice(0, 2); // High intensity: fewer, focused recommendations
  } else if (intensity <= 3) {
    return baseRecommendations; // Low intensity: more options
  }
  
  return baseRecommendations.slice(0, 3);
}

/**
 * Get adaptive styles based on emotion and intensity
 */
function getAdaptiveStyles(emotion, intensityFactor) {
  return {
    borderWidth: `${2 + intensityFactor * 3}px`,
    opacity: 0.7 + intensityFactor * 0.3,
    scale: 1 + intensityFactor * 0.15,
    animationDuration: `${1 - intensityFactor * 0.5}s`
  };
}
