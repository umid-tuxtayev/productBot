import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModel, UserSchema } from './models/User.model';
import { ProductModel, ProductSchema } from './models/Product.model';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: UserSchema.name,
        schema: UserModel
      },
      {
        name: ProductSchema.name,
        schema: ProductModel
      }
    ])
  ],
  controllers: [],
  providers: [BotService],
})
export class BotModule { }
