import { SmartLink } from "@/components/ui/SmartLink";
import { mainNav } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="container-fe py-24 sm:py-32">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-[2.4rem] font-light leading-tight sm:text-5xl">
        Page <span className="font-semibold text-fe-blue">not found</span>
      </h1>
      <p className="mt-4 max-w-lg text-[1.0625rem] text-body">
        The page you are looking for may have moved or no longer exists. These pages may help:
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        {mainNav.map((n) => (
          <li key={n.href}>
            <SmartLink href={n.href} className="link font-medium">
              {n.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
