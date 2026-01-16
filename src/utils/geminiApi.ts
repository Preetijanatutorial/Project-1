// This is a wrapper for the Gemini API that uses Supabase for key storage

import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

// Default API key for development (will be used if no user-specific key is found)
const DEFAULT_API_KEY = "AIzaSyDjgCOQJPmBp0RwxoLwt-Bwl8E5KajcRq0";

// Local storage key for temporary API key
const GEMINI_API_KEY_STORAGE_KEY = "gemini_api_key_temp";

// Function to get temporary API key from localStorage (for non-logged in users)
export const getTemporaryApiKey = (): string | null => {
  try {
    return localStorage.getItem(GEMINI_API_KEY_STORAGE_KEY) || DEFAULT_API_KEY;
  } catch (error) {
    console.error("Error accessing localStorage:", error);
    return DEFAULT_API_KEY;
  }
};

// Function to set temporary API key in localStorage
export const setTemporaryApiKey = (key: string): void => {
  try {
    localStorage.setItem(GEMINI_API_KEY_STORAGE_KEY, key);
  } catch (error) {
    console.error("Error setting API key in localStorage:", error);
  }
};

// Function to get API key from Supabase
export const getApiKey = async (): Promise<string | null> => {
  // First check if user is authenticated
  const { data: sessionData } = await supabase.auth.getSession();
  
  if (sessionData?.session?.user) {
    // User is logged in, get key from database
    const { data, error } = await supabase
      .from('api_keys')
      .select('key_value')
      .eq('service_name', 'gemini')
      .maybeSingle();
    
    if (data && !error) {
      return data.key_value;
    } else if (error) {
      console.error("Error fetching API key:", error);
    }
  }
  
  // Return default API key if no user-specific key in database
  return DEFAULT_API_KEY;
};

// Function to summarize YouTube videos using Gemini
export const summarizeYoutubeVideo = async (
  videoId: string,
  title: string,
  mode: "concise" | "detailed"
): Promise<string> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    // Using gemini-1.5-flash instead of the deprecated gemini-pro model
    const prompt = `Summarize this YouTube video titled "${title}" (ID: ${videoId}) in a ${mode} format. 
    ${mode === "concise" 
      ? "Keep it brief and focus on the key points only." 
      : "Provide a detailed summary including main points, examples, and conclusions."}
    Format the summary with bullet points for main topics.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating summary");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    toast.error("Failed to generate summary with Gemini");
    throw error;
  }
};

// Function to summarize text content using Gemini
export const summarizeText = async (
  text: string, 
  mode: "concise" | "detailed"
): Promise<string> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    const prompt = `Summarize the following text in a ${mode} format:
    ${mode === "concise" 
      ? "Keep it brief and focus on the key points only." 
      : "Provide a detailed summary including main points, examples, and conclusions."}
    
    TEXT TO SUMMARIZE:
    ${text}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating summary");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    toast.error("Failed to generate summary with Gemini");
    throw error;
  }
};

// Function to summarize PDF content using Gemini
export const summarizePdf = async (
  pdfText: string,
  title: string,
  mode: "concise" | "detailed"
): Promise<string> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    const prompt = `Summarize this PDF document titled "${title}" in a ${mode} format.
    ${mode === "concise" 
      ? "Keep it brief and focus on the key points only." 
      : "Provide a detailed summary including main points, examples, and conclusions."}
    Format the summary with bullet points for main topics.
    
    PDF CONTENT:
    ${pdfText}`;

    // Limit text length to avoid exceeding token limits
    const maxLength = 15000;
    const truncatedText = pdfText.length > maxLength 
      ? pdfText.substring(0, maxLength) + "... (content truncated due to length)"
      : pdfText;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt.replace("${pdfText}", truncatedText)
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating summary");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    toast.error("Failed to generate summary with Gemini");
    throw error;
  }
};

