import { useState } from "react";
import apiClient from "../helpers/apiClient";
import type { AxiosError } from "axios";

interface AskResponse {
  question: string;
  answer: string;
}

export default function useApi() {
  const [data, setData] = useState<AskResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const askQuestion = async (question: string) => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await apiClient.post<AskResponse>("/nasa/ask", {
        question,
      });

      if (!response?.data) {
        throw new Error("Respuesta vacía del servidor.");
      }

      setData(response.data);
      setSuccessMessage("✅ Respuesta recibida correctamente.");
    } catch (err) {
      const axiosError = err as AxiosError<{ error?: string }>;

      const message =
        axiosError.response?.data?.error ||
        axiosError.message ||
        "❌ Ocurrió un error inesperado.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, successMessage, askQuestion };
}
