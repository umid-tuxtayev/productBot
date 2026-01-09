import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from 'mongoose'


@Schema({
    versionKey: false,
    timestamps: true
})

export class UserSchema extends Document {
    @Prop({ type: Number, required: true })
    chatId: number
    @Prop({ type: String, required: true })
    name: string
}

export const UserModel = SchemaFactory.createForClass(UserSchema)