// Function to summarize images using Gemini
export const summarizeImage = async (imageBase64: string): Promise<string> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    // Using gemini-1.5-flash instead of the deprecated gemini-pro-vision model
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: "Describe this image in detail. Include information about what's visible, the setting, any notable elements, and the overall context. Be thorough but concise."
              },
              {
                inline_data: {
                  mime_type: "image/jpeg",
                  data: imageBase64.split(',')[1] // Remove the data:image/jpeg;base64, part
                }
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.4,
          topK: 32,
          topP: 1,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating image description");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    toast.error("Failed to generate image description with Gemini");
    throw error;
  }
};

// Function to answer general questions using Gemini
export const answerQuestion = async (question: string): Promise<string> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Answer the following question in a helpful and informative way:
                
Question: ${question}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating answer");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    toast.error("Failed to generate answer with Gemini");
    throw error;
  }
};

// Function to generate questions and answers from text using Gemini
export const generateQuestionsFromTextWithAI = async (
  text: string, 
  numQuestions: number = 5
): Promise<Array<{question: string, answer: string}>> => {
  const apiKey = await getApiKey();
  
  if (!apiKey) {
    toast.error("Please set your Gemini API key in the dashboard");
    throw new Error("No API key provided");
  }

  try {
    const prompt = `Generate ${numQuestions} study questions with answers based on the following text. Format your response exactly as a JSON array of objects with "question" and "answer" properties. No additional text is needed, just the JSON array.

TEXT TO ANALYZE:
${text}

Remember to make the questions educational and insightful. Each answer should be concise but informative.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 32,
          topP: 1,
          maxOutputTokens: 2048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error.message || "Error generating questions");
    }

    const responseText = data.candidates[0].content.parts[0].text;
    
    // Parse the JSON from the response
    // First, find where the JSON array starts and ends
    const jsonStartIndex = responseText.indexOf('[');
    const jsonEndIndex = responseText.lastIndexOf(']') + 1;
    
    if (jsonStartIndex === -1 || jsonEndIndex === 0) {
      // If we can't find JSON brackets, try to extract questions manually
      // This is a fallback in case the model doesn't return proper JSON
      const questions = [];
      const lines = responseText.split('\n');
      let currentQuestion = null;
      let currentAnswer = "";
      
      for (const line of lines) {
        if (line.startsWith('Q:') || line.startsWith('Question:')) {
          // Save previous question if exists
          if (currentQuestion) {
            questions.push({
              question: currentQuestion,
              answer: currentAnswer.trim()
            });
          }
          // Start new question
          currentQuestion = line.replace(/^Q:|^Question:/, '').trim();
          currentAnswer = "";
        } else if ((line.startsWith('A:') || line.startsWith('Answer:')) && currentQuestion) {
          currentAnswer = line.replace(/^A:|^Answer:/, '').trim();
        } else if (currentAnswer && line.trim()) {
          // Append to current answer
          currentAnswer += ' ' + line.trim();
        }
      }
      
      // Add the last question
      if (currentQuestion) {
        questions.push({
          question: currentQuestion,
          answer: currentAnswer.trim()
        });
      }
      
      return questions;
    }
    
    // Extract and parse the JSON
    const jsonStr = responseText.substring(jsonStartIndex, jsonEndIndex);
    let questionsArray;
    
    try {
      questionsArray = JSON.parse(jsonStr);
    } catch (parseError) {
      console.error("Error parsing JSON response:", parseError);
      throw new Error("Failed to parse response from Gemini API");
    }
    
    // Validate the format
    if (!Array.isArray(questionsArray) || 
        !questionsArray.every(item => typeof item.question === 'string' && typeof item.answer === 'string')) {
      throw new Error("Response is not in the expected format");
    }
    
    return questionsArray;
  } catch (error) {
    console.error("Error calling Gemini API for questions:", error);
    toast.error("Failed to generate questions with Gemini");
    throw error;
  }
};
