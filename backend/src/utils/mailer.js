export async function sendEmail(to, subject, text) {
  // Simulation: log to console
  console.log(`[EMAIL -> ${to}] ${subject}: ${text}`);
  return true;
}
