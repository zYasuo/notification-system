import { User } from "../../../../models/entities/user.entity";

export interface IDatabaseService {
    createUser(userData: Partial<User>): Promise<User>;
    findUserById(id: string): Promise<User | null>;
    findUserByEmail(email: string): Promise<User | null>;
    findUserByEmailWithPassword(email: string): Promise<User | null>;
    findAllUsers(): Promise<User[]>;
    updateUser(id: string, userData: Partial<User>): Promise<User | null>;
    deleteUser(id: string): Promise<boolean>;
    updateUserLastLogin(id: string): Promise<void>;
}
