import { Modal } from "./Modal";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="Settings">
      <div className="space-y-5">
        <div>
          <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Display name</label>
          <input
            type="text"
            defaultValue="Fawzi Hatem"
            className="w-full px-4 py-2.5 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Email</label>
          <input
            type="email"
            defaultValue="fawziai@outlook.com"
            className="w-full px-4 py-2.5 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200"
          />
        </div>
        <div>
          <label className="block text-[13px] text-[#1A1F36]/40 mb-2">Language</label>
          <select className="w-full px-4 py-2.5 text-[14px] bg-[#F4F2ED]/60 ring-1 ring-[#1A1F36]/[0.04] rounded-xl focus:ring-teal-500/30 focus:bg-white focus:outline-none transition-all duration-200">
            <option>English</option>
            <option>Deutsch</option>
          </select>
        </div>
        <button className="w-full h-11 bg-[#1A1F36] text-white text-[14px] font-medium rounded-xl hover:bg-[#2A3050] transition-all duration-200 mt-2">
          Save changes
        </button>
      </div>
    </Modal>
  );
}
