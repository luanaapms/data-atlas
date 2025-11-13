import { Request, Response } from "express";
import { PrismaClient } from '../generated/client';

const prisma = new PrismaClient();

export const getContinentes = async (req: Request, res: Response) => {
  try {
    const continentes = await prisma.continente.findMany();
    res.json(continentes);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar continentes" });
  }
};

export const createContinente = async (req: Request, res: Response) => {
  try {
    const { nome, descricao } = req.body;
    const continente = await prisma.continente.create({
      data: { nome, descricao },
    });
    res.status(201).json(continente);
  } catch (e) {
    res.status(500).json({ error: `Erro ao criar continente ${e}` });
  }
};

export const updateContinente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nome, descricao } = req.body;
    const continente = await prisma.continente.update({
      where: { id: Number(id) },
      data: { nome, descricao },
    });
    res.json(continente);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar continente" });
  }
};

export const deleteContinente = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.continente.delete({
      where: { id: Number(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar continente" });
  }
};
