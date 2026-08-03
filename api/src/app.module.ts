import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { appConfig } from './config/configuration';
import { envValidationSchema } from './config/env.validation';
import { AuthModule } from './modules/auth/auth.module';
import { ContactModule } from './modules/contact/contact.module';
import { UsersModule } from './modules/users/users.module';
import { MailModule } from './common/mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
      load: [appConfig],
      validationSchema: envValidationSchema,
      validationOptions: {
        abortEarly: false,
        allowUnknown: true,
      },
    }),

    //ThrottlerModule.forRoot([{ ttl: 600_000, limit: 3 }]),
    ThrottlerModule.forRoot({
      throttlers: [{ ttl: 600_000, limit: 3 }],
      errorMessage: 'THROTTLER_TOO_MANY_REQUESTS',
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const isProd = config.getOrThrow('env') === 'production';

        return {
          type: 'mysql',
          host: config.getOrThrow<string>('db.host'),
          port: config.getOrThrow<number>('db.port'),
          username: config.getOrThrow<string>('db.user'),
          password: config.getOrThrow<string>('db.pass'),
          database: config.getOrThrow<string>('db.name'),

          autoLoadEntities: true,
          synchronize: config.getOrThrow<boolean>('db.sync'),
          migrationsRun: false,
          logging: !isProd,
        };
      },
    }),

    AuthModule,
    ContactModule,
    UsersModule,
    MailModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
