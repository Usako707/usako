import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
  import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(params: {
    email: string;
    password: string;
    name?: string;
  }) {
    const existing = await this.usersService.findByEmail(params.email);
    if (existing) {
      throw new BadRequestException('Email already in use');
    }
    const passwordHash = await bcrypt.hash(params.password, 10);
    const user = await this.usersService.create({
      email: params.email,
      passwordHash,
      name: params.name,
      role: Role.USER,
    });
    const token = await this.signToken(user.id, user.email, user.role);
    return { accessToken: token };
  }

  async login(params: { email: string; password: string }) {
    const user = await this.usersService.findByEmail(params.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const valid = await bcrypt.compare(params.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = await this.signToken(user.id, user.email, user.role);
    return { accessToken: token };
  }

  async signToken(userId: number, email: string, role: Role) {
    return this.jwtService.signAsync({ sub: userId, email, role });
  }
}
