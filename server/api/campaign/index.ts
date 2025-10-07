import z from "zod";
import prisma from "~~/prisma/db";

// https://nuxt.com/docs/guide/directory-structure/server
export default defineEventHandler(async (event) => {
  // https://nuxt.com/docs/guide/directory-structure/server#handling-requests-with-body
  const { name } = await readValidatedBody(
    event,
    z.object({
      name: z.string(),
    }).parse
  );
  const { user } = await getUserSession(event);
  const getUser = await prisma.user.findUnique({
    where: {
      email: user?.email,
    },
  });

  if (!getUser) {
    throw { error: "msg" };
  }
  const createCampaign = await prisma.campaign
    .create({
      data: {
        name,
        userId: getUser.id,
      },
    })
    .catch((error: Error) => {
      console.error(error);
    });

  return createCampaign;
});
