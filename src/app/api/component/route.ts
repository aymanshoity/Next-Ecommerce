import updateComponent from "@/actions/componentAction";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, value } = body;

  try {
    const updatedData = await updateComponent(email, value);
    return Response.json({ success: true, data: updatedData });
  } catch (err: any) {
    console.error("API error:", err);
    return new Response(
      JSON.stringify({
        success: false,
        error: err.message || "Failed to update",
      }),
      {
        status: 500,
      }
    );
  }
}
