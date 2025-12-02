import { Elysia, status as statusFromElysia, t } from "elysia";
import { status } from "elysia/error";

const app = new Elysia()
  .get(
    "/from-elysia",
    () => {
      return statusFromElysia(400, { message: "Something went wrong" });
    },
    {
      response: {
        400: t.Object({
          message: t.String(),
        }),
        200: t.Object({
          name: t.String(),
        }),
      },
    }
  )
  .get(
    "/from-error",
    () => {
      return status(400, { message: "Something went wrong" });
    },
    {
      response: {
        400: t.Object({
          message: t.String(),
        }),
        200: t.Object({
          name: t.String(),
        }),
      },
    }
  )
  .listen(3000);

export { app };
