/**
 * Split text into overlapping word-based chunks for context retrieval.
 * @param {string} text - Full document text
 * @param {number} chunkSize - Target words per chunk
 * @param {number} overlap - Overlapping words between consecutive chunks
 * @returns {Array<{content: string, chunkIndex: number, pageNumber: number}>}
 */
export const chunkText = (text, chunkSize = 500, overlap = 50) => {
  if (!text || text.trim().length === 0) {
    return [];
  }

  const cleanedText = text
    .replace(/\r\n/g, '\n')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleanedText.split(' ');
  const chunks = [];

  if (words.length <= chunkSize) {
    return [
      {
        content: cleanedText,
        chunkIndex: 0,
        pageNumber: 1,
      },
    ];
  }

  let start = 0;
  let chunkIndex = 0;

  while (start < words.length) {
    const end = Math.min(start + chunkSize, words.length);
    const chunkContent = words.slice(start, end).join(' ');

    chunks.push({
      content: chunkContent,
      chunkIndex,
      pageNumber: Math.floor(chunkIndex / 2) + 1,
    });

    if (end >= words.length) {
      break;
    }

    start += Math.max(1, chunkSize - overlap);
    chunkIndex += 1;
  }

  return chunks;
};

/**
 * Find the most relevant chunks for a given query using keyword matching.
 * @param {Array<{content: string, chunkIndex: number, pageNumber: number}>} chunks
 * @param {string} query
 * @param {number} maxChunks
 * @returns {Array<{content: string, chunkIndex: number, pageNumber: number, score: number}>}
 */
export const findRelevantChunks = (chunks, query, maxChunks = 3) => {
  if (!chunks || chunks.length === 0 || !query) {
    return [];
  }

  const stopWords = new Set([
    'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but',
    'in', 'with', 'to', 'for', 'of', 'as', 'by', 'that', 'this',
    'it', 'from', 'be', 'are', 'was', 'were', 'been', 'have', 'has',
    'had', 'do', 'does', 'did', 'what', 'when', 'where', 'who', 'how',
    'why', 'can', 'could', 'would', 'should', 'about', 'into', 'your',
  ]);

  const queryWords = query
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));

  if (queryWords.length === 0) {
    return chunks.slice(0, maxChunks).map((chunk, idx) => ({
      content: chunk.content,
      chunkIndex: chunk.chunkIndex ?? idx,
      pageNumber: chunk.pageNumber ?? 1,
      score: 0,
    }));
  }

  const scoredChunks = chunks.map((chunk, index) => {
    const contentLower = chunk.content.toLowerCase();
    const contentWords = contentLower.split(/\s+/);
    const contentWordCount = Math.max(1, contentWords.length);

    let score = 0;
    let matchedTerms = 0;

    for (const word of queryWords) {
      const exactRegex = new RegExp(`\\b${word}\\b`, 'g');
      const exactMatches = (contentLower.match(exactRegex) || []).length;
      const partialMatches = exactMatches > 0 ? 0 : (contentLower.includes(word) ? 1 : 0);

      if (exactMatches > 0 || partialMatches > 0) {
        matchedTerms += 1;
      }

      score += exactMatches * 2 + partialMatches * 0.5;
    }

    const normalizedScore =
      (score / Math.sqrt(contentWordCount)) * (1 + matchedTerms * 0.5);

    return {
      content: chunk.content,
      chunkIndex: chunk.chunkIndex ?? index,
      pageNumber: chunk.pageNumber ?? 1,
      score: normalizedScore,
      matchedTerms,
    };
  });

  const sorted = scoredChunks
    .filter((c) => c.score > 0)
    .sort((a, b) => {
      if (b.matchedTerms !== a.matchedTerms) {
        return b.matchedTerms - a.matchedTerms;
      }
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.chunkIndex - b.chunkIndex;
    });

  if (sorted.length === 0) {
    return chunks.slice(0, maxChunks).map((chunk, idx) => ({
      content: chunk.content,
      chunkIndex: chunk.chunkIndex ?? idx,
      pageNumber: chunk.pageNumber ?? 1,
      score: 0,
    }));
  }

  return sorted.slice(0, maxChunks);
};
