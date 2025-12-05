'use client';

import { useState } from 'react';
import { AnalyzeResumeResponse, TARGET_ROLES, Language, InputMethod } from '@/types';
import { OptimizedCV, OptimizeCVResult } from '@/types/cv-optimizer';
import { translations } from '@/lib/translations';
import PDFUpload from '@/components/PDFUpload';
import OptimizedCVView from '@/components/OptimizedCVView';
import CVEditor from '@/components/cv-editor/CVEditor';

export default function Home() {
  const [language, setLanguage] = useState<Language>('tr');
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResumeResponse | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [inputMethod, setInputMethod] = useState<InputMethod>('text');

  // T018: Optimization state
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedCV, setOptimizedCV] = useState<OptimizedCV | null>(null);
  const [optimizeError, setOptimizeError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // CV Editor state
  const [showEditor, setShowEditor] = useState(false);

  const t = translations[language];

  const handleAnalyze = async () => {
    if (!resumeText.trim()) {
      setError(t.errorEmpty);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          targetRole: targetRole || undefined,
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze resume');
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTextExtracted = (text: string) => {
    setResumeText(text);
    setError(null);
  };

  // T017: Handle CV optimization
  const handleOptimize = async () => {
    if (!resumeText.trim()) {
      setOptimizeError(t.errorEmpty);
      return;
    }

    setIsOptimizing(true);
    setOptimizeError(null);
    setOptimizedCV(null);

    try {
      const response = await fetch('/api/optimize-cv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resumeText,
          targetRole: targetRole || undefined,
          language,
        }),
      });

      const data: OptimizeCVResult = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to optimize CV');
      }

      setOptimizedCV(data.data);
      setShowEditor(true); // Open editor after optimization
    } catch (err) {
      setOptimizeError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsOptimizing(false);
    }
  };

  // Handle PDF download (placeholder - will be implemented in US2)
  const handleDownloadPdf = async () => {
    if (!optimizedCV) return;

    setIsDownloading(true);
    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cv: optimizedCV }),
      });

      if (!response.ok) {
        throw new Error(t.downloadError);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `optimized-cv-${optimizedCV.contact.fullName.replace(/\s+/g, '-').toLowerCase()}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      setOptimizeError(err instanceof Error ? err.message : t.downloadError);
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePDFError = (errorMessage: string) => {
    setError(errorMessage);
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    if (score >= 30) return 'text-orange-500';
    return 'text-red-500';
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'bg-green-600';
    if (score >= 70) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    if (score >= 30) return 'bg-orange-500';
    return 'bg-red-500';
  };

  // Show CV Editor in full screen mode
  if (showEditor && optimizedCV) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <CVEditor
          optimizedCV={optimizedCV}
          language={language}
          onBack={() => setShowEditor(false)}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Language Selector */}
        <div className="flex justify-end mb-4">
          <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
            <button
              onClick={() => setLanguage('tr')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                language === 'tr'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              TR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                language === 'en'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {t.title}
          </h1>
          <p className="text-slate-400">
            {t.subtitle}
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Pane - Input */}
          <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t.yourResume}
            </h2>

            <div className="mb-4">
              <label className="block text-slate-300 text-sm font-medium mb-2">
                {t.targetRole}
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">{t.selectRole}</option>
                {TARGET_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {t.roles[role]}
                  </option>
                ))}
              </select>
            </div>

            {/* Input Method Tabs */}
            <div className="mb-4">
              <div className="flex rounded-lg bg-slate-700 p-1">
                <button
                  onClick={() => setInputMethod('text')}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'text'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.inputMethodText}
                </button>
                <button
                  onClick={() => setInputMethod('pdf')}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'pdf'
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.inputMethodPdf}
                </button>
              </div>
            </div>

            {/* Conditional Input Area */}
            <div className="mb-4">
              {inputMethod === 'text' ? (
                <>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    {t.resumeText}
                  </label>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder={t.resumePlaceholder}
                    className="w-full h-80 bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-500"
                  />
                </>
              ) : (
                <PDFUpload
                  language={language}
                  onTextExtracted={handleTextExtracted}
                  onError={handlePDFError}
                />
              )}
            </div>

            {/* Show extracted text preview when PDF is used */}
            {inputMethod === 'pdf' && resumeText && (
              <div className="mb-4">
                <label className="block text-slate-300 text-sm font-medium mb-2">
                  {t.pdfExtracted} - {t.resumeText}
                </label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full h-40 bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-lg text-red-300">
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={isLoading || !resumeText.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {t.analyzing}
                </>
              ) : (
                t.analyzeButton
              )}
            </button>
          </div>

          {/* Right Pane - Results */}
          <div className="bg-slate-800 rounded-xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold text-white mb-4">
              {t.results}
            </h2>

            {!result ? (
              <div className="flex items-center justify-center h-96 text-slate-500">
                <p>{t.resultsPlaceholder}</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* ATS Score */}
                <div className="bg-slate-700 rounded-lg p-6 text-center">
                  <h3 className="text-slate-400 text-sm font-medium mb-2">
                    {t.atsScore}
                  </h3>
                  <div className={`text-6xl font-bold ${getScoreColor(result.ats_score)}`}>
                    {result.ats_score}
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3 mt-4">
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(result.ats_score)}`}
                      style={{ width: `${result.ats_score}%` }}
                    />
                  </div>
                </div>

                {/* Strengths */}
                <div>
                  <h3 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {t.strengths}
                  </h3>
                  <ul className="space-y-2">
                    {result.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-300">
                        <span className="text-green-500 mt-1">•</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gaps */}
                <div>
                  <h3 className="text-orange-400 font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {t.gaps}
                  </h3>
                  <ul className="space-y-2">
                    {result.gaps.map((gap, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-300">
                        <span className="text-orange-500 mt-1">•</span>
                        {gap}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggested Bullets */}
                <div>
                  <h3 className="text-blue-400 font-semibold mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                    </svg>
                    {t.suggestedBullets}
                  </h3>
                  <ul className="space-y-3">
                    {result.suggested_bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="bg-slate-700 rounded-lg p-3 text-slate-300 flex items-start justify-between gap-2 group"
                      >
                        <span>{bullet}</span>
                        <button
                          onClick={() => copyToClipboard(bullet, index)}
                          className="text-slate-500 hover:text-blue-400 transition-colors flex-shrink-0"
                          title={t.copyToClipboard}
                        >
                          {copiedIndex === index ? (
                            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* T017: Optimize CV Button */}
                <div className="pt-4 border-t border-slate-700">
                  {optimizeError && (
                    <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded-lg text-red-300">
                      {optimizeError}
                    </div>
                  )}
                  <button
                    onClick={handleOptimize}
                    disabled={isOptimizing}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isOptimizing ? (
                      <>
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {t.optimizing}
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                        {t.optimizeButton}
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* T019: Optimized CV View */}
            {optimizedCV && (
              <div className="mt-8 pt-8 border-t border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <h2 className="text-xl font-semibold text-white">
                      {t.optimized}
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowEditor(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    {language === 'tr' ? 'Şablonları Düzenle' : 'Edit Templates'}
                  </button>
                </div>

                {/* Score Comparison */}
                <div className="bg-slate-700 rounded-lg p-4 mb-6 flex items-center justify-around">
                  <div className="text-center">
                    <p className="text-slate-400 text-sm">{t.originalScore}</p>
                    <p className={`text-3xl font-bold ${getScoreColor(optimizedCV.originalAtsScore)}`}>
                      {optimizedCV.originalAtsScore}
                    </p>
                  </div>
                  <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                  <div className="text-center">
                    <p className="text-slate-400 text-sm">{t.optimizedScore}</p>
                    <p className={`text-3xl font-bold ${getScoreColor(optimizedCV.optimizedAtsScore)}`}>
                      {optimizedCV.optimizedAtsScore}
                    </p>
                  </div>
                </div>

                {/* Improvements List */}
                {optimizedCV.improvements.length > 0 && (
                  <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 mb-6">
                    <h4 className="text-green-400 font-semibold mb-2">{t.improvements}</h4>
                    <ul className="space-y-1 text-sm text-slate-300">
                      {optimizedCV.improvements.map((improvement, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-green-400">+</span>
                          {improvement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Optimized CV Display */}
                <OptimizedCVView
                  cv={optimizedCV}
                  language={language}
                  onDownloadPdf={handleDownloadPdf}
                  isDownloading={isDownloading}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
