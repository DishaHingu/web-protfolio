const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;

function loadLocalEnv() {
  const envPath = path.join(root, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (!match || match[1].startsWith("#") || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, "$2");
  }
}

loadLocalEnv();

const port = Number(process.env.PORT || 3000);
const recipients = (process.env.PORTFOLIO_TO_EMAILS || "dishahingu3007@gmail.com,v.meet0503@gmail.com")
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(body));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 12_000) {
        reject(new Error("Message is too large."));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid form data."));
      }
    });
    request.on("error", reject);
  });
}

async function handleContact(request, response) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return sendJson(response, 503, { error: "Email is not configured yet. Add the Resend API key and a verified sender address to .env." });
  }

  try {
    const data = await readJson(request);
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const message = typeof data.message === "string" ? data.message.trim() : "";
    if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000) {
      return sendJson(response, 400, { error: "Please enter a name, valid email, and project message." });
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: email,
        subject: `Portfolio project enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nProject details:\n${message}`,
      }),
      signal: AbortSignal.timeout(12_000),
    });

    if (!resendResponse.ok) {
      const error = await resendResponse.json().catch(() => ({}));
      console.error("Resend rejected the email:", resendResponse.status, error.message || error.name || "unknown error");
      return sendJson(response, 502, { error: "The email service could not send your message. Please try again or contact me directly." });
    }

    return sendJson(response, 200, { sent: true });
  } catch (error) {
    const status = error.message === "Message is too large." || error.message === "Invalid form data." ? 400 : 502;
    if (status === 502) console.error("Contact email failed:", error.message);
    return sendJson(response, status, { error: status === 400 ? error.message : "The email service is unavailable. Please try again or contact me directly." });
  }
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || "localhost"}`);
  if (requestUrl.pathname === "/api/contact") {
    if (request.method !== "POST") return sendJson(response, 405, { error: "Use POST to send a message." });
    return handleContact(request, response);
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405);
    return response.end("Method not allowed");
  }

  let pathname;
  try {
    pathname = decodeURIComponent(requestUrl.pathname);
  } catch {
    response.writeHead(400);
    return response.end("Bad request");
  }
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(`${root}${path.sep}`)) {
    response.writeHead(403);
    return response.end("Forbidden");
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      return response.end(error.code === "ENOENT" ? "Not found" : "Server error");
    }
    response.writeHead(200, {
      "Cache-Control": "no-cache",
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : content);
  });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio running at http://localhost:${port}`);
  console.log(`Resend email ${process.env.RESEND_API_KEY && process.env.RESEND_FROM_EMAIL ? "configured" : "not configured"}.`);
});
