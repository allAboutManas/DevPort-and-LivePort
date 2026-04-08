module.exports = {
  apps: [
    {
      name: "backend-dev",
      script: "npm",
      args: "run dev",
      env: {
        PORT:8050,
        NODE_ENV: "development"
      }
    },
    {
      name: "backend-live",
      script: "npm",
      args: "start",
      env: {
        PORT: 8070,
        NODE_ENV: "production"
      }
    }
  ]
};