import express from "express";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

const app = express();
app.use("/api/users", userRouter);
app.use("/api/resumes", resumeRouter);
app.use("/api/ai", aiRouter);

function print(path, layer) {
  if (layer.route) {
    layer.route.stack.forEach(print.bind(null, path + layer.route.path));
  } else if (layer.name === 'router' && layer.handle.stack) {
    layer.handle.stack.forEach(print.bind(null, path + layer.regexp.source.replace('\\/?', '').replace('(?=\\/|$)', '')));
  } else if (layer.method) {
    console.log('%s /%s', layer.method.toUpperCase(), path.replace(/\/$/, '').replace(/^\//, ''));
  }
}

app._router.stack.forEach(print.bind(null, ''));
