import { Module } from '@nestjs/common';
import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import { DatabaseModule } from '@app/common/database';

@Module({
  controllers: [ReservationsController, DatabaseModule],
  providers: [ReservationsService],
})
export class ReservationsModule { }
