export interface PersonalizeVideoResult {
    status: "queued" | "processing" | "completed" | "failed";
    video_url?: string | null;
    audio_url?: string | null;
    original_video_url?: string | null;
}
