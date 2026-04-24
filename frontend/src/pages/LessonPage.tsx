import { useState } from 'react';
import StoryCard from '../components/cards/StoryCard';
import { runPipeline } from '../services/orchestratorApi';
import type { PipelineResponse } from '../types/pipeline';

export default function LessonPage() {
  const [data, setData] = useState<PipelineResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await runPipeline('user-student-001', 'LESSON');
    setData(result);
    setLoading(false);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>🌟 Lesson Section</h1>
      <div className="gen-action-bar">
        <button 
          className={`magic-gen-btn ${loading ? 'loading' : ''}`} 
          onClick={handleGenerate} 
          disabled={loading}
        >
          <span className="gen-icon">{loading ? '⏳' : '🌟'}</span>
          {loading ? 'Preparing Lesson...' : 'Generate Lesson'}
        </button>
      </div>
      <StoryCard data={data} loading={loading} activeType="LESSON" />
    </div>
  );
}
