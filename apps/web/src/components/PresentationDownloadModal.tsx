import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IoCloseOutline,
  IoMailOutline,
  IoCheckmarkCircle,
  IoSendOutline
} from 'react-icons/io5';
import API from '../services/api';

interface PresentationDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialName?: string;
  initialEmail?: string;
  initialCompany?: string;
}

export const PresentationDownloadModal: React.FC<PresentationDownloadModalProps> = ({
  isOpen,
  onClose,
  initialName = '',
  initialEmail = '',
  initialCompany = ''
}) => {
  const [editedName, setEditedName] = useState<string | null>(null);
  const [editedEmail, setEditedEmail] = useState<string | null>(null);
  const [purpose, setPurpose] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const name = editedName ?? initialName;
  const email = editedEmail ?? initialEmail;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPurpose = purpose.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email ID.');
      return;
    }

    setLoading(true);
    try {
      await API.presentationRequests.create({
        name: trimmedName,
        email: trimmedEmail,
        purpose: trimmedPurpose || undefined,
        companyName: initialCompany || undefined
      });
      setSuccess(true);
    } catch (err) {
      console.error('Presentation request error:', err);
      setError('Unable to send right now. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setSuccess(false);
    setError('');
    setEditedName(null);
    setEditedEmail(null);
    setPurpose('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#12301f]/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className="bg-[#fbfefc] rounded-2xl border border-[#d8ede0] p-7 sm:p-8 max-w-md w-full shadow-2xl relative text-left overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#166534] via-[#15803d] to-[#7bdca3]" />

            <button
              type="button"
              onClick={handleModalClose}
              className="absolute top-5 right-5 text-[#4a6556] hover:text-[#12301f] cursor-pointer p-1 rounded-lg hover:bg-[#eefaf3] transition-colors bg-transparent border-0"
              aria-label="Close modal"
            >
              <IoCloseOutline size={22} />
            </button>

            {success ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#e0f4e8] text-[#15803d] flex items-center justify-center">
                  <IoCheckmarkCircle size={36} />
                </div>

                <div>
                  <span className="px-3 py-1 rounded-full bg-[#e0f4e8] text-[#15803d] text-xs font-bold uppercase tracking-wider border border-[#d8ede0]">
                    Shared via Email
                  </span>
                  <h3 className="text-2xl font-bold text-[#12301f] mt-2.5">
                    Presentation Sent!
                  </h3>
                  <p className="text-sm text-[#4a6556] mt-1.5 leading-relaxed">
                    Thank you, <strong className="text-[#12301f]">{name}</strong>! We have shared the StackPilot AI Product Presentation (PPT) directly to{' '}
                    <strong className="text-[#15803d]">{email}</strong>.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#eefaf3] border border-[#d8ede0] text-left text-xs space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[#4a6556]">Recipient:</span>
                    <span className="font-semibold text-[#12301f]">{email}</span>
                  </div>
                  {purpose.trim() && (
                    <div className="flex justify-between items-start gap-3">
                      <span className="text-[#4a6556] shrink-0">Purpose:</span>
                      <span className="font-medium text-[#12301f] text-right">{purpose.trim()}</span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleModalClose}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-[#166534] to-[#1a9449] hover:from-[#124f29] hover:to-[#157a3b] text-white font-semibold text-sm transition-all cursor-pointer border-0"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <span className="px-3 py-1 rounded-full bg-[#e0f4e8] text-[#15803d] text-xs font-semibold inline-flex items-center gap-1.5">
                    <IoMailOutline size={14} /> Shared via Email
                  </span>
                  <h3 className="text-2xl font-bold text-[#12301f] mt-2.5">
                    Request Product Deck (PPT)
                  </h3>
                  <p className="text-sm text-[#4a6556] mt-1 leading-relaxed">
                    Enter your name and email ID below and we will send the StackPilot AI presentation deck straight to your inbox.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#12301f] mb-1">
                      Name <span className="text-[#15803d]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => {
                        setEditedName(e.target.value);
                        setError('');
                      }}
                      className="w-full !bg-white !text-[#12301f] border !border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#12301f] mb-1">
                      Email ID <span className="text-[#15803d]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => {
                        setEditedEmail(e.target.value);
                        setError('');
                      }}
                      className="w-full !bg-white !text-[#12301f] border !border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#12301f] mb-1">
                      Purpose <span className="font-normal text-[#4a6556]">(Optional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Evaluating StackPilot AI for our software agency, team demo..."
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full !bg-white !text-[#12301f] border !border-[#d8ede0] rounded-lg px-3.5 py-2.5 text-sm outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#166534] to-[#1a9449] hover:from-[#124f29] hover:to-[#157a3b] text-white font-semibold text-sm transition-all cursor-pointer border-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sharing PPT via Email...
                      </>
                    ) : (
                      <>
                        <IoSendOutline size={16} />
                        Send PPT to My Email
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PresentationDownloadModal;
