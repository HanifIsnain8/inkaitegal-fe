export interface DashboardDojo {
  totalMember: number;
  totalCoach: number;
  totalAchievement: number;
  totalNews: number;
}

export interface DashboardPusat {
  totalDojo: number;
  totalMember: number;
  totalCoach: number;
  totalAchievement: number;
}

export interface AttendanceTrend {
  label: string;
  totalAttendees: number;
}