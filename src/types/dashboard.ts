export interface DashboardDojo {
  totalKarateka: number;
  totalStudent: number;
  totalCoach: number;
  activeKarateka: number;
  inactiveKarateka: number;
  totalAchievement: number;
  totalNews: number;
}

export interface DashboardPusat {
  totalDojo: number;
  totalKarateka: number;
  totalStudent: number;
  totalCoach: number;
  activeKarateka: number;
  inactiveKarateka: number;
  totalAchievement: number;
  totalNews: number;
}

export interface AttendanceTrend {
  label: string;
  totalAttendees: number;
}