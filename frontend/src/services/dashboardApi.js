import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  timeout: 8000,
  headers: { "Content-Type": "application/json" }
});

// Proposed API contract. Coordinate these paths and response fields with
// the Spring Boot teammate before connecting the real backend.
export async function getDashboardSummary() {
  const { data } = await api.get("/api/dashboard/summary");
  return data;
}

export async function getDashboardActivities() {
  const { data } = await api.get("/api/dashboard/activities");
  return Array.isArray(data) ? data : (data.activities || []);
}

export async function getDashboardRecommendations() {
  const { data } = await api.get("/api/dashboard/recommendations");
  return Array.isArray(data) ? data : (data.recommendations || []);
}

export async function getSkillGap() {
  const { data } = await api.get("/api/dashboard/skill-gap");
  return Array.isArray(data) ? data : (data.skills || []);
}

export default api;
