import Document from '../models/Document.js';
import Flashcard from '../models/Flashcard.js';
import Quiz from '../models/Quiz.js';

// @desc    Get user learning dashboard overview
// @route   GET /api/progress/dashboard
// @access  Private
export const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [
      totalDocuments,
      flashcardSets,
      quizzes,
      recentDocuments,
      recentQuizzes,
    ] = await Promise.all([
      Document.countDocuments({ userId }),
      Flashcard.find({ userId }),
      Quiz.find({ userId }),
      Document.find({ userId })
        .sort({ lastAccessed: -1 })
        .limit(5)
        .select('title fileName lastAccessed status'),
      Quiz.find({ userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate('documentId', 'title')
        .select('title score totalQuestions completedAt'),
    ]);

    const totalFlashcardSets = flashcardSets.length;
    let totalFlashcards = 0;
    let reviewedFlashcards = 0;
    let starredFlashcards = 0;

    flashcardSets.forEach((set) => {
      totalFlashcards += set.cards.length;
      set.cards.forEach((card) => {
        if (card.reviewCount > 0) reviewedFlashcards += 1;
        if (card.isStarred) starredFlashcards += 1;
      });
    });

    const totalQuizzes = quizzes.length;
    const completedQuizzesList = quizzes.filter((q) => q.completedAt);
    const completedQuizzes = completedQuizzesList.length;

    const averageScore =
      completedQuizzes > 0
        ? Math.round(
            completedQuizzesList.reduce((acc, q) => acc + q.score, 0) /
              completedQuizzes
          )
        : 0;

    const studyStreak = Math.min(totalDocuments + completedQuizzes, 7);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalDocuments,
          totalFlashcardSets,
          totalFlashcards,
          reviewedFlashcards,
          starredFlashcards,
          totalQuizzes,
          completedQuizzes,
          averageScore,
          studyStreak,
        },
        recentActivity: {
          documents: recentDocuments,
          quizzes: recentQuizzes,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
