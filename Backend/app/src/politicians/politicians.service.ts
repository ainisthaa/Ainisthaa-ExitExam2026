import { Injectable } from '@nestjs/common';
import { CreatePoliticianDto } from './dto/create-politician.dto';
import { UpdatePoliticianDto } from './dto/update-politician.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Politician } from './entities/politician.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PoliticiansService {
  constructor(
    @InjectRepository(Politician)
    private politiciansRepository: Repository<Politician>,
  ) {}

  create(createPoliticianDto: CreatePoliticianDto) {
    return this.politiciansRepository.save(createPoliticianDto);
  }

  findAll() {
    return this.politiciansRepository.find();
  }

  findOne(id: string) {
    return this.politiciansRepository.findOne({
      where: { id },
      relations: ['promises'],
    });
  }

  update(id: string, updatePoliticianDto: UpdatePoliticianDto) {
    return this.politiciansRepository.update(id, updatePoliticianDto);
  }

  remove(id: string) {
    return this.politiciansRepository.delete(id);
  }
}
