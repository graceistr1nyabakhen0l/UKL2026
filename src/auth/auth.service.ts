import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) { }

    async register(body: any) {
        const { email, name, password, role } = body;

        const userExists = await this.prisma.user.findUnique({ where: { email } });
        if (userExists) {
            throw new BadRequestException('Email sudah digunakan!');
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await this.prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                role: role || 'PASIEN',
            },
        });

        return { message: 'Register berhasil!', userId: user.id };
    }

    async login(body: any) {
        const { email, password } = body;

        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new UnauthorizedException('Email atau password salah!');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Email atau password salah!');
        }

        // Payload memakai properti 'id'
        const payload = { id: user.id, email: user.email, role: user.role };
        const token = this.jwtService.sign(payload);

        return {
            message: 'Login sukses!',
            token,
            user: { id: user.id, name: user.name, role: user.role },
        };
    }
}