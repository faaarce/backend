import express from "express";
import { userRouter } from "./route/userRouter.js";
import { globalError, notFoundError } from "./utils/errors.js";

const PORT = 8000;
const app = express();

app.use(express.json());

// entry point
app.use("/users", userRouter);

app.use(globalError);
app.use(notFoundError);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
