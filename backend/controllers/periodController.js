import pool from "../config/db.js";

// Get all period logs
export const getPeriods = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM period_logs WHERE user_id = $1 ORDER BY start_date DESC",
      [req.userId]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch period logs" });
  }
};

// Add a period log
export const addPeriod = async (req, res) => {
  try {
    const { start_date, end_date, flow, symptoms, notes } = req.body;

    if (!start_date) {
      return res.status(400).json({ message: "Start date is required" });
    }

    const result = await pool.query(
      `INSERT INTO period_logs
       (start_date, end_date, flow, symptoms, notes, user_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [start_date, end_date || null, flow || null, symptoms || null, notes || null, req.userId]
    );

    res.status(201).json({
      message: "Period log added successfully",
      period: result.rows[0]
    });
  } catch (error) {
    res.status(400).json({ message: "Could not add period log" });
  }
};

// Update a period log
export const updatePeriod = async (req, res) => {
  try {
    const { id } = req.params;
    const { start_date, end_date, flow, symptoms, notes } = req.body;

    const result = await pool.query(
      `UPDATE period_logs
       SET start_date = $1, end_date = $2, flow = $3,
           symptoms = $4, notes = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [start_date, end_date || null, flow || null, symptoms || null, notes || null, id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Period log not found" });
    }

    res.json({
      message: "Period log updated successfully",
      period: result.rows[0]
    });
  } catch (error) {
    res.status(400).json({ message: "Could not update period log" });
  }
};

// Delete a period log
export const deletePeriod = async (req, res) => {
  try {
    const result = await pool.query(
      "DELETE FROM period_logs WHERE id = $1 AND user_id = $2 RETURNING *",
      [req.params.id, req.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Period log not found" });
    }

    res.json({ message: "Period log deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete period log" });
  }
};
