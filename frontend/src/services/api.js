
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL?.trim() || "").replace(/\/$/, "");
const API_PREFIX = `${API_BASE_URL}/api`;

async function parseResponse(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    return { success: false, message: data?.message || `Request failed (${response.status})` };
  }
  return { success: data?.success ?? true, message: data?.message || "Success" };
}

export async function submitContact({ name, email, phone, company, serviceInterested, message }) {
  try {
    const response = await fetch(`${API_PREFIX}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, company, serviceInterested, message }),
    });
    return await parseResponse(response);
  } catch {
    return { success: false, message: "Network error. Please check your connection." };
  }
}

export async function subscribeNewsletter(email) {
  try {
    const response = await fetch(`${API_PREFIX}/newsletter/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    return await parseResponse(response);
  } catch {
    return { success: false, message: "Network error. Please check your connection." };
  }
}

export async function submitCareerApplication(formData) {
  try {
    const response = await fetch(`${API_PREFIX}/career/apply`, {
      method: "POST",
      body: formData,
    });
    return await parseResponse(response);
  } catch {
    return { success: false, message: "Network error. Please check your connection." };
  }
}
