import { Controller, Get, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { AuthGuard } from '../auth/auth.guard.js';

@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {
    }

    @Get()
    getAllUsers() {
        return this.userService.getAllUsers();
    }
}
