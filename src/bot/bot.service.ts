import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserSchema } from './models/User.model';
import TelegramBot from 'node-telegram-bot-api';
import { ProductSchema } from './models/Product.model';


@Injectable()
export class BotService {
    private bot: TelegramBot
    constructor(
        @InjectModel(UserSchema.name) private readonly UserModel: Model<UserSchema>,
        @InjectModel(ProductSchema.name) private readonly ProductModel: Model<ProductSchema>
    ) {
        this.bot = new TelegramBot(process.env.BOT_TOKEN!, { polling: true })
        const umdChatId = Number(process.env.UMD)
        this.bot.on('message', async (msg) => {
            const chatId = msg.chat.id;
            const text = msg.text;

            if (text == `/create`) {
                return this.bot.sendMessage(chatId,
                    `📦 Product yaratish tartibi:
create: ProductName: 30000
                `
                );
            }

            let check = text?.startsWith('create')
            if (check) {
                let body = {
                    name: '',
                    price: 0
                }
                let product = text?.split(':')
                if (product) {
                    let productslice = product.splice(0, 1)
                    body.name = product[0]
                    body.price = Number(product[1])
                    if (body.price == null || isNaN(body.price)) {
                        return this.bot.sendMessage(chatId,
                            `📦 Product yaratilmati tartibni to'g'irlang:
create: ProductName: 30000
                `)
                    }
                    await ProductModel.create(body)
                    return this.bot.sendMessage(chatId, `✅ mahsulot muvofaqiyatli yaratildi !`)
                }
            }

        });




        this.bot.setMyCommands([
            { command: '/start', description: "Botdan ruyhatdan o'tish" },
            { command: '/create', description: "mahsulot qo'shish" },
            { command: '/list', description: "productlar uchun va sayt manzillari uchun list" },
        ])
        this.bot.on("message", async (msg) => {
            let chatId = msg.chat.id
            let text = msg.text;
            if (text == "/list") {
                this.bot.sendMessage(chatId, "Sahifani tanlang", {
                    reply_markup: {
                        inline_keyboard: [
                            [
                                { text: 'Kun.uz', url: 'https://kun.uz' },
                                { text: 'Olcha', url: 'https://olcha.uz' }
                            ],
                            [
                                { text: "Productlarni ko'rish", callback_data: 'get_product' }
                            ]
                        ]
                    }
                })
            }
        })

        this.bot.on("callback_query", async (query) => {
            let chatId = query.message?.chat.id
            let products = await ProductModel.find()
            let messageProducts = ''
            products.forEach((p, index) => {
                messageProducts += `${index + 1}. name: ${p.name} price: $${p.price}\n`
            })
            this.bot.sendMessage(chatId!, messageProducts)

        })
        this.bot.on("message", async (msg) => {
            let chatId = msg.chat.id
            let text = msg.text;
            let findUser = await UserModel.findOne({ chatId })
            if (!findUser) {
                await UserModel.create({ chatId, name: msg.from?.first_name })
                return this.bot.sendMessage(chatId, `Muvaffaqiyatli ro'yhatdan o'tdingiz. Tabriklaymiz: ${msg.from?.first_name}`)
            } else if (text == '/start' && findUser) {
                return this.bot.sendMessage(chatId, `siz allaqachon ruyhatdan o'tganiz: ${msg.from?.first_name}`)
            };

            // if (chatId !== umdChatId && findUser && text != '/start') {
            //     return this.bot.sendMessage(umdChatId!, `${findUser.chatId}, habar:${msg.text} (${findUser.name})`)
            // };

            // if (msg.reply_to_message && chatId == umdChatId) {
            //     let studentId = msg.reply_to_message.text?.split(',')[0];
            //     return this.bot.sendMessage(studentId!, msg.text!)
            // }
        })
    }
}
