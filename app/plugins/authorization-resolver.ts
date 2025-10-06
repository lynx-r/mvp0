export default defineNuxtPlugin({
  name: "authorization-resolver",
  parallel: true,
  setup() {
    return {
      provide: {
        authorization: {
          resolveClientUser: () => useUserSession().user.value,
          // resolveClientUser: () => ({ id: 2, name: "User 1" }),
        },
      },
    };
  },
});
