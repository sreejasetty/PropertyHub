import express from "express";
import { execFile } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const scriptPath = path.join(__dirname, "..", "..", "ml-model", "predict.py");

router.post("/predict-price", async (req, res) => {
  try {
    const { bedrooms, bathrooms, area, location } = req.body;

    // ✅ Validate input
    if (
      bedrooms === undefined ||
      bathrooms === undefined ||
      area === undefined ||
      !location
    ) {
      return res.status(400).json({ message: "Missing features" });
    }

    // ✅ CORRECT ORDER (VERY IMPORTANT)
    const args = [
      scriptPath,
      String(bedrooms),   // 1️⃣
      String(bathrooms),  // 2️⃣
      String(area),       // 3️⃣
      String(location)    // 4️⃣
    ];

    console.log("📤 Sending to Python:", args);

    const tryExecutables = [ "py"];

    const runOnce = (exe) =>
      new Promise((resolve) => {
        execFile(
          exe,
          args,
          { windowsHide: true, timeout: 10000 },
          (error, stdout, stderr) => {
            resolve({
              exe,
              error,
              stdout: stdout ? stdout.toString() : "",
              stderr: stderr ? stderr.toString() : "",
            });
          }
        );
      });

    (async () => {
      for (const exe of tryExecutables) {
        const result = await runOnce(exe);

        if (!result.error) {

          const lines = result.stdout.trim().split("\n");
          const out = lines[lines.length - 1]; // ✅ last line only

          console.log("✅ Clean Output:", out);

          const predicted = Number(out);

          if (Number.isNaN(predicted)) {
            return res.status(500).json({
              message: "Invalid prediction output",
              output: out,
              fullOutput: result.stdout
            });
          }

          return res.json({ predictedPrice: predicted });
        }
      }

      // ❌ No python found
      return res.status(500).json({
        message: "Python executable not found. Install Python or enable PATH.",
      });

    })();

  } catch (err) {
    console.error("❌ Server Error:", err);
    res.status(500).json({ message: "Prediction failed" });
  }
});

export default router;