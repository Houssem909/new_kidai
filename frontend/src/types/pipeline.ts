import type { MediaOutputDto } from './media-output.dto';

export type ContentType = 'TALE' | 'COMIC' | 'LESSON' | 'EXERCISE' | 'QUIZ';

export interface PipelineResponse {
  userId: string;
  contentType: ContentType;
  analysisOutput: any;
  contentOutput: any;
  mediaOutput?: MediaOutputDto; // instead of any
}
