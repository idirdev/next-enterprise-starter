import { NextResponse } from "next/server";

interface HealthResponse {
  status: "ok" | "degraded" | "error";
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  checks: {
    name: string;
    status: "pass" | "fail";
    message?: string;
  }[];
}

/**
 * GET /api/health
 *
 * Health check endpoint for monitoring, load balancers, and CI/CD.
 * Returns service status, uptime, and individual check results.
 */
export async function GET(): Promise<NextResponse<HealthResponse>> {
  const checks: HealthResponse["checks"] = [];

  // Memory check: warn if RSS exceeds 512MB
  const memoryUsage = process.memoryUsage();
  const rssMB = Math.round(memoryUsage.rss / 1024 / 1024);
  checks.push({
    name: "memory",
    status: rssMB < 512 ? "pass" : "fail",
    message: `RSS: ${rssMB}MB`,
  });

  // Uptime check: process has been running
  checks.push({
    name: "uptime",
    status: "pass",
    message: `${Math.floor(process.uptime())}s`,
  });

  // Event loop check: basic responsiveness
  const loopStart = performance.now();
  await new Promise((resolve) => setTimeout(resolve, 0));
  const loopLatency = Math.round(performance.now() - loopStart);
  checks.push({
    name: "event_loop",
    status: loopLatency < 100 ? "pass" : "fail",
    message: `${loopLatency}ms latency`,
  });

  const allPassing = checks.every((c) => c.status === "pass");

  const response: HealthResponse = {
    status: allPassing ? "ok" : "degraded",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV ?? "unknown",
    version: process.env.npm_package_version ?? "1.0.0",
    checks,
  };

  return NextResponse.json(response, {
    status: allPassing ? 200 : 503,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
