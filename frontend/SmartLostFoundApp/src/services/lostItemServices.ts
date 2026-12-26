
const BASE_URL = 'http://10.0.2.2:8080/api/student/lost-items';

export interface LostItemData {
  itemName: string;
  description: string;
  location: string;
}

export const submitLostItem = async (
  data: LostItemData,
  token: string,
) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      typeof result === 'string'
        ? result
        : result.message || 'Failed to submit lost item.',
    );
  }

  return result;
};
export interface Report extends LostItemData {
  id: string;
  status: string;
  createdAt: string;
  imageUrl: string | null;
}

export const getMyReports = async (token: string): Promise<Report[]> => {
  const response = await fetch(`${BASE_URL}/my-reports`, {
    headers: {Authorization: `Bearer ${token}`},
  });

  if (!response.ok) {
    throw new Error('Could not load your reports. Please log in again.');
  }

  return response.json();
};

export const updateReport = async (
  id: string,
  data: LostItemData,
  token: string,
): Promise<Report> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error((await response.text()) || 'Could not save changes.');
  }

  return response.json();
};
export const deleteReport = async (id: string, token: string) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: {Authorization: `Bearer ${token}`},
  });

  if (!response.ok) {
    throw new Error('Could not remove the report.');
  }
};