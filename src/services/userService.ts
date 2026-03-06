import { db } from "../config/db.js";
import { ApiError } from "../utils/api-error.js";
import { getData, writeData } from "../utils/data.js";

export const getUsersService = async () => {
  const query = "select * from purwadhika.users"
  const result = await db.query(query);
  return result.rows;
};

export const createUserService = (body: { name: string }) => {
  const result = JSON.parse(getData());
  const latestId = result.users[result.users.length - 1].id;
  result.users.push({ id: latestId + 1, name: body.name });

  writeData(JSON.stringify(result));

  return { message: "Add new user success" };
};

export const getUserService = (id: number) => {
  const users = getUsersService();
  const user = users.find((user: { id: number; name: string }) => {
    return user.id === id;
  });

  if (!user) {
    throw new ApiError("user not found", 404);
  }

  return user;
};

export const updateUserService = (id: number, body: { name: string }) => {
  const result = JSON.parse(getData());
  const userIndex = result.users.findIndex(
    (user: { id: number; name: string }) => user.id === id,
  );

  if (userIndex === -1) throw new ApiError("User not found", 404);

  result.users[userIndex].name = body.name;
  writeData(JSON.stringify(result));
  return { message: "Update user success" }
};

export const deleteUserService = (id: number) => {
  const result = JSON.parse(getData());
  const userIndex = result.users.findIndex(
    (user: { id: number; name: string}) => user.id === id
  );

  if (userIndex === -1) {
    throw new ApiError("User not found", 404);
  }

  result.users.splice(userIndex, 1);
  writeData(JSON.stringify(result));

  return { message: "Delete user success"};
}
