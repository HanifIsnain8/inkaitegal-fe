export interface Attendance {
  attendanceId: string;
  status: number;
  karateka: {
    karatekaId: string;
    name: string;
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

export interface KaratekaAttendance {
  attendanceId: string;
  status: number;
  training: {
    trainingId: string;
    title: string;
    trainingStart: string;
    dojo: {
      dojoId: string;
      dojoName: string;
    };
    instructor: {
      karatekaId: string;
      name: string;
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
  prediction?: "ACTIVE" | "INACTIVE";
}
