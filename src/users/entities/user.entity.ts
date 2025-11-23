import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Role } from 'src/roles/entities/role.entity';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  dni: string;

  @Column()
  name: string;

  @Column()
  last_name: string;

  @Column()
  user_name: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column()
  password: string;

  @Column()
  address: string;

  @ManyToOne(() => Role, (role) => role.users)
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @ManyToOne(() => Cooperative, (coop) => coop.users, { nullable: true })
  @JoinColumn({ name: 'cooperative_id' })
  cooperative: Cooperative | null; 
}
