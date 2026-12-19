import { faker } from '@faker-js/faker';

export type Customer = { firstName: string; lastName: string; postalCode: string };

export const newCustomer = (): Customer => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  postalCode: faker.location.zipCode('######'),
});

export type Booking = {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds: string;
};

export const newBooking = (overrides: Partial<Booking> = {}): Booking => ({
  firstname: faker.person.firstName(),
  lastname: faker.person.lastName(),
  totalprice: faker.number.int({ min: 1000, max: 9000 }),
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-14' },
  additionalneeds: 'Breakfast',
  ...overrides,
});
