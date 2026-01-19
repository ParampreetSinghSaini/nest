import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ItemsModule } from './items/items.module';
import { ElasticsearchModule } from '@nestjs/elasticsearch';

@Module({
  imports: [
    ElasticsearchModule.register({
      node: 'http://localhost:9200',
    }),
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/nest-auth'),
    AuthModule,
    UsersModule,
    ItemsModule,
  ],
})
export class AppModule {}
