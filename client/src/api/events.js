import apiClient from "./apiClient.js";

// Provided. This is the function to use as the mutationFn.
export function createEvent(event) {
  return apiClient.post("/events", event).then((res) => res.data);
}
