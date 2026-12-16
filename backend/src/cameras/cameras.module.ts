import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Camera } from '../entities/camera.entity';
import { NvrsModule } from '../nvrs/nvrs.module';
import { MediaserverModule } from '../mediaserver/mediaserver.module';
import { CamerasService } from './cameras.service';
import { CamerasController } from './cameras.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Camera]),
    NvrsModule,
    MediaserverModule,
  ],
  controllers: [CamerasController],
  providers: [CamerasService],
  exports: [CamerasService],
})
export class CamerasModule {}
