import { Injectable, Inject, ConflictException, NotFoundException } from "@nestjs/common";
import { User } from "../../../models/entities/user.entity";
import { CreateUserDTO } from "./DTOs/create-user.dto";
import { UpdateUserDto } from "./DTOs/update-user.dto";
import type { IUserService } from "./interfaces/user-service.interface";
import { USER_REPOSITORY } from "../tokens/user.tokens";
import * as bcrypt from "bcryptjs";
import type { IUserRepository } from "../repositories/interfaces/user-repository.interface";

@Injectable()
export class UserService implements IUserService {
    constructor(
        @Inject(USER_REPOSITORY)
        private readonly userRepository: IUserRepository
    ) {}

    async create(createUserDto: CreateUserDTO): Promise<User> {
        const existingUser = await this.userRepository.findByEmail(createUserDto.email);
        if (existingUser) {
            throw new ConflictException("Email already exists");
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

        const user = await this.userRepository.create({
            ...createUserDto,
            password: hashedPassword
        });

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
    }

    async findById(id: string): Promise<User | null> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword as User;
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findByEmail(email);
    }

    async findByEmailWithPassword(email: string): Promise<User | null> {
        return await this.userRepository.findByEmailWithPassword(email);
    }

    async findAll(): Promise<User[]> {
        const users = await this.userRepository.findAll();

        return users.map((user) => {
            const { password, ...userWithoutPassword } = user;
            return userWithoutPassword as User;
        });
    }

    async update(id: string, updateUserDto: UpdateUserDto): Promise<User | null> {
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw new NotFoundException("User not found");
        }

        if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
            const emailExists = await this.userRepository.findByEmail(updateUserDto.email);
            if (emailExists) {
                throw new ConflictException("Email already exists");
            }
        }

        let updateData = { ...updateUserDto };
        if (updateUserDto.password) {
            updateData.password = await bcrypt.hash(updateUserDto.password, 10);
        }

        const updatedUser = await this.userRepository.update(id, updateData);

        if (updatedUser) {
            const { password, ...userWithoutPassword } = updatedUser;
            return userWithoutPassword as User;
        }

        return null;
    }

    async delete(id: string): Promise<boolean> {
        const existingUser = await this.userRepository.findById(id);
        if (!existingUser) {
            throw new NotFoundException("User not found");
        }

        return await this.userRepository.delete(id);
    }

    async updateLastLogin(id: string): Promise<void> {
        await this.userRepository.updateLastLogin(id);
    }

    async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }
}
