const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed: ${response.status}`;
    try {
      const data = await response.json();
      if (data?.message) {
        message = data.message;
      }
    } catch {
      // Keep fallback message
    }
    throw new Error(message);
  }

  return response.json();
}

export async function createFarmer(payload) {
  return request("/farmers", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getRecommendations(farmerId) {
  return request(`/farmers/${farmerId}/recommendations`);
}

export async function getCallPlan(farmerId) {
  return request(`/farmers/${farmerId}/call-plan`);
}
