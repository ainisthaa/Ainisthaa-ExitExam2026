import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PoliticiansService } from './politicians.service';
import { CreatePoliticianDto } from './dto/create-politician.dto';
import { UpdatePoliticianDto } from './dto/update-politician.dto';

@Controller('politicians')
export class PoliticiansController {
  constructor(private readonly politiciansService: PoliticiansService) {}

  @Post()
  create(@Body() createPoliticianDto: CreatePoliticianDto) {
    return this.politiciansService.create(createPoliticianDto);
  }

  @Get()
  findAll() {
    return this.politiciansService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.politiciansService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePoliticianDto: UpdatePoliticianDto,
  ) {
    return this.politiciansService.update(id, updatePoliticianDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.politiciansService.remove(id);
  }
}
