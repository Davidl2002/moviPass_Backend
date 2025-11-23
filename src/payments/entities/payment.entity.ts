import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Reservation } from 'src/reservations/entities/reservation.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Reservation)
  @JoinColumn({ name: 'reservation_id' })
  reservation: Reservation;

  @Column()
  method: string; // stripe, efectivo

  @Column()
  amount: number;

  @Column()
  transaction_id: string;

  @Column()
  status: string; // success, failed

  @Column()
  payment_date: string;
}
