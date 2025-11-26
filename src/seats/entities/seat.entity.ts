import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Vehicle } from 'src/vehicles/entities/vehicle.entity';
import { SeatType } from 'src/seat-type/entities/seat-type.entity';

@Entity('seats')
export class Seat {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.seats, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @Column()
  vehicle_id: number;

  // relación al tipo de asiento
  @ManyToOne(() => SeatType, { eager: true })
  @JoinColumn({ name: 'seat_type_id' })
  seat_type: SeatType;

  @Column()
  seat_type_id: number;

  // número del asiento dentro del bus (1..total_seats)
  @Column()
  seat_number: number;

  // etiqueta opcional, p.ej. 'Golden-1'
  @Column({ nullable: true })
  name: string;

  @Column({ default: true })
  is_available: boolean;
}
