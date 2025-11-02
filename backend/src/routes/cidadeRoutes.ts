import { Router } from "express";
import {
  getCidades,
  getCidadeById,
  createCidade,
  updateCidade,
  deleteCidade,
} from "../controllers/cidadeController";

const router = Router();

router.get("/", getCidades);
router.get("/:id", getCidadeById);
router.post("/", createCidade);
router.put("/:id", updateCidade);
router.delete("/:id", deleteCidade);

export default router;
