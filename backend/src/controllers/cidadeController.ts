import { Request, Response } from "express";
import { PrismaClient } from "../generated/client";

const prisma = new PrismaClient();

export const getCidades = async (req: Request, res: Response) => {
  try {
    const cidades = await prisma.cidade.findMany({
      include: { pais: true },
    });
    res.json(cidades);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar cidades" });
  }
};

export const getCidadeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const cidade = await prisma.cidade.findUnique({
      where: { id },
      include: { pais: true },
    });
    if (!cidade) {
      return res.status(404).json({ error: "Cidade não encontrada" });
    }
    res.json(cidade);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar cidade" });
  }
};

export const createCidade = async (req: Request, res: Response) => {
  try {
    const { nome, populacao, latitude, longitude, paisId } = req.body;

    const cidade = await prisma.cidade.create({
      data: {
        nome,
        populacao,
        latitude,
        longitude,
        paisId,
      },
    });

    res.status(201).json(cidade);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar cidade" });
  }
};

export const updateCidade = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { nome, populacao, latitude, longitude, paisId } = req.body;

    const cidade = await prisma.cidade.update({
      where: { id },
      data: {
        nome,
        populacao,
        latitude,
        longitude,
        paisId,
      },
    });

    res.json(cidade);
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar cidade" });
  }
};

export const deleteCidade = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await prisma.cidade.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar cidade" });
  }
};
