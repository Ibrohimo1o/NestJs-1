import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose'

@Module({
  imports: [MongooseModule.forRoot("mongodb+srv://saydulayev100:Ibroxim2003@cluster0.y9i5k3k.mongodb.net/project1_db?retryWrites=true&w=majority&appName=Cluster0"),UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
