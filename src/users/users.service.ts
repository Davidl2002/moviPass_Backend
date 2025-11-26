import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { Role } from 'src/roles/entities/role.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Cooperative } from 'src/cooperatives/entities/cooperative.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,

    @InjectRepository(Cooperative)
    private readonly cooperativeRepository: Repository<Cooperative>,
  ) {}

  async create(dto: CreateUserDto) {
    const { role_id, cooperative_id } = dto;

    // 1️⃣ Validar rol
    const role = await this.roleRepository.findOne({ where: { id: role_id } });
    if (!role) throw new BadRequestException(`Rol con id ${role_id} no existe`);

    // 2️⃣ Validar reglas especiales
    if (['superadmin', 'cliente'].includes(role.name)) {
      if (cooperative_id) {
        throw new BadRequestException(
          `El rol "${role.name}" NO debe tener cooperativa`,
        );
      }
    } else {
      if (!cooperative_id) {
        throw new BadRequestException(
          `El rol "${role.name}" requiere cooperative_id`,
        );
      }
    }

    // 3️⃣ Validar cooperativa
    let cooperative: Cooperative | null=null;
    if (cooperative_id) {
      cooperative = await this.cooperativeRepository.findOne({
        where: { id: cooperative_id },
      });
      if (!cooperative)
        throw new BadRequestException(
          `Cooperativa con id ${cooperative_id} no existe`,
        );
    }

    // ⭐⭐⭐ 4️⃣ Encriptar contraseña ⭐⭐⭐
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(dto.password, salt);

    // 5️⃣ Crear usuario con la contraseña encriptada
    const newUser = this.userRepository.create({
      ...dto,
      password: hashedPassword,
      role,
      cooperative,
    });

    return this.userRepository.save(newUser);
  }

  findAll() {
    return this.userRepository.find({
      relations: ['role', 'cooperative'],
    });
  }

  findOne(id: number) {
    return this.userRepository.findOne({
      where: { id },
      relations: ['role', 'cooperative'],
    });
  }

  update(id: number, dto: UpdateUserDto) {
    return this.userRepository.update(id, dto);
  }

  remove(id: number) {
    return this.userRepository.delete(id);
  }

  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      relations: ['role', 'cooperative'],
    });
  }
}
