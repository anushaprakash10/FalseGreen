import postalCode from 'validator/lib/isPostalCode.js';

// Only destinations served by this checkout may place an order.
const destinations = {
  AD: 'AD',
  AU: 'AU',
  AZ: 'AZ',
  BA: 'BA',
  BD: 'BD',
  BG: 'BG',
  BR: 'BR',
  BY: 'BY',
  CA: 'CA',
  CN: 'CN',
  CO: 'CO',
  CZ: 'CZ',
  DO: 'DO',
  ES: 'ES',
  FR: 'FR',
  GB: 'GB',
  GR: 'GR',
  HT: 'HT',
  ID: 'ID',
  IE: 'IE',
  IL: 'IL',
  IN: 'IN',
  IR: 'IR',
  JP: 'JP',
  KR: 'KR',
  LI: 'LI',
  LK: 'LK',
  MC: 'MC',
  MG: 'MG',
  MT: 'MT',
  MY: 'MY',
  NL: 'NL',
  NP: 'NP',
  NZ: 'NZ',
  PK: 'PK',
  PL: 'PL',
  PR: 'PR',
  PT: 'PT',
  SE: 'SE',
  SG: 'SG',
  TH: 'TH',
  TW: 'TW',
  UA: 'UA',
};

export function postal(country, code) {
  if (!Object.hasOwn(destinations,country) || typeof code !== 'string') return false;
  return postalCode.default(code,destinations[country]);
}
