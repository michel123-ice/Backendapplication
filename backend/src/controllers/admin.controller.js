import { prisma } from "../prismaClient.js";
import { generateRepaymentSchedule } from "../utils/schedule.js";
import { sendEmail } from "../utils/mailer.js";

export async function listLoans(req, res) {
  const { status } = req.query;
  const where = status ? { status } : {};
  const loans = await prisma.loan.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { user: true, repayments: true }
  });
  res.json(loans);
}

export async function approveLoan(req, res) {
  const id = Number(req.params.id);
  const loan = await prisma.loan.findUnique({ where: { id }, include: { user: true, repayments: true } });
  if (!loan) return res.status(404).json({ error: "Not found" });

  if (loan.status === "APPROVED") return res.json(loan);

  const updated = await prisma.loan.update({ where: { id }, data: { status: "APPROVED", approvedAt: new Date() } });

  if (loan.repayments.length === 0) {
    const schedule = generateRepaymentSchedule(loan.amount, loan.duration, new Date());
    await prisma.$transaction(
      schedule.map(s => prisma.repayment.create({ data: { loanId: loan.id, amount: s.amount, dueDate: s.dueDate } }))
    );
  }

  // Simulated notifications (store + "email")
  await prisma.notification.create({
    data: { userId: loan.userId, type: "EMAIL", message: `Your loan #${loan.id} has been APPROVED.` }
  });
  await sendEmail(loan.user.email, "Loan Approved", `Your loan #${loan.id} was approved.`);

  const finalLoan = await prisma.loan.findUnique({ where: { id }, include: { user: true, repayments: true } });
  res.json(finalLoan);
}

export async function rejectLoan(req, res) {
  const id = Number(req.params.id);
  const loan = await prisma.loan.findUnique({ where: { id }, include: { user: true } });
  if (!loan) return res.status(404).json({ error: "Not found" });

  const updated = await prisma.loan.update({ where: { id }, data: { status: "REJECTED" } });

  await prisma.notification.create({
    data: { userId: loan.userId, type: "EMAIL", message: `Your loan #${loan.id} has been REJECTED.` }
  });
  await sendEmail(loan.user.email, "Loan Decision", `Your loan #${loan.id} was rejected.`);

  res.json(updated);
}
