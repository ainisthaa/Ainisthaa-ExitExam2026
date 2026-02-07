import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { PromiseEntity } from '../../promises/entities/promise.entity';

@Entity('promise_updates')
export class PromiseUpdate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  promise_id: number;

  @Column({ type: 'date' })
  update_date: string;

  @Column()
  description: string;

  @ManyToOne(() => PromiseEntity, (promise) => promise.updates, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'promise_id' })
  promise: PromiseEntity;
}
