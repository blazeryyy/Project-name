import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PelangganModule } from './pelanggan/pelanggan.module';
import { JwthelperModule } from './jwthelper/jwthelper.module';
import { JwthelperService } from './jwthelper/services/jwthelper.service';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env.local', '.env'],
      isGlobal: true,
    }),
    MongooseModule.forRoot(process.env.MONGO_URL!),
    PelangganModule,
    JwthelperModule,
    AuthModule,
  ],
  controllers: [],
  providers: [JwthelperService],
})
export class AppModule {}