import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../lib/prisma";

export const getLiveness = (_req: Request, res: Response): void => {
  res.status(StatusCodes.OK).json({
    status: "ok",
    message: "Application is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};

export const getReadiness = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(StatusCodes.OK).json({
      status: "ok",
      message: "Application is ready",
      timestamp: new Date().toISOString(),
      checks: {
        database: "connected",
      },
    });
  } catch {
    res.status(StatusCodes.SERVICE_UNAVAILABLE).json({
      status: "error",
      message: "Application is not ready",
      timestamp: new Date().toISOString(),
      checks: {
        database: "disconnected",
      },
    });
  }
};
