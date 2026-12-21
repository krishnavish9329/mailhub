import api from "./axios";

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterStartPayload {
  username: string;
  email: string;
  mobile: string;
}

export interface CompleteProfilePayload {
  token: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
}

export interface User {
  id?: string;
  username?: string;
  email: string;
  mobile?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
}

export const authApi = {
  login: async (payload: LoginPayload) => {
    const { data } = await api.post("/auth/login", payload);
    return data;
  },

  registerStart: async (payload: RegisterStartPayload) => {
    const { data } = await api.post("/auth/register/start", payload);
    return data;
  },

  completeProfile: async (payload: CompleteProfilePayload) => {
    const { data } = await api.post("/auth/register/profile", payload);
    return data;
  },

  logout: async () => {
    const { data } = await api.post("/auth/logout");
    return data;
  },
};