import { test, expect } from '../../src/fixtures/test';
import { newBooking } from '../../src/utils/dataFactory';

test.describe('Booking API', () => {
  test('creates a booking and returns the same data @smoke', async ({ bookingClient }) => {
    const booking = newBooking();
    const res = await bookingClient.create(booking);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(typeof body.bookingid).toBe('number');
    expect(body.booking).toEqual(booking);
  });

  test('reads, updates and deletes a booking', async ({ bookingClient }) => {
    const booking = newBooking();
    const id: number = (await (await bookingClient.create(booking)).json()).bookingid;

    const read = await bookingClient.get(id);
    expect(read.status()).toBe(200);
    expect((await read.json()).firstname).toBe(booking.firstname);

    const updated = await bookingClient.update(id, { ...booking, totalprice: 5200 });
    expect(updated.status()).toBe(200);
    expect((await updated.json()).totalprice).toBe(5200);

    expect((await bookingClient.delete(id)).status()).toBe(201);
    expect((await bookingClient.get(id)).status()).toBe(404);
  });

  test('rejects an update without a token', async ({ request, bookingClient }) => {
    const id: number = (await (await bookingClient.create(newBooking())).json()).bookingid;
    const res = await request.put(`/booking/${id}`, { data: newBooking() });
    expect(res.status()).toBe(403);
  });
});
