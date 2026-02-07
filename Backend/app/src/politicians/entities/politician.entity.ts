import { Entity, Column, PrimaryColumn, OneToMany } from 'typeorm';
import { PromiseEntity } from '../../promises/entities/promise.entity';

@Entity('politicians')
export class Politician {
  @PrimaryColumn({ length: 8 })
  id: string; // 8 digits, first not 0

  @Column()
  name: string;

  @Column()
  party: string;

  @OneToMany(() => PromiseEntity, (promise) => promise.politician)
  promises: PromiseEntity[];
}
