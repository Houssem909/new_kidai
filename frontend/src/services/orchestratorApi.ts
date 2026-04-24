// src/services/orchestratorApi.ts
import axios from 'axios';
import type { ContentType, PipelineResponse } from '../types/pipeline';

const API_URL = 'http://localhost:3000/orchestrator/run';

export async function runPipeline(
  userId: string,
  contentType: ContentType
): Promise<PipelineResponse> {
  const { data } = await axios.post(API_URL, {
    userId,
    contentType: contentType.toLowerCase(), // <-- normalize here
  });

  return data;
}

