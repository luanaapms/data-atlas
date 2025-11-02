import { Request, Response } from "express";
import { PrismaClient } from '../generated/client';

const prisma = new PrismaClient();

export const getPaises = async (req: Request, res: Response) => {
  try {
    const { continenteId } = req.query;

    const where = continenteId ? { continenteId: Number(continenteId) } : {};

    const paises = await prisma.pais.findMany({
      where,
      include: { continente: true },  
    });
    res.json(paises);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar países" });
  }
};

export const createPais = async (req: Request, res: Response) => {
  try {
    const { nome, populacao, idiomaOficial, moeda, continenteId } = req.body;
    const pais = await prisma.pais.create({
      data: { nome, populacao, idiomaOficial, moeda, continenteId: Number(continenteId) },
    });
    res.status(201).json(pais);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar país" });
  }
};

export const updatePais = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { nome, populacao, idiomaOficial, moeda, continenteId } = req.body;
    const pais = await prisma.pais.update({
      where: { id: Number(id) },
      data: { nome, populacao, idiomaOficial, moeda, continenteId: Number(continenteId) },
    });
    res.json(pais);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar país" });
  }
};

export const deletePais = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.pais.delete({
      where: { id: Number(id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar país" });
  }
};
