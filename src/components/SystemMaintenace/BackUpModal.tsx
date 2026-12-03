
import React, { useState } from "react";
import { X } from "lucide-react";
import addIcon from "../../assets/system_maintenance/Icon (4).png"
import { COLORS, FONTS } from "../../constant";

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BackupModal: React.FC<BackupModalProps> = ({ isOpen, onClose }) => {
  const [backupType, setBackupType] = useState("Full Backup");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
    style={{color:COLORS.grey}}>
      <div className="bg-white w-full max-w-xl rounded-xl shadow-2xl relative">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-6 h-6 cursor-pointer rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center text-white transition-colors"
          >
            <X size={18} />
          </button>
          
          <h2 className="text-xl font-semibold " style={{...FONTS.headers}}>
            Tigger Manual Backup
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Start an immediate backup operation
          </p>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          
          {/* Backup Type */}
          <div>
            <label className="block text-sm font-medium  mb-2">
              Backup Type
            </label>
            <div className="relative">
              <input
                type="text"
                value={backupType}
                onChange={(e) => setBackupType(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 bg-gray-100 outline-none rounded-lg focus:outline-none focus:ring-2  focus:border-transparent"
                placeholder="Full Backup"
              />
            </div>
          </div>

          {/* Include Section */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Include
            </label>
            <div className="space-y-2">
              <div className="text-sm  py-1">Database</div>
              <div className="text-sm  py-1">Files & Documents</div>
              <div className="text-sm  py-1">Configurations</div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 cursor-pointer bg-white border border-gray-300 rounded-lg text-sm font-medium shadow-[0px_0px_15px_0px_#0000001A] transition-colors"
          >
            Cancel
          </button>
          <button 
            className="px-6 py-2.5 cursor-pointer rounded-lg text-sm font-medium text-white  transition-colors flex items-center gap-2"
            style={{background: COLORS.button_black}}
          >
            <img src={addIcon} alt="" />
            Start Backup
          </button>
        </div>

      </div>
    </div>
  );
};


export default BackupModal