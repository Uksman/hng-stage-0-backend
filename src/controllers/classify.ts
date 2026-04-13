import type { Request, Response } from "express";
import axios from "axios";
import type { GenderizeResponse } from "../types/api.js";

export const classifyName = async (req: Request, res: Response): Promise<any> => {
  const { name } = req.query;

  if (!name || (typeof name === "string" && name.trim() === "")) {
    return res
      .status(400)
      .json({ status: "error", message: "Missing or empty name parameter" });
  }

  if (typeof name !== "string") {
    return res
      .status(422)
      .json({ status: "error", message: "name is not a string" });
  }

  try {
    const { data } = await axios.get<GenderizeResponse>(
      `https://api.genderize.io?name=${name}`
    );

    if (!data.gender || data.count === 0) {
      return res
        .status(400)
        .json({ status: "error", message: "No prediction available for the provided name" });
    }

    const is_confident = data.probability >= 0.7 && data.count >= 100;

    return res.status(200).json({
      status: "success",
      data: {
        name: data.name,
        gender: data.gender,
        probability: data.probability,
        sample_size: data.count,
        is_confident,
        processed_at: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    if (axios.isAxiosError(error) && error.response) {
      return res
        .status(502)
        .json({ status: "error", message: "Upstream API returned an error" });
    }
    return res
      .status(500)
      .json({ status: "error", message: "Internal server error" });
  }
};
