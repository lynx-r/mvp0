export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("request", async (event) => {
    event.context.$authorization = {
      resolveServerUser: async () => {
        const session = await getUserSession(event);
        return session.user ?? null;
        // return { id: 1, name: "User 1" } satisfies User;
      },
    };
  });
});
