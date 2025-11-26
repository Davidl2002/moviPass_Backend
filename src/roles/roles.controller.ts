import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ForbiddenException,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  create() {
    throw new ForbiddenException('No se permite crear roles.');
  }

  @Patch(':id')
  update() {
    throw new ForbiddenException('No se permite actualizar roles.');
  }

  @Delete(':id')
  remove() {
    throw new ForbiddenException('No se permite eliminar roles.');
  }
}
