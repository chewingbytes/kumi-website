import type { APIRoute } from "astro";

const EXPRESS_SERVER_URL = "https://api.websitesagain.com/api/website/waiting-list-entry";

export const POST: APIRoute = async ({ request }) => {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return new Response(JSON.stringify({ error: "Email is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const response = await fetch(EXPRESS_SERVER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.ok ? 200 : response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Waiting list API error:", err);
    return new Response(
      JSON.stringify({ error: "Server error while adding to waiting list." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
