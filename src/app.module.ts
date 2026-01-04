import { Module , Logger } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ResourcesModule } from './resources/resources.module';
import { AvailabilityModule } from './availability/availability.module';
import { ReservationnsModule } from './reservationns/reservationns.module';
import { HoldsModule } from './holds/holds.module';
import {TypeOrmModule} from "@nestjs/typeorm";
import { ConfigModule } from '@nestjs/config';
import { envs } from './config';
@Module({
  imports: [UsersModule, ResourcesModule, AvailabilityModule, ReservationnsModule, HoldsModule , 
    TypeOrmModule.forRoot({
       type: 'postgres',
      host: envs.dbHost,
      port: envs.port,
      username: envs.dbUser,
      password: envs.dbPassword,
      database: envs.dbName,
      // entities: [User , Review],
      autoLoadEntities: true,
      entities: ['dist/**/*.entity{.ts,.js}'],
      migrations: ['dist/migration/*.js'],
      synchronize: true,
    }),
    ConfigModule.forRoot({
      isGlobal: true, // 👈 hace que esté disponible en toda la app sin volver a importarlo
      envFilePath: '.env', // 👈 asegúrate de que apunta al archivo correcto
    }),
  ],
  controllers: [AppController],
  providers: [AppService , 

     // Servicio adicional para verificar la conexión
    {
      provide: 'DATABASE_CONNECTION_LOGGER',
      useFactory: async () => {
        const logger = new Logger('Database');

        setTimeout(() => {
          logger.log(
            `🗄️  Conectado a PostgreSQL en: ${envs.dbHost}:${envs.port}/${envs.dbName}`,
          );
          logger.debug('✅ ¡Conexión exitosa!');
        }, 1000);
      },
    },
  ],
})
export class AppModule {}
