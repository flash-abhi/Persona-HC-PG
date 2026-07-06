import { buildMessages } from "../utils/buildMessages.js";
import { generateResponse } from "../services/openaiService.js";

export const chat = async (req, res) => {
  try {

    const {
      message,
      persona,
      history = [],
    } = req.body;

    const messages = buildMessages(
      persona,
      history,
      message
    );

    const reply = await generateResponse(messages);

    return res.json({
      success: true,
      reply,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};