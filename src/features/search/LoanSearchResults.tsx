import { Box, Typography, Pagination } from "@mui/material";
import { useState } from "react";
import LoanCard, { type EditableFields } from "../../components/LoanCard";
import type { LoanOffer } from "../../types/loan";

type Props = {
  offers: LoanOffer[];
  formExtraFields?: EditableFields;
};

const ITEMS_PER_PAGE = 10;

export default function LoanSearchResults({ offers, formExtraFields: localExtraFields }: Props) {
  const [page, setPage] = useState<number>(1);

  const handleChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedOffers = offers.slice(startIndex, endIndex);

  const totalPages = Math.ceil(offers.length / ITEMS_PER_PAGE);

  return (
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        Available Loan Offers
      </Typography>

      {paginatedOffers.map((loan) => (
        <LoanCard key={loan.id} loan={loan} extraFields={localExtraFields} />
      ))}

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={3}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handleChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
