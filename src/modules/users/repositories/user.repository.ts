import { Injectable, Inject } from "@nestjs/common";
import { User } from "../../../models/entities/user.entity";
import type { IDatabaseService } from "../../database/services/interfaces/database-service.interface";
import { DATABASE_SERVICE } from "../../database/tokens/database.tokens";
import type { IUserRepository } from "./interfaces/user-repository.interface";

@Injectable()
export class UserRepository implements IUserRepository {
    constructor(
        @Inject(DATABASE_SERVICE)
        private readonly databaseService: IDatabaseService
    ) {}

    async create(user: Partial<User>): Promise<User> {
        return await this.databaseService.createUser(user);
    }

    async findById(id: string): Promise<User | null> {
        return await this.databaseService.findUserById(id);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.databaseService.findUserByEmail(email);
    }

    async findByEmailWithPassword(email: string): Promise<User | null> {
        return await this.databaseService.findUserByEmailWithPassword(email);
    }

    async findAll(): Promise<User[]> {
        return await this.databaseService.findAllUsers();
    }

    async update(id: string, user: Partial<User>): Promise<User | null> {
        return await this.databaseService.updateUser(id, user);
    }

    async delete(id: string): Promise<boolean> {
        return await this.databaseService.deleteUser(id);
    }

    async updateLastLogin(id: string): Promise<void> {
        await this.databaseService.updateUserLastLogin(id);
    }
}
