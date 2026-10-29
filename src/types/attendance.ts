export interface Attendance {
  attendanceId: string;
  status: number;
  karateka: {
    karatekaId: string;
    name: string;
    dojo: {
      dojoId: string;
      dojoName: string;
    };
  };
}

export interface GetAttendanceResponse {
  status: string;
  message: string;
  data: Attendance[];
}

export interface UpdateAttendanceRequest {
  attendances: {
    attendanceId: string;
    status: number;
  }[];
}

export interface Coach {
  karatekaId: string;
  name: string;
  belt: string;
}

export interface KaratekaAttendance {
  attendanceId: string;
  status: number;
  training: {
    trainingId: string;
    title: string;
    trainingStart: string;
    trainingEnd: string;
    coaches: Coach[];
    dojo: {
      dojoId: string;
      dojoName: string;
    };
  };
}

export interface GetKaratekaAttendanceResponse {
  status: string;
  message: string;
  data: KaratekaAttendance[];
}

export interface AttendanceRecap {
  karatekaId: string;
  name: string;
  totalAttendance: number;
  notMarked: number;
  present: number;
  sick: number;
  permission: number;
  absent: number;
  attendanceRate: number;
}

export interface AttendanceRecapAi {
  karatekaId: string;
  name: string;
  belt: string;
  joinedAt: string;
  competitions: string;
  achievements: string;
  lastAttendances: number;
  prediction?: "ACTIVE" | "INACTIVE";
}
