import React from "react";
import { X } from "lucide-react";
import Button from "../ui/button/Button";

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
  onSearch: () => void;
  children: React.ReactNode;
}

export default function FilterModal({
  isOpen,
  onClose,
  onClear,
  onSearch,
  children,
}: FilterModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 sm:p-0">
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">Safeguard Rules</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={onClear}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-md hover:bg-gray-50 transition-colors"
            >
              <X size={14} /> Clear all filters
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end">
          <Button variant="primary" onClick={onSearch} className="px-6">
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}
