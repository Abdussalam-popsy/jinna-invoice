import { useEffect, useRef, useState } from "react";

export function YourInfoTab({
  company,
  payment,
  client,
  adjustments,
  updateCompany,
  updateCompanyAddress,
  updatePayment,
  updateAdjustments,
  updateClient,
  updateClientAddress,
  focusField,
  clearFocusField,
}) {
  // Refs for focusable fields
  const refs = {
    company: {
      name: useRef(null),
      email: useRef(null),
      taxNumber: useRef(null),
      address: useRef(null), // Street field
    },
    payment: {
      bankName: useRef(null),
      accountHolder: useRef(null),
      accountNumber: useRef(null),
      sortCode: useRef(null),
      iban: useRef(null),
      bic: useRef(null),
      paymentMemo: useRef(null),
    },
    adjustments: {
      discount: useRef(null),
      shipping: useRef(null),
      tax: useRef(null),
    },
    client: {
      name: useRef(null),
      email: useRef(null),
      taxNumber: useRef(null),
      address: useRef(null),
    },
  };

  // Track which field is highlighted
  const [highlightedField, setHighlightedField] = useState(null);

  // Handle focus when focusField changes
  useEffect(() => {
    if (focusField) {
      const { section, field } = focusField;
      const ref = refs[section]?.[field];

      if (ref?.current) {
        // Set highlight
        setHighlightedField(`${section}.${field}`);

        setTimeout(() => {
          ref.current.focus();
          ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);

        // Remove highlight after animation
        setTimeout(() => {
          setHighlightedField(null);
        }, 2000);
      }

      clearFocusField?.();
    }
  }, [focusField, clearFocusField]);

  const handleCompanyChange = (field) => (e) => {
    updateCompany({ [field]: e.target.value });
  };

  const handleAddressChange = (field) => (e) => {
    updateCompanyAddress({ [field]: e.target.value });
  };

  const handlePaymentChange = (field) => (e) => {
    updatePayment({ [field]: e.target.value });
  };

  const handleClientChange = (field) => (e) => {
    updateClient({ [field]: e.target.value });
  };

  const handleClientAddressChange = (field) => (e) => {
    updateClientAddress({ [field]: e.target.value });
  };

  const handleAdjustmentsChange = (field) => (e) => {
    const value = parseFloat(e.target.value) || 0;
    updateAdjustments({ [field]: value });
  };

  const baseInputClass =
    "w-full rounded-md border border-gray-200 px-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all duration-200 bg-white";

  const getInputClass = (section, field) => {
    const isHighlighted = highlightedField === `${section}.${field}`;
    return `${baseInputClass} ${
      isHighlighted ? "ring-2 ring-blue-500 ring-offset-2 animate-pulse" : ""
    }`;
  };

  // Keep for inputs that don't need highlighting
  const inputClass = baseInputClass;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto space-y-6 scrollbar-hide">
        <section>
          <h3 className="text-sm font-medium text-gray-900 mb-1">
            Information
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Set your invoice details to be automatically applied every time you
            create a new invoice.
          </p>

          <div className="space-y-4">
            <div>
              <div className="text-[11px] font-medium text-gray-500 mb-1">
                CORE INFORMATION
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-gray-700 mb-1">
                    Company name
                  </label>
                  <input
                    ref={refs.company.name}
                    type="text"
                    className={getInputClass("company", "name")}
                    value={company.name}
                    onChange={handleCompanyChange("name")}
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-700 mb-1">
                    Company email
                  </label>
                  <input
                    ref={refs.company.email}
                    type="email"
                    className={getInputClass("company", "email")}
                    value={company.email}
                    onChange={handleCompanyChange("email")}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-700 mb-1">
                    Business tax number
                  </label>
                  <input
                    ref={refs.company.taxNumber}
                    type="text"
                    className={getInputClass("company", "taxNumber")}
                    value={company.taxNumber}
                    onChange={handleCompanyChange("taxNumber")}
                    placeholder="Tax number"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-gray-500">
                  Company address
                </span>
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <span>Show address</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateCompany({ showAddress: !company.showAddress })
                    }
                    className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-colors ${
                      company.showAddress
                        ? "bg-gray-900 border-gray-900"
                        : "bg-gray-200 border-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 rounded-full bg-white transform transition-transform ${
                        company.showAddress
                          ? "translate-x-3"
                          : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </label>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <input
                  ref={refs.company.address}
                  type="text"
                  placeholder="Street"
                  className={`col-span-4 ${getInputClass(
                    "company",
                    "address"
                  )}`}
                  value={company.address.street}
                  onChange={handleAddressChange("street")}
                />
                <input
                  type="text"
                  placeholder="State"
                  className={getInputClass("company", "address")}
                  value={company.address.state}
                  onChange={handleAddressChange("state")}
                />
                <input
                  type="text"
                  placeholder="City"
                  className={getInputClass("company", "address")}
                  value={company.address.city}
                  onChange={handleAddressChange("city")}
                />
                <input
                  type="text"
                  placeholder="Postal code"
                  className={`col-span-2 ${getInputClass(
                    "company",
                    "address"
                  )}`}
                  value={company.address.postalCode}
                  onChange={handleAddressChange("postalCode")}
                />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="text-[11px] font-medium text-gray-500 mb-2">
            CLIENT INFORMATION
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Client name
              </label>
              <input
                ref={refs.client.name}
                type="text"
                className={getInputClass("client", "name")}
                value={client.name}
                onChange={handleClientChange("name")}
                placeholder="Client name"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Client email
              </label>
              <input
                ref={refs.client.email}
                type="email"
                className={getInputClass("client", "email")}
                value={client.email}
                onChange={handleClientChange("email")}
                placeholder="client@example.com"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Client tax number
              </label>
              <input
                ref={refs.client.taxNumber}
                type="text"
                className={getInputClass("client", "taxNumber")}
                value={client.taxNumber}
                onChange={handleClientChange("taxNumber")}
                placeholder="Tax number"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-700">Client address</span>
                <label className="flex items-center gap-2 text-xs text-gray-600">
                  <span>Show address</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateClient({ showAddress: !client.showAddress })
                    }
                    className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-colors ${
                      client.showAddress
                        ? "bg-gray-900 border-gray-900"
                        : "bg-gray-200 border-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 rounded-full bg-white transform transition-transform ${
                        client.showAddress ? "translate-x-3" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </label>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <input
                  ref={refs.client.address}
                  type="text"
                  placeholder="Street"
                  className={`col-span-4 ${getInputClass("client", "address")}`}
                  value={client.address.street}
                  onChange={handleClientAddressChange("street")}
                />
                <input
                  type="text"
                  placeholder="State"
                  className={getInputClass("client", "address")}
                  value={client.address.state}
                  onChange={handleClientAddressChange("state")}
                />
                <input
                  type="text"
                  placeholder="City"
                  className={getInputClass("client", "address")}
                  value={client.address.city}
                  onChange={handleClientAddressChange("city")}
                />
                <input
                  type="text"
                  placeholder="Postal code"
                  className={`col-span-2 ${getInputClass("client", "address")}`}
                  value={client.address.postalCode}
                  onChange={handleClientAddressChange("postalCode")}
                />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="text-[11px] font-medium text-gray-500 mb-2">
            PAYMENT INFORMATION
          </div>
          <div className="space-y-4 bg-gray-50/60 border border-gray-100 rounded-xl p-4">
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Bank name
              </label>
              <input
                ref={refs.payment.bankName}
                type="text"
                className={getInputClass("payment", "bankName")}
                value={payment.bankName}
                onChange={handlePaymentChange("bankName")}
                placeholder="Bank name"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Account holder name
              </label>
              <input
                ref={refs.payment.accountHolder}
                type="text"
                className={getInputClass("payment", "accountHolder")}
                value={payment.accountHolder}
                onChange={handlePaymentChange("accountHolder")}
                placeholder="Account holder"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Account details
              </label>
              <div className="grid grid-cols-4 gap-2">
                <input
                  ref={refs.payment.accountNumber}
                  type="text"
                  placeholder="Account number"
                  className={`col-span-4 ${getInputClass(
                    "payment",
                    "accountNumber"
                  )}`}
                  value={payment.accountNumber}
                  onChange={handlePaymentChange("accountNumber")}
                />
                <input
                  ref={refs.payment.iban}
                  type="text"
                  placeholder="IBAN"
                  className={`col-span-1.5 ${getInputClass("payment", "iban")}`}
                  value={payment.iban}
                  onChange={handlePaymentChange("iban")}
                />
                <input
                  ref={refs.payment.sortCode}
                  type="text"
                  placeholder="Sort code"
                  className={`col-span-2 ${getInputClass(
                    "payment",
                    "sortCode"
                  )}`}
                  value={payment.sortCode}
                  onChange={handlePaymentChange("sortCode")}
                />
                <input
                  ref={refs.payment.bic}
                  type="text"
                  placeholder="BIC"
                  className={`col-span-1 ${getInputClass("payment", "bic")}`}
                  value={payment.bic}
                  onChange={handlePaymentChange("bic")}
                />
              </div>
            </div>
          </div>

          <div className="text-[11px] font-medium text-gray-500 mt-6 mb-2">
            ADJUSTMENTS
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Discount (£)
              </label>
              <input
                ref={refs.adjustments.discount}
                type="number"
                step="0.01"
                min="0"
                className={getInputClass("adjustments", "discount")}
                value={adjustments.discount || ""}
                onChange={handleAdjustmentsChange("discount")}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Shipping (£)
              </label>
              <input
                ref={refs.adjustments.shipping}
                type="number"
                step="0.01"
                min="0"
                className={getInputClass("adjustments", "shipping")}
                value={adjustments.shipping || ""}
                onChange={handleAdjustmentsChange("shipping")}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-700 mb-1">
                Tax (£)
              </label>
              <input
                ref={refs.adjustments.tax}
                type="number"
                step="0.01"
                min="0"
                className={getInputClass("adjustments", "tax")}
                value={adjustments.tax || ""}
                onChange={handleAdjustmentsChange("tax")}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="text-[11px] font-medium text-gray-500 mt-6 mb-2">
            PAYMENT MEMO
          </div>
          <div>
            <textarea
              ref={refs.payment.paymentMemo}
              className={`${getInputClass(
                "payment",
                "paymentMemo"
              )} min-h-[80px] resize-none`}
              value={payment.paymentMemo || ""}
              onChange={handlePaymentChange("paymentMemo")}
              placeholder="Add payment instructions or notes..."
            />
          </div>
        </section>
      </div>

      <div className="sticky bottom-0 bg-white border-t border-gray-100 pt-3 pb-1 flex justify-end gap-2">
        <button className="h-8 rounded-full border border-gray-200 px-4 text-xs text-gray-700 transition-colors duration-200 hover:bg-gray-50">
          Cancel
        </button>
        <button className="h-8 rounded-full bg-gray-900 px-4 text-xs font-medium text-white transition-colors duration-200 hover:bg-gray-800">
          Save and continue
        </button>
      </div>
    </div>
  );
}
