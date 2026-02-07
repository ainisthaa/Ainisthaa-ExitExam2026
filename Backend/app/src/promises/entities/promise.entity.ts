import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Politician } from '../../politicians/entities/politician.entity';
import { PromiseUpdate } from './promise-update.entity';

export enum PromiseStatus {
  NOT_STARTED = 'ยังไม่เริ่ม',
  IN_PROGRESS = 'กำลังดำเนินการ',
  SILENT = 'เงียบหาย',
}

@Entity('promises')
export class PromiseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  politician_id: string;

  @Column()
  description: string;

  @Column({ type: 'date' })
  date_announced: string;

  @Column({
    type: 'enum',
    enum: PromiseStatus,
    default: PromiseStatus.NOT_STARTED,
  })
  status: PromiseStatus;

  @ManyToOne(() => Politician, (politician) => politician.promises, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'politician_id' })
  politician: Politician;

  @OneToMany(() => PromiseUpdate, (update) => update.promise)
  updates: PromiseUpdate[];
}
