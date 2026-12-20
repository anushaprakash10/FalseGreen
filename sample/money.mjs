// Snapshot of the sample store's supported display precision from Node 24 Intl.
const groups = {
  "0": "AFN ALL BIF CLP COP DJF GNF HUF IDR IQD IRR ISK JPY KMF KPW KRW LAK LBP MGA MMK PKR PYG RWF SLL SOS SYP UGX VND VUV XAF XOF XPF YER",
  "2": "AED AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CNY CRC CUC CUP CVE CZK DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GTQ GYD HKD HNL HRK HTG ILS INR JMD KES KGS KHR KYD KZT LKR LRD LSL MAD MDL MKD MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD PAB PEN PGK PHP PLN QAR RON RSD RUB SAR SBD SCR SDG SEK SGD SHP SLE SRD SSP STN SVC SZL THB TJS TMT TOP TRY TTD TWD TZS UAH USD UYU UZS VES WST XCD XCG XDR XSU ZAR ZMW ZWG ZWL",
  "3": "BHD JOD KWD LYD OMR TND"
};
const precision = Object.fromEntries(Object.entries(groups).flatMap(([digits,list]) =>
  list.split(' ').map(code => [code,Number(digits)])));
export const currencies = Object.keys(precision).sort((a,b)=>a.localeCompare(b,'en'));

export function minor(code) {
  if (!Object.hasOwn(precision,code)) throw new RangeError('Unsupported currency');
  return precision[code];
}

export function displayUnits(amount,code) {
  return (amount/10**minor(code)).toFixed(minor(code));
}
