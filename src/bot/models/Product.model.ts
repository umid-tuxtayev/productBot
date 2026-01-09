import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";


@Schema({
    versionKey: false,
    timestamps: true
})

export class ProductSchema extends Document{
    @Prop({type: String, required: true})
    name: string
    @Prop({type: Number, required: true})
    price: number
}

export const ProductModel = SchemaFactory.createForClass(ProductSchema)