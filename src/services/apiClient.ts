import axios from 'axios';

const apiClient = axios.create({
   baseURL: import.meta.env.VITE_API_URL,
   headers: {
      'Content-Type': 'application/json',
   },
});

// Interceptor de Requisição: Executa ANTES de cada requisição ser enviada.
apiClient.interceptors.request.use(
   (config) => {
      // Pega o token do localStorage
      const token = localStorage.getItem('authToken');

      if (token) {
         // Se o token existir, anexa o header de autorização
         config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
   },
   (error) => {
      return Promise.reject(error);
   },
);

// Interceptor de Resposta: Executa DEPOIS que uma resposta é recebida.
apiClient.interceptors.response.use(
   (response) => {
      // Qualquer status code dentro de 2xx
      return response;
   },
   (error) => {
      // lidar com erros globais, como o 401 (Não Autorizado)
      if (error.response && error.response.status === 401) {
         console.log(
            'Erro 401: Token inválido ou expirado. Redirecionando para o login...',
         );
         localStorage.removeItem('authToken');
         // window.location.href = '/login'; // Descomente quando tiver a rota de login
      }
      return Promise.reject(error);
   },
);

export default apiClient;
