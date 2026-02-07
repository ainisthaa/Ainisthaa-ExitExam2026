import { Module } from '@nestjs/common';
import { PromisesService } from './promises.service';
import { PromisesController } from './promises.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromiseEntity } from './entities/promise.entity';
import { PromiseUpdate } from './entities/promise-update.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PromiseEntity, PromiseUpdate])],
  controllers: [PromisesController],
  providers: [PromisesService],
  exports: [PromisesService],
})
export class PromisesModule {}
