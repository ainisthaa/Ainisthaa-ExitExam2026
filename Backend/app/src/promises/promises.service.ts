import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePromiseDto } from './dto/create-promise.dto';
import { UpdatePromiseDto } from './dto/update-promise.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PromiseEntity, PromiseStatus } from './entities/promise.entity';
import { PromiseUpdate } from './entities/promise-update.entity';
import { Repository } from 'typeorm';
import { CreatePromiseUpdateDto } from './dto/create-promise-update.dto';

@Injectable()
export class PromisesService {
  constructor(
    @InjectRepository(PromiseEntity)
    private promisesRepository: Repository<PromiseEntity>,
    @InjectRepository(PromiseUpdate)
    private promiseUpdatesRepository: Repository<PromiseUpdate>,
  ) {}

  create(createPromiseDto: CreatePromiseDto) {
    return this.promisesRepository.save(createPromiseDto);
  }

  findAll() {
    return this.promisesRepository.find({
      order: {
        date_announced: 'ASC',
      },
      relations: ['politician'],
    });
  }

  async findOne(id: number) {
    const promise = await this.promisesRepository.findOne({
      where: { id },
      relations: ['updates', 'politician'],
    });
    if (!promise) throw new NotFoundException('Promise not found');
    return promise;
  }

  update(id: number, updatePromiseDto: UpdatePromiseDto) {
    return this.promisesRepository.update(id, updatePromiseDto);
  }

  remove(id: number) {
    return this.promisesRepository.delete(id);
  }

  async addUpdate(id: number, createPromiseUpdateDto: CreatePromiseUpdateDto) {
    const promise = await this.findOne(id);
    if (promise.status === PromiseStatus.SILENT) {
      throw new BadRequestException('Cannot update a silent promise');
    }

    const update = this.promiseUpdatesRepository.create({
      ...createPromiseUpdateDto,
      promise,
    });

    if (createPromiseUpdateDto.status) {
      promise.status = createPromiseUpdateDto.status;
      await this.promisesRepository.save(promise);
    }

    return this.promiseUpdatesRepository.save(update);
  }
}
