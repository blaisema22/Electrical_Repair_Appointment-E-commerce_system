import { appointiment } from "../controllers/appointmentController.js";
import express from 'express'

const appRoutes = express();
appRoutes.post("/addapp", appointiment);
export default appRoutes