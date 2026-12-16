import { Module } from '@nestjs/common';
import { MediaserverService } from './mediaserver.service';
import { MediaserverController } from './mediaserver.controller';

@Module({
  controllers: [MediaserverController],
  providers: [MediaserverService],
  exports: [MediaserverService],
})
export class MediaserverModule {}
