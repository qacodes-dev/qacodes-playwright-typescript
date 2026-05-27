// Sauce Demo doesn't expose a public API; this file demonstrates the pattern.
// In a real project, point the request context at your backend and use these
// helpers for state setup that bypasses the UI.

import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(path: string): Promise<APIResponse> {
    const response = await this.request.get(path);
    return response;
  }

  async post(path: string, data: Record<string, unknown>): Promise<APIResponse> {
    const response = await this.request.post(path, { data });
    return response;
  }
}
