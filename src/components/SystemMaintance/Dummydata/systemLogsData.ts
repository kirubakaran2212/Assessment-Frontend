// Types
export interface Log {
  timestamp: string;
  level: "INFO" | "WARNING" | "ERROR";
  service: string;
  message: string;
  details: string;
}

// Dummy data
export const systemLogsData: Log[] = [
  {
    timestamp: "2024-11-10 14:32:18",
    level: "INFO",
    service: "API Gateway",
    message: "Health check completed successfully",
    details: "All endpoints responding normally",
  },
  {
    timestamp: "2024-11-10 14:30:45",
    level: "WARNING",
    service: "Database",
    message: "Slow query detected",
    details: "Query execution time: 2.5s on employees table",
  },
  {
    timestamp: "2024-11-10 14:25:12",
    level: "INFO",
    service: "Backup Service",
    message: "Incremental backup started",
    details: "Backing up changes since 2024-11-09 14:00:00",
  },
  {
    timestamp: "2024-11-10 14:20:33",
    level: "ERROR",
    service: "Email Service",
    message: "SMTP connection failed",
    details: "Failed to connect to smtp.sendgrid.net:587",
  },
  {
    timestamp: "2024-11-10 14:15:22",
    level: "INFO",
    service: "Cache Service",
    message: "Cache cleared successfully",
    details: "Cleared 15,234 cached entries",
  },
];
