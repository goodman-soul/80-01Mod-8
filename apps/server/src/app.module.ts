import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PatrolModule } from './patrol/patrol.module';

@Module({
  imports: [PatrolModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
