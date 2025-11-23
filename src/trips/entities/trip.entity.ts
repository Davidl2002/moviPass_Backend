import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Vehicle } from 'src/vehicles/entities/vehicle.entity';
import { Route } from 'src/routes/entities/route.entity';
import { User } from 'src/users/entities/user.entity';
import { Reservation } from 'src/reservations/entities/reservation.entity';

@Entity('trips')
export class Trip {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.trips)
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @ManyToOne(() => Route, (route) => route.trips)
  @JoinColumn({ name: 'route_id' })
  route: Route;

  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: 'driver_id' })
  driver: User;

  @Column()
  departure_date: string;

  @Column()
  departure_time: string;

  @Column()
  price: number;

  @OneToMany(() => Reservation, (res) => res.trip)
  reservations: Reservation[];
}
