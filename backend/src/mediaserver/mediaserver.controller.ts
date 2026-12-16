import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { MediaserverService } from './mediaserver.service';

@Controller('mediaserver')
@UseGuards(JwtAuthGuard)
export class MediaserverController {
  constructor(private readonly mediaserver: MediaserverService) {}

  @Get('health')
  health() {
    return this.mediaserver.health();
  }

  @Get('streams')
  streams() {
    return this.mediaserver.listStreams();
  }
}
