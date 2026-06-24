import { Controller, Get } from '@nestjs/common';
import { transformer } from './utils/transformer';

@Controller()
export class AppController {
  @Get('/health')
  health() {
    return transformer({
      status: 'healthy',
      description: 'up and running',
    });
  }
}
