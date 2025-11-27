// Maps preview fields to their corresponding tab and input field
export const fieldMappings = {
  // Company fields
  companyName: { tab: "info", section: "company", field: "name" },
  companyAddress: { tab: "info", section: "company", field: "address" },
  companyContact: { tab: "info", section: "company", field: "email" },
  companyTaxNumber: { tab: "info", section: "company", field: "taxNumber" },

  // Client fields
  clientName: { tab: "info", section: "client", field: "name" },
  clientAddress: { tab: "info", section: "client", field: "address" },
  clientContact: { tab: "info", section: "client", field: "email" },
  clientTaxNumber: { tab: "info", section: "client", field: "taxNumber" },

  // Payment fields
  bankName: { tab: "info", section: "payment", field: "bankName" },
  accountName: { tab: "info", section: "payment", field: "accountHolder" },
  accountNumber: { tab: "info", section: "payment", field: "accountNumber" },
  sortCode: { tab: "info", section: "payment", field: "sortCode" },
  iban: { tab: "info", section: "payment", field: "iban" },
  bic: { tab: "info", section: "payment", field: "bic" },

  // Other
  paymentLink: { tab: "info", section: "payment", field: "paymentLink" },
  addItem: { tab: "info", section: "items", action: "add" },
};
