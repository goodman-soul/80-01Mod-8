export class ElderDto {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  address: string;
  building: string;
  unit: string;
  floor: number;
  room: string;
  lat: number;
  lng: number;
  phone: string;
  familyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  areaManager: {
    name: string;
    phone: string;
  };
  riskLevel: 'normal' | 'yellow' | 'red';
  healthNotes: string;
  photoUrl: string;
}

export class VisitTaskDto {
  id: string;
  elderId: string;
  date: string;
  type: 'phone' | 'door' | 'observe';
  status: 'pending' | 'completed' | 'skipped';
  caregiverId: string;
  caregiverName: string;
  order: number;
}

export class VisitRecordDto {
  id: string;
  taskId: string;
  elderId: string;
  caregiverId: string;
  methods: ('doorbell' | 'phone' | 'neighbor' | 'photo')[];
  result: 'answered' | 'no_answer' | 'other';
  notes: string;
  photoUrl: string;
  timestamp: string;
}

export class RiskAlertDto {
  id: string;
  elderId: string;
  elderName: string;
  elderAddress: string;
  reason: string;
  consecutiveNoAnswer: number;
  notifiedFamily: boolean;
  notifiedManager: boolean;
  createdAt: string;
  resolved: boolean;
}

export class CreateVisitRecordDto {
  taskId: string;
  elderId: string;
  caregiverId: string;
  methods: ('doorbell' | 'phone' | 'neighbor' | 'photo')[];
  result: 'answered' | 'no_answer' | 'other';
  notes: string;
  photoUrl?: string;
}

export class MapElderDto {
  elder: ElderDto;
  task: VisitTaskDto | null;
  lastRecord: VisitRecordDto | null;
  consecutiveNoAnswer: number;
  position: { x: number; y: number };
}

export class PatrolStatsDto {
  totalElders: number;
  pendingCount: number;
  completedCount: number;
  riskCount: number;
  phoneCount: number;
  doorCount: number;
  observeCount: number;
}
