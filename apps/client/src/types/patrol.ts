export interface Elder {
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

export interface VisitTask {
  id: string;
  elderId: string;
  date: string;
  type: 'phone' | 'door' | 'observe';
  status: 'pending' | 'completed' | 'skipped';
  caregiverId: string;
  caregiverName: string;
  order: number;
}

export interface VisitRecord {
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

export interface RiskAlert {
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

export interface MapElder {
  elder: Elder;
  task: VisitTask | null;
  lastRecord: VisitRecord | null;
  consecutiveNoAnswer: number;
  position: { x: number; y: number };
}

export interface PatrolStats {
  totalElders: number;
  pendingCount: number;
  completedCount: number;
  riskCount: number;
  phoneCount: number;
  doorCount: number;
  observeCount: number;
}

export interface CreateVisitRecordDto {
  taskId: string;
  elderId: string;
  caregiverId: string;
  methods: ('doorbell' | 'phone' | 'neighbor' | 'photo')[];
  result: 'answered' | 'no_answer' | 'other';
  notes: string;
  photoUrl?: string;
}

export type VisitType = 'phone' | 'door' | 'observe';
export type RiskLevel = 'normal' | 'yellow' | 'red';
export type TaskStatus = 'pending' | 'completed' | 'skipped';
export type VisitMethod = 'doorbell' | 'phone' | 'neighbor' | 'photo';
export type VisitResult = 'answered' | 'no_answer' | 'other';
