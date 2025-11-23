import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Reservation } from 'src/reservations/entities/reservation.entity';

@Entity('tickets')
export class Ticket {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Reservation, (res) => res.ticket)
  @JoinColumn({ name: 'reservation_id' })
  reservation: Reservation;

  @Column()
  code: string;

  @Column()
  issue_date: string;
}
