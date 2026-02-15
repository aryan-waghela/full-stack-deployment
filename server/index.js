import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5174",
      "http://localhost:5173",
      "http://localhost:3000",

      // Add production URL
    ],
    credentials: true,
  }),
);

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello from SPYDI",
  });
});

const port = 4000;

app.listen(port, "0.0.0.0" ,() => {
  console.log(`Server is running on at http://localhost:${port}`);
});
