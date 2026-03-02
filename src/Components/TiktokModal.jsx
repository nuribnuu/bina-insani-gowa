import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FaTiktok } from "react-icons/fa6";

const TiktokModal = ({ isOpen, onClose }) => {
  const tiktokAccounts = [
    {
      name: "SD IT Bina Insani",
      handle: "@sd.it.bina.insani",
      href: "https://www.tiktok.com/@sd.it.bina.insani?_r=1&_t=ZS-94LEYMttDQF",
      color: "from-[#EE1D52] to-[#69C9D0]",
    },
    {
      name: "TK Islam Bina Insani",
      handle: "@tkislambinainsani",
      href: "https://www.tiktok.com/@tkislambinainsani?_r=1&_t=ZS-94LET3Q7CZL",
      color: "from-[#69C9D0] to-[#EE1D52]",
    },
    {
      name: "Sekolah Islam Bina Insani",
      handle: "@sekolah.islam.bin",
      href: "https://www.tiktok.com/@sekolah.islam.bin?_r=1&_t=ZS-94LEJdrQdXE",
      color: "from-[#000000] to-[#EE1D52]",
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20"
          >
            {/* Header */}
            <div className="relative h-32 bg-black flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-0 w-24 h-24 bg-[#EE1D52] rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#69C9D0] rounded-full blur-2xl translate-x-1/2 translate-y-1/2"></div>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-2 shadow-lg">
                  <FaTiktok className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-white font-black text-xl tracking-tight">
                  Pilih Akun TikTok
                </h3>
              </div>

              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* List */}
            <div className="p-8 space-y-4">
              {tiktokAccounts.map((account, index) => (
                <motion.a
                  key={index}
                  href={account.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-black transition-all hover:shadow-xl"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center bg-linear-to-tr ${account.color} text-white shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <FaTiktok className="w-6 h-6" />
                  </div>
                  <div className="grow">
                    <h4 className="font-black text-primary-950 text-sm">
                      {account.name}
                    </h4>
                    <p className="text-xs text-gray-500">{account.handle}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-300 group-hover:text-black group-hover:translate-x-1 transition-all shadow-sm border border-gray-100">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Footer */}
            <div className="px-8 pb-8">
              <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
                Bina Insani Digital Presence
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TiktokModal;
