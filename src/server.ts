import express from "express";
import { config } from "./config";
import { errorMiddleware } from "./middleware/middleware";
import { createAuthRouter } from "./routes/auth.routes";
import { createUsersRouter } from "./routes/users.routes";
import { AuthController } from "./controllers/auth.controller";
import { UsersController } from "./controllers/users.controller";
import { AuthService } from "./services/auth.service";
import { UsersService } from "./services/users.service";

const app = express();
app.use(express.json());

// Create services
const usersService = new UsersService();
const authService = new AuthService(usersService);

// Create controllers
const authController = new AuthController(authService);
const usersController = new UsersController();

// Mount routers
app.use(createAuthRouter({ auth: authController }));
app.use(createUsersRouter({ users: usersController }));

app.use(errorMiddleware);

app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
});