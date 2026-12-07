export const apiFetch = async (url: string) => {
  try {
    const response = await fetch(
      `http://localhost:3000/api${url}`
    );

    // fetch does not throw automatically for HTTP errors
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("API Error:", error);

    throw error;

  } finally {
    console.log("API request completed");
  }
};