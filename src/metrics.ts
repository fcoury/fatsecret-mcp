import client from "prom-client";

client.collectDefaultMetrics();

/** Incremented by the logger on every error-level log event. */
export const errorsTotal = new client.Counter({
  name: "errors_total",
  help: "Total number of error-level log events",
});

export const metricsRegistry = client.register;

export const OUTCOME_OK = "ok";
export const OUTCOME_ERROR = "error";

export const toolCallsTotal = new client.Counter({
  name: "mcp_tool_calls_total",
  help: "Total MCP tool calls by tool and outcome (ok|error)",
  labelNames: ["tool", "outcome"],
});

export const toolCallDuration = new client.Histogram({
  name: "mcp_tool_call_duration_seconds",
  help: "MCP tool call duration in seconds",
  labelNames: ["tool"],
});

export const fatsecretRequestsTotal = new client.Counter({
  name: "fatsecret_api_requests_total",
  help: "Total HTTP requests to FatSecret by outcome (ok|error)",
  labelNames: ["outcome"],
});

export const fatsecretRequestDuration = new client.Histogram({
  name: "fatsecret_api_request_duration_seconds",
  help: "FatSecret HTTP request duration in seconds",
});

export const oauthRefreshFailuresTotal = new client.Counter({
  name: "oauth_refresh_failures_total",
  help: "Total failed OAuth refresh token exchanges",
});

export const httpRequestsTotal = new client.Counter({
  name: "http_requests_total",
  help: "Total HTTP requests by method, route template and status",
  labelNames: ["method", "route", "status"],
});

export const httpRequestDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "HTTP request duration in seconds by method and route template",
  labelNames: ["method", "route"],
});
