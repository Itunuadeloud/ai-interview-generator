'use client';

import { useState } from 'react';

export default function Home() {
  const [jobTitle, setJobTitle] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [warning, setWarning] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setWarning('');
    setQuestions([]);

    if (!jobTitle.trim()) {
      setError('Please enter a job title');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle: jobTitle.trim() }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch questions');
      }

      const data = await response.json();
      setQuestions(data.questions || []);
      setWarning(data.warning || '');
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Interview Question Generator
          </h1>
          <p className="text-lg text-gray-600">
            Get 3 thoughtful interview questions for any job role
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="mb-4">
            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Job Title
            </label>
            <input
              type="text"
              id="jobTitle"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g., Customer Success Manager"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            {loading ? 'Generating Questions...' : 'Generate Questions'}
          </button>
        </form>

        {/* Loading State */}
        {loading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-3"></div>
            </div>
            <p className="text-gray-700 font-medium">Generating interview questions...</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 mb-6">
            <p className="font-medium">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Warning Message */}
        {warning && !error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-900 mb-6">
            <p className="font-medium">Notice</p>
            <p>{warning}</p>
          </div>
        )}

        {/* Questions Display */}
        {questions.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Interview Questions for {jobTitle}
            </h2>
            {questions.map((item, index) => {
              const questionText = typeof item === 'string' ? item : item.question || item.text || '';
              const focusText = item?.focus;

              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-600">
                  <div className="flex items-start">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold mr-4 flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-gray-900 font-semibold text-lg mb-2">
                        {questionText}
                      </p>
                      {focusText && (
                        <p className="text-gray-600 text-sm">
                          <span className="font-medium text-gray-700">Focus:</span> {focusText}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && questions.length === 0 && !error && (
          <div className="bg-gray-50 rounded-lg p-8 text-center text-gray-600">
            <p className="text-lg">Enter a job title above to generate interview questions</p>
          </div>
        )}
      </div>
    </div>
  );
}
