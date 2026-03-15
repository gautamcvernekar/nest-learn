import { Injectable } from '@nestjs/common';
import { CreateReservationDto } from './reservations/dto/create-reservation.model';
import { UpdateReservationDto } from './reservations/dto/update-reservation.model';
import { ReservationsRepository } from './reservations.repository';

@Injectable()
export class ReservationsService {

  constructor(private readonly reserRepo: ReservationsRepository) {

  }
  create(createReservationDto: CreateReservationDto) {
    return this.reserRepo.create({
      ...createReservationDto,
      timestamp: new Date(),
      userId: '123'
    })
  }

  findAll() {
    return this.reserRepo.find({})
  }

  findOne(id: string) {
    return this.reserRepo.findOne({ _id: id })
  }

  update(id: string, updateReservationDto: UpdateReservationDto) {
    return this.reserRepo.findOneAndUpdate({ _id: id }, { $set: updateReservationDto })
  }

  remove(id: string) {
    return this.reserRepo.findOneAndDelete({ _id: id })
  }
}
