import { FaRobot, FaSpinner, FaUserAstronaut } from "react-icons/fa";

interface MessagesInterface {
  messages: { type: 'question' | 'answer'; text: string }[];
  loading: boolean;
  error: string | null;
}

export default function Chat({ messages, loading, error }: MessagesInterface) {
  return (
    <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-2 sm:py-4 space-y-3 sm:space-y-4 bg-blue-50 dark:bg-gray-900 transition-colors">
      {messages.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-10 sm:mt-16">
          <FaRobot className="text-4xl sm:text-5xl text-blue-200 dark:text-gray-400 mb-3 sm:mb-4 animate-bounce" />
          <div className="text-center text-blue-500 dark:text-gray-200 text-sm sm:text-base font-medium">
            ¡Hola! Soy MarsClima IA.
            <br />
            Pregúntame sobre el clima, estaciones, tormentas de polvo o
            cualquier fenómeno meteorológico en Marte.
          </div>
        </div>
      )}
      {messages.map((msg, idx) => (
        <div
          key={idx}
          className={`flex items-end ${
            msg.type === 'question' ? 'justify-end' : 'justify-start'
          }`}
        >
          {msg.type === 'answer' && (
            <div className="flex-shrink-0 mr-1 sm:mr-2">
              <FaRobot className="text-blue-400 dark:text-gray-300 text-lg sm:text-xl" />
            </div>
          )}
          <div
            className={`
              px-3 sm:px-4 py-2 rounded-xl max-w-[90vw] xs:max-w-[85vw] sm:max-w-[75%] text-sm sm:text-base shadow
              ${
                msg.type === 'question'
                  ? 'bg-blue-200 text-blue-900 dark:bg-blue-600 dark:text-white border border-blue-100 dark:border-blue-700'
                  : 'bg-blue-500 text-white dark:bg-gray-700 dark:text-gray-100 border border-blue-300 dark:border-gray-600'
              }
              ${msg.type === 'question' ? 'rounded-br-md' : 'rounded-bl-md'}
              break-words
            `}
            style={{ wordBreak: 'break-word', overflowWrap: 'anywhere' }}
          >
            {msg.text}
          </div>
          {msg.type === 'question' && (
            <div className="flex-shrink-0 ml-1 sm:ml-2">
              <FaUserAstronaut className="text-blue-400 dark:text-gray-300 text-lg sm:text-xl" />
            </div>
          )}
        </div>
      ))}
      {loading && (
        <div className="flex items-center justify-start gap-2">
          <FaRobot className="text-blue-400 dark:text-gray-300 text-lg sm:text-xl animate-bounce" />
          <div className="px-3 sm:px-4 py-2 rounded-xl bg-blue-500 text-white text-sm sm:text-base shadow animate-pulse dark:bg-gray-700 dark:text-gray-100 border border-blue-300 dark:border-gray-600">
            <span className="flex items-center gap-2">
              <FaSpinner className="animate-spin" /> Analizando datos
              marcianos...
            </span>
          </div>
        </div>
      )}
      {error && (
        <div className="flex items-center justify-start gap-2">
          <FaRobot className="text-red-400 dark:text-red-300 text-lg sm:text-xl" />
          <div className="px-3 sm:px-4 py-2 rounded-xl bg-red-200 text-red-800 text-sm sm:text-base shadow dark:bg-red-900 dark:text-red-200 border border-red-300 dark:border-red-700">
            {error}
          </div>
        </div>
      )}
    </div>
  );
}
