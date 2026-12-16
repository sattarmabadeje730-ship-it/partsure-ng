// DEMO DATA: not a real vehicle catalogue. [first year, last year]
export const VEHICLES = {
  Toyota: { Corolla: [2003, 2018], Camry: [2002, 2017], Hilux: [2005, 2020] },
  Honda: { Accord: [2003, 2017], "CR-V": [2007, 2016] },
  Hyundai: { Elantra: [2007, 2019] },
  Lexus: { "RX 350": [2007, 2015] },
};
export const yearsFor = (m, mo) => {
  const r = VEHICLES[m]?.[mo];
  return r ? Array.from({ length: r[1] - r[0] + 1 }, (_, i) => r[1] - i) : [];
};
