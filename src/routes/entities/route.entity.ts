import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Trip } from 'src/trips/entities/trip.entity';

@Entity('routes')
export class Route {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  origin: string;

  @Column()
  destination: string;

  @Column()
  duration: string; // ejemplo "3h 20min"

  @OneToMany(() => Trip, (trip) => trip.route)
  trips: Trip[];
}
