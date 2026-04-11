"use client";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";

export default function MessageModal({ isOpen, onClose, title, message, type = "success" }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/30 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm bg-white rounded-[2rem] p-8 shadow-2xl border border-gray-100 text-center"
          >
            <button onClick={onClose} className="absolute top-5 right-5 text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>

            <div className="flex justify-center mb-5">
              <div className={`p-4 rounded-full ${type === 'success' ? 'bg-cyan-50' : 'bg-red-50'}`}>
                {type === "success" ? (
                  <CheckCircle2 className="w-12 h-12 text-cyan-500" />
                ) : (
                  <XCircle className="w-12 h-12 text-red-500" />
                )}
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-500 text-sm mb-8">{message}</p>

            <button
              onClick={onClose}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all shadow-lg shadow-gray-200 ${
                type === "success" ? "bg-cyan-500 hover:bg-cyan-600" : "bg-red-500 hover:bg-red-600"
              }`}
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}