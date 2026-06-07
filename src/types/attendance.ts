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
