import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PoliticiansModule } from './politicians/politicians.module';
import { CampaignsModule } from './campaigns/campaigns.module';
import { PromisesModule } from './promises/promises.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService], // Ensure ConfigService is imported from @nestjs/config
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST') || 'localhost',
        port: config.get<number>('DB_PORT') || 5432,
        username: config.get<string>('DB_USERNAME') || 'postgres',
        password: config.get<string>('DB_PASSWORD') || 'postgres',
        database: config.get<string>('DB_NAME') || 'postgres',
        autoLoadEntities: true,
        synchronize: true, // For development/exam only
      }),
    }),
    PoliticiansModule,
    CampaignsModule,
    PromisesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
