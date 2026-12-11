import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Code2, Clapperboard, Lightbulb, Music } from "lucide-react";

const interests = [
  {
    title: "Technology and Programming",
    description: "Exploring technology and learning through programming.",
    icon: Code2,
  },
  {
    title: "New Ideas and Learning",
    description: "Staying curious and finding new things to learn.",
    icon: Lightbulb,
  },
  {
    title: "Asian Entertainment and Pop Culture",
    description: "Following Thai entertainment, artists, and pop culture.",
    icon: Clapperboard,
  },
  {
    title: "K-pop",
    description: "Keeping up with K-pop music and artists.",
    icon: Music,
  },
  {
    title: "Anime and Manga",
    description: "Enjoying anime, manga, and their stories.",
    icon: BookOpen,
  },
];

export default function Hobbies() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hobbies &amp; Interests</h1>
        <p className="mt-1 text-muted-foreground">A few things I enjoy exploring in my free time.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="transition-shadow hover:shadow-md">
            <CardHeader className="flex-row items-center gap-3">
              <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              <CardTitle className="text-lg">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-base leading-relaxed text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
