import { Inject, Injectable } from '@nestjs/common';
import { Snapshot } from 'src/infrastructure/database/entities/snapshot.entity';
import { Repository } from 'typeorm';
import { CreateSnapshotDto } from './dto';
import { Injectables } from 'src/constants/enums';

@Injectable()
export class SnapshotService {
  constructor(@Inject(Injectables.LOG_REPOSITORY) private snapshotRepository: Repository<Snapshot>) {}

  async getSnapshot() {
    return this.snapshotRepository.find();
  }

  async sendSnapshot(createSnapshotDto: CreateSnapshotDto) {
    const snapshot = await this.snapshotRepository.save(createSnapshotDto);

    return snapshot;
  }
}
