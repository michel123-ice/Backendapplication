export function generateRepaymentSchedule(amount, months, startDate = new Date()) {
  const per = Math.round((amount / months) * 100) / 100;
  const schedule = [];
  for (let i = 1; i <= months; i++) {
    const d = new Date(startDate);
    d.setMonth(d.getMonth() + i); // each month after approval
    schedule.push({ amount: per, dueDate: d });
  }
  return schedule;
}