import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { BlacklistService } from './blacklist/blacklist.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private blacklistService: BlacklistService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req) => req?.cookies?.token, // 👈 lê token do cookie
      ]),
      secretOrKey: 'supersecret',
    });
  }

  async validate(payload: any) {
    console.log('JTI VALIDANDO:', payload.jti); // 👈 aqui

    const isBlacklisted = this.blacklistService.has(payload.jti);

    console.log('BLACKLIST RESULT:', isBlacklisted); // 👈 aqui

    if (isBlacklisted) {
      throw new UnauthorizedException('Token revogado');
    }

    return payload;
  }
}