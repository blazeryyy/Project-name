import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwthelperService } from 'src/jwthelper/services/jwthelper.service';
import { PelangganService } from 'src/pelanggan/services/pelanggan.service';
import { LoginDto } from '../dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private jwtModuleService: JwthelperService,
    private pelangganService: PelangganService,
  ) {}

  async login(
    loginPayload: LoginDto,
  ): Promise<object> {
    try {
     const userLogin = await this.pelangganService.validasiData(loginPayload);

      if (userLogin) {
        const jwtToken = await this.jwtModuleService.createUserKey(userLogin);

        return {
          jwtToken,
        };
      }

      throw new UnauthorizedException(
        'Email atau password salah',
      );
    } catch (error) {
      throw error;
    }
  }
}