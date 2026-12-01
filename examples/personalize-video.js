import { CambClient } from "@camb-ai/sdk";

const client = new CambClient({ apiKey: process.env.CAMB_API_KEY });

const created = await client.personalizeVideo.createPersonalizeVideo({
  video_url: "https://example.com/explainer.mp4",
  prompt: "Explain this to ten-year-olds",
});
console.log(`>> task_id: ${created.task_id}`);

let status;
while (true) {
  status = await client.personalizeVideo.getPersonalizeVideoStatus({ task_id: created.task_id });
  console.log(`>> status: ${status.status}`);
  if (status.status === "SUCCESS") break;
  if (status.status === "ERROR") throw new Error(String(status.exception_reason));
  await new Promise((resolve) => setTimeout(resolve, 10000));
}

const result = await client.personalizeVideo.getPersonalizeVideoResult({ run_id: status.run_id });
console.log(`>> personalized video: ${result.video_url}`);
console.log(`>> voiceover audio: ${result.audio_url}`);
