import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  mediaModeLabel,
  normalizeMediaserverBase,
  parseMediaMode,
} from './media-mode';

@Controller('config')
export class AppConfigController {
  constructor(private readonly config: ConfigService) {}

  @Get()
  getPublicConfig() {
    const mediaMode = parseMediaMode(this.config.get<string>('MEDIA_MODE'));
    const apiBase = normalizeMediaserverBase(
      this.config.get<string>('MEDIASERVER_API_BASE') ??
        this.config.get<string>('GO2RTC_API_BASE'),
      'http://127.0.0.1:1984',
    );
    const mediaserverPublicBase = normalizeMediaserverBase(
      this.config.get<string>('MEDIASERVER_PUBLIC_BASE') ??
        this.config.get<string>('GO2RTC_PUBLIC_BASE'),
      apiBase,
    );

    return {
      mediaMode,
      mediaModeLabel: mediaModeLabel(mediaMode),
      mediaserverPublicBase,
      /** @deprecated use mediaserverPublicBase */
      go2rtcPublicBase: mediaserverPublicBase,
      signalingPath: '/signaling',
    };
  }
}
