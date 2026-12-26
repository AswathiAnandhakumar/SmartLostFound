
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
