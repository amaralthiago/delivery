import { Controller, Post, Body, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { BlacklistService } from './blacklist/blacklist.service';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private blacklistService: BlacklistService,
    private jwtService: JwtService,
  ) { }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @Post('logout')
  logout(@Req() req, @Res() res) {
    const token = req.cookies?.token;

    console.log('TOKEN LOGOUT:', token);

    if (token) {
      const decoded: any = this.jwtService.decode(token);

      console.log('JTI SALVO:', decoded?.jti); // 👈 ESSENCIAL

      if (decoded?.jti) {
        this.blacklistService.add(decoded.jti);
      }
    }

    res.clearCookie('token', { path: '/' });

    return res.json({ message: 'Logout realizado' });
  }
}