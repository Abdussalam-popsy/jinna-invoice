import { useState } from "react";
import { Download, ChevronDown } from "lucide-react";
import { Template001 } from "../templates/Template001";
import { Template002 } from "../templates/Template002";

const templates = {
  "template-001": { component: Template001, label: "Template 001" },
  "template-002": { component: Template002, label: "Template 002" },
};

export function InvoicePreview({
  state,
  subtotal,
  total,
  onFieldClick,
  updateItem,
  removeItem,
  updateInvoice,
  updateClient,
  updateCompany,
}) {
  const { company, client, invoice, items, payment, adjustments, styling } =
    state;
  const [showShareMenu, setShowShareMenu] = useState(false);

  // Get the selected template, fallback to template-001
  const currentTemplate =
    templates[styling.template] || templates["template-001"];
  const TemplateComponent = currentTemplate.component;

  return (
    <div className="flex-1 flex justify-center py-10 overflow-auto">
      {/* Container that holds both header and invoice at same width */}
      <div className="flex flex-col gap-2">
        {/* Header - same width as invoice */}
        <div className="w-[595px] flex items-center justify-between">
          {/* Preview and Template pills */}
          <div className="flex items-center gap-[3px]">
            <span
              className="px-2 py-1 text-xs font-medium text-white uppercase tracking-tight"
              style={{
                backgroundColor: "#353535",
                borderRadius: "25px 4px 4px 25px",
                letterSpacing: "-0.03em",
              }}
            >
              Preview
            </span>
            <span
              className="px-2 py-1 text-xs font-medium text-white uppercase tracking-tight"
              style={{
                backgroundColor: "#C0C0C0",
                borderRadius: "4px 25px 25px 4px",
                letterSpacing: "-0.03em",
              }}
            >
              {currentTemplate.label}
            </span>
          </div>

          {/* Download and Share buttons */}
          <div className="flex items-center gap-2">
            {/* Download button */}
            <button
              type="button"
              className="w-[26px] h-[26px] flex items-center justify-center text-white rounded-full"
              style={{ backgroundColor: "#C0C0C0" }}
              title="Download"
            >
              <Download size={14} strokeWidth={1.5} />
            </button>

            {/* Share button with dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="flex items-center gap-2 px-2 py-1 text-xs font-medium text-white rounded-full"
                style={{ backgroundColor: "#353535", letterSpacing: "-0.03em" }}
              >
                <span>Share</span>
                <ChevronDown size={12} strokeWidth={1.5} />
              </button>

              {showShareMenu && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowShareMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1 overflow-hidden">
                    <button className="w-full px-4 py-2.5 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors">
                      Copy link
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors">
                      Send via email
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-xs text-gray-700 hover:bg-gray-50 transition-colors">
                      Export as PDF
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Invoice Template */}
        <TemplateComponent
          company={company}
          client={client}
          invoice={invoice}
          items={items}
          payment={payment}
          adjustments={adjustments}
          styling={styling}
          subtotal={subtotal}
          total={total}
          onFieldClick={onFieldClick}
          updateItem={updateItem}
          removeItem={removeItem}
          updateInvoice={updateInvoice}
          updateClient={updateClient}
          updateCompany={updateCompany}
        />
      </div>
    </div>
  );
}
