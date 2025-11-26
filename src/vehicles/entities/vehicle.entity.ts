import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Seat } from 'src/seats/entities/seat.entity';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cooperative, (coop) => coop.vehicles)
  @JoinColumn({ name: 'cooperative_id' })
  cooperative: Cooperative;

  @Column()
  cooperative_id: number;

  @Column()
  number: string;

  @Column()
  plate: string;

  @Column()
  chassis_brand: string;

  @Column()
  body_brand: string;

  // campo opcional que indica el "tipo de asientos predominante" o plantilla
  @Column({ nullable: true })
  seat_type: string;

  @Column()
  seat_count: number; // total seats

  @Column()
  status: string;

  @Column({ nullable: true })
  image_url: string;

  @Column({ default: true })
  available: boolean;

  @CreateDateColumn()
  created_at: Date;

  @OneToMany(() => Seat, (seat) => seat.vehicle)
  seats: Seat[];
}
