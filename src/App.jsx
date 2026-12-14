import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Home,
  List,
  Layers,
  Award,
  Clock
} from 'lucide-react';
import { QUESTIONS_BANK, THEMES } from './data/questions';

const STORAGE_KEY = 'pmpr_direito_aplicado_state_v1';

function pickRandomQuestions(bank, count = 30) {
  const copy = [...bank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

export default function App() {
  const loadInitialState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error('Erro ao ler progresso salvo:', e);
    }
    return null;
  };

  const saved = useMemo(() => loadInitialState(), []);

  const [mode, setMode] = useState(saved?.mode || 'home');
  const [studyTypeFilter, setStudyTypeFilter] = useState(saved?.studyTypeFilter || 'all');
  const [studyThemeFilter, setStudyThemeFilter] = useState(saved?.studyThemeFilter || 'Todos');
  const [studyViewMode, setStudyViewMode] = useState(saved?.studyViewMode || 'sequence');
  const [studyCurrentIndex, setStudyCurrentIndex] = useState(saved?.studyCurrentIndex || 0);
  const [studyAnswers, setStudyAnswers] = useState(saved?.studyAnswers || {});

  const [examQuestions, setExamQuestions] = useState(saved?.examQuestions || []);
  const [examAnswers, setExamAnswers] = useState(saved?.examAnswers || {});
  const [examCurrentIndex, setExamCurrentIndex] = useState(saved?.examCurrentIndex || 0);
  const [examFinished, setExamFinished] = useState(saved?.examFinished || false);

  useEffect(() => {
    const payload = {
      mode,
      studyTypeFilter,
      studyThemeFilter,
      studyViewMode,
      studyCurrentIndex,
      studyAnswers,
      examQuestions,
      examAnswers,
      examCurrentIndex,
      examFinished,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.error('Erro ao salvar progresso:', e);
    }
  }, [
    mode,
    studyTypeFilter,
    studyThemeFilter,
    studyViewMode,
    studyCurrentIndex,
    studyAnswers,
    examQuestions,
    examAnswers,
    examCurrentIndex,
    examFinished
  ]);

  const filteredStudyQuestions = useMemo(() => {
    return QUESTIONS_BANK.filter((q) => {
      const matchType = studyTypeFilter === 'all' || q.type === studyTypeFilter;
      const matchTheme = studyThemeFilter === 'Todos' || q.theme === studyThemeFilter;
      return matchType && matchTheme;
    });
  }, [studyTypeFilter, studyThemeFilter]);

  useEffect(() => {
    if (studyCurrentIndex >= filteredStudyQuestions.length) {
      setStudyCurrentIndex(0);
    }
  }, [filteredStudyQuestions.length, studyCurrentIndex]);

  const startNewExam = () => {
    const selected = pickRandomQuestions(QUESTIONS_BANK, 30);
    setExamQuestions(selected);
    setExamAnswers({});
    setExamCurrentIndex(0);
    setExamFinished(false);
    setMode('exam');
  };

  const resetStudyProgress = () => {
    if (window.confirm('Deseja zerar todas as respostas salvas no Modo Estudo?')) {
      setStudyAnswers({});
      setStudyCurrentIndex(0);
    }
  };

  const studyStats = useMemo(() => {
    const answeredIds = Object.keys(studyAnswers);
    let correct = 0;
    answeredIds.forEach((id) => {
      const q = QUESTIONS_BANK.find((item) => item.id === Number(id));
      if (q && studyAnswers[id] === q.answer) correct++;
    });
    return {
      totalAnswered: answeredIds.length,
      correct,
      percentage: answeredIds.length > 0 ? Math.round((correct / answeredIds.length) * 100) : 0
    };
  }, [studyAnswers]);

  const renderQuestionCard = (question, userAnswer, onSelectAnswer, showImmediateFeedback, displayNumber) => {
    const isAnswered = userAnswer !== undefined;
    const isCorrect = isAnswered && userAnswer === question.answer;

    return (
      <div
        key={question.id}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600/20 text-blue-400 border border-blue-500/30">
              Questão {displayNumber} (ID #{question.id})
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300">
              {question.type === 'vf' ? 'Verdadeiro ou Falso' : 'Múltipla Escolha'}
            </span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            {question.theme}
          </span>
        </div>

        <p className="text-base md:text-lg leading-relaxed text-slate-100 font-medium">
          {question.statement}
        </p>

        {question.type === 'vf' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Verdadeiro', value: true },
              { label: 'Falso', value: false }
            ].map((opt) => {
              const selected = userAnswer === opt.value;
              let btnStyle =
                'border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200';

              if (showImmediateFeedback && isAnswered) {
                if (opt.value === question.answer) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-300 font-semibold';
                } else if (selected && opt.value !== question.answer) {
                  btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-300';
                }
              } else if (selected) {
                btnStyle = 'border-blue-500 bg-blue-600/20 text-blue-300 font-semibold';
              }

              return (
                <button
                  key={String(opt.value)}
                  onClick={() => onSelectAnswer(question.id, opt.value)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${btnStyle}`}
                >
                  <span>{opt.label}</span>
                  {showImmediateFeedback && isAnswered && opt.value === question.answer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  )}
                  {showImmediateFeedback && isAnswered && selected && opt.value !== question.answer && (
                    <XCircle className="w-5 h-5 text-rose-400" />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            {question.options.map((optionText, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const selected = userAnswer === idx;
              let btnStyle =
                'border-slate-700 bg-slate-800/60 hover:bg-slate-800 text-slate-200';

              if (showImmediateFeedback && isAnswered) {
                if (idx === question.answer) {
                  btnStyle = 'border-emerald-500 bg-emerald-500/20 text-emerald-200 font-medium';
                } else if (selected && idx !== question.answer) {
                  btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-200';
                }
              } else if (selected) {
                btnStyle = 'border-blue-500 bg-blue-600/20 text-blue-200 font-medium';
              }

              return (
                <button
                  key={idx}
                  onClick={() => onSelectAnswer(question.id, idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${btnStyle}`}
                >
                  <span className="w-7 h-7 rounded-lg bg-slate-950/70 border border-slate-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {letter}
                  </span>
                  <span className="flex-1 text-sm md:text-base">{optionText}</span>
                  {showImmediateFeedback && isAnswered && idx === question.answer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {showImmediateFeedback && isAnswered && selected && idx !== question.answer && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {showImmediateFeedback && isAnswered && (
          <div
            className={`p-4 rounded-xl border text-sm leading-relaxed ${
              isCorrect
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="font-bold mb-1 flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Resposta Correta!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Resposta Incorreta</span>
                </>
              )}
            </div>
            <p className="text-slate-300">{question.explanation}</p>
          </div>
        )}
      </div>
    );
  };

  if (mode === 'home') {
    const hasOngoingExam = examQuestions.length > 0 && !examFinished && Object.keys(examAnswers).length > 0;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-3xl w-full space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30">
              CFO PMPR • Direito Aplicado à Atividade Policial
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              Banco de Questões & Simulado
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
              200 questões comentadas (100 Verdadeiro/Falso e 100 Múltipla Escolha) abrangendo Direito Penal, Processo Penal, Constitucional, Administrativo e Civil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white">Modo Estudo</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Acesse todas as 200 questões do banco. Filtre por Verdadeiro/Falso ou Múltipla Escolha, escolha por tema, navegue pelos números ou visualize tudo em lista com gabarito comentado na hora.
                </p>

                {studyStats.totalAnswered > 0 && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                    <span>Progresso salvo:</span>
                    <span className="font-bold text-blue-400">
                      {studyStats.totalAnswered}/200 respondidas ({studyStats.percentage}% acertos)
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={() => setMode('study')}
                className="mt-6 w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <span>{studyStats.totalAnswered > 0 ? 'Continuar Estudando' : 'Iniciar Modo Estudo'}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all shadow-xl">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white">Modo Prova</h2>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Sorteia aleatoriamente 30 questões inéditas do banco completo toda vez que você inicia uma nova prova. O resultado e o gabarito comentado são exibidos ao finalizar.
                </p>

                {hasOngoingExam && (
                  <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> Prova em andamento:
                    </span>
                    <span className="font-bold">
                      {Object.keys(examAnswers).length}/30 marcadas
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  onClick={startNewExam}
                  className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Gerar Nova Prova (30 Questões)</span>
                  <ChevronRight className="w-5 h-5" />
                </button>

                {hasOngoingExam && (
                  <button
                    onClick={() => setMode('exam')}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-sm font-medium transition-colors"
                  >
                    Retomar Prova Anterior
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'study') {
    const currentQuestion = filteredStudyQuestions[studyCurrentIndex];

    const handleSelectStudyAnswer = (questionId, value) => {
      setStudyAnswers((prev) => ({
        ...prev,
        [questionId]: value
      }));
    };

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
        <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMode('home')}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                title="Voltar ao Início"
              >
                <Home className="w-5 h-5" />
              </button>
              <div>
                <h1 className="font-bold text-white text-base md:text-lg">Modo Estudo</h1>
                <p className="text-xs text-slate-400">
                  {studyStats.totalAnswered}/200 respondidas • {studyStats.correct} acertos ({studyStats.percentage}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setStudyViewMode(studyViewMode === 'sequence' ? 'list' : 'sequence')}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-blue-300 border border-slate-700 flex items-center gap-1.5"
              >
                {studyViewMode === 'sequence' ? (
                  <>
                    <List className="w-4 h-4" />
                    <span>Ver Todas em Lista</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-4 h-4" />
                    <span>Responder em Sequência</span>
                  </>
                )}
              </button>

              <button
                onClick={resetStudyProgress}
                className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors"
                title="Zerar progresso salvo"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Modalidade
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'all', label: 'Todas (200)' },
                    { id: 'vf', label: 'Verdadeiro ou Falso (100)' },
                    { id: 'mc', label: 'Múltipla Escolha (100)' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setStudyTypeFilter(tab.id);
                        setStudyCurrentIndex(0);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        studyTypeFilter === tab.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Tema / Disciplina
                </label>
                <select
                  value={studyThemeFilter}
                  onChange={(e) => {
                    setStudyThemeFilter(e.target.value);
                    setStudyCurrentIndex(0);
                  }}
                  className="w-full md:w-64 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
                >
                  {THEMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {studyViewMode === 'sequence' && filteredStudyQuestions.length > 0 && (
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">
                    Navegação rápida ({filteredStudyQuestions.length} questões filtradas):
                  </span>
                  <span className="text-xs font-semibold text-blue-400">
                    Questão {studyCurrentIndex + 1} de {filteredStudyQuestions.length}
                  </span>
                </div>
                <div className="max-h-28 overflow-y-auto flex flex-wrap gap-1.5 pr-1">
                  {filteredStudyQuestions.map((q, idx) => {
                    const ans = studyAnswers[q.id];
                    const isCurrent = idx === studyCurrentIndex;
                    let pillClass = 'bg-slate-800 text-slate-400 border-slate-700';

                    if (ans !== undefined) {
                      pillClass =
                        ans === q.answer
                          ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
                          : 'bg-rose-600/30 text-rose-300 border-rose-500/50';
                    }
                    if (isCurrent) {
                      pillClass += ' ring-2 ring-blue-400 font-bold text-white';
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => setStudyCurrentIndex(idx)}
                        className={`w-8 h-8 rounded-md text-xs border transition-all ${pillClass}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {filteredStudyQuestions.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              Nenhuma questão encontrada para os filtros selecionados.
            </div>
          ) : studyViewMode === 'sequence' ? (
            <div className="space-y-4">
              {renderQuestionCard(
                currentQuestion,
                studyAnswers[currentQuestion.id],
                handleSelectStudyAnswer,
                true,
                studyCurrentIndex + 1
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStudyCurrentIndex((prev) => Math.max(0, prev - 1))}
                  disabled={studyCurrentIndex === 0}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Anterior</span>
                </button>

                <button
                  onClick={() =>
                    setStudyCurrentIndex((prev) =>
                      Math.min(filteredStudyQuestions.length - 1, prev + 1)
                    )
                  }
                  disabled={studyCurrentIndex === filteredStudyQuestions.length - 1}
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
                >
                  <span>Próxima</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredStudyQuestions.map((q, idx) =>
                renderQuestionCard(q, studyAnswers[q.id], handleSelectStudyAnswer, true, idx + 1)
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  const handleSelectExamAnswer = (questionId, value) => {
    if (examFinished) return;
    setExamAnswers((prev) => ({
      ...prev,
      [questionId]: value
    }));
  };

  const examScore = useMemo(() => {
    let correct = 0;
    examQuestions.forEach((q) => {
      if (examAnswers[q.id] === q.answer) correct++;
    });
    return {
      correct,
      total: examQuestions.length,
      grade: examQuestions.length > 0 ? ((correct / examQuestions.length) * 10).toFixed(2) : '0.00'
    };
  }, [examQuestions, examAnswers]);

  const currentExamQuestion = examQuestions[examCurrentIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16">
      <header className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMode('home')}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
              title="Voltar ao Início"
            >
              <Home className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-bold text-amber-400 text-base md:text-lg">
                Modo Prova • 30 Questões Aleatórias
              </h1>
              <p className="text-xs text-slate-400">
                {Object.keys(examAnswers).length} de {examQuestions.length} respondidas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!examFinished ? (
              <button
                onClick={() => {
                  const unanswered = examQuestions.length - Object.keys(examAnswers).length;
                  const msg =
                    unanswered > 0
                      ? `Ainda faltam ${unanswered} questões em branco. Deseja finalizar a prova assim mesmo?`
                      : 'Deseja finalizar a prova e conferir sua nota?';
                  if (window.confirm(msg)) {
                    setExamFinished(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-bold transition-colors"
              >
                Finalizar Prova
              </button>
            ) : (
              <button
                onClick={startNewExam}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs md:text-sm font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Nova Prova Aleatória</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
        {examFinished && (
          <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 text-center space-y-3 shadow-xl">
            <div className="w-14 h-14 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Resultado da Avaliação</h2>
            <div className="flex flex-wrap justify-center gap-6 pt-2">
              <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400 uppercase">Acertos</div>
                <div className="text-2xl font-bold text-emerald-400">
                  {examScore.correct} / {examScore.total}
                </div>
              </div>
              <div className="px-5 py-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400 uppercase">Nota Final (0 a 10)</div>
                <div className="text-2xl font-bold text-amber-400">{examScore.grade}</div>
              </div>
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Confira abaixo a revisão completa com o gabarito comentado de todas as 30 questões sorteadas.
            </p>
          </div>
        )}

        {!examFinished && currentExamQuestion ? (
          <>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="flex flex-wrap gap-1.5">
                {examQuestions.map((q, idx) => {
                  const answered = examAnswers[q.id] !== undefined;
                  const isCurrent = idx === examCurrentIndex;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setExamCurrentIndex(idx)}
                      className={`w-8 h-8 rounded-md text-xs font-semibold border transition-all ${
                        answered
                          ? 'bg-blue-600/30 text-blue-200 border-blue-500/50'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      } ${isCurrent ? 'ring-2 ring-amber-400 text-white' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {renderQuestionCard(
              currentExamQuestion,
              examAnswers[currentExamQuestion.id],
              handleSelectExamAnswer,
              false,
              examCurrentIndex + 1
            )}

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setExamCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={examCurrentIndex === 0}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm font-semibold flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                onClick={() =>
                  setExamCurrentIndex((prev) => Math.min(examQuestions.length - 1, prev + 1))
                }
                disabled={examCurrentIndex === examQuestions.length - 1}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-sm font-bold flex items-center gap-2"
              >
                <span>Próxima</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-6">
            {examQuestions.map((q, idx) =>
              renderQuestionCard(q, examAnswers[q.id], () => {}, true, idx + 1)
            )}
          </div>
        )}
      </main>
    </div>
  );
}
