import { Module } from '@nestjs/common';
import { PoliticiansService } from './politicians.service';
import { PoliticiansController } from './politicians.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Politician } from './entities/politician.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Politician])],
  controllers: [PoliticiansController],
  providers: [PoliticiansService],
  exports: [PoliticiansService],
})
export class PoliticiansModule {}
