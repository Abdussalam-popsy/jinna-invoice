import { useState } from "react";

const initialState = {
  // Your Information
  company: {
    name: "Alex Company Invoice",
    email: "",
    taxNumber: "",
    address: {
      street: "",
      city: "",
      state: "",
      postalCode: "",
    },
    showAddress: false,
  },

  // Payment Information
  payment: {
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    iban: "",
    sortCode: "",
    bic: "",
    paymentLink: "",
    paymentMemo: "",
  },

  // Adjustments
  adjustments: {
    discount: 0,
    shipping: 0,
    tax: 0,
  },

  // Invoice Details
  invoice: {
    number: "INV-25-001",
    issueDate: "2025-11-01",
    dueDate: "2025-11-15",
    paymentLink: "",
  },

  // Client Details

  client: {
    name: "Abdussalam Popsy",
    email: "",
    taxNumber: "",
    address: {
      street: "",
      city: "",
      state: "",
      postalCode: "",
    },
    showAddress: false,
  },

  // Line Items
  items: [
    {
      id: 1,
      description: "Content writing for SEO",
      qty: 1,
      rate: 300.0,
    },
  ],

  // Styling
  styling: {
    template: "template-001",
    font: "default",
    logo: null,
    logoName: "",
    showLogo: true,
    color: "#9CA3AF",
    showSignature: false,
    signatureName: "",
    signatureStyle: "style-1",
  },
};

export function useInvoice() {
  const [state, setState] = useState(initialState);

  const updateCompany = (updates) => {
    setState((prev) => ({
      ...prev,
      company: { ...prev.company, ...updates },
    }));
  };

  const updateCompanyAddress = (updates) => {
    setState((prev) => ({
      ...prev,
      company: {
        ...prev.company,
        address: { ...prev.company.address, ...updates },
      },
    }));
  };

  const updatePayment = (updates) => {
    setState((prev) => ({
      ...prev,
      payment: { ...prev.payment, ...updates },
    }));
  };

  const updateAdjustments = (updates) => {
    setState((prev) => ({
      ...prev,
      adjustments: { ...prev.adjustments, ...updates },
    }));
  };

  const updateStyling = (updates) => {
    setState((prev) => ({
      ...prev,
      styling: { ...prev.styling, ...updates },
    }));
  };

  const updateClient = (updates) => {
    setState((prev) => ({
      ...prev,
      client: { ...prev.client, ...updates },
    }));
  };

  const updateInvoice = (updates) => {
    setState((prev) => ({
      ...prev,
      invoice: { ...prev.invoice, ...updates },
    }));
  };

  const updateClientAddress = (updates) => {
    setState((prev) => ({
      ...prev,
      client: {
        ...prev.client,
        address: { ...prev.client.address, ...updates },
      },
    }));
  };

  const addItem = () => {
    setState((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: Date.now(),
          description: "",
          qty: 1,
          rate: 0,
        },
      ],
    }));
  };

  const updateItem = (id, updates) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  };

  const removeItem = (id) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  // Calculated values
  const subtotal = state.items.reduce(
    (sum, item) => sum + item.qty * item.rate,
    0
  );
  const { tax } = state.adjustments;
  const total = subtotal + tax;

  return {
    state,
    subtotal,
    total,
    updateCompany,
    updateCompanyAddress,
    updatePayment,
    updateAdjustments,
    updateStyling,
    updateClient,
    updateClientAddress,
    updateInvoice,
    addItem,
    updateItem,
    removeItem,
  };
}
