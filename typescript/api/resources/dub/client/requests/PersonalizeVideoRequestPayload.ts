/**
 * @example
 *     {
 *         video_url: "https://example.com/explainer.mp4",
 *         prompt: "Explain this to ten-year-olds"
 *     }
 */
export interface PersonalizeVideoRequestPayload {
    /** Public URL of the video to personalize. Provide exactly one of `video_url` or `file_id`. */
    video_url?: string;
    /** `file_id` of a video uploaded through the Files API. Provide exactly one of `video_url` or `file_id`. */
    file_id?: string;
    /** Who the video is for and how it should speak to them. */
    prompt: string;
    /** Keep the original background music under the personalized voiceover. Defaults to true. */
    keep_music?: boolean;
    project_name?: string | null;
    folder_id?: number | null;
}
