import { Hono } from "hono";
import { z } from 'zod';
import { Env } from './core-utils';
// Schema for reference and potential future use, but not for runtime validation in this version
const logCopySchema = z.object({
    videoId: z.string().min(1),
    format: z.enum(['full', 'short']),
    timestampIncluded: z.boolean(),
    ts: z.string().datetime(),
});
type LogCopyPayload = z.infer<typeof logCopySchema>;
export function userRoutes(app: Hono<{ Bindings: Env }>) {
    // Add more routes like this. **DO NOT MODIFY CORS OR OVERRIDE ERROR HANDLERS**
    app.get('/api/test', (c) => c.json({ success: true, data: { name: 'this works' }}));
    app.post(
        '/api/log-copy',
        async (c) => {
            try {
                const payload = await c.req.json<LogCopyPayload>();
                // Manual validation
                if (!payload || typeof payload !== 'object' || !payload.videoId || !payload.format || typeof payload.timestampIncluded !== 'boolean') {
                    return c.json({ success: false, error: 'Invalid payload' }, 400);
                }
                // In a real app, you'd write this to a database or analytics service.
                // For this demo, we just log it to the worker console.
                console.log('[ANALYTICS EVENT]', JSON.stringify({
                    ...payload,
                    // Redact sensitive info if needed, though videoId is public
                    source: c.req.header('cf-connecting-ip') || 'unknown', // Example of getting request data
                }));
                return c.json({ success: true, message: 'Event logged' });
            } catch (error) {
                console.error('[LOG_COPY_ERROR]', error);
                return c.json({ success: false, error: 'Failed to parse request body' }, 400);
            }
        }
    );
}