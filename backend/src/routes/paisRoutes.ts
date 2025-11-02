import { Router } from "express";
import {
  getPaises,
  createPais,
  updatePais,
  deletePais,
} from "../controllers/paisController";

const router = Router();

router.get("/", getPaises);
router.post("/", createPais);
router.put("/:id", updatePais);
router.delete("/:id", deletePais);

export default router;
