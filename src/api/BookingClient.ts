import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { type Booking } from '../utils/dataFactory';

export class BookingClient {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  async auth(username: string, password: string): Promise<string> {
    const res = await this.request.post('/auth', { data: { username, password } });
    if (!res.ok()) throw new Error(`Auth failed: ${res.status()}`);
    this.token = (await res.json()).token;
    return this.token!;
  }

  private authHeaders(): Record<string, string> {
    return this.token ? { Cookie: `token=${this.token}` } : {};
  }

  create(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  update(id: number, booking: Booking): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking, headers: this.authHeaders() });
  }

  delete(id: number): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, { headers: this.authHeaders() });
  }
}
