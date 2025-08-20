import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../../../models/entities/user.entity";
import { IDatabaseService } from "./interfaces/database-service.interface";

@Injectable()
export class DatabaseService implements IDatabaseService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) {}

    async createUser(userData: Partial<User>): Promise<User> {
        const user = this.userRepository.create(userData);
        return await this.userRepository.save(user);
    }

    async findUserById(id: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { id } });
    }

    async findUserByEmail(email: string): Promise<User | null> {
        return await this.userRepository.findOne({ where: { email } });
    }

    async findUserByEmailWithPassword(email: string): Promise<User | null> {
        return await this.userRepository.findOne({ 
            where: { email },
            select: ["id", "name", "email", "password", "status", "emailVerified", "lastLoginAt", "createdAt", "updatedAt"]
        });
    }

    async findAllUsers(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async updateUser(id: string, userData: Partial<User>): Promise<User | null> {
        await this.userRepository.update(id, userData);
        return await this.findUserById(id);
    }

    async deleteUser(id: string): Promise<boolean> {
        const result = await this.userRepository.delete(id);
        return (result.affected || 0) > 0;
    }

    async updateUserLastLogin(id: string): Promise<void> {
        await this.userRepository.update(id, { lastLoginAt: new Date() });
    }
}
