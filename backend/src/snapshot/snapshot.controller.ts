import { Body, Controller, Get, Post } from '@nestjs/common';
import { ZodValidationPipe } from 'src/pipes/zod.pipe';
import { transformer } from 'src/utils/transformer';
import { type CreateSnapshotDto, createSnapshotSchema } from './dto';
import { SnapshotService } from './snapshot.service';

@Controller('snapshot')
export class SnapshotController {
  constructor(private snapshotService: SnapshotService) {}

  @Get()
  async getSnapshot() {
    return transformer(await this.snapshotService.getSnapshot());
  }

  @Post()
  async sendSnapshot(@Body(new ZodValidationPipe(createSnapshotSchema)) createSnapshotDto: CreateSnapshotDto) {
    return transformer(await this.snapshotService.sendSnapshot(createSnapshotDto));
  }
}
