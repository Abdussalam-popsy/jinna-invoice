import { motion } from "framer-motion";

const ClickableField = ({ label, field, tab, onFieldClick }) => (
  <button
    type="button"
    onClick={() => onFieldClick?.({ field, tab })}
    className="text-gray-400 hover:text-gray-600 hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
  >
    + {label}
  </button>
);

export function Template001({
  company,
  client,
  invoice,
  items,
  payment,
  adjustments,
  styling,
  subtotal,
  total,
  onFieldClick,
  updateItem,
  removeItem,
  updateInvoice,
  updateClient,
  updateCompany,
}) {
  // Get font family class based on styling.font
  const getFontClass = () => {
    if (styling?.font === "serif") return "font-serif";
    if (styling?.font === "mono") return "font-mono";
    return "font-sans"; // default
  };

  // Get text color from styling
  const textColor = styling?.color || "#111827";

  return (
    <div
      className={`w-[595px] min-h-[842px] bg-white shadow-xl rounded-xl p-10 ${getFontClass()}`}
      style={{ color: textColor }}
    >
      {/* Header */}
      <header className="flex items-start justify-between mb-10">
        <motion.h1
          layoutId="company-name"
          className="text-[22px] font-semibold tracking-tight"
          style={{ color: textColor }}
        >
          {company.name || "Alex Company Invoice"}
        </motion.h1>

        {styling?.showLogo && (
          <motion.div
            layoutId="logo"
            className="w-11 h-11 rounded-lg bg-gray-900 flex items-center justify-center"
          >
            <div className="w-5 h-3 rounded-full bg-white" />
          </motion.div>
        )}
      </header>

      {/* Meta info */}
      <div className="flex items-start justify-between text-xs mb-10">
        <motion.div layoutId="invoice-meta" className="space-y-1">
          <div className="text-gray-500">Invoice</div>
          <input
            type="text"
            value={invoice.number}
            onChange={(e) => updateInvoice?.({ number: e.target.value })}
            className="font-medium bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded -mx-1 w-28"
            style={{ color: textColor }}
          />
        </motion.div>

        <motion.div
          layoutId="dates"
          className="space-y-1 text-right text-xs text-gray-600"
        >
          <div className="flex items-center justify-end gap-2">
            <span className="font-medium" style={{ color: textColor }}>
              Issue Date:
            </span>
            <input
              type="date"
              value={invoice.issueDate}
              onChange={(e) => updateInvoice?.({ issueDate: e.target.value })}
              className="bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded cursor-pointer"
              style={{ color: textColor }}
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <span className="font-medium" style={{ color: textColor }}>
              Due Date:
            </span>
            <input
              type="date"
              value={invoice.dueDate}
              onChange={(e) => updateInvoice?.({ dueDate: e.target.value })}
              className="bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded cursor-pointer"
              style={{ color: textColor }}
            />
          </div>
        </motion.div>
      </div>

      {/* From / To */}
      <div className="grid grid-cols-2 gap-12 text-xs mb-10">
        <motion.div layoutId="from-section" className="">
          <div className="font-medium mb-1" style={{ color: textColor }}>
            From
          </div>
          <input
            type="text"
            value={company.name}
            onChange={(e) => updateCompany?.({ name: e.target.value })}
            onFocus={() => onFieldClick?.({ field: "companyName" })}
            placeholder="Company name"
            className="font-medium bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded -mx-1 w-full"
            style={{ color: textColor }}
          />
          <div className="flex flex-col mt-2 space-y-1 text-gray-500">
            {company.address.street ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "companyAddress" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {company.address.street}
                {company.address.city && `, ${company.address.city}`}
                {company.address.state && `, ${company.address.state}`}
                {company.address.postalCode && ` ${company.address.postalCode}`}
              </button>
            ) : (
              <ClickableField
                label="Company Address"
                field="companyAddress"
                onFieldClick={onFieldClick}
              />
            )}
            {company.email ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "companyContact" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {company.email}
              </button>
            ) : (
              <ClickableField
                label="Contact info"
                field="companyContact"
                tab="info"
                onFieldClick={onFieldClick}
              />
            )}
            {company.taxNumber ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "companyTaxNumber" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {company.taxNumber}
              </button>
            ) : (
              <ClickableField
                label="Business Tax Number"
                field="companyTaxNumber"
                tab="info"
                onFieldClick={onFieldClick}
              />
            )}
          </div>
        </motion.div>

        <motion.div layoutId="to-section" className="">
          <div className="font-medium mb-1" style={{ color: textColor }}>
            To
          </div>
          <input
            type="text"
            value={client.name}
            onChange={(e) => updateClient?.({ name: e.target.value })}
            onFocus={() => onFieldClick?.({ field: "clientName" })}
            placeholder="Client name"
            className="font-medium bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded -mx-1 w-full"
            style={{ color: textColor }}
          />
          <div className="flex flex-col mt-2 space-y-1 text-gray-500">
            {client.address.street ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "clientAddress" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {client.address.street}
                {client.address.city && `, ${client.address.city}`}
                {client.address.state && `, ${client.address.state}`}
                {client.address.postalCode && ` ${client.address.postalCode}`}
              </button>
            ) : (
              <ClickableField
                label="Client Address"
                field="clientAddress"
                onFieldClick={onFieldClick}
              />
            )}
            {client.email ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "clientContact" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {client.email}
              </button>
            ) : (
              <ClickableField
                label="Contact info"
                field="clientContact"
                tab="info"
                onFieldClick={onFieldClick}
              />
            )}
            {client.taxNumber ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "clientTaxNumber" })}
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
                style={{ color: textColor }}
              >
                {client.taxNumber}
              </button>
            ) : (
              <ClickableField
                label="Business Tax Number"
                field="clientTaxNumber"
                tab="info"
                onFieldClick={onFieldClick}
              />
            )}
          </div>
        </motion.div>
      </div>

      {/* Line items */}
      <motion.div
        layoutId="line-items"
        className="border-t border-gray-200 pt-4 mt-2"
      >
        <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_auto] gap-x-4 text-[11px] font-medium text-gray-500 pb-2 border-b border-gray-200">
          <div>Description</div>
          <div className="text-right">QTY</div>
          <div className="text-right">Rate</div>
          <div className="text-right">Amount</div>
          <div className="w-6" />
        </div>

        {items.map((item) => {
          const amount = item.qty * item.rate;
          return (
            <div
              key={item.id}
              className="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1.5fr)_auto] gap-x-4 text-xs py-1.5 border-b border-gray-100 items-center group"
              style={{ color: textColor }}
            >
              <input
                type="text"
                value={item.description}
                onChange={(e) =>
                  updateItem?.(item.id, { description: e.target.value })
                }
                placeholder="Item description"
                className="bg-transparent border-0 outline-none placeholder:text-gray-400 focus:bg-gray-50 px-1 py-1 rounded -mx-1"
                style={{ color: textColor }}
              />
              <input
                type="number"
                value={item.qty}
                onChange={(e) =>
                  updateItem?.(item.id, {
                    qty: parseInt(e.target.value, 10) || 0,
                  })
                }
                min="1"
                className="bg-transparent border-0 outline-none text-right focus:bg-gray-50 px-1 py-1 rounded w-full"
                style={{ color: textColor }}
              />
              <input
                type="number"
                value={item.rate}
                onChange={(e) =>
                  updateItem?.(item.id, {
                    rate: parseFloat(e.target.value) || 0,
                  })
                }
                step="0.01"
                min="0"
                className="bg-transparent border-0 outline-none text-right focus:bg-gray-50 px-1 py-1 rounded w-full"
                style={{ color: textColor }}
              />
              <div className="text-right" style={{ color: textColor }}>
                £{amount.toFixed(2)}
              </div>
              <button
                type="button"
                onClick={() => removeItem?.(item.id)}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all duration-200 p-1"
                title="Delete item"
              >
                ✕
              </button>
            </div>
          );
        })}

        <button
          type="button"
          onClick={() => onFieldClick?.({ field: "addItem", tab: "info" })}
          className="mt-2 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-50 px-2 py-1 -mx-2 rounded transition-colors duration-200"
        >
          + Item
        </button>
      </motion.div>

      {/* Payment details and totals */}
      <div className="grid grid-cols-3 gap-10 mt-8 text-xs">
        <motion.div layoutId="payment-link" className="space-y-1 text-gray-500">
          {invoice.paymentLink ? (
            <div className="flex items-center gap-2 group">
              <a
                href={invoice.paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-blue-600 hover:text-blue-800 underline transition-colors duration-200"
              >
                {(() => {
                  try {
                    return new URL(invoice.paymentLink).hostname.replace(
                      "www.",
                      ""
                    );
                  } catch {
                    return invoice.paymentLink;
                  }
                })()}
              </a>
              <button
                type="button"
                onClick={() => updateInvoice?.({ paymentLink: "" })}
                className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-[10px] transition-all duration-200"
                title="Remove link"
              >
                ✕
              </button>
            </div>
          ) : (
            <input
              type="url"
              value={invoice.paymentLink || ""}
              onChange={(e) => updateInvoice?.({ paymentLink: e.target.value })}
              placeholder="+ Payment Link"
              className="text-[11px] text-gray-500 bg-transparent border-0 outline-none focus:bg-gray-50 px-1 py-0.5 rounded -mx-1 w-full placeholder:text-gray-400"
            />
          )}
        </motion.div>

        <motion.div
          layoutId="payment-details"
          className="flex flex-col space-y-1 text-gray-700"
        >
          <div className="font-medium mb-1" style={{ color: textColor }}>
            Payment Details
          </div>
          {payment.bankName ? (
            <span style={{ color: textColor }}>{payment.bankName}</span>
          ) : (
            <ClickableField
              label="Bank Name"
              field="bankName"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
          {payment.accountHolder ? (
            <span className="text-gray-600">{payment.accountHolder}</span>
          ) : (
            <ClickableField
              label="Acc. Name"
              field="accountName"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
          {payment.accountNumber ? (
            <span className="text-gray-600">{payment.accountNumber}</span>
          ) : (
            <ClickableField
              label="Acc. Number"
              field="accountNumber"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
          {payment.sortCode ? (
            <span className="text-gray-600">{payment.sortCode}</span>
          ) : (
            <ClickableField
              label="Sort Code"
              field="sortCode"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
          {payment.iban ? (
            <span className="text-gray-600">{payment.iban}</span>
          ) : (
            <ClickableField
              label="IBAN"
              field="iban"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
          {payment.bic ? (
            <span className="text-gray-600">{payment.bic}</span>
          ) : (
            <ClickableField
              label="BIC"
              field="bic"
              tab="info"
              onFieldClick={onFieldClick}
            />
          )}
        </motion.div>

        <motion.div layoutId="totals" className="space-y-1 text-gray-700">
          <div className="grid grid-cols-2 gap-x-4">
            <div className="text-gray-500">Subtotal</div>
            <div className="text-right" style={{ color: textColor }}>
              £{subtotal.toFixed(2)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-4 text-gray-500">
            <div>Tax ({(adjustments.taxRate || 0).toString()}%)</div>
            <div className="text-right" style={{ color: textColor }}>
              {adjustments.tax > 0 ? `£${adjustments.tax.toFixed(2)}` : "£0"}
            </div>
          </div>
          <div
            className="border-t border-gray-200 mt-3 pt-3 grid grid-cols-2 gap-x-4 font-medium"
            style={{ color: textColor }}
          >
            <div>Total:</div>
            <div className="text-right">£{total.toFixed(2)}</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        layoutId="payment-memo"
        className="mt-10 text-xs text-gray-400"
      >
        {payment.paymentMemo ? (
          <span style={{ color: textColor }}>{payment.paymentMemo}</span>
        ) : (
          "+ Payment Memo"
        )}
      </motion.div>

      {/* Signature */}
      {styling?.showSignature && styling?.signatureName && (
        <motion.div
          layoutId="signature"
          className="mt-12 flex justify-end"
          style={{
            fontFamily: '"Dancing Script", "SignPainter", cursive',
            fontStyle:
              styling.signatureStyle === "style-2" ? "italic" : "normal",
            color: textColor,
            fontSize: "24px",
          }}
        >
          {styling.signatureName}
        </motion.div>
      )}
    </div>
  );
}
