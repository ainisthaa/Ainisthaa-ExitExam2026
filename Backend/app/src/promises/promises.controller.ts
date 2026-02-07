import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PromisesService } from './promises.service';
import { CreatePromiseDto } from './dto/create-promise.dto';
import { UpdatePromiseDto } from './dto/update-promise.dto';
import { CreatePromiseUpdateDto } from './dto/create-promise-update.dto';

@Controller('promises')
export class PromisesController {
  constructor(private readonly promisesService: PromisesService) {}

  @Post()
  create(@Body() createPromiseDto: CreatePromiseDto) {
    return this.promisesService.create(createPromiseDto);
  }

  @Get()
  findAll() {
    return this.promisesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.promisesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePromiseDto: UpdatePromiseDto) {
    return this.promisesService.update(+id, updatePromiseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.promisesService.remove(+id);
  }

  @Post(':id/updates')
  addUpdate(
    @Param('id') id: string,
    @Body() createPromiseUpdateDto: CreatePromiseUpdateDto,
  ) {
    return this.promisesService.addUpdate(+id, createPromiseUpdateDto);
  }
}
