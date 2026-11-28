import express from "express";
import './common/connection.js';
import { userRouter } from './app/modules/user/user.route.js';
import { noteRouter } from "./app/modules/note/note.route.js";

const app = express();
app.use(express.json());


app.use("/users", userRouter);
app.use("/notes", noteRouter);


// global err handling
app.use((error, req, res, next) => { res.status(500).json({ message: error.message }) });


app.listen(3000, () => {
  console.log('server is running on port 3000');
})  
