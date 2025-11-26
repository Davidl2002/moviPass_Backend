import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // 🔐 Validar usuario
  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const passwordOK = await bcrypt.compare(password, user.password);

    if (!passwordOK) throw new UnauthorizedException('Credenciales inválidas');

    return user;
  }

  // 🔐 Login: devuelve token + usuario
  async login(user: any) {
    const payload = { sub: user.id, role: user.role.name };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
