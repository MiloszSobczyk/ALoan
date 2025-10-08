import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Collapse,
  Box,
  useTheme,
  TextField,
} from "@mui/material";
import type { LoanOffer } from "../types/loan";
import { Link } from "react-router";

export type EditableFields = Record<string, string | number>;

type Props = {
  loan: LoanOffer;
  extraFields?: EditableFields;
  checkbox?: boolean;
  onAccept?: () => void;
};

export default function LoanCard({ loan, extraFields = {}, checkbox = false, onAccept }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [fields, setFields] = useState<EditableFields>(extraFields);
  const theme = useTheme();

  const hasExtras = Object.keys(fields).length > 0;

  const toggleExpand = () => {
    if (hasExtras) {
      setExpanded((prev) => !prev);
    }
  };

  const handleFieldChange = (key: string, value: string) => {
    setFields((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <Card
      onClick={toggleExpand}
      sx={{
        mb: 3,
        maxWidth: 520,
        mx: "auto",
        boxShadow: expanded ? 6 : 3,
        borderRadius: 3,
        textDecoration: "none",
        color: "inherit",
        display: "block",
        backgroundColor: "background.paper",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: 8,
          transform: hasExtras ? "scale(1.02)" : "none",
          cursor: hasExtras ? "pointer" : "default",
        },
      }}
    >
      <CardContent
        sx={{
          textAlign: "center",
          p: 3,
          pb: hasExtras ? 2 : 3,
        }}
      >
        <Typography variant="h6" gutterBottom fontWeight={600}>
          {loan.bankName}
        </Typography>

        <Typography variant="body2">Amount: ${loan.loanAmount.toLocaleString()}</Typography>

        <Typography variant="body2">Duration: {loan.duration} months</Typography>

        <Typography variant="body2">Interest Rate: {loan.interestRate}%</Typography>

        <Typography variant="body2">Payment: ${loan.payment.toLocaleString()}</Typography>

        {hasExtras && (
          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 1,
              color: "text.secondary",
            }}
          >
            {expanded ? "Click above to collapse" : "Click above to edit details"}
          </Typography>
        )}

        {!hasExtras && (
          <Button
            component={Link}
            to={checkbox ? "" : `/loan/${loan.id}`}
            variant="contained"
            color="primary"
            sx={{
              mt: 2,
              textTransform: "none",
              borderRadius: 2,
              px: 3,
              py: 1,
              fontWeight: 500,
            }}
            onClick={onAccept}
          >
            {checkbox ? "Accept" : "View Loan Page"}
          </Button>
        )}
      </CardContent>

      {hasExtras && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box
            sx={{
              backgroundColor: theme.palette.action.hover,
              borderTop: `1px solid ${theme.palette.divider}`,
              borderBottomLeftRadius: 12,
              borderBottomRightRadius: 12,
              p: 2,
              textAlign: "center",
              transition: "background-color 0.3s ease",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {Object.entries(fields).map(([key, value]) => (
              <TextField
                key={key}
                label={key}
                value={value}
                onChange={(e) => handleFieldChange(key, e.target.value)}
                variant="outlined"
                size="small"
                fullWidth
                sx={{ mb: 1 }}
              />
            ))}

            <Button
              component={Link}
              to={`/loan/${loan.id}`}
              variant="contained"
              color="primary"
              sx={{
                mt: 2,
                textTransform: "none",
                borderRadius: 2,
                px: 3,
                py: 1,
                fontWeight: 500,
              }}
            >
              View Loan Page
            </Button>
          </Box>
        </Collapse>
      )}
    </Card>
  );
}
