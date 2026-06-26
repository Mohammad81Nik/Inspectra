import { Inject, Injectable } from '@nestjs/common';
import { CreateLogDto, FindAllQueryDto } from './dto';
import { Injectables } from 'src/constants/enums';
import { Repository } from 'typeorm';
import { Log } from 'src/infrastructure/database/entities/log.entity';
import { isNonEmpty } from 'src/utils/isNonEmpty';

@Injectable()
export class LogsService {
  constructor(
    @Inject(Injectables.LOG_REPOSITORY) private logRepository: Repository<Log>,
  ) {}

  async findAll(query: FindAllQueryDto) {
    const { level } = query;

    const logs = await this.logRepository.find({
      where: {
        ...(isNonEmpty(level) && {
          level,
        }),
      },
      order: {
        created_at: 'ASC',
      },
    });

    return logs;
  }

  async findOne() {}

  async create(createLogDto: CreateLogDto) {
    const log = await this.logRepository.save(createLogDto);

    return log;
  }

  async clearAll() {
    await this.logRepository.deleteAll();

    return { deleted: true };
  }
}
