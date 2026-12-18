import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Sparkles, BookOpen, Lightbulb } from 'lucide-react';
import aiService from '../../services/aiService';
import toast from 'react-hot-toast';
import MarkdownRenderer from '../common/MarkdownRenderer';
import Modal from '../common/Modal';

const AIActions = ({ document }) => {
  const { id: paramId } = useParams();
  const documentId = document?._id || paramId;

  const [loadingAction, setLoadingAction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [modalTitle, setModalTitle] = useState('');
  const [concept, setConcept] = useState('');

  const handleGenerateSummary = async () => {
    setLoadingAction('summary');
    try {
      const { summary } = await aiService.generateSummary(documentId);
      setModalTitle('Generated Summary');
      setModalContent(summary);
      setIsModalOpen(true);
    } catch (error) {
      toast.error(error.error || error.message || 'Failed to generate summary.');
    } finally {
      setLoadingAction(null);
    }
  };

  const handleViewExistingSummary = () => {
    if (!document?.summary) return;
    setModalTitle('Document Summary');
    setModalContent(document.summary);
    setIsModalOpen(true);
  };

  const handleExplainConcept = async (e) => {
    e.preventDefault();
    if (!concept.trim()) {
      toast.error('Please enter a concept to explain.');
      return;
    }
    setLoadingAction('explain');
    try {
      const { explanation } = await aiService.explainConcept(
        documentId,
        concept.trim()
      );
      setModalTitle(`Explanation of "${concept.trim()}"`);
      setModalContent(explanation);
      setIsModalOpen(true);
      setConcept('');
    } catch (error) {
      toast.error(error.error || error.message || 'Failed to explain concept.');
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <>
      <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200/60 bg-gradient-to-r from-slate-50/50 to-white/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/25 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                AI Assistant
              </h3>
              <p className="text-xs text-slate-500">Powered by advanced AI</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="group p-5 bg-gradient-to-br from-slate-50/50 to-white rounded-xl border border-slate-200/60 hover:border-slate-300/60 hover:shadow-md transition-all duration-200">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                    <BookOpen
                      className="w-4 h-4 text-blue-600"
                      strokeWidth={2}
                    />
                  </div>
                  <h4 className="font-semibold text-slate-900">
                    Generate Summary
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Get a concise, structured summary of the entire document.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {document?.summary && (
                  <button
                    onClick={handleViewExistingSummary}
                    className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    View Saved
                  </button>
                )}
                <button
                  onClick={handleGenerateSummary}
                  disabled={loadingAction === 'summary'}
                  className="h-10 px-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loadingAction === 'summary' ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Loading...
                    </span>
                  ) : (
                    'Summarize'
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="group p-5 bg-gradient-to-br from-slate-50/50 to-white rounded-xl border border-slate-200/60 hover:border-slate-300/60 hover:shadow-md transition-all duration-200">
            <form onSubmit={handleExplainConcept} className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                    <Lightbulb
                      className="w-4 h-4 text-amber-600"
                      strokeWidth={2}
                    />
                  </div>
                  <h4 className="font-semibold text-slate-900">
                    Explain a Concept
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  Enter a topic or concept from the document to get a detailed
                  explanation.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                  placeholder="e.g., useContext Hook, Virtual DOM"
                  className="flex-1 h-11 px-4 border-2 border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-emerald-500 transition-all duration-200"
                  disabled={loadingAction === 'explain'}
                />
                <button
                  type="submit"
                  disabled={loadingAction === 'explain' || !concept.trim()}
                  className="h-11 px-5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shrink-0"
                >
                  {loadingAction === 'explain' ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Explaining...
                    </span>
                  ) : (
                    'Explain'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
      >
        <div className="max-h-[60vh] overflow-y-auto pr-1">
          <MarkdownRenderer content={modalContent} />
        </div>
      </Modal>
    </>
  );
};

export default AIActions;
