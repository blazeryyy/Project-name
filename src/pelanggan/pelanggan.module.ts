import { Module } from '@nestjs/common';
import { PelangganService } from './services/pelanggan.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Pelanggan, pelangganSchema } from './schema/pelanggan.schema';
import { PelangganController } from './controllers/pelanggan.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pelanggan.name, schema: pelangganSchema },
    ]),
  ],
  providers: [PelangganService],
  controllers: [PelangganController],
})
export class PelangganModule {}
