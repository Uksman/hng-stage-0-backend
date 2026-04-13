import type { Request, Response } from "express";
import axios from "axios";
import type { GenderizeResponse } from "../types/api.js";

export const classifyName = async (req: Request, res: Response) => {
  const name = req.query.name as string;

  if (!name) {
    return res
      .status(400)
      .json({ status: "error", message: "Missing name parameter" });
  }

  try {
    const { data } = await axios.get<GenderizeResponse>(
      `https://api.genderize.io?name=${name}`,
    );

    if (!data.gender || data.count === 0) {
      return res
        .status(200)
        .json({ status: "error", message: "No prediction available" });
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
  } catch (error) {
    return res
      .status(502)
      .json({ status: "error", message: "Upstream failure" });
  }
};
