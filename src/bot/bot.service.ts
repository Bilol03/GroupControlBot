import { Ctx, On, Update } from '@grammyjs/nestjs';
import { Injectable } from '@nestjs/common';
import { Context } from 'grammy';

@Update()
@Injectable()
export class BotService {
    // User joined
    @On('message:new_chat_members')
    async deleteJoinedMessage(@Ctx() ctx: Context) {
        try {
            const messageId = ctx.msg?.message_id;

            if (!messageId) return;

            await ctx.api.deleteMessage(ctx.chat!.id, messageId);
        } catch (_) { }
    }

    @On('message:left_chat_member')
    async deleteLeftMessage(@Ctx() ctx: Context) {
        try {
            const messageId = ctx.msg?.message_id;

            if (!messageId) return;

            await ctx.api.deleteMessage(ctx.chat!.id, messageId);
        } catch (_) { }
    }
    
}