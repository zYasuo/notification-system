import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Notification } from './notification.entity';
import { EUSER_STATUS } from '../enums/user.enum';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  @Index()
  name: string;

  @Column({ unique: true, length: 100 })
  @Index()
  email: string;

  @Column({ length: 255, select: false }) 
  password: string;

  @Column({
    type: 'enum',
    enum: EUSER_STATUS,
    default: EUSER_STATUS.ACTIVE,
  })
  status: EUSER_STATUS;

  @Column({ default: false })
  emailVerified: boolean;

  @Column({ nullable: true })
  lastLoginAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications: Notification[];
}
