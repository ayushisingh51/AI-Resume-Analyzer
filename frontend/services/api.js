const API_URL = "http://localhost:5000/api";

export const uploadResume = async (formData) => {

  const response = await fetch(`${API_URL}/resume/upload`, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  return data;
};