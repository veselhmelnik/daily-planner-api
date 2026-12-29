import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt'
import { RegisterDto } from './dto/register.dto.js';
import * as bcrypt from 'bcrypt'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client';

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaService: PrismaService, 
        // private readonly jwtService: JwtService
    ) { }

    async registerNewUser(dto: RegisterDto) {
        const passwordHash = await bcrypt.hash(dto.password, 10);

        try {
            return await this.prismaService.user.create({
                data: {
                    email: dto.email,
                    name: dto.name,
                    password: passwordHash
                },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    createdAt: true
                }
            });
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('User already exists.');
            }
            throw error
        }
    }
}
