const BASE_URL = 'http://10.0.2.2:8080/api/admin/students';

export interface AdminStudent {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  semester: string;
  createdAt: string;
}

// Common API request function
const adminRequest = async (
  endpoint: string,
  token: string,
) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

// Get all colleges
export const getColleges = (token: string): Promise<string[]> => {
  return adminRequest('/colleges', token);
};

// Get departments inside a college
export const getDepartments = (
  token: string,
  college: string,
): Promise<string[]> => {
  return adminRequest(
    `/departments?college=${encodeURIComponent(college)}`,
    token,
  );
};

// Get semesters inside a department
export const getSemesters = (
  token: string,
  college: string,
  department: string,
): Promise<string[]> => {
  return adminRequest(
    `/semesters?college=${encodeURIComponent(college)}&department=${encodeURIComponent(department)}`,
    token,
  );
};

// Get students inside a semester
export const getStudents = (
  token: string,
  college: string,
  department: string,
  semester: string,
): Promise<AdminStudent[]> => {
  return adminRequest(
    `?college=${encodeURIComponent(college)}&department=${encodeURIComponent(department)}&semester=${encodeURIComponent(semester)}`,
    token,
  );
};