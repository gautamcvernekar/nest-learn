import { PartialType } from '@nestjs/mapped-types';
import { CreateReservationDto } from './create-reservation.model';

export class UpdateReservationDto extends PartialType(CreateReservationDto) { }
