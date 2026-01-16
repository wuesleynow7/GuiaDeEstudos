import fastify from "fastify";
import cors from "@fastify/cors";
import {routes} from "./routes";

const app = fastify({logger: true});

const start = async () => {

    app.register(cors);
    app.register(routes);


    try {
        await app.listen({port: 3333});
        console.log('Server is running on http://localhost:3333');
    } catch (error) {
        app.log.error(error)
        process.exit(1);
    }
}

start(); 