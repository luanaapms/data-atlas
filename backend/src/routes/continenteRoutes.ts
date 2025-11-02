import { Router } from "express";
import {
  getContinentes,
  createContinente,
  updateContinente,
  deleteContinente,
} from "../controllers/continenteController";

const router = Router();

router.get("/", getContinentes);
router.post("/", createContinente);
router.put("/:id", updateContinente);
router.delete("/:id", deleteContinente);

export default router;
