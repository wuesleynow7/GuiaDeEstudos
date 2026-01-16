import {FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply} from "fastify";


export async function routes(app: FastifyInstance, options: FastifyPluginOptions) {

    app.get('/home', async (request: FastifyRequest, reply: FastifyReply) => {
        return {message: 'Hello World!'}
    });

    app.get('/users', async (request: FastifyRequest, reply: FastifyReply) => {
        return [
            {id: 1, name: 'John Doe'},
            {id: 2, name: 'Jane Doe'}
        ];
    });

    app.post('/users', async (request: FastifyRequest, reply: FastifyReply) => {
        const user = request.body;
        return {message: 'User created', user};
    });
}