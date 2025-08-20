import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { ENOTIFICATION_TYPE, ENOTIFICATION_STATUS } from '../enums/notification.enum';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  title: string;

  @Column({ type: 'text' })
  message: string;

  @Column({
    type: 'enum',
    enum: ENOTIFICATION_TYPE,
    default: ENOTIFICATION_TYPE.INFO,
  })
  type: ENOTIFICATION_TYPE;

  @Column({
    type: 'enum',
    enum: ENOTIFICATION_STATUS,
    default: ENOTIFICATION_STATUS.PENDING,
  })
  status: ENOTIFICATION_STATUS;

  @Column({ nullable: true })
  @Index()
  readAt: Date;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;

  @Column({ nullable: true })
  scheduledAt: Date;

  @Column({ nullable: true })
  sentAt: Date;

  @CreateDateColumn()
  @Index()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relacionamentos
  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.notifications, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}
