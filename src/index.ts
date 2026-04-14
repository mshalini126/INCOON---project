import "reflect-metadata";
import Fastify from "fastify";
import { AppDataSource } from "./config/db";
import { User } from "./entity/User";

console.log(" INDEX FILE STARTED");

// Create Fastify app
const app = Fastify();

// Test route (check browser)
app.get("/", async () => {
    return { message: "Server is working " };
});

// Start everything
async function startServer() {
    try {
        console.log(" Connecting to database...");

        await AppDataSource.initialize();

        console.log(" Database connected successfully");

        // CREATE user
        app.post("/users", async (request, reply) => {
            const repo = AppDataSource.getRepository(User);
            const user = repo.create(request.body as any);
            return await repo.save(user);
        });

        // GET users
        app.get("/users", async () => {
            const repo = AppDataSource.getRepository(User);
            return repo.find();
        });

        // Start server
        await app.listen({ port: 3000 });

        console.log(" Server running on http://localhost:3000");
    } catch (error) {
        console.error(" ERROR STARTING SERVER:", error);
    }
}

// Run server
startServer();