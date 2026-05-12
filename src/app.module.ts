import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BotModule } from './bot/bot.module';
import { GrammyCoreModule } from '@grammyjs/nestjs';
import {config} from 'dotenv'
config()

@Module({
    imports: [
    GrammyCoreModule.forRoot({
      token: process.env.BOT_TOKEN!,
    }),

    BotModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
