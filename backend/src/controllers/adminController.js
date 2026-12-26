import { findAllUsers } from "../models/userModel.js";
import { getTotals } from "../models/statsModel.js";

export const getStats = async (req, res) => res.json(await getTotals());

export const getUsers = async (req, res) => res.json(await findAllUsers());
