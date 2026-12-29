-- CreateEnum
CREATE TYPE "SubmissionStatus" AS ENUM ('queued', 'running', 'compile_error', 'runtime_error', 'timeout', 'internal_error', 'success');

-- CreateTable
CREATE TABLE "submissions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "visitor_id" UUID NOT NULL,
    "status" "SubmissionStatus" NOT NULL DEFAULT 'queued',
    "lang" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "stdin" TEXT NOT NULL DEFAULT '',
    "stdout" TEXT,
    "stderr" TEXT,
    "exit_code" INTEGER,
    "test_results" JSONB,
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "started_at" TIMESTAMPTZ(3),
    "execution_time_ms" INTEGER,

    CONSTRAINT "submissions_pkey" PRIMARY KEY ("id")
);
