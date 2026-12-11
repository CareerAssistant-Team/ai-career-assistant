
import api from "./api";

const authService = {
  register: async (userData) => {
    const response = await api.post(
      "/api/auth/register",
      userData
    );

    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post(
      "/api/auth/login",
      credentials
    );

    return response.data;
  },

  verifyEmail: async (token) => {
    const response = await api.get(
      "/api/auth/verify",
      {
        params: { token },
      }
    );

    return response.data;
  },

  // Starts the Google OAuth flow in the browser.
  googleLogin: () => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL;

    window.location.assign(
      `${baseUrl}/oauth2/authorization/google`
    );
  },

  // Exchanges the one-time Google authorization code for a JWT.
  exchangeGoogleCode: async (code) => {
    const response = await api.post(
      "/api/auth/oauth/exchange",
      { code }
    );

    return response.data;
  },
};

export default authService;
