import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

const educationList = [
  {
    degree: "Undergraduate Studies · BS in Information Systems",
    institution: "Naga College Foundation Inc.",
    period: "2025–Present",
  },
  {
    degree: "Senior High School",
    institution: "AMA Computer Learning Center Naga",
    period: "2020–2022",
  },
  {
    degree: "High School",
    institution: "Pamplona National High School",
    period: "2017–2020",
  },
];

export default function Education() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Education</h1>
        <p className="mt-1 text-muted-foreground">My academic background.</p>
      </div>

      <div className="space-y-4">
        {educationList.map((item) => (
          <Card key={item.degree}>
            <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <GraduationCap aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div className="space-y-1">
                  <CardTitle className="text-lg">{item.degree}</CardTitle>
                  <CardDescription>{item.institution}</CardDescription>
                </div>
              </div>
              <span className="pl-9 text-base font-medium text-muted-foreground sm:pl-0">
                {item.period}
              </span>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
