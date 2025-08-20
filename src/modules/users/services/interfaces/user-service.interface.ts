import { User } from '../../../../models/entities/user.entity';
import { CreateUserDTO } from '../DTOs/create-user.dto';
import { UpdateUserDto } from '../DTOs/update-user.dto';

export interface IUserService {
  create(createUserDto: CreateUserDTO): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByEmailWithPassword(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  update(id: string, updateUserDto: UpdateUserDto): Promise<User | null>;
  delete(id: string): Promise<boolean>;
  updateLastLogin(id: string): Promise<void>;
  validatePassword(password: string, hashedPassword: string): Promise<boolean>;
}
