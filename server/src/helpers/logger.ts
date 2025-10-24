import type { MiddlewareHandler } from 'hono';
import { Purify } from './purify';

export const debugLogger = (enable: boolean = true): MiddlewareHandler => {
  if (!enable) return async (c, next) => await next();

  return async (c, next) => {
    const { method, url } = c.req;

    await Purify.promise(c.req.raw.clone().text()).then((bodyEither) => {
      const body = bodyEither
        .ifLeft((error) => console.error(error))
        .caseOf({ Left: () => '[unreadable]', Right: (body) => `[${body}]` });
      const date_req = new Date().toLocaleString('sv-SE', { hour12: false });
      console.info(`[${date_req}] ${method} ${url} ← body: ${body}`);
      const headers = JSON.stringify(c.req.header());
      console.info(`[${date_req}] ${method} ${url} ← headers: ${headers}`);
    });

    await next();

    const { status } = c.res;
    const date_res = new Date().toLocaleString('sv-SE', { hour12: false });
    console.info(`[${date_res}] ${method} ${url} → status: ${status}`);
  };
};

export const debugLogger2 = (enable: boolean = true): MiddlewareHandler => {
  if (!enable)
    return async (c, next) => {
      await next();
    };

  return async (c, next) => {
    const { method, url } = c.req;

    const bodyEither = await Purify.promise(c.req.raw.clone().text());

    const body = bodyEither
      .ifLeft((error) => {
        console.error('Error reading body:', error);
      })
      .caseOf({ Left: () => '[unreadable]', Right: (body) => `[${body}]` });

    const date_req = new Date().toLocaleString('sv-SE', { hour12: false });
    const headers = JSON.stringify(c.req.header());

    console.info(`[${date_req}] --> ${method} ${url}`);
    console.info(`    Body: ${body}`);
    console.info(`    Headers: ${headers}`);

    await next();

    const { status } = c.res;
    const date_res = new Date().toLocaleString('sv-SE', { hour12: false });
    console.info(`[${date_res}] <-- ${method} ${url} ${status}`);
  };
};
