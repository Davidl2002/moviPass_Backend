import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Trip } from 'src/trips/entities/trip.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column()
  license_plate: string;

  @Column({ default: true })
  available: boolean;

  @Column()
  seats: number;

  @Column()
  status: string; // activo, mantenimiento, inactivo

  @Column({ nullable: true })
  image_url: string;

  @OneToMany(() => Trip, (trip) => trip.vehicle)
  trips: Trip[];
}
