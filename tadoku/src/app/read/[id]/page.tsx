import { Header, Reader } from "@/components";
import { mockDailyContent } from "@/lib/mock-data";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ReadPage({ params }: PageProps) {
  const { id } = await params;
  
  // Find content by ID (for now, search in mock data)
  const allContent = [
    mockDailyContent.mainStory,
    mockDailyContent.sideContent1,
    mockDailyContent.sideContent2,
  ];
  
  const content = allContent.find((c) => c.id === id);
  
  if (!content) {
    notFound();
  }
  
  return (
    <main className="min-h-screen bg-[var(--bg-primary)]">
      <Header showBack title={content.title} />
      <Reader content={content} />
    </main>
  );
}

// Generate static paths for known content
export async function generateStaticParams() {
  const allContent = [
    mockDailyContent.mainStory,
    mockDailyContent.sideContent1,
    mockDailyContent.sideContent2,
  ];
  
  return allContent.map((content) => ({
    id: content.id,
  }));
}
