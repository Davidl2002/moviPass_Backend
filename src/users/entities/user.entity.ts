import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Role } from 'src/roles/entities/role.entity';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  // 🔵 Relación con Roles
  @ManyToOne(() => Role, (role) => role.users, { eager: false })
  role: Role;

  // 🔵 Relación con Cooperativa (nullable)
  @ManyToOne(() => Cooperative, (coop) => coop.users, { 
    eager: false,
    nullable: true // ⚠️ IMPORTANTE
  })
  cooperative: Cooperative | null;
}
