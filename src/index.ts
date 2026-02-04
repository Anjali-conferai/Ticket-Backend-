export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) { },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    // Set public permissions for ticket API
    const publicRole = await strapi
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });

    if (publicRole) {
      await strapi.query('plugin::users-permissions.permission').createMany({
        data: [
          {
            action: 'api::ticket.ticket.find',
            role: publicRole.id,
          },
          {
            action: 'api::ticket.ticket.findOne',
            role: publicRole.id,
          },
          {
            action: 'api::ticket.ticket.create',
            role: publicRole.id,
          },
        ],
      });
    }
  },
};
