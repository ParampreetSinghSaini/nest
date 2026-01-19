import { Controller, Post, Body, Get,UnauthorizedException  } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth') // 🔥 THIS IS CRITICAL
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('test')
  test() {
    return 'Auth controller works';
  }

  @Post('login')
  async login(@Body() body: LoginDto) {
    return this.authService.login(body.email, body.password);
  }

  @Post('register')
  async register(@Body() body: LoginDto) {
    return this.authService.register(body.email, body.password);
  }

  @Post('refresh')
  async refresh(@Body('refreshToken') refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token required');
    }

    return this.authService.refreshTokens(refreshToken);
  }
}
