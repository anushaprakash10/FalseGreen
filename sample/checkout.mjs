export const shipping = (subtotal) => {
  if (!Number.isSafeInteger(subtotal) || subtotal < 0) {
    throw new RangeError('subtotal must be a nonnegative integer');
  }
  return subtotal >= 5000 ? 0 : 599;
};

export const discount = (subtotal) => {
  if (!Number.isSafeInteger(subtotal) || subtotal < 0) {
    throw new RangeError('subtotal must be a nonnegative integer');
  }
  return subtotal >= 10000 ? Math.floor(subtotal / 10) : 0;
};

export const refund = (days) => {
  if (!Number.isSafeInteger(days) || days < 0) {
    throw new RangeError('days must be a nonnegative integer');
  }
  return days <= 30;
};

