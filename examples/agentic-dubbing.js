import { CambClient, CambApi } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: process.env.CAMB_API_KEY });
const created = await client.dub.endToEndDubbing({
    video_url: "https://example.com/video.mp4", // Replace with an accessible video URL.
    source_language: CambApi.Languages.EN_US,
    target_languages: [54],
    mode: "agentic",
    prompt: "Keep the tone formal. Preserve names.",
});
console.log(`>> task_id: ${created.task_id}`);

// Agentic dubs can take minutes, even for short clips.
while (true) {
    const status = await client.dub.getEndToEndDubbingStatus({ task_id: created.task_id });
    console.log(`>> status: ${status.status}`);
    if (status.status === "ERROR") {
        // Agentic errors include a structured message with side, detail and agent status.
        throw new Error(JSON.stringify(status.message ?? status.exception_reason));
    }
    if (status.status === "SUCCESS") {
        if (status.run_id == null) throw new Error("Successful dub did not return a run_id");
        const result = await client.dub.getDubbedRunInfo({ run_id: status.run_id });
        console.log(">> dubbed result:", result);
        break;
    }
    await new Promise((resolve) => setTimeout(resolve, 10000));
}
