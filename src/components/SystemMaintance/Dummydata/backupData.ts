// Types
export interface BackupSettings {
  fullBackupSchedule: string;
  incrementalBackupSchedule: string;
  fullBackupRetentionDays: number;
  endDateTime: string;
  storageLocation: string;
  encryption: string;
  compression: string;
  verification: string;
  automatedBackup: boolean;
  backupVerification: boolean;
  emailNotifications: boolean;
}

// Dummy data
export const backupSettingsData: BackupSettings = {
  fullBackupSchedule: "Every Sunday 02:00 AM",
  incrementalBackupSchedule: "Every 12 hours",
  fullBackupRetentionDays: 90,
  endDateTime: "30",
  storageLocation: "Amazon S3 (us-east-1)",
  encryption: "AES-256",
  compression: "Enabled",
  verification: "Automatic",
  automatedBackup: true,
  backupVerification: true,
  emailNotifications: true,
};
