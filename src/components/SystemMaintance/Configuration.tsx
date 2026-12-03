"use client";

import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";

import {
  selectBackupSettings,
  toggleAutomatedBackup,
  toggleBackupVerification,
  toggleEmailNotifications,

  // ✅ ADDED — Redux function import (kept everything else same)
  // updateField,
  updateSettings,

} from "../SystemMaintance/Redux/backupSlice";

import { COLORS, FONTS } from "../../constant/index";
import { Settings } from "lucide-react";

export default function BackupConfiguration() {
  const dispatch = useDispatch<AppDispatch>();
  const settings = useSelector((state: RootState) => selectBackupSettings(state));
  dispatch(updateSettings(settings));


  // ✅ ADDED — update a single field (no UI change)
  // const handleFieldUpdate = (key: keyof typeof settings, value: any) => {
  //   dispatch(updateField({ key, value }));
  // };

  // ✅ ADDED — update entire object (no UI change)
  const handleSaveAll = () => {
    dispatch(updateSettings(settings));
  };
  return (
    <div className="bg-gray-50 w-full">
      <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm w-full">

        <h1
          className="mb-1 text-lg md:text-xl"
          style={{ ...FONTS.card_headers, color: COLORS.primary_black }}
        >
          Backup Configuration
        </h1>

        <p
          className="mb-6 md:mb-8 text-sm md:text-base"
          style={{ ...FONTS.headers_description, color: "#6b7280" }}
        >
          System backup and recovery settings
        </p>

        <div className="space-y-8 w-full">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Full Backup Schedule
              </label>
              <input
                type="text"
                value={settings.fullBackupSchedule as string}
                readOnly
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{
                  ...FONTS.Table_Body,
                  color: COLORS.primary_black,
                  fontSize: "14px",
                }}
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Incremental Backup Schedule
              </label>
              <input
                type="text"
                value={settings.incrementalBackupSchedule as string}
                readOnly
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: COLORS.primary_black, fontSize: "14px" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Full Backup Retention (Days)
              </label>
              <input
                type="number"
                value={settings.fullBackupRetentionDays as number}
                readOnly
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: COLORS.primary_black, fontSize: "14px" }}
              />
            </div>

            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                End Date & Time
              </label>
              <input
                type="text"
                value={settings.endDateTime as string}
                readOnly
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: COLORS.primary_black, fontSize: "14px" }}
              />
            </div>
          </div>

          <div className="w-full">
            <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
              Storage Location
            </label>
            <input
              type="text"
              value={settings.storageLocation as string}
              readOnly
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
              style={{ ...FONTS.Table_Body, color: COLORS.primary_black, fontSize: "14px" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Encryption
              </label>
              <div
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: "#374151", fontSize: "14px" }}
              >
                {settings.encryption}
              </div>
            </div>

            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Compression
              </label>
              <div
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: "#374151", fontSize: "14px" }}
              >
                {settings.compression}
              </div>
            </div>

            <div className="w-full">
              <label className="mb-2 block" style={{ ...FONTS.chart_values, color: "#374151" }}>
                Verification
              </label>
              <div
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg"
                style={{ ...FONTS.Table_Body, color: "#374151", fontSize: "14px" }}
              >
                {settings.verification}
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-4 w-full">

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3
                  style={{ ...FONTS.Table_Header, fontSize: "14px", color: COLORS.primary_black }}
                >
                  Automated Backup
                </h3>
                <p style={{ ...FONTS.chart_values, color: "#6b7280" }}>
                  Run scheduled backups automatically
                </p>
              </div>

              <button
                onClick={() => dispatch(toggleAutomatedBackup())}
                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: settings.automatedBackup
                    ? COLORS.primary_black
                    : "#d1d5db",
                }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.automatedBackup ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3
                  style={{ ...FONTS.Table_Header, fontSize: "14px", color: COLORS.primary_black }}
                >
                  Backup Verification
                </h3>
                <p style={{ ...FONTS.chart_values, color: "#6b7280" }}>
                  Verify backup integrity after completion
                </p>
              </div>

              <button
                onClick={() => dispatch(toggleBackupVerification())}
                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: settings.backupVerification
                    ? COLORS.primary_black
                    : "#d1d5db",
                }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.backupVerification ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3
                  style={{ ...FONTS.Table_Header, fontSize: "14px", color: COLORS.primary_black }}
                >
                  Email Notifications
                </h3>
                <p style={{ ...FONTS.chart_values, color: "#6b7280" }}>
                  Send alerts on backup completion/failure
                </p>
              </div>

              <button
                onClick={() => dispatch(toggleEmailNotifications())}
                className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer"
                style={{
                  backgroundColor: settings.emailNotifications
                    ? COLORS.primary_black
                    : "#d1d5db",
                }}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.emailNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex justify-end pt-4 md:pt-6">
            <button
              onClick={handleSaveAll}   // ✅ Connected here

              className="flex items-center gap-2 px-6 py-2.5 rounded-lg cursor-pointer"
              style={{
                backgroundColor: COLORS.primary_black,
                color: "white",
                ...FONTS.button_Text,
              }}
            >
              <Settings/>
              Update Configuration
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
