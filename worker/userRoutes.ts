import { Hono } from "hono";
import { z } from 'zod';
import { zValidator } from '@hono/zod-validator';
import { Env } from './core-utils';
const logCopySchema = z.object({
    videoId: z.string().min(1),
    format: z.enum(['full', 'short']),
    timestampIncluded: z.boolean(),
    ts: z.string().datetime(),
});
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    // Add more routes like this. **DO NOT MODIFY CORS OR OVERRIDE ERROR HANDLERS**
    app.get('/api/test', (c) => c.json({ success: true, data: { name: 'this works' }}));
    app.post(
        '/api/log-copy',
        zValidator('json', logCopySchema),
        async (c) => {
            const payload = c.req.valid('json');
            // In a real app, you'd write this to a database or analytics service.
            // For this demo, we just log it to the worker console.
            console.log('[ANALYTICS EVENT]', JSON.stringify({
                ...payload,
                // Redact sensitive info if needed, though videoId is public
                source: c.req.header('cf-connecting-ip') || 'unknown', // Example of getting request data
            }));
            return c.json({ success: true, message: 'Event logged' });
        }
    );
}