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
      console.log('Bootstrap: Found public role', publicRole.id);
      const permissions = [
        'api::ticket.ticket.find',
        'api::ticket.ticket.findOne',
        'api::ticket.ticket.create',
        'api::ticket.ticket.update',
      ];

      for (const action of permissions) {
        const existing = await strapi
          .query('plugin::users-permissions.permission')
          .findOne({ where: { action, role: publicRole.id } });

        if (!existing) {
          console.log(`Bootstrap: Adding permission ${action}`);
          await strapi.query('plugin::users-permissions.permission').create({
            data: {
              action,
              role: publicRole.id,
            },
          });
        } else {
          console.log(`Bootstrap: Permission ${action} already exists`);
        }
      }
    } else {
      console.log('Bootstrap: Public role not found');
    }
  },
};
