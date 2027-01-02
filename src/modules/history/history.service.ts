import { prisma } from "../../config/prisma";
import { Submission } from "../../generated/prisma/client";
import { validate as isUuid } from "uuid";

export async function getExecution(submissionId: string) {
  if (!isUuid(submissionId)) return null;
  const record = await prisma.submission.findUnique({
    where: {
      id: submissionId,
    },
    omit: {
      visitorId: true,
    },
  });
  if (!record) {
    return null;
  }
  const { executionTimeMs, ...rest } = record;
  return { ...rest, executionTime: executionTimeMs };
}
const PAGE_SIZE = 20;

export async function getExecutions(visitorId: string, cursor?: string) {
  const rows = await prisma.submission.findMany({
    where: { visitorId },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE_SIZE + 1,
    ...(cursor && {
      cursor: { id: cursor },
      skip: 1,
    }),
    select: {
      id: true,
      language: true,
      status: true,
      createdAt: true,
      executionTimeMs: true,
    },
  });
  const items = rows.slice(0, PAGE_SIZE);
  const hasMore = rows.length > PAGE_SIZE;
  return { items, nextCursor: hasMore ? items[items.length - 1].id : null };
}
