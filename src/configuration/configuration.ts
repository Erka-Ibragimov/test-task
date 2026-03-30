export default () => ({
  postgres: {
    url: process.env.POSTGRES_URL,
  },
  environment: process.env.APP_ENV,
});
