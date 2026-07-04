import holdings from "../data/holdings";
import capitalGains from "../data/capitalGains";

export const getHoldings = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(holdings);
    }, 1000);
  });
};

export const getCapitalGains = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(capitalGains);
    }, 1000);
  });
};