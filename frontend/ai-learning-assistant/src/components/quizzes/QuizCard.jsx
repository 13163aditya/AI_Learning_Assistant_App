import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BarChart2, Trash2, Award } from 'lucide-react';
import moment from 'moment';

const QuizCard = ({ quiz, onDelete }) => {
  return (
    <div className="group relative bg-white/80 backdrop-blur-xl border-2 border-slate-200 hover:border-emerald-300 rounded-2xl p-5 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/10 flex flex-col justify-between">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(quiz);
        }}
        className="absolute top-4 right-4 p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer"
        title="Delete quiz"
      >
        <Trash2 className="w-4 h-4" strokeWidth={2} />
      </button>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-1.5 py-1 px-2.5 rounded-lg text-xs font-semibold bg-emerald-50 border border-emerald-200/60 text-emerald-700">
          <Award className="w-3.5 h-3.5" strokeWidth={2.5} />
          <span>Score: {quiz?.score ?? 0}%</span>
        </div>

        <div>
          <h3
            className="text-base font-semibold text-slate-900 line-clamp-2 mb-1 pr-6"
            title={quiz.title}
          >
            {quiz.title ||
              `Quiz - ${moment(quiz.createdAt).format('MMM D, YYYY')}`}
          </h3>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Created {moment(quiz.createdAt).format('MMM D, YYYY')}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-slate-100 text-xs font-semibold text-slate-600">
          <span className="px-2.5 py-1 bg-slate-100 rounded-lg">
            {quiz.questions.length}{' '}
            {quiz.questions.length === 1 ? 'Question' : 'Questions'}
          </span>
          {quiz.completedAt && (
            <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg">
              Completed
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100">
        {quiz?.userAnswers?.length > 0 ? (
          <Link to={`/quizzes/${quiz._id}/results`}>
            <button className="w-full inline-flex items-center justify-center gap-2 h-11 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-all duration-200 cursor-pointer">
              <BarChart2 className="w-4 h-4" strokeWidth={2.5} />
              View Results
            </button>
          </Link>
        ) : (
          <Link to={`/quizzes/${quiz._id}`}>
            <button className="w-full inline-flex items-center justify-center gap-2 h-11 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 cursor-pointer">
              <Play className="w-4 h-4" strokeWidth={2.5} />
              Start Quiz
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default QuizCard;
