
/**
 * Generates questions and answers from provided text content
 */
export const generateQuestionsFromText = (text: string, count: number = 5): Array<{ question: string, answer: string }> => {
  if (!text || text.trim().length === 0) {
    return [];
  }

  // Split text into paragraphs
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
  
  if (paragraphs.length === 0) {
    return [];
  }

  const questions: Array<{ question: string, answer: string }> = [];
  
  // Generate different types of questions based on content
  // This is a simplified algorithm - in production, this would be done with NLP
  
  // Try to extract key concepts
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
  const keyPhrases = extractKeyPhrases(sentences);
  
  // Create questions until we reach the desired count or run out of material
  while (questions.length < count && (keyPhrases.length > 0 || paragraphs.length > 0)) {
    // Alternate between different question types
    const questionType = questions.length % 3;
    
    if (questionType === 0 && keyPhrases.length > 0) {
      // Create definition question
      const phrase = keyPhrases.shift();
      if (phrase) {
        const context = findContextForPhrase(phrase, sentences);
        questions.push({
          question: `What is meant by "${phrase}" in this context?`,
          answer: context
        });
      }
    } 
    else if (questionType === 1 && paragraphs.length > 0) {
      // Create summary question
      const paragraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
      const firstSentence = paragraph.match(/^[^.!?]+[.!?]+/) || [""];
      
      questions.push({
        question: `Summarize the key point from: "${firstSentence[0]}"`,
        answer: createSummaryAnswer(paragraph)
      });
    }
    else if (paragraphs.length > 0) {
      // Create application question
      const paragraph = paragraphs[Math.floor(Math.random() * paragraphs.length)];
      
      questions.push({
        question: `How might the concepts in this passage be applied in a real-world scenario?`,
        answer: `Based on the text: "${paragraph.substring(0, 100)}...", this information could be applied by understanding the key concepts and implementing them in relevant contexts where similar principles are needed.`
      });
    }
    
    // Remove used paragraphs to avoid repetition
    if (questions.length % 2 === 0 && paragraphs.length > 1) {
      paragraphs.splice(Math.floor(Math.random() * paragraphs.length), 1);
    }
    
    // If we don't have enough material, break to avoid infinite loop
    if (keyPhrases.length === 0 && paragraphs.length === 0) {
      break;
    }
  }
  
  // If we still don't have enough questions, add generic ones
  while (questions.length < count) {
    questions.push({
      question: `What are the main themes discussed in the text?`,
      answer: `The text discusses various concepts and ideas that form the foundation of the content. The key themes include the main arguments and supporting evidence presented throughout.`
    });
  }
  
  return questions;
};

// Helper function to extract key phrases
const extractKeyPhrases = (sentences: string[]): string[] => {
  const phrases: string[] = [];
  
  // Very simple key phrase extraction
  // In production, this would use NLP techniques
  sentences.forEach(sentence => {
    // Look for capitalized phrases that might be important terms
    const matches = sentence.match(/\b([A-Z][a-z]+ )+[A-Z][a-z]+\b/g);
    if (matches) {
      phrases.push(...matches);
    }
    
    // Look for phrases in quotes
    const quotedPhrases = sentence.match(/"([^"]+)"/g);
    if (quotedPhrases) {
      phrases.push(...quotedPhrases.map(p => p.replace(/"/g, '')));
    }
  });
  
  // If we couldn't find phrases with the above methods, extract noun phrases
  if (phrases.length < 3) {
    sentences.forEach(sentence => {
      const words = sentence.split(' ');
      if (words.length > 4) {
        // Extract 2-3 word phrases that might be important
        for (let i = 0; i < words.length - 2; i++) {
          if (!/^[a-z]/.test(words[i]) && words[i].length > 3) {
            phrases.push(`${words[i]} ${words[i+1]}${words[i+2] ? ' ' + words[i+2] : ''}`);
          }
        }
      }
    });
  }
  
  // Remove duplicates and return
  return [...new Set(phrases)].slice(0, 10);
};

// Helper function to find context for a phrase
const findContextForPhrase = (phrase: string, sentences: string[]): string => {
  for (const sentence of sentences) {
    if (sentence.includes(phrase)) {
      return sentence.trim();
    }
  }
  
  // If exact match not found, return a generic answer
  return `${phrase} refers to an important concept in the text that helps establish the main themes and arguments.`;
};

// Helper function to create a summary answer
const createSummaryAnswer = (paragraph: string): string => {
  const sentences = paragraph.match(/[^.!?]+[.!?]+/g) || [];
  if (sentences.length <= 1) {
    return paragraph;
  }
  
  // For simplicity, just take the first and last sentence
  return `${sentences[0]} ${sentences[sentences.length - 1]}`;
};
