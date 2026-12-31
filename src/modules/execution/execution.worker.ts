import executionQueue from "./execution.queue";
import { executeCode } from "./execution.service";
import { MAX_CONCURRENT_JOBS } from "../../config/constants";
import { prisma } from "../../config/prisma";
import { clean } from "../../utils/clean";

executionQueue.process(MAX_CONCURRENT_JOBS, async (job) => {
  const { language, code, stdin, submissionId } = job.data;
  try {
    if (submissionId) {
      await prisma.submission.update({
        where: { id: submissionId },
        data: {
          status: "running",
          startedAt: new Date(),
        },
      });
    }
    const result = await executeCode(language, code, stdin);
    if (submissionId) {
      await prisma.submission.update({
        where: { id: submissionId },
        data: {
          stderr: clean(result.stderr),
          stdout: clean(result.stdout),
          status: result.status,
          exitCode: result.exitCode,
          executionTimeMs: result.executionTime,
        },
      });
    }
    return result;
  } catch (error) {
    if (submissionId) {
      await prisma.submission.update({
        where: { id: submissionId },
        data: { status: "internal_error" },
      });
    }
    throw error;
  }
});

console.log(`Worker started - max ${MAX_CONCURRENT_JOBS} concurrent jobs`);
