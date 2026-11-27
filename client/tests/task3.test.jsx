import { describe, it, expect, beforeEach, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import apiClient from "../src/api/apiClient.js";
import { getToken, setToken } from "../src/api/tokenStore.js";
import CreateEventForm from "../src/components/CreateEventForm.jsx";

function fakeAdapter(handler) {
  return (config) =>
    new Promise((resolve, reject) => {
      const res = handler(config);
      const full = { data: res.data, status: res.status, statusText: "", headers: {}, config };
      if (res.status >= 200 && res.status < 300) resolve(full);
      else {
        const err = new Error("Request failed " + res.status);
        err.config = config;
        err.response = full;
        reject(err);
      }
    });
}

describe("Task 3a: response interceptor", () => {
  beforeEach(() => setToken("old"));

  it("refreshes once on a 401 and retries the original request", async () => {
    const calls = [];
    apiClient.defaults.adapter = fakeAdapter((c) => {
      calls.push(`${c.method} ${c.url} ${c.headers.Authorization || ""}`.trim());
      if (c.url === "/auth/refresh") return { status: 200, data: { accessToken: "new" } };
      if (c.headers.Authorization === "Bearer new") return { status: 200, data: { ok: true } };
      return { status: 401, data: {} };
    });
    const res = await apiClient.get("/events");
    expect(res.data).toEqual({ ok: true });
    expect(getToken()).toBe("new");
    expect(calls.filter((c) => c.includes("/auth/refresh")).length).toBe(1);
    expect(calls.filter((c) => c.startsWith("get /events")).length).toBe(2);
  });

  it("does not loop when the refresh call itself returns 401", async () => {
    let refreshCalls = 0;
    apiClient.defaults.adapter = fakeAdapter((c) => {
      if (c.url === "/auth/refresh") refreshCalls += 1;
      return { status: 401, data: {} };
    });
    await expect(apiClient.get("/events")).rejects.toBeTruthy();
    expect(refreshCalls).toBeLessThanOrEqual(1);
  });

  it("passes a non-401 error straight through", async () => {
    let calls = 0;
    apiClient.defaults.adapter = fakeAdapter(() => {
      calls += 1;
      return { status: 500, data: {} };
    });
    await expect(apiClient.get("/events")).rejects.toBeTruthy();
    expect(calls).toBe(1);
  });
});

describe("Task 3b: create event form", () => {
  it("sends the new event and refetches the events list", async () => {
    const seen = [];
    apiClient.defaults.adapter = fakeAdapter((c) => {
      seen.push(`${c.method} ${c.url}`);
      if (c.method === "post") return { status: 201, data: { id: 9 } };
      return { status: 200, data: { data: [] } };
    });
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = vi.spyOn(client, "invalidateQueries");
    render(
      <QueryClientProvider client={client}>
        <CreateEventForm />
      </QueryClientProvider>
    );
    fireEvent.change(screen.getByPlaceholderText("Title"), { target: { value: "Quiz Night" } });
    fireEvent.change(screen.getByPlaceholderText("Capacity"), { target: { value: "10" } });
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(seen).toContain("post /events"));
    await waitFor(() => expect(spy).toHaveBeenCalled());
    expect(spy.mock.calls[0][0]).toEqual({ queryKey: ["events"] });
  });

  it("shows an error message when the request fails", async () => {
    apiClient.defaults.adapter = fakeAdapter(() => ({ status: 400, data: {} }));
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <CreateEventForm />
      </QueryClientProvider>
    );
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("alert")).toBeTruthy());
  });
});
