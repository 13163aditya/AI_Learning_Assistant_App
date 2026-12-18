import { GoogleGenAI } from '@google/genai';

const getModel = () => process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      'GEMINI_API_KEY is not set in the environment variables. Please add it to backend/.env.'
    );
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

const parseJsonArray = (raw) => {
  const cleaned = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  const jsonSlice =
    start !== -1 && end !== -1 && end >= start
      ? cleaned.slice(start, end + 1)
      : cleaned;
  return JSON.parse(jsonSlice);
};

/**
 * Generate flashcards from document text.
 * @param {string} text
 * @param {number} count
 * @returns {Promise<Array<{question: string, answer: string, difficulty: string}>>}
 */
export const generateFlashcards = async (text, count = 10) => {
  const ai = getAI();

  const prompt = `Generate exactly ${count} educational flashcards from the following text.
Return ONLY a valid JSON array (no markdown fences, no commentary) where each item has:
- "question": clear, concise question
- "answer": clear, accurate answer
- "difficulty": one of "easy", "medium", or "hard"

Text:
${text.substring(0, 15000)}`;

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
    });

    const parsed = parseJsonArray(response.text || '[]');

    if (!Array.isArray(parsed)) {
      throw new Error('Invalid flashcards response format');
    }

    return parsed
      .slice(0, count)
      .filter((item) => item?.question && item?.answer)
      .map((item) => ({
        question: String(item.question).trim(),
        answer: String(item.answer).trim(),
        difficulty: ['easy', 'medium', 'hard'].includes(
          String(item.difficulty).toLowerCase()
        )
          ? String(item.difficulty).toLowerCase()
          : 'medium',
      }));
  } catch (error) {
    console.error('Gemini flashcard generation error:', error);
    throw new Error(error.message || 'Failed to generate flashcards');
  }
};

/**
 * Generate multiple-choice quiz questions from document text.
 * @param {string} text
 * @param {number} numQuestions
 * @returns {Promise<Array<{question: string, options: string[], correctAnswer: string, explanation: string, difficulty: string}>>}
 */
export const generateQuiz = async (text, numQuestions = 5) => {
  const ai = getAI();

  const prompt = `Generate exactly ${numQuestions} multiple-choice quiz questions from the following text.
Return ONLY a valid JSON array (no markdown fences, no commentary) where each item has:
- "question": the question text
- "options": array of exactly 4 distinct answer strings
- "correctAnswer": exact string matching one of the 4 options
- "explanation": concise explanation of why the answer is correct
- "difficulty": one of "easy", "medium", or "hard"

Text:
${text.substring(0, 15000)}`;

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
    });

    const parsed = parseJsonArray(response.text || '[]');

    if (!Array.isArray(parsed)) {
      throw new Error('Invalid quiz response format');
    }

    return parsed
      .slice(0, numQuestions)
      .filter(
        (q) =>
          q?.question &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          q.correctAnswer
      )
      .map((q) => {
        const options = q.options.map((opt) => String(opt).trim());
        const correct = options.includes(String(q.correctAnswer).trim())
          ? String(q.correctAnswer).trim()
          : options[0];

        return {
          question: String(q.question).trim(),
          options,
          correctAnswer: correct,
          explanation: String(q.explanation || '').trim(),
          difficulty: ['easy', 'medium', 'hard'].includes(
            String(q.difficulty).toLowerCase()
          )
            ? String(q.difficulty).toLowerCase()
            : 'medium',
        };
      });
  } catch (error) {
    console.error('Gemini quiz generation error:', error);
    throw new Error(error.message || 'Failed to generate quiz');
  }
};

/**
 * Generate a structured summary of the document text.
 * @param {string} text
 * @returns {Promise<string>}
 */
export const generateSummary = async (text) => {
  const ai = getAI();

  const prompt = `Provide a comprehensive, well-structured summary of the following document.
Highlight the main themes, key concepts, definitions, and takeaways using clear markdown headings and bullet points.

Text:
${text.substring(0, 20000)}`;

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
    });

    return (response.text || '').trim();
  } catch (error) {
    console.error('Gemini summary error:', error);
    throw new Error(error.message || 'Failed to generate summary');
  }
};

/**
 * Answer a user question using relevant document chunks.
 * @param {string} question
 * @param {Array<{content: string}>} chunks
 * @returns {Promise<string>}
 */
export const chatWithContext = async (question, chunks) => {
  const ai = getAI();

  const context = chunks
    .map((c, i) => `[Chunk ${i + 1}]\n${c.content}`)
    .join('\n\n');

  const prompt = `Based on the following context from a document, answer the user's question accurately and concisely.
If the answer cannot be found in the provided context, state clearly: "The provided context does not contain information about that. Therefore, the answer is not in the context."

Context:
${context}

Question: ${question}

Answer:`;

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
    });

    return (response.text || '').trim();
  } catch (error) {
    console.error('Gemini chat error:', error);
    throw new Error(error.message || 'Failed to process chat request');
  }
};

/**
 * Explain a specific concept using document context.
 * @param {string} concept
 * @param {string} context
 * @returns {Promise<string>}
 */
export const explainConcept = async (concept, context) => {
  const ai = getAI();

  const prompt = `Explain the concept of "${concept}" based on the following document context.
Provide a clear, educational explanation with examples if relevant, formatted in clean markdown.

Context:
${context.substring(0, 10000)}`;

  try {
    const response = await ai.models.generateContent({
      model: getModel(),
      contents: prompt,
    });

    return (response.text || '').trim();
  } catch (error) {
    console.error('Gemini concept explanation error:', error);
    throw new Error(error.message || 'Failed to explain concept');
  }
};
