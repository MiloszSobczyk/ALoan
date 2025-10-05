import React, { createContext, useState, useEffect, type ReactNode } from "react";
import type { LoanOffer } from "../types/loan";
import { generateLoanOffers } from "../utils/mockLoans";

interface LoanOfferContextType {
  loanOffers: LoanOffer[];
  setLoanOffers: React.Dispatch<React.SetStateAction<LoanOffer[]>>;
  selectedLoanId: string | null;
  setSelectedLoanId: React.Dispatch<React.SetStateAction<string | null>>;
  selectLoan: (id: string) => void;
  clearSelectedLoan: () => void;
}

export const LoanOfferContext = createContext<LoanOfferContextType | undefined>(undefined);

interface LoanOfferProviderProps {
  children: ReactNode;
}

export const LoanOfferProvider: React.FC<LoanOfferProviderProps> = ({ children }) => {
  const [loanOffers, setLoanOffers] = useState<LoanOffer[]>([]);
  const [selectedLoanId, setSelectedLoanId] = useState<string | null>(null);

  useEffect(() => {
    const generated = generateLoanOffers(20);
    setLoanOffers(generated);
  }, []);

  const selectLoan = (id: string): void => {
    console.log("selected loan id:", id);
    setSelectedLoanId(id);
  };

  const clearSelectedLoan = (): void => {
    setSelectedLoanId(null);
  };

  return (
    <LoanOfferContext.Provider
      value={{
        loanOffers,
        setLoanOffers,
        selectedLoanId,
        setSelectedLoanId,
        selectLoan,
        clearSelectedLoan,
      }}
    >
      {children}
    </LoanOfferContext.Provider>
  );
};
