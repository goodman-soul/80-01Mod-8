import { Injectable } from '@nestjs/common';
import {
  ElderDto,
  VisitTaskDto,
  VisitRecordDto,
  RiskAlertDto,
  CreateVisitRecordDto,
  MapElderDto,
  PatrolStatsDto,
} from './patrol.dto';

const MOCK_ELDERS: ElderDto[] = [
  {
    id: 'e001', name: '王淑芬', age: 82, gender: 'female',
    address: '幸福社区3栋1单元501', building: '3栋', unit: '1单元', floor: 5, room: '501',
    lat: 31.2304, lng: 121.4737, phone: '13800001001',
    familyContact: { name: '王磊', phone: '13900001001', relation: '儿子' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'normal', healthNotes: '高血压，需定期服药', photoUrl: '',
  },
  {
    id: 'e002', name: '李德明', age: 78, gender: 'male',
    address: '幸福社区3栋2单元302', building: '3栋', unit: '2单元', floor: 3, room: '302',
    lat: 31.2305, lng: 121.4740, phone: '13800001002',
    familyContact: { name: '李娟', phone: '13900001002', relation: '女儿' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'yellow', healthNotes: '糖尿病，行动不便', photoUrl: '',
  },
  {
    id: 'e003', name: '张桂兰', age: 85, gender: 'female',
    address: '幸福社区5栋1单元201', building: '5栋', unit: '1单元', floor: 2, room: '201',
    lat: 31.2300, lng: 121.4745, phone: '13800001003',
    familyContact: { name: '张伟', phone: '13900001003', relation: '儿子' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'red', healthNotes: '心脏病史，听力障碍', photoUrl: '',
  },
  {
    id: 'e004', name: '陈福生', age: 79, gender: 'male',
    address: '幸福社区5栋2单元403', building: '5栋', unit: '2单元', floor: 4, room: '403',
    lat: 31.2301, lng: 121.4748, phone: '13800001004',
    familyContact: { name: '陈静', phone: '13900001004', relation: '儿媳' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'normal', healthNotes: '轻度关节炎', photoUrl: '',
  },
  {
    id: 'e005', name: '赵秀英', age: 88, gender: 'female',
    address: '幸福社区7栋1单元101', building: '7栋', unit: '1单元', floor: 1, room: '101',
    lat: 31.2298, lng: 121.4750, phone: '13800001005',
    familyContact: { name: '赵刚', phone: '13900001005', relation: '孙子' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'yellow', healthNotes: '腿脚不便，独居15年', photoUrl: '',
  },
  {
    id: 'e006', name: '孙文华', age: 76, gender: 'male',
    address: '幸福社区7栋1单元601', building: '7栋', unit: '1单元', floor: 6, room: '601',
    lat: 31.2297, lng: 121.4751, phone: '13800001006',
    familyContact: { name: '孙丽', phone: '13900001006', relation: '女儿' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'normal', healthNotes: '身体尚可，偶有头晕', photoUrl: '',
  },
  {
    id: 'e007', name: '周美玲', age: 83, gender: 'female',
    address: '幸福社区1栋1单元301', building: '1栋', unit: '1单元', floor: 3, room: '301',
    lat: 31.2310, lng: 121.4730, phone: '13800001007',
    familyContact: { name: '周明', phone: '13900001007', relation: '儿子' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'normal', healthNotes: '高血压，记忆力减退', photoUrl: '',
  },
  {
    id: 'e008', name: '吴国强', age: 80, gender: 'male',
    address: '幸福社区1栋2单元502', building: '1栋', unit: '2单元', floor: 5, room: '502',
    lat: 31.2309, lng: 121.4733, phone: '13800001008',
    familyContact: { name: '吴芳', phone: '13900001008', relation: '女儿' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'red', healthNotes: '中风康复期，需密切观察', photoUrl: '',
  },
  {
    id: 'e009', name: '郑兰香', age: 86, gender: 'female',
    address: '幸福社区9栋1单元102', building: '9栋', unit: '1单元', floor: 1, room: '102',
    lat: 31.2295, lng: 121.4755, phone: '13800001009',
    familyContact: { name: '郑浩', phone: '13900001009', relation: '侄子' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'normal', healthNotes: '轻度白内障', photoUrl: '',
  },
  {
    id: 'e010', name: '黄志远', age: 77, gender: 'male',
    address: '幸福社区9栋2单元203', building: '9栋', unit: '2单元', floor: 2, room: '203',
    lat: 31.2294, lng: 121.4758, phone: '13800001010',
    familyContact: { name: '黄婷', phone: '13900001010', relation: '女儿' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'normal', healthNotes: '慢性支气管炎', photoUrl: '',
  },
  {
    id: 'e011', name: '刘凤英', age: 91, gender: 'female',
    address: '幸福社区2栋1单元101', building: '2栋', unit: '1单元', floor: 1, room: '101',
    lat: 31.2307, lng: 121.4735, phone: '13800001011',
    familyContact: { name: '刘强', phone: '13900001011', relation: '儿子' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'yellow', healthNotes: '高龄，行动迟缓', photoUrl: '',
  },
  {
    id: 'e012', name: '杨建平', age: 74, gender: 'male',
    address: '幸福社区6栋1单元401', building: '6栋', unit: '1单元', floor: 4, room: '401',
    lat: 31.2299, lng: 121.4746, phone: '13800001012',
    familyContact: { name: '杨洋', phone: '13900001012', relation: '儿子' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'normal', healthNotes: '心脏支架术后', photoUrl: '',
  },
  {
    id: 'e013', name: '何玉珍', age: 84, gender: 'female',
    address: '幸福社区4栋1单元303', building: '4栋', unit: '1单元', floor: 3, room: '303',
    lat: 31.2303, lng: 121.4742, phone: '13800001013',
    familyContact: { name: '何军', phone: '13900001013', relation: '儿子' },
    areaManager: { name: '张阿姨', phone: '13700001001' },
    riskLevel: 'normal', healthNotes: '骨质疏松', photoUrl: '',
  },
  {
    id: 'e014', name: '马德荣', age: 81, gender: 'male',
    address: '幸福社区8栋1单元501', building: '8栋', unit: '1单元', floor: 5, room: '501',
    lat: 31.2296, lng: 121.4753, phone: '13800001014',
    familyContact: { name: '马晓燕', phone: '13900001014', relation: '女儿' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'normal', healthNotes: '前列腺术后恢复', photoUrl: '',
  },
  {
    id: 'e015', name: '田淑芳', age: 87, gender: 'female',
    address: '幸福社区8栋2单元101', building: '8栋', unit: '2单元', floor: 1, room: '101',
    lat: 31.2295, lng: 121.4756, phone: '13800001015',
    familyContact: { name: '田磊', phone: '13900001015', relation: '儿子' },
    areaManager: { name: '刘姐', phone: '13700001002' },
    riskLevel: 'red', healthNotes: '阿尔茨海默症早期', photoUrl: '',
  },
];

const MOCK_POSITIONS: Record<string, { x: number; y: number }> = {
  e001: { x: 22, y: 28 },
  e002: { x: 38, y: 28 },
  e003: { x: 22, y: 48 },
  e004: { x: 38, y: 48 },
  e005: { x: 22, y: 68 },
  e006: { x: 38, y: 68 },
  e007: { x: 22, y: 12 },
  e008: { x: 38, y: 12 },
  e009: { x: 22, y: 85 },
  e010: { x: 38, y: 85 },
  e011: { x: 55, y: 18 },
  e012: { x: 55, y: 58 },
  e013: { x: 72, y: 38 },
  e014: { x: 72, y: 72 },
  e015: { x: 88, y: 72 },
};

const today = () => new Date().toISOString().split('T')[0];

const MOCK_TASKS: VisitTaskDto[] = [
  { id: 't001', elderId: 'e001', date: today(), type: 'phone', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 1 },
  { id: 't002', elderId: 'e002', date: today(), type: 'door', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 2 },
  { id: 't003', elderId: 'e003', date: today(), type: 'observe', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 1 },
  { id: 't004', elderId: 'e004', date: today(), type: 'phone', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 2 },
  { id: 't005', elderId: 'e005', date: today(), type: 'door', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 3 },
  { id: 't006', elderId: 'e006', date: today(), type: 'phone', status: 'completed', caregiverId: 'c001', caregiverName: '小李', order: 4 },
  { id: 't007', elderId: 'e007', date: today(), type: 'door', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 3 },
  { id: 't008', elderId: 'e008', date: today(), type: 'observe', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 5 },
  { id: 't009', elderId: 'e009', date: today(), type: 'phone', status: 'completed', caregiverId: 'c002', caregiverName: '小王', order: 4 },
  { id: 't010', elderId: 'e010', date: today(), type: 'door', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 6 },
  { id: 't011', elderId: 'e011', date: today(), type: 'phone', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 5 },
  { id: 't012', elderId: 'e012', date: today(), type: 'observe', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 7 },
  { id: 't013', elderId: 'e013', date: today(), type: 'door', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 6 },
  { id: 't014', elderId: 'e014', date: today(), type: 'phone', status: 'pending', caregiverId: 'c001', caregiverName: '小李', order: 8 },
  { id: 't015', elderId: 'e015', date: today(), type: 'observe', status: 'pending', caregiverId: 'c002', caregiverName: '小王', order: 7 },
];

@Injectable()
export class PatrolService {
  private elders: ElderDto[] = [...MOCK_ELDERS];
  private tasks: VisitTaskDto[] = [...MOCK_TASKS];
  private records: VisitRecordDto[] = [];
  private riskAlerts: RiskAlertDto[] = [
    {
      id: 'ra001', elderId: 'e003', elderName: '张桂兰', elderAddress: '幸福社区5栋1单元201',
      reason: '连续两次无人应答', consecutiveNoAnswer: 2,
      notifiedFamily: true, notifiedManager: true,
      createdAt: new Date(Date.now() - 3600000).toISOString(), resolved: false,
    },
    {
      id: 'ra002', elderId: 'e008', elderName: '吴国强', elderAddress: '幸福社区1栋2单元502',
      reason: '连续两次无人应答', consecutiveNoAnswer: 2,
      notifiedFamily: true, notifiedManager: true,
      createdAt: new Date(Date.now() - 7200000).toISOString(), resolved: false,
    },
    {
      id: 'ra003', elderId: 'e015', elderName: '田淑芳', elderAddress: '幸福社区8栋2单元101',
      reason: '连续两次无人应答', consecutiveNoAnswer: 3,
      notifiedFamily: true, notifiedManager: true,
      createdAt: new Date(Date.now() - 1800000).toISOString(), resolved: false,
    },
  ];

  getMapElders(): MapElderDto[] {
    return this.elders.map((elder) => {
      const task = this.tasks.find(
        (t) => t.elderId === elder.id && t.date === today(),
      ) || null;
      const elderRecords = this.records
        .filter((r) => r.elderId === elder.id)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      const lastRecord = elderRecords[0] || null;
      const consecutiveNoAnswer = this.getConsecutiveNoAnswer(elder.id);
      const position = MOCK_POSITIONS[elder.id] || { x: 50, y: 50 };
      return { elder, task, lastRecord, consecutiveNoAnswer, position };
    });
  }

  getTasksToday(): VisitTaskDto[] {
    return this.tasks.filter((t) => t.date === today());
  }

  getPendingTasks(): VisitTaskDto[] {
    return this.tasks.filter((t) => t.date === today() && t.status === 'pending');
  }

  getCompletedTasks(): VisitTaskDto[] {
    return this.tasks.filter((t) => t.date === today() && t.status === 'completed');
  }

  getStats(): PatrolStatsDto {
    const todayTasks = this.tasks.filter((t) => t.date === today());
    const pending = todayTasks.filter((t) => t.status === 'pending');
    const completed = todayTasks.filter((t) => t.status === 'completed');
    return {
      totalElders: this.elders.length,
      pendingCount: pending.length,
      completedCount: completed.length,
      riskCount: this.riskAlerts.filter((a) => !a.resolved).length,
      phoneCount: pending.filter((t) => t.type === 'phone').length,
      doorCount: pending.filter((t) => t.type === 'door').length,
      observeCount: pending.filter((t) => t.type === 'observe').length,
    };
  }

  createRecord(dto: CreateVisitRecordDto): VisitRecordDto {
    const record: VisitRecordDto = {
      id: `r${Date.now()}`,
      taskId: dto.taskId,
      elderId: dto.elderId,
      caregiverId: dto.caregiverId,
      methods: dto.methods,
      result: dto.result,
      notes: dto.notes,
      photoUrl: dto.photoUrl || '',
      timestamp: new Date().toISOString(),
    };
    this.records.push(record);

    const task = this.tasks.find((t) => t.id === dto.taskId);
    if (task) {
      task.status = 'completed';
    }

    if (dto.result === 'no_answer') {
      this.checkAndEscalateRisk(dto.elderId);
    } else {
      const elder = this.elders.find((e) => e.id === dto.elderId);
      if (elder && elder.riskLevel !== 'red') {
        elder.riskLevel = 'normal';
      }
      const existingAlert = this.riskAlerts.find(
        (a) => a.elderId === dto.elderId && !a.resolved,
      );
      if (existingAlert && dto.result === 'answered') {
        existingAlert.resolved = true;
      }
    }

    return record;
  }

  getRiskAlerts(): RiskAlertDto[] {
    return this.riskAlerts.filter((a) => !a.resolved);
  }

  getAllRiskAlerts(): RiskAlertDto[] {
    return this.riskAlerts;
  }

  getElderRecords(elderId: string): VisitRecordDto[] {
    return this.records
      .filter((r) => r.elderId === elderId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  private getConsecutiveNoAnswer(elderId: string): number {
    const elderRecords = this.records
      .filter((r) => r.elderId === elderId)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    let count = 0;
    for (const r of elderRecords) {
      if (r.result === 'no_answer') {
        count++;
      } else {
        break;
      }
    }
    return count;
  }

  private checkAndEscalateRisk(elderId: string): void {
    const consecutiveNoAnswer = this.getConsecutiveNoAnswer(elderId);
    const elder = this.elders.find((e) => e.id === elderId);
    if (!elder) return;

    if (consecutiveNoAnswer >= 2) {
      elder.riskLevel = 'red';

      const existingAlert = this.riskAlerts.find(
        (a) => a.elderId === elderId && !a.resolved,
      );
      if (!existingAlert) {
        this.riskAlerts.push({
          id: `ra${Date.now()}`,
          elderId,
          elderName: elder.name,
          elderAddress: elder.address,
          reason: '连续两次无人应答',
          consecutiveNoAnswer,
          notifiedFamily: true,
          notifiedManager: true,
          createdAt: new Date().toISOString(),
          resolved: false,
        });
      } else {
        existingAlert.consecutiveNoAnswer = consecutiveNoAnswer;
        existingAlert.reason = `连续${consecutiveNoAnswer}次无人应答`;
      }
    } else if (consecutiveNoAnswer === 1) {
      if (elder.riskLevel !== 'red') {
        elder.riskLevel = 'yellow';
      }
    }
  }
}
