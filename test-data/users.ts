export const PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
  invalid: { username: 'invalid_user', password: 'wrong_password' },
} as const;

export const checkoutInfo = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '560001',
};
