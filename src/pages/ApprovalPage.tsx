import { useState } from "react";
import LoanCard from "../components/LoanCard";
import { useLoans } from "../context/LoanOfferContext";

export default function ApprovalPage() {
  const loan = useLoans()?.loanOffers[0];
  const [show, setShow] = useState(true);

  return loan === undefined || !show ? (
    <></>
  ) : (
    <>
      <LoanCard checkbox={true} loan={loan} onAccept={() => setShow(false)}></LoanCard>
    </>
  );
}
