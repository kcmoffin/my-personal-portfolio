import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const skills = [
  "JavaScript / TypeScript",
  "React & Next.js",
  "Tailwind CSS",
  "Node.js & Express",
  "MySQL / Oracle",
  "Git & GitHub",
  "REST APIs & GraphQL",
  "Shadcn UI",
  "Programming",
  "Software Development",
  "Technology and Computer-related Problem Solving",
];

export default function About() {
  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">About Me</h1>
        <p className="text-muted-foreground mt-1">
          A little about what I study, what I enjoy, and where I hope to go.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Story</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m a 2nd-year Information Systems student at Naga College Foundation Inc. I look
            forward to working in the technology field as a programmer, where my interest in
            computers and software development shapes my professional journey. I enjoy exploring
            technology, learning new things, and developing solutions that make tasks easier and
            more efficient.
          </p>
          <p>
            Beyond technology, I also appreciate entertainment, storytelling, and pop culture. I
            enjoy following Thai entertainment and keeping up with artists and personalities I
            admire.
          </p>
          <p>
            I believe in continuous learning, curiosity, and the value of building meaningful
            connections through both work and personal interests.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skills & Technologies</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-secondary px-2 py-1 text-base text-secondary-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
