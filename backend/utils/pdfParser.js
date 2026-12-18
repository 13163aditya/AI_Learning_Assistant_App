import fs from 'fs/promises';
import pdfParse from 'pdf-parse/lib/pdf-parse.js';

/**
 * Extract text from a PDF file.
 * @param {string} filePath - Absolute or relative path to PDF file
 * @returns {Promise<{text: string, numPages: number, info: object}>}
 */
export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdfParse(dataBuffer);

    return {
      text: data.text || '',
      numPages: data.numpages || 0,
      info: data.info || {},
    };
  } catch (error) {
    console.error('PDF parsing error:', error);
    throw new Error('Failed to extract text from PDF');
  }
};
