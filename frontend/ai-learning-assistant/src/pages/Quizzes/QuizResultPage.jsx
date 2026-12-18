import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import quizService from '../../services/quizService';
import PageHeader from '../../components/common/PageHeader';
import Spinner from '../../components/common/Spinner';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  BookOpen,
} from 'lucide-react';

const QuizResultPage = () => {
  const { quizId } = useParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await quizService.getQuizResults(quizId);
        setResults(data);
      } catch (error) {
        toast.error('Failed to fetch quiz results.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [quizId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner />
      </div>
    );
  }

  if (!results || !results.data) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <p className="text-slate-600 text-lg">Quiz results not found.</p>
        </div>
      </div>
    );
  }

  const {
    data: { quiz, results: detailedResults },
  } = results;
  const score = quiz.score;
  const totalQuestions = detailedResults.length;
  const correctAnswers = detailedResults.filter((r) => r.isCorrect).length;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const getScoreColor = (s) => {
    if (s >= 80) return 'from-emerald-500 to-teal-500';
    if (s >= 60) return 'from-amber-500 to-orange-500';
    return 'from-rose-500 to-red-500';
  };

  const getScoreMessage = (s) => {
    if (s >= 90) return 'Outstanding! Mastered!';
    if (s >= 80) return 'Great job! Well done!';
    if (s >= 70) return 'Good work! Keep it up!';
    if (s >= 60) return 'Not bad! Room for improvement.';
    return 'Keep studying and try again!';
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          to={
            quiz.document?._id
              ? `/documents/${quiz.document._id}`
              : '/documents'
          }
          className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors duration-200"
        >
          <ArrowLeft
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200"
            strokeWidth={2}
          />
          Back to Document
        </Link>
      </div>

      <PageHeader title={`${quiz.title || 'Quiz'} Results`} />

      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-8 mb-8 text-center">
        <div
          className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${getScoreColor(
            score
          )} text-white shadow-lg mb-4`}
        >
          <Trophy className="w-8 h-8" strokeWidth={2} />
        </div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
          Your Score
        </p>
        <div className="text-5xl font-bold text-slate-900 mb-2">{score}%</div>
        <p className="text-base font-medium text-slate-600 mb-6">
          {getScoreMessage(score)}
        </p>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto pt-6 border-t border-slate-100">
          <div className="p-3 bg-slate-50 rounded-xl">
            <p className="text-xs text-slate-500 font-medium">Total</p>
            <p className="text-xl font-bold text-slate-900">{totalQuestions}</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl">
            <p className="text-xs text-emerald-700 font-medium">Correct</p>
            <p className="text-xl font-bold text-emerald-700">
              {correctAnswers}
            </p>
          </div>
          <div className="p-3 bg-rose-50 rounded-xl">
            <p className="text-xs text-rose-700 font-medium">Incorrect</p>
            <p className="text-xl font-bold text-rose-700">
              {incorrectAnswers}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">
          Detailed Review
        </h2>
        {detailedResults.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl p-6 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold shrink-0">
                  Q{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.question}
                </h3>
              </div>
              {item.isCorrect ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-rose-50 text-rose-700 rounded-lg text-xs font-semibold shrink-0">
                  <XCircle className="w-3.5 h-3.5" /> Incorrect
                </span>
              )}
            </div>

            <div className="space-y-2 mb-4">
              {item.options.map((opt, optIdx) => {
                const isCorrectOption = opt === item.correctAnswer;
                const isUserSelected = opt === item.selectedAnswer;

                let optionStyle =
                  'bg-slate-50 border-slate-200 text-slate-700';
                if (isCorrectOption) {
                  optionStyle =
                    'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                } else if (isUserSelected && !item.isCorrect) {
                  optionStyle =
                    'bg-rose-50 border-rose-300 text-rose-900 font-semibold';
                }

                return (
                  <div
                    key={optIdx}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm ${optionStyle}`}
                  >
                    <span>{opt}</span>
                    {isCorrectOption && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    {isUserSelected && !isCorrectOption && (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>

            {item.explanation && (
              <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-start gap-2.5">
                <BookOpen className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">
                    Explanation:{' '}
                  </span>
                  {item.explanation}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuizResultPage;
