import apiClient from './apiClient';

export type ChatMessage = {
   role: 'user' | 'model';
   parts: { text: string }[];
};

// A estrutura da mensagem que o core-service espera.
export interface UniversalMessage {
   channel: 'webchat'; // O canal agora é 'webchat'
   clientId: string;
   sessionId: string;
   text: string;
}

/**
 * Envia uma mensagem no formato universal para o core-service.
 * @param message - O objeto de mensagem universal.
 * @returns Uma promessa que resolve para um objeto com a réplica da IA.
 */
export const sendMessageToCore = async (
   message: UniversalMessage,
): Promise<{ reply: string }> => {
   // A única chamada de API que o frontend fará para conversar.
   const response = await apiClient.post('/api/v1/message', message);
   return response.data;
};

/**
 * Busca o histórico de mensagens de uma sessão de chat existente através do core-service.
 * @param sessionId - O ID da sessão a ser recuperada.
 * @returns Uma promessa que resolve para um array de mensagens do histórico.
 */
export const getChatHistory = async (
   sessionId: string,
): Promise<ChatMessage[]> => {
   // Chama o novo endpoint no core-service
   const response = await apiClient.get(`/api/v1/history/${sessionId}`);
   return response.data;
};
