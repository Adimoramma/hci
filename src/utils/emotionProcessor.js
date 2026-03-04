/**
 * emotionProcessor.js
 * Processing layer utilities for analyzing and responding to emotions
 */

/**
 * Sentiment analysis engine
 * Maps text to emotional categories
 */
export const sentimentAnalyzer = {
  positiveKeywords: [
    'great', 'amazing', 'wonderful', 'fantastic', 'love', 'brilliant',
    'excellent', 'awesome', 'best', 'perfect', 'happy', 'joy', 'excited',
    'thrilled', 'delighted', 'beautiful', 'gorgeous', 'fantastic'
  ],
  negativeKeywords: [
    'bad', 'terrible', 'awful', 'horrible', 'hate', 'worst', 'sad',
    'depressed', 'miserable', 'angry', 'furious', 'upset', 'frustrated',
    'annoyed', 'irritated', 'disappointed', 'disgusted'
  ],
  anxiousKeywords: [
    'worried', 'anxious', 'stressed', 'nervous', 'afraid', 'scared',
    'frightened', 'apprehensive', 'concerned', 'panicked', 'uneasy',
    'troubled', 'disturbed'
  ],
  calmKeywords: [
    'calm', 'peaceful', 'relaxed', 'zen', 'serene', 'tranquil', 'quiet',
    'still', 'meditative', 'composed', 'balanced', 'centered'
  ],
  energeticKeywords: [
    'excited', 'thrilled', 'eager', 'energetic', 'pumped', 'hyped',
    'enthusiastic', 'passionate', 'fired up', 'vibrant', 'alive'
  ],
  
  analyze: function(text) {
    if (!text) return null;
    
    const lowerText = text.toLowerCase();
    let scores = {
      positive: 0,
      negative: 0,
      anxious: 0,
      calm: 0,
      energetic: 0
    };

    this.positiveKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) scores.positive++;
    });

    this.negativeKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) scores.negative++;
    });

    this.anxiousKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) scores.anxious++;
    });

    this.calmKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) scores.calm++;
    });

    this.energeticKeywords.forEach(keyword => {
      if (lowerText.includes(keyword)) scores.energetic++;
    });

    return this.mapScoresToEmotion(scores);
  },

  mapScoresToEmotion: function(scores) {
    const maxScore = Math.max(...Object.values(scores));
    
    if (maxScore === 0) return 'neutral';
    
    for (const [emotion, score] of Object.entries(scores)) {
      if (score === maxScore) {
        const emotionMap = {
          positive: 'happy',
          negative: 'sad',
          anxious: 'anxious',
          calm: 'calm',
          energetic: 'excited'
        };
        return emotionMap[emotion];
      }
    }
    
    return 'neutral';
  }
};

/**
 * Generate dynamic messages based on emotion and intensity
 */
export const emotionalMessageGenerator = {
  generateMessage: (emotion, intensity) => {
    const intensityLevel = intensity <= 3 ? 'low' : intensity <= 7 ? 'medium' : 'high';
    const messages = {
      happy: {
        low: 'You seem content. Enjoy this peaceful moment! ☀️',
        medium: 'Your happiness is wonderful! Keep smiling! 😊',
        high: 'Pure joy! You\'re radiating positive energy! ✨🎉'
      },
      sad: {
        low: 'It\'s okay to feel a bit down. Be kind to yourself. 💙',
        medium: 'Your feelings matter. It\'s okay not to be okay. 💙',
        high: 'This pain is part of being human. Reach out for support. 💙'
      },
      anxious: {
        low: 'A little nervousness is normal. You\'re stronger than you think! 💪',
        medium: 'Take a breath. You\'ve overcome obstacles before! 🌟',
        high: 'This anxiety is real, but temporary. Ground yourself. 🛡️'
      },
      excited: {
        low: 'Feeling a spark of interest? Follow it! 🔥',
        medium: 'Great enthusiasm! Channel this energy! 🚀',
        high: 'Amazing! Your passion is inspiring! 🌟🎆'
      },
      calm: {
        low: 'A moment of stillness. Cherish it. 🧘',
        medium: 'Beautiful tranquility. Stay present. 🍃',
        high: 'Deep peace. You\'ve found your center. ✨'
      },
      frustrated: {
        low: 'A mild annoyance. Pause and reflect. 🤔',
        medium: 'Your frustration is valid. Step back for perspective. 💭',
        high: 'Strong feelings. Take a break and come back fresh! 🔄'
      },
      loved: {
        low: 'Feeling appreciated is wonderful. 💖',
        medium: 'The warmth of connection! Cherish it. 🫂',
        high: 'Pure love energy! Spread this joy! 💖✨'
      },
      neutral: {
        low: 'Observing without judgment. That\'s wisdom. 🔍',
        medium: 'Neutral ground. A place of balance. ⚖️',
        high: 'Detached observation. You\'re in the eye of the storm. 🌪️'
      }
    };

    return messages[emotion]?.[intensityLevel] || 'I see you. Your emotions are valid.';
  }
};

