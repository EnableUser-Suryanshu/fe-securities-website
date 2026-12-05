import { ArrowUpRight, FileText } from "lucide-react";
import { SmartLink } from "@/components/ui/SmartLink";
import { Tilt } from "@/components/motion/Tilt";

/** A large “paper” card for a downloadable document, with a folded corner and the FE mark. */
export function DocumentCard({ title, note, href, type = "PDF" }: { title: string; note?: string; href: string; type?: string }) {
  return (
    <Tilt max={6} className="h-full">
      <div className="group relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white p-7 shadow-card transition-shadow duration-500 [--stretch-offset:-3px] [--stretch-radius:1.5rem] hover:shadow-lift">
        <span aria-hidden="true" className="absolute right-0 top-0 size-12 rounded-bl-2xl bg-gradient-to-br from-fe-blue-100 to-fe-blue-50 shadow-[-4px_4px_10px_-6px_rgba(15,28,43,0.25)]" />
        <svg viewBox="0 0 223 156" aria-hidden="true" className="h-7 w-auto self-start">
          <path d="M0 0H111V30H38V66H96V95H38V156H0Z" fill="#1B78B3" />
          <path d="M111 0H223V30H148V62H207V95H148V126H223V156H111Z" fill="#239847" />
        </svg>
        <span aria-hidden="true" className="mt-6 space-y-2">
          <span className="block h-1.5 w-11/12 rounded-full bg-mist-2" />
          <span className="block h-1.5 w-9/12 rounded-full bg-mist-2" />
          <span className="block h-1.5 w-10/12 rounded-full bg-mist-2" />
        </span>
        <SmartLink href={href} className="stretched-link mt-6 flex-1 text-[1.0625rem] font-semibold leading-snug text-ink group-hover:text-fe-blue">
          {title}
        </SmartLink>
        {note && <span className="mt-1 text-[0.78rem] text-muted">{note}</span>}
        <span className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fe-blue-50 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase text-fe-blue-dark">
            <FileText aria-hidden="true" className="size-3.5" /> {type}
          </span>
          <span aria-hidden="true" className="inline-flex items-center gap-1 text-[0.8125rem] font-semibold text-fe-blue">
            Open <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </Tilt>
  );
}
