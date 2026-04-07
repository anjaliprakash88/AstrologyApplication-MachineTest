const API_BASE_URL = ''; // Using Vite proxy, so empty base URL

export const horoscopeAPI = {
  async submitBirthDetails(birthDetails) {
    try {
      const response = await fetch(`/api/horoscope/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(birthDetails),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error submitting birth details:', error);
      throw error;
    }
  }
};
