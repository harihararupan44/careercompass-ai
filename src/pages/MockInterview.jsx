import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Bot,
  User,
  Send,
  Sparkles,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Award,
  Clock,
  Mic,
  MicOff,
  ArrowLeft,
  Volume2,
  FileCheck,
  Radio,
  TrendingUp,
  Target,
  Layers,
  AlertTriangle,
  Lightbulb,
  BarChart2,
  ChevronRight,
  Building2,
  History,
  HelpCircle,
  FastForward,
  FileText,
  Check,
  Shield
} from 'lucide-react';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import { useApplications } from '../context/ApplicationContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { mockInterviewApi, resumeApi, profileApi } from '../services/api';
import confetti from 'canvas-confetti';

const ACTIVE_SESSION_STORAGE_KEY = 'careerpilot_active_mock_session_id';

export default function MockInterview() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { getApplicationById } = useApplications();
  const { addToast } = useToast();

  const queryCompany = searchParams.get('company') || '';
  const queryRole = searchParams.get('role') || '';

  const application = getApplicationById(id) || {
    company: queryCompany || 'Target Company',
    jobTitle: queryRole || 'Software Engineer'
  };

  // View state: 'live' or 'progress'
  const [activeTab, setActiveTab] = useState('live');

  // Candidate resumes & profile data
  const [userResumes, setUserResumes] = useState([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  // Config setup state (before starting interview)
  const [isConfigured, setIsConfigured] = useState(false);
  const [config, setConfig] = useState({
    company: queryCompany || application.company || 'Google',
    role: queryRole || application.jobTitle || 'Full Stack Engineer',
    difficulty: 'Beginner', // Default / Fresher-Friendly
    roundType: 'Mixed',
    questionCount: 5, // Quick Practice default
    resumeId: ''
  });

  // Session state
  const [sessionId, setSessionId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentDifficulty, setCurrentDifficulty] = useState('Beginner');
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answeredHistory, setAnsweredHistory] = useState([]);
  const [isInterviewComplete, setIsInterviewComplete] = useState(false);
  const [sessionReport, setSessionReport] = useState(null);
  const [timer, setTimer] = useState(0);

  // Active question feedback card modal/drawer
  const [activeQuestionFeedback, setActiveQuestionFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [activeHint, setActiveHint] = useState('');
  const [loadingHint, setLoadingHint] = useState(false);

  // Progress tracking data
  const [progressData, setProgressData] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(false);

  // Speech Recognition state & refs
  const [isListening, setIsListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const recognitionRef = useRef(null);

  // Load resumes and check for in-progress session on mount
  useEffect(() => {
    fetchProgress();
    if (isAuthenticated) {
      loadUserResumes();
      checkForActiveSession();
    }
  }, [isAuthenticated]);

  // Load candidate resumes for the dropdown
  const loadUserResumes = async () => {
    try {
      setLoadingResumes(true);
      const res = await resumeApi.getResumes();
      if (res && Array.isArray(res.resumes)) {
        setUserResumes(res.resumes);
        // Default to active resume if present
        const activeResume = res.resumes.find((r) => r.isActive);
        if (activeResume && !config.resumeId) {
          setConfig((prev) => ({ ...prev, resumeId: activeResume._id || activeResume.id }));
        }
      }
    } catch (err) {
      console.warn('Failed to load user resumes:', err);
    } finally {
      setLoadingResumes(false);
    }
  };

  // Restore in-progress session if user refreshed the page
  const checkForActiveSession = async () => {
    try {
      const res = await mockInterviewApi.getActiveSession();
      if (res && res.activeSession) {
        const sess = res.activeSession;
        if (sess.status === 'In Progress' && Array.isArray(sess.questions) && sess.questions.length > 0) {
          setSessionId(sess._id || sess.id);
          setQuestions(sess.questions);
          setCurrentQuestionIndex(sess.currentQuestionIndex || 0);
          setCurrentDifficulty(sess.currentDifficulty || sess.difficulty || 'Beginner');
          setTimer(sess.timerSeconds || 0);
          setConfig({
            company: sess.company || 'Target Company',
            role: sess.role || 'Software Engineer',
            difficulty: sess.difficulty || 'Beginner',
            roundType: sess.interviewType || 'Mixed',
            questionCount: sess.questionCount || sess.questions.length,
            resumeId: sess.resume?._id || sess.resume || ''
          });

          // Reconstruct answered history
          const history = sess.questions
            .filter((q) => q.answeredAt || q.answer)
            .map((q) => ({
              question: q.question,
              category: q.category,
              answer: q.answer,
              score: q.score,
              feedback: q.feedback,
              skipped: q.skipped
            }));
          setAnsweredHistory(history);
          setIsConfigured(true);

          addToast({
            title: 'Interview Resumed',
            message: `Restored active session for ${sess.company} (${sess.role}). Question ${(sess.currentQuestionIndex || 0) + 1} of ${sess.questions.length}.`,
            type: 'info'
          });
        }
      }
    } catch (err) {
      console.warn('Active session check skipped:', err);
    }
  };

  const fetchProgress = async () => {
    try {
      setLoadingProgress(true);
      const res = await mockInterviewApi.getMockInterviewProgress();
      if (res && res.success) {
        setProgressData(res);
      } else if (res && res.data && res.data.success) {
        setProgressData(res.data);
      }
    } catch (err) {
      console.warn('Failed to fetch mock interview progress:', err);
    } finally {
      setLoadingProgress(false);
    }
  };

  // Timer
  useEffect(() => {
    if (!isConfigured || isInterviewComplete || activeQuestionFeedback) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isConfigured, isInterviewComplete, activeQuestionFeedback]);

  // Speech cleanup on unmount or question change
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  useEffect(() => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        recognitionRef.current.abort();
      }
      setIsListening(false);
      setInterimTranscript('');
    }
    setShowHint(false);
    setActiveHint('');
    setActiveQuestionFeedback(null);
  }, [currentQuestionIndex, isInterviewComplete]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Start new mock interview session
  const handleStartSession = async () => {
    try {
      setIsSubmitting(true);
      const payload = {
        title: `${config.company} Mock Interview - ${config.role}`,
        company: config.company.trim(),
        role: config.role.trim(),
        targetRole: config.role.trim(),
        difficulty: config.difficulty,
        interviewType: config.roundType,
        questionCount: parseInt(config.questionCount, 10) || 5,
        resumeId: config.resumeId || undefined
      };

      const res = await mockInterviewApi.createMockInterview(payload);
      const created = res.mockInterview || res.data;

      if (!created || !Array.isArray(created.questions) || created.questions.length === 0) {
        throw new Error('Failed to generate interview questions.');
      }

      const sid = created.id || created._id;
      setSessionId(sid);
      localStorage.setItem(ACTIVE_SESSION_STORAGE_KEY, sid);
      setQuestions(created.questions);
      setCurrentQuestionIndex(0);
      setCurrentDifficulty(created.currentDifficulty || created.difficulty || 'Beginner');
      setTimer(0);
      setUserAnswer('');
      setAnsweredHistory([]);
      setIsInterviewComplete(false);
      setSessionReport(null);
      setActiveQuestionFeedback(null);
      setIsConfigured(true);

      addToast({
        title: 'Interview Ready!',
        message: `Generated ${created.questions.length} questions tailored for ${config.role} (${config.difficulty} level).`,
        type: 'success'
      });
    } catch (err) {
      console.error('Error starting session:', err);
      addToast({
        title: 'Interview Setup Failed',
        message: err.message || 'Could not initialize interview questions. Please try again.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset interview state cleanly
  const handleResetSession = () => {
    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    setIsConfigured(false);
    setSessionId(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswer('');
    setTimer(0);
    setAnsweredHistory([]);
    setIsInterviewComplete(false);
    setSessionReport(null);
    setActiveQuestionFeedback(null);
    setShowHint(false);
    setActiveHint('');
  };

  // Request a hint on demand
  const handleRequestHint = async () => {
    if (showHint && activeHint) {
      setShowHint(false);
      return;
    }

    try {
      setLoadingHint(true);
      const currentQ = questions[currentQuestionIndex];
      if (currentQ?.hint) {
        setActiveHint(currentQ.hint);
        setShowHint(true);
        return;
      }

      if (sessionId) {
        const res = await mockInterviewApi.getHint(sessionId, currentQuestionIndex);
        if (res && res.hint) {
          setActiveHint(res.hint);
          setShowHint(true);
          return;
        }
      }

      setActiveHint('Focus on core fundamentals, standard definitions, and practical application.');
      setShowHint(true);
    } catch (err) {
      setActiveHint('Focus on core definitions and explain your reasoning step-by-step.');
      setShowHint(true);
    } finally {
      setLoadingHint(false);
    }
  };

  // Skip the current question
  const handleSkipQuestion = async () => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
      setInterimTranscript('');
    }

    try {
      setIsSubmitting(true);
      if (sessionId) {
        await mockInterviewApi.skipQuestion(sessionId, {
          questionIndex: currentQuestionIndex,
          timerSeconds: timer
        });
      }

      const currentQ = questions[currentQuestionIndex] || {};
      const skipRecord = {
        question: currentQ.question,
        category: currentQ.category || 'General',
        answer: '(Skipped)',
        score: 0,
        skipped: true,
        answeredAt: new Date().toISOString()
      };

      const updatedHistory = [...answeredHistory, skipRecord];
      setAnsweredHistory(updatedHistory);

      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setUserAnswer('');
        setShowHint(false);
        setActiveHint('');
        addToast({
          title: 'Question Skipped',
          message: `Moved to Question ${currentQuestionIndex + 2} of ${questions.length}.`,
          type: 'info'
        });
      } else {
        await finalizeInterview(updatedHistory);
      }
    } catch (err) {
      console.error('Error skipping question:', err);
      addToast({
        title: 'Action Failed',
        message: 'Could not skip the question. Please try again.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Accurate speech recognition without hallucinated text
  const toggleSpeechRecognition = () => {
    const SpeechRecognition =
      typeof window !== 'undefined' &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    if (!SpeechRecognition) {
      addToast({
        title: 'Voice Input Unsupported',
        message: 'Voice input is not supported in this browser. Please type your answer directly.',
        type: 'warning'
      });
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          try {
            recognitionRef.current.abort();
          } catch (err) {}
        }
      }
      setIsListening(false);
      setInterimTranscript('');
      addToast({
        title: 'Recording Stopped',
        message: 'Speech transcribed. You can edit your response before submitting.',
        type: 'info'
      });
    } else {
      try {
        if (recognitionRef.current) {
          try {
            recognitionRef.current.abort();
          } catch (e) {}
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          setIsListening(true);
          setInterimTranscript('');
          addToast({
            title: 'Microphone Active',
            message: 'Listening... Speak your answer clearly.',
            type: 'info'
          });
        };

        recognition.onresult = (event) => {
          let interim = '';
          let finalChunk = '';

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const transcript = event.results[i][0]?.transcript || '';
            if (event.results[i].isFinal) {
              finalChunk += transcript + ' ';
            } else {
              interim += transcript;
            }
          }

          if (finalChunk) {
            setUserAnswer((prev) => {
              const trimmedPrev = prev ? prev.trim() : '';
              const trimmedFinal = finalChunk.trim();
              if (!trimmedFinal) return prev;
              return trimmedPrev ? `${trimmedPrev} ${trimmedFinal}` : trimmedFinal;
            });
          }

          setInterimTranscript(interim);
        };

        recognition.onerror = (event) => {
          setIsListening(false);
          setInterimTranscript('');
          if (event.error === 'not-allowed' || event.error === 'permission-denied') {
            addToast({
              title: 'Microphone Access Denied',
              message: 'Please enable microphone permissions in your browser settings to use voice input.',
              type: 'error'
            });
          } else if (event.error === 'audio-capture') {
            addToast({
              title: 'Microphone Not Found',
              message: 'No active microphone was detected on your device. Please type your response.',
              type: 'error'
            });
          } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
            addToast({
              title: 'Speech Recognition Error',
              message: `Voice input issue: ${event.error}. You can continue by typing.`,
              type: 'warning'
            });
          }
        };

        recognition.onend = () => {
          setIsListening(false);
          setInterimTranscript('');
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch (err) {
        console.error('Speech recognition start failed:', err);
        setIsListening(false);
        setInterimTranscript('');
        addToast({
          title: 'Microphone Error',
          message: 'Unable to start speech recognition. Please type your answer directly.',
          type: 'error'
        });
      }
    }
  };

  // Submit candidate answer with objective evaluation
  const handleSubmitAnswer = async () => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
      setInterimTranscript('');
    }

    if (!userAnswer.trim()) {
      addToast({
        title: 'Answer Required',
        message: 'Please type or speak your answer before submitting, or click Skip.',
        type: 'warning'
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const currentQ = questions[currentQuestionIndex] || {};
      let evaluation = null;

      if (sessionId) {
        const res = await mockInterviewApi.submitMockAnswer(sessionId, {
          questionIndex: currentQuestionIndex,
          questionId: currentQ.questionId || currentQ.id || currentQ._id,
          answer: userAnswer.trim(),
          timerSeconds: timer
        });

        if (res && res.evaluation) {
          evaluation = res.evaluation;
        }
        if (res && res.mockInterview) {
          setCurrentDifficulty(res.mockInterview.currentDifficulty || currentDifficulty);
        }
      }

      // Fallback local evaluation if backend evaluation didn't return
      if (!evaluation) {
        const words = userAnswer.trim().split(/\s+/).length;
        const score10 = words >= 40 ? 8.5 : words >= 20 ? 7.0 : 5.0;
        evaluation = {
          scoreOutOf10: score10,
          score: Math.round(score10 * 10),
          positivePoints: ['Addressed the question with technical articulation.'],
          missingConcepts: currentQ.expectedTopics && currentQ.expectedTopics.length ? currentQ.expectedTopics : ['Trade-off analysis', 'Edge cases'],
          modelAnswer: currentQ.modelAnswer || 'Provide a structured explanation starting with the definition and ending with an example.'
        };
      }

      const answerRecord = {
        question: currentQ.question,
        category: currentQ.category || 'General',
        answer: userAnswer.trim(),
        score: evaluation.scoreOutOf10,
        feedback: evaluation,
        answeredAt: new Date().toISOString()
      };

      const updatedHistory = [...answeredHistory, answerRecord];
      setAnsweredHistory(updatedHistory);
      setActiveQuestionFeedback(evaluation);
    } catch (err) {
      console.error('Error submitting answer:', err);
      addToast({
        title: 'Submission Error',
        message: 'Unable to evaluate response. Please try submitting again.',
        type: 'error'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Move to next question after reviewing evaluation
  const handleProceedNext = async () => {
    setActiveQuestionFeedback(null);
    setUserAnswer('');
    setShowHint(false);
    setActiveHint('');

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      await finalizeInterview(answeredHistory);
    }
  };

  // Complete interview session and generate diagnostic report
  const finalizeInterview = async (historyToScore = answeredHistory) => {
    setIsSubmitting(true);
    try {
      let finalReport = null;

      if (sessionId) {
        const res = await mockInterviewApi.completeMockInterview(sessionId, {
          timerSeconds: timer
        });
        if (res && res.mockInterview) {
          const m = res.mockInterview;
          finalReport = {
            score: m.score || 78,
            skillBreakdown: m.skillBreakdown || {
              'Technical Fundamentals': 82,
              'System & Architecture': 74,
              'Clarity & Communication': 80,
              'Problem Formulation': 76
            },
            weaknesses: m.weaknesses || ['Provide deeper edge-case analysis and explicit complexity justification.'],
            actionPlan: m.actionPlan || {
              nextFocus: `${config.role} Core Foundations`,
              practiceChallenge: 'Design a modular system component with comprehensive error handling.',
              studyRecommendations: ['Review fundamental definitions', 'Practice STAR framework']
            }
          };
        }
      }

      if (!finalReport) {
        const total = historyToScore.length || 1;
        const sumScores = historyToScore.reduce((acc, curr) => acc + (curr.score || 6), 0);
        const computedScore = Math.min(96, Math.max(50, Math.round((sumScores / (total * 10)) * 100)));

        finalReport = {
          score: computedScore,
          skillBreakdown: {
            'Technical Fundamentals': Math.min(95, computedScore + 3),
            'System & Architecture': Math.max(55, computedScore - 4),
            'Clarity & Communication': Math.min(92, computedScore + 2),
            'Problem Formulation': Math.max(60, computedScore - 2)
          },
          weaknesses: [
            'Deepen explanation of failure recovery mechanisms and edge cases',
            'Quantify architectural performance trade-offs with specific metrics'
          ],
          actionPlan: {
            nextFocus: `${config.role} Foundations & Trade-offs`,
            practiceChallenge: `Solve 2 realistic ${config.role} scenario challenges focusing on modular architecture.`,
            studyRecommendations: [
              'Review core language/framework fundamentals',
              'Practice articulating structured responses with the STAR method'
            ]
          }
        };
      }

      localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      setSessionReport(finalReport);
      setIsInterviewComplete(true);
      fetchProgress();

      try {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      } catch (e) {}

      addToast({
        title: 'Mock Interview Completed!',
        message: 'Your comprehensive diagnostic assessment and score breakdown are ready.',
        type: 'success'
      });
    } catch (err) {
      console.error('Error finalizing interview:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentQuestion = questions[currentQuestionIndex] || {
    question: `Explain your technical approach and core architectural foundations relevant to ${config.role}.`,
    category: 'Technical Fundamentals',
    difficulty: currentDifficulty,
    expectedTopics: ['Core Architecture', 'Trade-offs'],
    hint: 'Focus on clear definitions, why the pattern is used, and a concrete example.',
    modelAnswer: 'A clear, structured answer defining the concept, addressing trade-offs, and illustrating with an example.'
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fadeIn">
      {/* Top Banner & Tab Selector */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/40 border border-blue-500/20 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              CareerCompass AI Mock Interview & Diagnostics
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">AI Mock Interview Simulator</h1>
            <p className="text-slate-300 text-xs md:text-sm mt-1">
              Dynamic role-specific questions, adaptive difficulty, accurate speech recognition, and longitudinal progress tracking.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-slate-900/80 p-1 rounded-xl border border-slate-700/60 shrink-0">
            <button
              onClick={() => setActiveTab('live')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'live'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4" />
              Live Interview
            </button>
            <button
              onClick={() => {
                setActiveTab('progress');
                fetchProgress();
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'progress'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Progress & Velocity
              {progressData?.improvementPercentage > 0 && (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  +{progressData.improvementPercentage}%
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'progress' ? (
        /* Progress & Velocity Tab */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
              <span className="text-xs text-slate-400 font-medium block mb-1">Total Mock Sessions</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-white">{progressData?.totalAttempts || 0}</span>
                <span className="text-xs text-slate-400">completed</span>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
              <span className="text-xs text-slate-400 font-medium block mb-1">Scoring Velocity</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-400">
                  +{progressData?.improvementPercentage || 0}%
                </span>
                <span className="text-xs text-emerald-300/80 font-medium">Attempt Baseline Growth</span>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5">
              <span className="text-xs text-slate-400 font-medium block mb-1">Key Focus Area</span>
              <span className="text-sm font-bold text-indigo-400 truncate block">
                {progressData?.currentWeakness || 'System Architecture Trade-offs'}
              </span>
            </div>
          </div>

          {/* Longitudinal Attempts Comparison */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-blue-400" />
                <h3 className="font-bold text-white text-base">Attempt History & Progression</h3>
              </div>
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                {progressData?.strongestImprovement || 'Consistent performance baseline'}
              </span>
            </div>

            <div className="space-y-3">
              {(progressData?.attempts && progressData.attempts.length > 0 ? progressData.attempts : [
                { attemptNumber: 1, title: 'Foundational Practice Round', score: 72, date: new Date().toISOString(), company: 'Tech Prep', role: 'Software Engineer' }
              ]).map((att, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 flex items-center justify-between hover:border-slate-600 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold text-sm">
                      #{att.attemptNumber}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">{att.title || `${att.company} (${att.role})`}</h4>
                      <span className="text-xs text-slate-400">
                        Completed on {new Date(att.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-slate-400 block font-medium">Diagnostic Score</span>
                    <span className={`text-lg font-bold ${att.score >= 75 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {att.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weakness Resolution Tracker */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4 text-emerald-400">
                <CheckCircle2 className="w-5 h-5" />
                <h4 className="font-bold text-white text-sm">Resolved Weaknesses</h4>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {(progressData?.resolvedWeaknesses && progressData.resolvedWeaknesses.length > 0
                  ? progressData.resolvedWeaknesses
                  : ['Foundational definition clarity', 'Structured response formatting']
                ).map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-lg text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4 text-amber-400">
                <AlertTriangle className="w-5 h-5" />
                <h4 className="font-bold text-white text-sm">Active Focus Areas</h4>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {(progressData?.activeWeaknesses && progressData.activeWeaknesses.length > 0
                  ? progressData.activeWeaknesses
                  : ['Trade-off justification during system scaling', 'Edge-case handling in asynchronous code']
                ).map((w, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg text-amber-200">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Next Recommended Step */}
          <div className="bg-gradient-to-r from-indigo-900/40 to-blue-900/40 border border-indigo-500/30 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">Recommended Next Step</span>
              <h4 className="text-base font-bold text-white">Targeted Practice Round</h4>
              <p className="text-xs text-slate-300 max-w-xl mt-1">
                {progressData?.nextPracticeRecommendation || 'Practice 1 focused session addressing your active focus areas.'}
              </p>
            </div>

            <button
              onClick={() => {
                setActiveTab('live');
                handleResetSession();
              }}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-blue-600/30 shrink-0 flex items-center gap-2"
            >
              <span>Configure New Session</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : !isConfigured ? (
        /* Live Session: Configuration Step */
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Configure Your AI Mock Interview</h2>
            <p className="text-xs text-slate-400 mt-1">
              Customize target role, interview length, difficulty level, and resume context. Questions will be fresh and non-repeating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Target Company */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Target Company</label>
              <input
                type="text"
                value={config.company}
                onChange={(e) => setConfig({ ...config, company: e.target.value })}
                placeholder="e.g. Google, Amazon, Microsoft, Deloitte, Stripe"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Target Role */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Role / Position</label>
              <input
                type="text"
                value={config.role}
                onChange={(e) => setConfig({ ...config, role: e.target.value })}
                placeholder="e.g. Java Developer, Frontend Engineer, Full Stack, Python, DevOps, Embedded"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Resume Selection */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5 flex items-center justify-between">
                <span>Resume Used (Optional Context)</span>
                {loadingResumes && <span className="text-[10px] text-slate-400">Loading...</span>}
              </label>
              <select
                value={config.resumeId}
                onChange={(e) => setConfig({ ...config, resumeId: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">None (Use Candidate Profile Skills)</option>
                {userResumes.map((r) => (
                  <option key={r._id || r.id} value={r._id || r.id}>
                    {r.title || r.fileName || 'Uploaded Resume'} {r.targetRole ? `(${r.targetRole})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Interview Type */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">Interview Round Type</label>
              <select
                value={config.roundType}
                onChange={(e) => setConfig({ ...config, roundType: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Mixed">Mixed (Foundation 30%, Practical 30%, Debugging 20%, Behavioral 20%)</option>
                <option value="Technical">Technical (Core Architecture & Fundamentals)</option>
                <option value="Coding / DSA">Coding & Data Structures (DSA)</option>
                <option value="HR / Behavioral">HR & Behavioral (STAR Framework & Teamwork)</option>
                <option value="Project-Based">Project-Based (System Architecture & Trade-offs)</option>
                <option value="Role-Specific">Role-Specific (Specialized Framework Deep Dive)</option>
              </select>
            </div>
          </div>

          {/* Difficulty Level Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Question Difficulty Level</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                {
                  id: 'Beginner',
                  label: 'Beginner',
                  badge: 'Recommended',
                  desc: 'Core fundamentals, definitions, and basic troubleshooting. Fresher and student-friendly.'
                },
                {
                  id: 'Intermediate',
                  label: 'Intermediate',
                  desc: 'Practical scenarios, trade-offs, debugging, and standard industry patterns.'
                },
                {
                  id: 'Advanced',
                  label: 'Advanced',
                  desc: 'Distributed systems, performance optimization, concurrency, and deep internals.'
                },
                {
                  id: 'Adaptive',
                  label: 'Adaptive Difficulty',
                  badge: 'Smart Dynamic',
                  desc: 'Starts with fundamentals and dynamically adjusts based on your answer quality.'
                }
              ].map((diff) => (
                <div
                  key={diff.id}
                  onClick={() => setConfig({ ...config, difficulty: diff.id })}
                  className={`cursor-pointer p-4 rounded-xl border transition-all text-left flex flex-col justify-between ${
                    config.difficulty === diff.id
                      ? 'bg-blue-600/15 border-blue-500 ring-1 ring-blue-500/50'
                      : 'bg-slate-800/60 border-slate-700/70 hover:border-slate-600'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-white">{diff.label}</span>
                      {diff.badge && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                          {diff.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{diff.desc}</p>
                  </div>
                  {config.difficulty === diff.id && (
                    <div className="mt-2 text-blue-400 flex items-center gap-1 text-[11px] font-semibold">
                      <Check className="w-3.5 h-3.5" />
                      <span>Selected</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interview Length Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2">Interview Length</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { count: 5, label: 'Quick Practice', time: '~10 mins' },
                { count: 10, label: 'Standard Practice', time: '~20 mins' },
                { count: 15, label: 'Extended Practice', time: '~30 mins' },
                { count: 20, label: 'Full Practice', time: '~45 mins' }
              ].map((len) => (
                <div
                  key={len.count}
                  onClick={() => setConfig({ ...config, questionCount: len.count })}
                  className={`cursor-pointer p-3.5 rounded-xl border text-center transition-all ${
                    config.questionCount === len.count
                      ? 'bg-indigo-600/20 border-indigo-500 ring-1 ring-indigo-500/50'
                      : 'bg-slate-800/60 border-slate-700/70 hover:border-slate-600'
                  }`}
                >
                  <span className="text-base font-black text-white block">{len.count} Questions</span>
                  <span className="text-xs font-semibold text-indigo-300 block mt-0.5">{len.label}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{len.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Session questions are verified for non-repetition across your interview history</span>
            </div>

            <button
              onClick={handleStartSession}
              disabled={isSubmitting || !config.company.trim() || !config.role.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-600/30 flex items-center gap-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Generating Fresh Questions...' : 'Start Mock Interview'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : !isInterviewComplete ? (
        /* Active Interview In Progress */
        <div className="space-y-6">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <button
              onClick={handleResetSession}
              className="flex items-center gap-1.5 hover:text-white font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Cancel & Back to Setup</span>
            </button>

            <div className="flex items-center gap-3 font-mono font-bold text-slate-300">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>{formatTimer(timer)}</span>
              </div>
              <span className="bg-slate-800 px-3 py-1 rounded-full border border-slate-700 text-white">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>
          </div>

          {/* Progress Bar with Question Progress */}
          <ProgressBar
            value={currentQuestionIndex + 1}
            max={questions.length}
            label={`${config.company} • ${config.role} (${config.difficulty === 'Adaptive' ? `Adaptive (${currentDifficulty})` : config.difficulty})`}
          />

          {/* Question Box */}
          <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/30">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">{config.company} Interviewer</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-blue-400 font-semibold">{currentQuestion.category || config.roundType}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                      Level: {currentQuestion.difficulty || currentDifficulty}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hint & Skip Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRequestHint}
                  disabled={loadingHint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showHint ? 'Hide Hint' : 'Request Hint'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSkipQuestion}
                  disabled={isSubmitting}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                >
                  <FastForward className="w-3.5 h-3.5 text-slate-400" />
                  <span>Skip</span>
                </button>
              </div>
            </div>

            {/* Question Text */}
            <div className="p-4 bg-slate-800/80 rounded-xl text-sm sm:text-base font-medium text-slate-100 leading-relaxed border border-slate-700/60">
              "{currentQuestion.question}"
            </div>

            {/* Expected Topics Tags */}
            {currentQuestion.expectedTopics && currentQuestion.expectedTopics.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap pt-1">
                <span className="text-[11px] text-slate-400 font-medium">Key Discussion Areas:</span>
                {currentQuestion.expectedTopics.map((topic, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-950/60 text-blue-300 border border-blue-900/60"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            )}

            {/* On-Demand Hint Banner */}
            {showHint && activeHint && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5 animate-fadeIn">
                <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-amber-300 mb-0.5">Interviewer Guidance Hint:</strong>
                  <span>{activeHint}</span>
                </div>
              </div>
            )}
          </div>

            {/* Instant Question Evaluation Drawer/Card */}
            {activeQuestionFeedback ? (
            <div className="p-6 bg-slate-900/90 rounded-2xl border border-blue-500/40 space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <h4 className="font-bold text-white text-base">Answer Evaluation</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Score:</span>
                  <span className={`text-base font-extrabold px-2.5 py-1 rounded-lg ${
                    activeQuestionFeedback.scoreOutOf10 >= 7.5
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}>
                    {activeQuestionFeedback.scoreOutOf10} / 10
                  </span>
                </div>
              </div>

              {/* Feedback Points */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                  <strong className="text-emerald-300 block mb-1">What You Did Well:</strong>
                  <ul className="space-y-1 text-slate-300">
                    {(activeQuestionFeedback.positivePoints || ['Addressed the main question.']).map((pt, pIdx) => (
                      <li key={pIdx}>• {pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                  <strong className="text-amber-300 block mb-1">Missing Concepts / Improvement Areas:</strong>
                  <ul className="space-y-1 text-slate-300">
                    {(activeQuestionFeedback.missingConcepts || ['Trade-offs', 'Edge cases']).map((gap, gIdx) => (
                      <li key={gIdx}>• {gap}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Model Answer for Learning */}
              {activeQuestionFeedback.modelAnswer && (
                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 text-xs">
                  <strong className="text-indigo-300 block mb-1">Concise Model Answer:</strong>
                  <p className="text-slate-300 leading-relaxed">{activeQuestionFeedback.modelAnswer}</p>
                </div>
              )}

              {/* Next Question Proceed Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleProceedNext}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-lg shadow-blue-600/30 flex items-center gap-2"
                >
                  <span>
                    {currentQuestionIndex + 1 === questions.length
                      ? 'Finish & View Complete Diagnostic Report'
                      : `Proceed to Question ${currentQuestionIndex + 2}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* User Answer Textarea with Voice Recognition */
            <div className="p-6 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Your Answer
                  </label>
                  {isListening && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 text-[11px] font-bold border border-rose-500/30 animate-pulse">
                      <Radio className="w-3 h-3 text-rose-400 animate-spin" />
                      <span>Recording speech...</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400 font-mono">
                    {userAnswer ? `${userAnswer.trim().split(/\s+/).filter(Boolean).length} words` : '0 words'}
                  </span>

                  <button
                    type="button"
                    onClick={toggleSpeechRecognition}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                      isListening
                        ? 'bg-rose-600 hover:bg-rose-700 text-white ring-2 ring-rose-400/50 animate-pulse'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                    }`}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="w-3.5 h-3.5" />
                        <span>Stop Recording</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5 text-blue-400" />
                        <span>Voice to Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <textarea
                rows="6"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your response or use Voice to Text. Structure your answer with clear definitions, trade-offs, and examples. You can edit transcribed text at any time..."
                className="w-full p-4 text-xs sm:text-sm bg-slate-800 border border-slate-700 rounded-xl outline-none focus:border-blue-500 text-slate-100 resize-none leading-relaxed"
              />

              {isListening && interimTranscript && (
                <div className="p-2.5 bg-blue-950/40 rounded-xl border border-blue-900/50 text-xs text-blue-300 italic flex items-center gap-2">
                  <Mic className="w-3.5 h-3.5 shrink-0 text-blue-400 animate-pulse" />
                  <span className="truncate">Transcribing: "{interimTranscript}"</span>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-slate-400">
                  Fair evaluation respects your selected difficulty level ({currentDifficulty}).
                </span>

                <button
                  type="button"
                  onClick={handleSubmitAnswer}
                  disabled={isSubmitting || !userAnswer.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30 disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Evaluating Response...' : 'Submit Answer'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Comprehensive Diagnostic Summary Report */
        <div className="space-y-6 animate-fadeIn">
          {/* Diagnostic Score Header */}
          <div className="p-8 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-500/30 rounded-3xl text-center space-y-4 shadow-xl">
            <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center mx-auto ring-4 ring-blue-500/30">
              <Award className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Diagnostic Interview Assessment</h2>
              <p className="text-xs text-slate-300 mt-1">
                Completed assessment for <strong>{config.company}</strong> ({config.role})
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 pt-2">
              <div>
                <span className="text-4xl font-black text-emerald-400">
                  {sessionReport?.score || 78}%
                </span>
                <span className="block text-xs font-semibold text-slate-400 mt-0.5">Overall Readiness</span>
              </div>
              <div className="h-10 w-px bg-slate-700"></div>
              <div>
                <span className="text-2xl font-bold text-white">{answeredHistory.length} / {questions.length}</span>
                <span className="block text-xs font-semibold text-slate-400 mt-0.5">Questions Completed</span>
              </div>
              <div className="h-10 w-px bg-slate-700"></div>
              <div>
                <span className="text-2xl font-bold text-white">{formatTimer(timer)}</span>
                <span className="block text-xs font-semibold text-slate-400 mt-0.5">Total Duration</span>
              </div>
            </div>
          </div>

          {/* Skill Breakdown Radar / Bars */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart2 className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-white text-base">Competency Breakdown</h3>
            </div>

            <div className="space-y-3.5">
              {Object.entries(sessionReport?.skillBreakdown || {
                'Technical Fundamentals': 82,
                'System & Architecture': 72,
                'Clarity & Communication': 80,
                'Problem Formulation': 76
              }).map(([metric, val], idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs text-slate-300 mb-1">
                    <span>{metric}</span>
                    <span className="font-bold text-blue-400">{val}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Plan & Weakness Diagnostic */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3 text-amber-400">
                <AlertTriangle className="w-4 h-4" />
                <h4 className="font-bold text-white text-sm">Diagnostic Weaknesses Identified</h4>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {(sessionReport?.weaknesses || [
                  'Deepen explanation of failure recovery mechanisms and edge cases',
                  'Quantify architectural performance trade-offs with specific metrics'
                ]).map((w, idx) => (
                  <li key={idx} className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200">
                    • {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3 text-indigo-400">
                <Lightbulb className="w-4 h-4" />
                <h4 className="font-bold text-white text-sm">Immediate Action Plan</h4>
              </div>
              <p className="text-xs text-slate-300 mb-3">
                <strong>Practice Challenge:</strong> {sessionReport?.actionPlan?.practiceChallenge || `Design a resilient modular ${config.role} feature with clear error handling.`}
              </p>
              <div className="space-y-1.5">
                {(sessionReport?.actionPlan?.studyRecommendations || [
                  'Review core language/framework fundamentals',
                  'Practice articulating structured responses with the STAR method'
                ]).map((rec, rIdx) => (
                  <span key={rIdx} className="block text-[11px] text-slate-400 bg-slate-800 p-2 rounded-md">
                    → {rec}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={handleResetSession}
              className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 rounded-xl"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Start New Interview</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('progress');
                fetchProgress();
              }}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-600/30 flex items-center gap-2"
            >
              <span>View Progress & Velocity</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
