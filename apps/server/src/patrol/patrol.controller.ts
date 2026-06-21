import {
  Controller,
  Get,
  Post,
  Body,
  Param,
} from '@nestjs/common';
import { PatrolService } from './patrol.service';
import { CreateVisitRecordDto } from './patrol.dto';

@Controller('patrol')
export class PatrolController {
  constructor(private readonly patrolService: PatrolService) {}

  @Get('map')
  getMapData() {
    return this.patrolService.getMapElders();
  }

  @Get('tasks/today')
  getTasksToday() {
    return this.patrolService.getTasksToday();
  }

  @Get('tasks/pending')
  getPendingTasks() {
    return this.patrolService.getPendingTasks();
  }

  @Get('tasks/completed')
  getCompletedTasks() {
    return this.patrolService.getCompletedTasks();
  }

  @Get('stats')
  getStats() {
    return this.patrolService.getStats();
  }

  @Post('records')
  createRecord(@Body() dto: CreateVisitRecordDto) {
    return this.patrolService.createRecord(dto);
  }

  @Get('risk-alerts')
  getRiskAlerts() {
    return this.patrolService.getRiskAlerts();
  }

  @Get('risk-alerts/all')
  getAllRiskAlerts() {
    return this.patrolService.getAllRiskAlerts();
  }

  @Get('records/:elderId')
  getElderRecords(@Param('elderId') elderId: string) {
    return this.patrolService.getElderRecords(elderId);
  }
}
