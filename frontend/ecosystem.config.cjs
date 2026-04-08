module.exports = {
  apps: [
    {
      name: "vite-dev",
      script: "npm",
      args: "run dev",
      env: {
        PORT: 5173
      }
    },
    {
      name: "vite-live",
      script: "npm",
      args: "run preview -- --port 4000"
    }
  ]
};