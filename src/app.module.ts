import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { envSchema, type Env } from './config/env.schema.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
    }),
    // forRootAsync, not forRoot: the factory runs only once ConfigService
    // is ready, so it reads validated values instead of a raw process.env.
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService<Env, true>) => ({
        type: 'postgres',
        url: config.get('DATABASE_URL', { infer: true }),
        // Shows up in pg_stat_activity, so you can tell our connections apart.
        applicationName: 'wallet-api',
        // Register entities listed in each module's TypeOrmModule.forFeature().
        autoLoadEntities: true,
        // Never let TypeORM change the schema by itself: migrations only.
        synchronize: false,
        logging: config.get('DB_LOGGING', { infer: true }),
        // Give up on one connection attempt after 5 s instead of hanging.
        connectTimeoutMS: 5000,
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
