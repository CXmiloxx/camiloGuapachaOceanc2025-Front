import { useEffect, useState } from 'react';
import useApi from '../hooks/useApi';
import { FaRobot, FaPaperPlane } from 'react-icons/fa';
import ChangeTheme from './ChangeTheme';
import Chat from './Chat';

export default function Questions() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<
    { type: 'question' | 'answer'; text: string }[]
  >([]);
  const { data, loading, error, askQuestion } = useApi();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { type: 'question', text: input }]);
    await askQuestion(input);
    setInput('');
  };

  useEffect(() => {
    if (data?.answer) {
      setMessages((prev) => [...prev, { type: 'answer', text: data.answer }]);
    }
  }, [data?.answer]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-100 dark:bg-gray-900 transition-colors px-2 sm:px-4">
      <div className="w-full max-w-xl sm:max-w-2xl md:max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl flex flex-col h-[95vh] sm:h-[90vh] border border-blue-200 dark:border-gray-700
        sm:my-8 my-2
        ">
        <ChangeTheme />
        <div className="flex flex-col items-center justify-center py-4 sm:py-6 border-b border-blue-200 dark:border-gray-700 bg-blue-50 dark:bg-gray-800 rounded-t-2xl px-2 sm:px-0">
          <FaRobot className="text-blue-400 dark:text-gray-300 text-3xl sm:text-4xl mb-2" />
          <h2 className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-gray-100 tracking-tight text-center">
            MarsClima IA
          </h2>
          <p className="text-xs sm:text-sm text-blue-500 dark:text-gray-300 mt-1 text-center">
            Tu agente de inteligencia artificial para preguntas sobre el clima
            de Marte.
          </p>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Chat error={error} loading={loading} messages={messages} />
        </div>
        <form
          onSubmit={handleSend}
          className="flex flex-col sm:flex-row items-stretch sm:items-center border-t border-blue-200 dark:border-gray-700 bg-blue-50 dark:bg-gray-800 rounded-b-2xl p-2 sm:p-4 gap-2 sm:gap-3"
        >
          <input
            type="text"
            className="flex-1 px-3 sm:px-4 py-2 rounded-lg border border-blue-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-gray-500 text-blue-900 dark:text-gray-100 bg-white dark:bg-gray-900 placeholder-blue-400 dark:placeholder-gray-500 transition-colors text-sm sm:text-base"
            placeholder="¿Qué quieres saber sobre el clima de Marte?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            autoFocus
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100 transition disabled:opacity-50 shadow text-sm sm:text-base"
            disabled={loading || !input.trim()}
            aria-label="Enviar pregunta"
          >
            <FaPaperPlane className="text-base sm:text-lg" />
            <span className="hidden xs:inline sm:inline">Preguntar</span>
          </button>
        </form>
      </div>
    </div>
  );
}
