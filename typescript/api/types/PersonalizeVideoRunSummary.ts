export interface PersonalizeVideoRunSummary {
    run_id: number;
    title: string;
    prompt?: string | null;
    status: "queued" | "processing" | "completed" | "failed";
    progress_pct: number;
    stage: string;
    duration_secs?: number | null;
    source_language?: string | null;
    target_language?: string | null;
    keep_music?: boolean;
    created_at?: string | null;
}
