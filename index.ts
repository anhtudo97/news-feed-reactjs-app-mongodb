import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import mongoose from 'mongoose';
import Comments from './backend/model/Comments';
import Status from './backend/model/Status';

const app = new Hono();

// connect to mongodb
mongoose
	.connect('mongodb://localhost:27017/newsfeed')
	.then(() => {
		console.log('We are connected');
	})
	.catch(err => {
		console.log(err);
	});

app.post('/status', async c => {
	const body = await c.req.json();
	console.log(body);
	const data = await Status.create(body);
	console.log('1' + data);
	return c.text('Post status data: ' + data);
});

app.post('/Comments', async c => {
	const body = await c.req.json();
	console.log(body);
	const data = await Comments.create(body);
	console.log('2' + data);
	return c.text('Post comments data: ' + data);
});

// error handling
app.onError((err, c) => {
	console.log(err); // to see properties of message in our console
	return c.json({ error: err.message }, 422);
});

const port = Number(process.env.PORT) || 4000;

serve(
	{
		fetch: app.fetch,
		port,
	},
	info => {
		console.log('now listening for requests on port ' + info.port);
	}
);
