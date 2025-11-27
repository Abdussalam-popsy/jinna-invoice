const TEMPLATES = [
  { id: "template-001", label: "Template 001" },
  { id: "template-002", label: "Template 002" },
];

// Preview component for Template 001
const Template001Preview = () => (
  <div className="w-full h-24 rounded-lg bg-white border border-dashed border-gray-200 p-2 flex flex-col gap-1">
    {/* Header with Invoice label */}
    <div className="flex items-start justify-between">
      <div className="text-[8px] font-semibold text-gray-400">Invoice</div>
      <div className="flex flex-col gap-0.5 items-end">
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
        <div className="h-0.5 w-8 bg-gray-200 rounded" />
      </div>
    </div>
    {/* Header info lines */}
    <div className="flex items-start justify-between mt-0.5">
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-8 bg-gray-200 rounded" />
        <div className="h-0.5 w-6 bg-gray-200 rounded" />
      </div>
      <div className="flex flex-col gap-0.5 items-end">
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
        <div className="h-0.5 w-8 bg-gray-200 rounded" />
      </div>
    </div>
    {/* Separator */}
    <div className="h-px w-full bg-gray-200 mt-0.5" />
    {/* Two columns */}
    <div className="grid grid-cols-2 gap-2 mt-1">
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-14 bg-gray-200 rounded" />
        <div className="h-0.5 w-12 bg-gray-200 rounded" />
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-14 bg-gray-200 rounded" />
        <div className="h-0.5 w-12 bg-gray-200 rounded" />
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
      </div>
    </div>
    {/* Bottom lines */}
    <div className="flex gap-2 mt-auto">
      <div className="h-0.5 w-6 bg-gray-200 rounded" />
      <div className="h-0.5 w-6 bg-gray-200 rounded" />
    </div>
  </div>
);

// Preview component for Template 002
const Template002Preview = () => (
  <div className="w-full h-24 rounded-lg bg-white border border-dashed border-gray-200 p-2 flex flex-col gap-1">
    {/* Top section with lines on both sides */}
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-8 bg-gray-200 rounded" />
        <div className="h-0.5 w-6 bg-gray-200 rounded" />
      </div>
      <div className="flex flex-col gap-0.5 items-end">
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
        <div className="h-0.5 w-8 bg-gray-200 rounded" />
      </div>
    </div>
    {/* Separator */}
    <div className="h-px w-full bg-gray-200 mt-0.5" />
    {/* Two columns */}
    <div className="grid grid-cols-2 gap-2 mt-1">
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-14 bg-gray-200 rounded" />
        <div className="h-0.5 w-12 bg-gray-200 rounded" />
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
      </div>
      <div className="flex flex-col gap-0.5">
        <div className="h-0.5 w-14 bg-gray-200 rounded" />
        <div className="h-0.5 w-12 bg-gray-200 rounded" />
        <div className="h-0.5 w-10 bg-gray-200 rounded" />
      </div>
    </div>
    {/* Invoice label at bottom-left */}
    <div className="flex items-center gap-1 mt-auto">
      <div className="text-[8px] font-semibold text-gray-400">Invoice</div>
      <div className="h-0.5 w-6 bg-gray-200 rounded" />
    </div>
    {/* Bottom lines */}
    <div className="flex gap-2">
      <div className="h-0.5 w-6 bg-gray-200 rounded" />
      <div className="h-0.5 w-6 bg-gray-200 rounded" />
    </div>
  </div>
);

export function TemplatesTab({ styling, updateStyling }) {
  const getPreview = (id) => {
    switch (id) {
      case "template-001":
        return <Template001Preview />;
      case "template-002":
        return <Template002Preview />;
      default:
        return (
          <div className="w-full h-24 rounded-lg bg-white border border-dashed border-gray-200" />
        );
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-gray-500">
        Choose a template for your invoice. You can customize styling
        separately.
      </p>

      <div className="grid grid-cols-2 gap-4">
        {TEMPLATES.map(({ id, label }) => {
          const isActive = styling.template === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => updateStyling({ template: id })}
              className={`flex flex-col items-start justify-between rounded-xl border px-3 py-3 text-left h-40 bg-gray-50 ${
                isActive
                  ? "border-gray-900 shadow-[0_0_0_1px_rgba(17,24,39,1)]"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              {getPreview(id)}
              <span className="text-xs text-gray-700 mt-3">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
