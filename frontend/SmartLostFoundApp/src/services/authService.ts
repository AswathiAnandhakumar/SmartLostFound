const BASE_URL = 'http://127.0.0.1:8080/api/auth';

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  department: string;
  semester: string;
  college: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  token: string;
  user: AuthUser;
}

// Login API
export const loginUser = async (
  data: LoginData,
): Promise<AuthResponse> => {

  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || result.message || 'Login failed');
  }

  return result;
};

// Registration API
export const registerUser = async (
  data: RegisterData,
): Promise<AuthResponse> => {

  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail || result.message || 'Registration failed');
  }

  return result;
};