import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { VehiclesModule } from './vehicles/vehicles.module';
import { RoutesModule } from './routes/routes.module';
import { TripsModule } from './trips/trips.module';
import { ReservationsModule } from './reservations/reservations.module';
import { TicketsModule } from './tickets/tickets.module';
import { PaymentsModule } from './payments/payments.module';
import { SeatsModule } from './seats/seats.module';
import { CooperativesModule } from './cooperatives/cooperatives.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { AuthModule } from './auth/auth.module';
import { SeatTypesModule } from './seat-type/seat-type.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'mysql',
        host: process.env.DB_HOST!,
        port: parseInt(process.env.DB_PORT!, 10),
        username: process.env.DB_USERNAME!,
        password: process.env.DB_PASSWORD!,
        database: process.env.DB_NAME!,
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    VehiclesModule,

    RoutesModule,

    TripsModule,

    ReservationsModule,

    TicketsModule,

    PaymentsModule,

    SeatsModule,

    CooperativesModule,

    UsersModule,

    RolesModule,

    AuthModule,

    SeatTypesModule

  ],
})

export class AppModule {}
