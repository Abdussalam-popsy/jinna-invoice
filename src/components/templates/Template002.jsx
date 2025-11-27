import { motion } from "framer-motion";

const ClickableField = ({ label, field, tab = "info", onFieldClick }) => (
  <button
    type="button"
    onClick={() => onFieldClick?.({ field, tab })}
    className="text-gray-400 hover:text-gray-600 hover:bg-gray-50 px-1 -mx-1 rounded transition-colors duration-200 text-left"
  >
    + {label}
  </button>
);

export function Template002({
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
      className={`w-[595px] min-h-[842px] bg-white shadow-xl rounded-xl px-12 py-10 text-xs ${getFontClass()}`}
      style={{ color: textColor }}
    >
      {/* Top header: company name and invoice meta */}
      <div className="flex items-start justify-between mb-10">
        <motion.div layoutId="company-name" className="flex-1">
          <input
            type="text"
            value={company.name}
            onChange={(e) => updateCompany?.({ name: e.target.value })}
            onFocus={() =>
              onFieldClick?.({ field: "companyName", tab: "info" })
            }
            placeholder="ALEX INVOICE"
            className="w-full bg-transparent border-0 outline-none text-[30px] leading-tight font-extrabold tracking-tight"
            style={{ color: textColor }}
          />
        </motion.div>

        <div className="flex flex-col items-end gap-2 text-[11px]">
          <motion.div
            layoutId="invoice-meta"
            className="flex items-center gap-1"
          >
            <div className="text-gray-500">Invoice</div>
            <input
              type="text"
              value={invoice.number}
              onChange={(e) => updateInvoice?.({ number: e.target.value })}
              className="font-medium bg-transparent border-0 outline-none focus:bg-transparent px-0 py-0 rounded -mx-1 w-20 text-right"
              style={{ color: textColor }}
            />
          </motion.div>
        </div>
      </div>

      {/* Billed to & logo (logo optional) */}
      <div className="flex items-start justify-between mb-10">
        <motion.div layoutId="to-section" className="space-y-1">
          <div
            className="uppercase tracking-wide font-semibold text-[11px]"
            style={{ color: textColor }}
          >
            BILLED TO
          </div>
          <input
            type="text"
            value={client.name}
            onChange={(e) => updateClient?.({ name: e.target.value })}
            onFocus={() => onFieldClick?.({ field: "clientName", tab: "info" })}
            placeholder="Client name"
            className="bg-transparent border-0 outline-none px-1 py-0.5 -mx-1 font-medium focus:bg-gray-50"
            style={{ color: textColor }}
          />

          {/* All client fields in one continuous list */}
          <div className="flex flex-col space-y-1">
            {client.address?.street ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "clientAddress", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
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
                onClick={() =>
                  onFieldClick?.({ field: "clientContact", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {client.email}
              </button>
            ) : (
              <ClickableField
                label="Contact info"
                field="clientContact"
                onFieldClick={onFieldClick}
              />
            )}

            {client.taxNumber ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "clientTaxNumber", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {client.taxNumber}
              </button>
            ) : (
              <ClickableField
                label="Business Tax Number"
                field="clientTaxNumber"
                onFieldClick={onFieldClick}
              />
            )}
          </div>
        </motion.div>

        {styling?.showLogo && (
          <motion.div
            layoutId="logo"
            className="w-11 h-11 rounded-lg bg-[#1e293b] flex items-center justify-center"
          >
            <div className="w-5 h-3 rounded-full bg-white" />
          </motion.div>
        )}
      </div>

      {/* Services info */}
      <section className="mt-6">
        <div
          className="uppercase tracking-wide font-semibold text-[11px] mb-3"
          style={{ color: textColor }}
        >
          SERVICES INFO
        </div>

        {/* Dates section - matches Template001 style */}
        <motion.div
          layoutId="dates"
          className="space-y-1 text-right text-[11px] text-gray-600 mb-4"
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

        <div className="border-t border-dashed border-gray-300 my-3" />

        {/* Services heading */}
        <div className="flex justify-between items-center pb-1 text-gray-500">
          <span>Services</span>
          <span>Amount</span>
        </div>

        <motion.div layoutId="line-items">
          {items.map((item) => {
            const amount = item.qty * item.rate;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between py-1.5 border-b border-dashed border-gray-200 last:border-b-0 group"
              >
                <div className="flex-1 pr-4">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      updateItem?.(item.id, { description: e.target.value })
                    }
                    placeholder="Some Long Services Name"
                    className="w-full bg-transparent border-0 outline-none px-1 py-1 -mx-1 placeholder:text-gray-400 focus:bg-gray-50 rounded"
                    style={{ color: textColor }}
                  />
                  <div className="flex gap-2 mt-1 text-[10px] text-gray-400">
                    <span>
                      Qty:{" "}
                      <input
                        type="number"
                        value={item.qty}
                        onChange={(e) =>
                          updateItem?.(item.id, {
                            qty: parseInt(e.target.value, 10) || 0,
                          })
                        }
                        className="w-12 bg-transparent border-0 outline-none px-1 py-0.5 rounded focus:bg-gray-50 text-right"
                        min="0"
                      />
                    </span>
                    <span>
                      Rate:{" "}
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) =>
                          updateItem?.(item.id, {
                            rate: parseFloat(e.target.value) || 0,
                          })
                        }
                        className="w-16 bg-transparent border-0 outline-none px-1 py-0.5 rounded focus:bg-gray-50 text-right"
                        min="0"
                        step="0.01"
                      />
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div
                    className="text-right min-w-[60px]"
                    style={{ color: textColor }}
                  >
                    £{amount.toFixed(2)}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem?.(item.id)}
                    className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 text-[11px] transition-all duration-200 px-1"
                    title="Delete item"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => onFieldClick?.({ field: "addItem", tab: "info" })}
            className="mt-2 text-[11px] text-gray-400 hover:text-gray-600 hover:bg-gray-50 px-2 py-1 -mx-2 rounded transition-colors duration-200"
          >
            + Item
          </button>
        </motion.div>

        <div className="border-t border-dashed border-gray-300 mt-4 mb-3" />

        {/* Totals under services */}
        <motion.div layoutId="totals" className="space-y-1 max-w-xs ml-auto">
          <div className="flex justify-between">
            <span className="text-gray-500">Subtotal</span>
            <span style={{ color: textColor }}>£{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">
              Tax ({(adjustments.taxRate || 0).toString()}%)
            </span>
            <span style={{ color: textColor }}>
              {adjustments.tax > 0 ? `£${adjustments.tax.toFixed(2)}` : "£0"}
            </span>
          </div>
          <div
            className="flex justify-between font-semibold pt-1"
            style={{ color: textColor }}
          >
            <span>Total</span>
            <span>£{total.toFixed(2)}</span>
          </div>
        </motion.div>
      </section>

      {/* Bottom section: payment info & company details */}
      <section className="mt-10 grid grid-cols-[1.6fr_1.2fr] gap-8">
        {/* Payment information */}
        <motion.div layoutId="payment-details">
          <div
            className="uppercase tracking-wide font-semibold text-[11px] mb-3"
            style={{ color: textColor }}
          >
            PAYMENT INFORMATION
          </div>

          <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-y-1.5 text-[11px]">
            <span className="text-gray-500">Bank Name</span>
            {payment.bankName ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "bankName", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.bankName}
              </button>
            ) : (
              <ClickableField
                label="Bank Name"
                field="bankName"
                onFieldClick={onFieldClick}
              />
            )}

            <span className="text-gray-500">Acc. Name</span>
            {payment.accountHolder ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "accountName", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.accountHolder}
              </button>
            ) : (
              <ClickableField
                label="Acc. Name"
                field="accountName"
                onFieldClick={onFieldClick}
              />
            )}

            <span className="text-gray-500">Acc. Number</span>
            {payment.accountNumber ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "accountNumber", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.accountNumber}
              </button>
            ) : (
              <ClickableField
                label="Acc. Number"
                field="accountNumber"
                onFieldClick={onFieldClick}
              />
            )}

            <span className="text-gray-500">Sort Code</span>
            {payment.sortCode ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "sortCode", tab: "info" })
                }
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.sortCode}
              </button>
            ) : (
              <ClickableField
                label="Sort Code"
                field="sortCode"
                onFieldClick={onFieldClick}
              />
            )}

            <span className="text-gray-500">IBAN</span>
            {payment.iban ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "iban", tab: "info" })}
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.iban}
              </button>
            ) : (
              <ClickableField
                label="IBAN"
                field="iban"
                onFieldClick={onFieldClick}
              />
            )}

            <span className="text-gray-500">BIC</span>
            {payment.bic ? (
              <button
                type="button"
                onClick={() => onFieldClick?.({ field: "bic", tab: "info" })}
                className="text-left hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
                style={{ color: textColor }}
              >
                {payment.bic}
              </button>
            ) : (
              <ClickableField
                label="BIC"
                field="bic"
                onFieldClick={onFieldClick}
              />
            )}
          </div>
        </motion.div>

        {/* Company info on right */}
        <motion.div layoutId="from-section" className="text-[11px]">
          <div className="font-medium mb-2" style={{ color: textColor }}>
            {company.name || "Your Company"}
          </div>

          <div className="flex flex-col space-y-1.5">
            {company.email ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "companyContact", tab: "info" })
                }
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors text-left"
                style={{ color: textColor }}
              >
                {company.email}
              </button>
            ) : (
              <ClickableField
                label="Contact info"
                field="companyContact"
                onFieldClick={onFieldClick}
              />
            )}

            {company.taxNumber ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "companyTaxNumber", tab: "info" })
                }
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors text-left"
                style={{ color: textColor }}
              >
                {company.taxNumber}
              </button>
            ) : (
              <ClickableField
                label="Business Tax Number"
                field="companyTaxNumber"
                onFieldClick={onFieldClick}
              />
            )}

            {company.address?.street ? (
              <button
                type="button"
                onClick={() =>
                  onFieldClick?.({ field: "companyAddress", tab: "info" })
                }
                className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors text-left"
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
          </div>
        </motion.div>
      </section>

      {/* Payment memo */}
      <motion.div
        layoutId="payment-memo"
        className="mt-8 text-[11px] text-gray-400"
      >
        {payment.paymentMemo ? (
          <button
            type="button"
            onClick={() =>
              onFieldClick?.({ field: "paymentMemo", tab: "info" })
            }
            className="hover:bg-gray-50 px-1 -mx-1 rounded transition-colors"
            style={{ color: textColor }}
          >
            {payment.paymentMemo}
          </button>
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
