import { UploadCloud, Check } from "lucide-react";

const FONT_OPTIONS = [
  { id: "default", label: "Aa", subtitle: "Sans-serif" },
  { id: "serif", label: "Aa", subtitle: "Serif" },
  { id: "mono", label: "Aa", subtitle: "Mono" },
];

const COLORS = [
  "#9CA3AF",
  "#4B5563",
  "#111827",
  "#6366F1",
  "#EC4899",
  "#22C55E",
  "#0EA5E9",
  "#F97316",
  "#FACC15",
];

export function StylingTab({ styling, updateStyling }) {
  const handleToggle = (field) => () => {
    updateStyling({ [field]: !styling[field] });
  };

  return (
    <div className="space-y-6">
      {/* Fonts */}
      <section>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Font</h3>
        <div className="flex gap-4">
          {FONT_OPTIONS.map((font) => {
            const active = styling.font === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => updateStyling({ font: font.id })}
                className={`flex-1 rounded-xl border px-4 py-3 text-left ${
                  active
                    ? "border-gray-900 bg-gray-50 shadow-[0_0_0_1px_rgba(17,24,39,1)]"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div className="text-2xl mb-1">{font.label}</div>
                <div className="text-[11px] text-gray-500">{font.subtitle}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Logo */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900">Logo</h3>
          <label className="flex items-center gap-2 text-xs text-gray-600">
            <span>Show logo</span>
            <button
              type="button"
              onClick={handleToggle("showLogo")}
              className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-colors ${
                styling.showLogo
                  ? "bg-gray-900 border-gray-900"
                  : "bg-gray-200 border-gray-200"
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-white transform transition-transform ${
                  styling.showLogo ? "translate-x-3" : "translate-x-0.5"
                }`}
              />
            </button>
          </label>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-16 h-12 rounded-lg bg-gray-900" />
          <div className="flex-1">
            <div className="text-xs text-gray-800">
              {styling.logoName || "Jinna_logo.png"}
            </div>
            <div className="text-[11px] text-gray-500">
              {styling.logo ? "Uploaded" : "800kb"}
            </div>
          </div>
          <button
            type="button"
            className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
          >
            <UploadCloud size={16} />
          </button>
        </div>
      </section>

      {/* Color */}
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-gray-900">Text Color</h3>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((color) => {
            const active = styling.color === color;
            return (
              <button
                key={color}
                type="button"
                onClick={() => updateStyling({ color })}
                className={`relative w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  active ? "border-gray-900 shadow-sm" : "border-transparent"
                }`}
                style={{ backgroundColor: color }}
              >
                {active && (
                  <Check
                    size={14}
                    strokeWidth={2}
                    className={
                      color === "#FFFFFF" ? "text-gray-900" : "text-white"
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Signature */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900">Signature</h3>
          <label className="flex items-center gap-2 text-xs text-gray-600">
            <span>Show signature</span>
            <button
              type="button"
              onClick={handleToggle("showSignature")}
              className={`relative inline-flex h-4 w-7 items-center rounded-full border transition-colors ${
                styling.showSignature
                  ? "bg-gray-900 border-gray-900"
                  : "bg-gray-200 border-gray-200"
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-white transform transition-transform ${
                  styling.showSignature ? "translate-x-3" : "translate-x-0.5"
                }`}
              />
            </button>
          </label>
        </div>

        <input
          type="text"
          placeholder="Write your name"
          value={styling.signatureName || ""}
          onChange={(e) => updateStyling({ signatureName: e.target.value })}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-gray-900"
        />

        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
            <input
              type="radio"
              name="signature-style"
              className="h-3 w-3"
              checked={styling.signatureStyle === "style-1"}
              onChange={() => updateStyling({ signatureStyle: "style-1" })}
            />
            <span
              className="text-gray-600"
              style={{ fontFamily: '"Dancing Script", "SignPainter", cursive' }}
            >
              Signature
            </span>
          </div>
          <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2">
            <input
              type="radio"
              name="signature-style"
              className="h-3 w-3"
              checked={styling.signatureStyle === "style-2"}
              onChange={() => updateStyling({ signatureStyle: "style-2" })}
            />
            <span
              className="text-gray-600"
              style={{
                fontFamily: '"Dancing Script", "SignPainter", cursive',
                fontStyle: "italic",
              }}
            >
              Signature
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
