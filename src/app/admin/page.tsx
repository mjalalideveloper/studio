import AnalyticsClient from './analytics-client';

export default function AdminAnalyticsPage() {
  return (
    <div>
      <p className="text-muted-foreground mb-6">
        Use the tool below to get AI-powered insights on your website's performance. The GenAI flow will provide a summary and actionable suggestions.
      </p>
      <AnalyticsClient />
    </div>
  );
}
