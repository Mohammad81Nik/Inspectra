import { Body, Controller, Delete, Get, Post, Query } from '@nestjs/common';
import { transformer } from 'src/utils/transformer';
import { LogsService } from './logs.service';
import { ZodValidationPipe } from 'src/pipes/zod.pipe';
import {
  type CreateLogDto,
  createLogSchema,
  type FindAllQueryDto,
  findAllQuerySchema,
} from './dto';

@Controller('logs')
export class LogsController {
  constructor(private logsService: LogsService) {}

  @Get()
  async findAll(
    @Query(new ZodValidationPipe(findAllQuerySchema)) query: FindAllQueryDto,
  ) {
    return transformer(await this.logsService.findAll(query));
  }

  @Post()
  async create(
    @Body(new ZodValidationPipe(createLogSchema)) createLogDto: CreateLogDto,
  ) {
    return transformer(await this.logsService.create(createLogDto));
  }

  @Delete('/clear')
  async clearAll() {
    return transformer(await this.logsService.clearAll());
  }
}
