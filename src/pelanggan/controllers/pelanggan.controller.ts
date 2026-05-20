import { Controller, Post, Get, Param } from '@nestjs/common';
import { PelangganService } from '../services/pelanggan.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiBearerAuth('access_token')
@ApiTags('pelanggan')
@Controller('pelanggan')
export class PelangganController {
  constructor(
    private pelangganService: PelangganService,
  ) {}

  @Post('/simpan')
  async savePelanggan(): Promise<any> {
    return await this.pelangganService.savePelanggan();
  }

  @Get('/nohp/:nohp')
  async getDataNoHpPelanggan(
    @Param('nohp') noHp: string,
  ): Promise<any> {
    return await this.pelangganService.getDataNoHpPelanggan(noHp);
  }

  @Get('/semua')
  async getSemua(): Promise<any> {
    return this.pelangganService.getSemua();
  }
}