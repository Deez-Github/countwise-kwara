import React, { useState } from 'react';
import { LightBulbIcon, ChatBubbleLeftIcon, DocumentChartBarIcon } from '@heroicons/react/24/outline';

const FieldProofAIPage: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Array<{role: string; content: string; timestamp: Date}>>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sampleQuestions = [
    "What population information is available for Ilorin West?",
    "Compare available population information for Ilorin East and Ilorin South.",
    "Which wards have no population records?",
    "Generate a population report for Ilorin West.",
    "What information is missing from recent submissions?"
  ];

  const handleAskQuestion = async () => {
    if (!question.trim()) return;

    // Add user message
    const userMessage = {
      role: 'user',
      content: question,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage = {
        role: 'assistant',
        content: `This is a simulated response from FieldProof AI. In a real implementation, this would connect to the OpenRouter API and provide intelligent analysis of your population data. Your question: "${question}" would be processed against actual database records to provide accurate insights.`,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleSampleQuestion = (sample: string) => {
    setQuestion(sample);
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">FieldProof AI</h1>
            <p className="mt-1 text-sm text-gray-500">
      {/* AI Assistant Overview */}
      <div className="card mb-6">
        <div className="card-body">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-shrink-0">
              <LightBulbIcon className="h-12 w-12 text-yellow-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900">FieldProof AI Assistant</h3>
              <p className="mt-1 text-sm text-gray-600">
                Ask questions about population data, request analysis, or get help with data validation. 
                FieldProof AI uses advanced algorithms to analyze your data and provide actionable insights.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Questions */}
      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Quick Questions</h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sampleQuestions.map((sample, index) => (
              <button
                key={index}
                onClick={() => handleSampleQuestion(sample)}
                className="text-left p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors"
              >
                <div className="flex items-start">
                  <ChatBubbleLeftIcon className="h-4 w-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{sample}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
              AI-powered data analysis and validation assistant
            </p>
          </div>
        </div>
      </div>
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Ask FieldProof AI</h3>
        </div>
        <div className="card-body">
          {/* Messages */}
          <div className="h-96 overflow-y-auto mb-4 space-y-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <ChatBubbleLeftIcon className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>Start a conversation with FieldProof AI by asking a question below.</p>
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-3/4 rounded-lg px-4 py-2 ${
                      message.role === 'user'
                        ? 'bg-primary-100 border border-primary-200'
                        : 'bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center mb-1">
                      <span className="text-xs font-medium text-gray-600">
                        {message.role === 'user' ? 'You' : 'FieldProof AI'}
                      </span>
                      <span className="mx-2 text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-800">{message.content}</p>
                  </div>
                </div>
              ))
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-lg px-4 py-2 bg-gray-100 border border-gray-200">
                  <div className="flex items-center">
                    <div className="loading-spinner mr-2"></div>
                    <span className="text-sm text-gray-600">FieldProof AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="flex space-x-2">
            <input
              type="text"
              className="form-input flex-1"
              placeholder="Ask a question about population data, validation, or analysis..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
              disabled={isLoading}
            />
            <button
              className="btn btn-primary"
              onClick={handleAskQuestion}
              disabled={isLoading || !question.trim()}
            >
              Ask
            </button>
          </div>
        </div>
      </div>

      {/* AI Capabilities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="card">
          <div className="card-body text-center">
            <DocumentChartBarIcon className="h-8 w-8 text-blue-500 mx-auto mb-3" />
            <h4 className="font-medium text-gray-900 mb-2">Data Analysis</h4>
            <p className="text-sm text-gray-600">
              Analyze population trends, identify patterns, and compare data sources.
            </p>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <svg className="h-8 w-8 text-green-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <h4 className="font-medium text-gray-900 mb-2">Validation</h4>
            <p className="text-sm text-gray-600">
              Detect data quality issues, inconsistencies, and potential errors.
            </p>
          </div>
        </div>
        <div className="card">
          <div className="card-body text-center">
            <svg className="h-8 w-8 text-purple-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21A2 2 0 005.028 15h-2.288a2 2 0 00-2 2v2.191a2 2 0 002 2h18.856a2 2 0 002-2v-2.191a2 2 0 00-2-2z" />
            </svg>
            <h4 className="font-medium text-gray-900 mb-2">Reporting</h4>
            <p className="text-sm text-gray-600">
              Generate comprehensive reports and insights from population data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldProofAIPage;