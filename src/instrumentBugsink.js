import * as Sentry from '@sentry/react';

Sentry.init({
    dsn: "https://3e15d870776b428c8615ab4f68f23207@dramatistinc.bugsink.com/1",
    environment: import.meta.env.MODE,
})