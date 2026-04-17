const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/graphql', // Replace with the path to your GraphQL API
    createProxyMiddleware({
      target: 'https://jebelzm2.ezmartech.com', // Replace with your Magento API URL
      changeOrigin: true
    })
  );
};