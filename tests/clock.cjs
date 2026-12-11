// Loaded only by the local test runner. The application has no clock override input.
const fs = require("node:fs")
const path = require("node:path")
const actual = Date.now
Date.now = () => {
  try {
    const sample = JSON.parse(
      fs.readFileSync(
        path.join(process.env.HILALIMM_TEST_DIR, "clock.json"),
        "utf8",
      ),
    )
    return sample.now + (sample.running ? actual() - sample.started : 0)
  } catch {
    return actual()
  }
}
