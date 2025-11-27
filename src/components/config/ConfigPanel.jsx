import { LayoutGroup, motion } from "framer-motion";
import { ClipboardList, LayoutTemplate, Palette } from "lucide-react";
import { YourInfoTab } from "./YourInfoTab";
import { TemplatesTab } from "./TemplatesTab";
import { StylingTab } from "./StylingTab";
import { springGentle } from "../../utils/animations";

const tabs = [
  { id: "info", label: "Your information", icon: ClipboardList },
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "styling", label: "Styling", icon: Palette },
];

export function ConfigPanel({
  state,
  updateCompany,
  updateCompanyAddress,
  updatePayment,
  updateAdjustments,
  updateStyling,
  updateClient,
  updateClientAddress,
  addItem,
  updateItem,
  removeItem,
  activeTab,
  setActiveTab,
  focusField,
  clearFocusField,
}) {
  return (
    <aside className="w-[400px] bg-white border border-[#EFEFEF] rounded-[10px] flex flex-col h-[calc(100%-55px-80px)] overflow-hidden my-5 mt-[80px] mb-[72px] mr-[60px]">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <h2 className="text-lg font-semibold text-gray-900">Create invoice</h2>
      </div>

      {/* Tabs */}
      <div className="px-4 pt-4">
        <LayoutGroup>
          <div className="flex items-center gap-1 border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-gray-900"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon size={14} strokeWidth={1.5} />
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="config-tab-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"
                      transition={springGentle}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "info" && (
          <YourInfoTab
            company={state.company}
            payment={state.payment}
            client={state.client}
            adjustments={state.adjustments}
            updateCompany={updateCompany}
            updateCompanyAddress={updateCompanyAddress}
            updatePayment={updatePayment}
            updateAdjustments={updateAdjustments}
            updateClient={updateClient}
            updateClientAddress={updateClientAddress}
            focusField={focusField}
            clearFocusField={clearFocusField}
          />
        )}
        {activeTab === "templates" && (
          <TemplatesTab styling={state.styling} updateStyling={updateStyling} />
        )}
        {activeTab === "styling" && (
          <StylingTab styling={state.styling} updateStyling={updateStyling} />
        )}
      </div>
    </aside>
  );
}
