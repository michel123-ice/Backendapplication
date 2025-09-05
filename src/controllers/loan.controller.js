import { prisma } from "../prismaClient.js";

export async function applyLoan(req, res) {
  const { amount, purpose, duration } = req.body;
  if (!amount || !purpose || !duration) return res.status(400).json({ error: "All fields required" });
  const loan = await prisma.loan.create({
    data: { amount: Number(amount), purpose, duration: Number(duration), userId: req.user.id }
  });
  res.status(201).json(loan);
}

export async function getUserLoans(req, res) {
  const loans = await prisma.loan.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" },
    include: { repayments: true }
  });
  res.json(loans);
}

export async function getLoanById(req, res) {
  const loanId = Number(req.params.id);
  const loan = await prisma.loan.findFirst({
    where: { id: loanId, userId: req.user.id },
    include: { repayments: true }
  });
  if (!loan) return res.status(404).json({ error: "Not found" });
  res.json(loan);
}

export async function repayNext(req, res) {
  const loanId = Number(req.params.id);
  const loan = await prisma.loan.findFirst({ where: { id: loanId, userId: req.user.id }, include: { repayments: true } });
  if (!loan) return res.status(404).json({ error: "Loan not found" });
  if (loan.status !== "APPROVED") return res.status(400).json({ error: "Loan not approved" });

  const next = loan.repayments.sort((a,b)=> new Date(a.dueDate)-new Date(b.dueDate)).find(r => !r.paid);
  if (!next) return res.status(400).json({ error: "All repayments complete" });

  const updated = await prisma.repayment.update({ where: { id: next.id }, data: { paid: true, paidAt: new Date() } });
  res.json({ message: "Repayment recorded", repayment: updated });
}
