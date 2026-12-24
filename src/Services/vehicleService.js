
const API_URL = import.meta.env.VITE_API_URL;

export async function createVehicle(data) {
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  const response = await fetch(`${API_URL}/vehicles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("ثبت خودرو با خطا مواجه شد");
  }

  return response.json();
}
