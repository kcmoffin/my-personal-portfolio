import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact</h1>
        <p className="mt-1 text-muted-foreground">
          You can reach me by phone or find me on GitHub.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <a className="flex items-center gap-4" href="tel:+639514277274">
              <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              <span>
                <span className="block text-sm font-medium text-muted-foreground">Phone</span>
                <span className="font-semibold">0951 427 7274</span>
              </span>
            </a>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <Link
              className="flex items-center gap-4"
              href="https://github.com/kcmoffin"
              target="_blank"
              rel="noreferrer"
            >
              <span aria-hidden="true" className="h-5 w-5 shrink-0 text-center font-bold text-primary">
                GH
              </span>
              <span>
                <span className="block text-sm font-medium text-muted-foreground">GitHub</span>
                <span className="font-semibold">github.com/kcmoffin</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <a className="flex items-center gap-4" href="mailto:kmcarranza@gbox.ncf.edu.ph">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              <span>
                <span className="block text-sm font-medium text-muted-foreground">Email</span>
                <span className="break-all font-semibold">kmcarranza@gbox.ncf.edu.ph</span>
              </span>
            </a>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
