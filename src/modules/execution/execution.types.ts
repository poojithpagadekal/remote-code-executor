import { ExecutionResult } from "../../types";

export interface TestCase {
  input: string;
  expected: string;
  id: string;
}

export type TestCaseResult = {
  index: number;
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  status: ExecutionResult["status"];
  executionTime: number;
  stderr: string;
}

export interface TestRunResult {
  results: TestCaseResult[];
  passed: number;
  failed: number;
  total: number;
}