/**
 * Real-world use case scenarios for emotional system
 */
export const useCaseScenarios = {
  mentalhealthSupport: {
    name: 'Mental Health Support',
    description: 'Provides compassionate tracking and support for mental wellness',
    features: [
      'Emotion check-ins throughout the day',
      'Mood pattern recognition',
      'Coping strategy recommendations',
      'Crisis resource connections',
      'Progress celebration'
    ],
    example: 'A user checks in feeling anxious. The app suggests grounding exercises and connects them to resources.'
  },

  educationalAdaptation: {
    name: 'Educational Adaptation',
    description: 'Personalizes learning based on student emotional state',
    features: [
      'Real-time emotion detection',
      'Adaptive difficulty adjustment',
      'Motivational messaging',
      'Break recommendations',
      'Celebration of achievements'
    ],
    example: 'A struggling student shows frustration. The system breaks the problem into smaller steps and provides encouragement.'
  },

  customerServiceEmpathy: {
    name: 'Customer Service Empathy',
    description: 'Enhances customer service with emotional intelligence',
    features: [
      'Sentiment analysis of customer messages',
      'Empathetic response generation',
      'Priority escalation for distressed customers',
      'Personalized satisfaction surveys',
      'Thank-you message customization'
    ],
    example: 'An upset customer receives messages that acknowledge their frustration and provide faster resolution.'
  },

  wellnessApp: {
    name: 'Corporate Wellness',
    description: 'Supports employee mental health and productivity',
    features: [
      'Daily emotion tracking',
      'Team mood insights (anonymized)',
      'Stress management resources',
      'Peer support connections',
      'Work-life balance recommendations'
    ],
    example: 'Employees share that they\'re stressed. The system recommends wellness activities and notifies managers for support.'
  },

  therapeuticApp: {
    name: 'Therapeutic Application',
    description: 'Supports therapeutic journeys with emotional intelligence',
    features: [
      'Emotion progression tracking',
      'Therapeutic exercises matching emotional state',
      'Journal prompts',
      'Reflection insights',
      'Session preparation assistance'
    ],
    example: 'A user in therapy uses the app to track emotional progress and reinforce therapeutic techniques.'
  }
};

/**
 * Calculations for emotion analytics
 */
export const emotionAnalytics = {
  /**
   * Analyze emotion history to find patterns
   */
  findEmotionPatterns: (emotionHistory, windowSize = 5) => {
    if (emotionHistory.length < windowSize) return null;

    const patterns = {};
    
    for (let i = 0; i < emotionHistory.length - windowSize + 1; i++) {
      const window = emotionHistory.slice(i, i + windowSize);
      const key = window.map(e => e.emotion).join('->');
      patterns[key] = (patterns[key] || 0) + 1;
    }

    return Object.entries(patterns)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([pattern, count]) => ({ pattern, frequency: count }));
  },

  /**
   * Calculate emotional stability
   */
  calculateStability: (emotionHistory) => {
    if (emotionHistory.length < 2) return 0;

    const emotions = emotionHistory.map(e => e.emotion);
    const changes = emotions.filter((e, i) => i > 0 && e !== emotions[i - 1]).length;
    const stability = 1 - (changes / (emotions.length - 1));

    return Math.round(stability * 100);
  },

  /**
   * Get emotion distribution
   */
  getEmotionDistribution: (emotionHistory) => {
    const distribution = {};
    
    emotionHistory.forEach(entry => {
      distribution[entry.emotion] = (distribution[entry.emotion] || 0) + 1;
    });

    return Object.entries(distribution)
      .sort((a, b) => b[1] - a[1])
      .map(([emotion, count]) => ({
        emotion,
        count,
        percentage: Math.round((count / emotionHistory.length) * 100)
      }));
  }
};

/**
 * Accessibility utilities
 */
export const accessibilityUtils = {
  /**
   * Get ARIA label for emotion
   */
  getEmotionAriaLabel: (emotion, intensity) => {
    return `${emotion.label} emotion, intensity ${intensity} out of 10`;
  },

  /**
   * Generate screen reader friendly descriptions
   */
  generateScreenReaderText: (emotion, intensity, message) => {
    return `You're feeling ${emotion.label} with intensity ${intensity} out of 10. ${message}`;
  },

  /**
   * Check color contrast
   */
  isContrastSufficient: (color1, color2) => {
    // Simplified contrast check
    const lum1 = getColorLuminance(color1);
    const lum2 = getColorLuminance(color2);
    const contrast = (Math.max(lum1, lum2) + 0.05) / (Math.min(lum1, lum2) + 0.05);
    return contrast >= 4.5; // WCAG AA standard
  }
};

/**
 * Helper function for color luminance calculation
 */
function getColorLuminance(hexColor) {
  const rgb = parseInt(hexColor.slice(1), 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = (rgb >> 0) & 0xff;
  
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
