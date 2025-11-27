import { useState, useEffect, useCallback } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { InvoicePreview } from "./components/layout/InvoicePreview";
import { ConfigPanel } from "./components/config/ConfigPanel";
import { Toast } from "./components/ui/Toast";
import { useInvoice } from "./hooks/useInvoice";
import { useToast } from "./hooks/useToast";
import { fieldMappings } from "./config/fieldMappings";

function App() {
  const {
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
  } = useInvoice();

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  // Config panel tab state (lifted from ConfigPanel)
  const [activeTab, setActiveTab] = useState("info");

  // Field to focus after tab switch
  const [focusField, setFocusField] = useState(null);

  // Toast
  const {
    show: showToast,
    message: toastMessage,
    showToast: triggerToast,
  } = useToast();

  // Track state changes for auto-save toast
  const [isInitialMount, setIsInitialMount] = useState(true);

  useEffect(() => {
    if (isInitialMount) {
      setIsInitialMount(false);
      return;
    }
    // Show toast when state changes (after initial mount)
    triggerToast("Saved automatically");
  }, [state.company, state.payment, state.client, state.items, state.styling]);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (!desktop) {
        setSidebarOpen(false);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle field click from preview
  const handleFieldClick = useCallback(
    ({ field }) => {
      const mapping = fieldMappings[field];
      if (!mapping) {
        console.warn("No mapping found for field:", field);
        return;
      }

      // Handle special actions
      if (mapping.action === "add") {
        addItem();
        triggerToast("Item added");
        return;
      }

      // Switch to the correct tab
      setActiveTab(mapping.tab);

      // Set the field to focus (will be picked up by the tab component)
      setFocusField({
        section: mapping.section,
        field: mapping.field,
      });
    },
    [addItem, triggerToast]
  );

  // Clear focus field after it's been used
  const clearFocusField = useCallback(() => {
    setFocusField(null);
  }, []);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        isDesktop={isDesktop}
      />

      {/* Mobile overlay */}
      {!isDesktop && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-12 border-b border-gray-200 bg-white flex items-center px-4">
          <h1 className="text-sm font-medium text-gray-900">New Invoice</h1>
        </header>

        {/* Content area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Invoice Preview */}
          <InvoicePreview
            state={state}
            subtotal={subtotal}
            total={total}
            onFieldClick={handleFieldClick}
            updateItem={updateItem}
            removeItem={removeItem}
            updateInvoice={updateInvoice}
            updateClient={updateClient}
            updateCompany={updateCompany}
          />

          {/* Config Panel */}
          <ConfigPanel
            state={state}
            updateCompany={updateCompany}
            updateCompanyAddress={updateCompanyAddress}
            updatePayment={updatePayment}
            updateAdjustments={updateAdjustments}
            updateStyling={updateStyling}
            updateClient={updateClient}
            updateClientAddress={updateClientAddress}
            addItem={addItem}
            updateItem={updateItem}
            removeItem={removeItem}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            focusField={focusField}
            clearFocusField={clearFocusField}
          />
        </div>
      </div>

      {/* Toast */}
      <Toast show={showToast} message={toastMessage} />
    </div>
  );
}

export default App;
