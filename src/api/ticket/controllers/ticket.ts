/**
 * ticket controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::ticket.ticket', ({ strapi }) => ({
    async create(ctx) {
        if (ctx.request.body.data && ctx.request.body.data.status) {
            const status = ctx.request.body.data.status;
            const validStatuses = ['Open', 'In Progress', 'Resolved'];
            const normalized = validStatuses.find(s => s.toLowerCase() === status.toLowerCase());
            if (normalized) {
                ctx.request.body.data.status = normalized;
            }
        }
        const response = await super.create(ctx);
        return response;
    },
    async update(ctx) {
        if (ctx.request.body.data && ctx.request.body.data.status) {
            const status = ctx.request.body.data.status;
            const validStatuses = ['Open', 'In Progress', 'Resolved'];
            const normalized = validStatuses.find(s => s.toLowerCase() === status.toLowerCase());
            if (normalized) {
                ctx.request.body.data.status = normalized;
            }
        }
        const response = await super.update(ctx);
        return response;
    }
}));
