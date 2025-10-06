import React, { createContext, useState, useEffect, type ReactNode, useContext } from "react";
import type { LoanOffer } from "../types/loan";
import { generateLoanOffers } from "../utils/mockLoans";

interface LoanOfferContextType {
  loanOffers: LoanOffer[];
  setLoanOffers: React.Dispatch<React.SetStateAction<LoanOffer[]>>;
}

export const LoanOfferContext = createContext<LoanOfferContextType | undefined>(undefined);

export function useLoans() {
  return useContext(LoanOfferContext);
}

interface LoanOfferProviderProps {
  children: ReactNode;
}

export const LoanOfferProvider: React.FC<LoanOfferProviderProps> = ({ children }) => {
  const [loanOffers, setLoanOffers] = useState<LoanOffer[]>([]);

  useEffect(() => {
    const generated = generateLoanOffers(20);
    setLoanOffers(generated);
  }, []);

  return (
    <LoanOfferContext.Provider
      value={{
        loanOffers,
        setLoanOffers,
      }}
    >
      {children}
    </LoanOfferContext.Provider>
  );
};
