import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { buttonVariants } from "@/components/ui/button";
import { wearCase } from "@/content/cases";
import { getCaseLiveLink } from "@/lib/content";
import { cn } from "@/lib/utils";

export async function WearCover() {
  const t = await getTranslations("home.wear");

  return (
    <a
      {...getCaseLiveLink(wearCase, "home_hero")}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate block overflow-hidden bg-[#101010] text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
    >
      <div className="absolute inset-0 -z-10 mx-auto max-w-[1600px]">
        <div className="absolute inset-x-0 top-0 h-[78%] [mask-image:linear-gradient(#0007,black_30%,black_60%,transparent)] sm:left-[22%] sm:h-full sm:[mask-image:linear-gradient(to_right,transparent,black_35%)] min-[100rem]:[mask-image:linear-gradient(to_right,transparent,black_35%,black_85%,transparent)]">
          <Image
            src="/images/wear-portal.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            className="object-cover object-[63%_top] sm:object-[center_25%]"
          />
        </div>
      </div>
      <div className="relative mx-auto flex min-h-[clamp(20rem,min(65svh,100svh-15rem),34rem)] max-w-6xl flex-col items-start justify-between px-5 py-5 sm:min-h-[clamp(26rem,42vw,38rem)] sm:justify-center sm:px-4 sm:py-12">
        <span className="flex items-center gap-2 font-display text-lg font-bold tracking-tight sm:text-2xl">
          <Image src="/images/wear.svg" alt="" width={42} height={34} className="h-auto w-8 sm:w-11" />
          SuslickeTEAM
        </span>
        <div>
          <span className="-ml-[0.045em] block text-[clamp(3.5rem,20vw,6rem)] leading-none font-black tracking-[-0.045em] sm:text-[clamp(5rem,12vw,10rem)]">
            WEAR
          </span>
          <p className="mt-2 max-w-80 text-base text-balance sm:max-w-[38vw] sm:text-xl lg:max-w-md">
            {t("description")}
          </p>
          <span
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-4 h-12 gap-4 bg-white px-6 text-base font-semibold text-black group-hover:bg-neutral-200 sm:mt-8",
            )}
          >
            {t("cta")}
            <ArrowUpRight className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
        <span className="absolute top-5 right-5 text-right text-xs text-white/90 [text-shadow:0_1px_4px_black] sm:top-auto sm:right-4 sm:bottom-6">
          №09 Op-Art Portal
          <span className="block">{t("visualization")}</span>
        </span>
      </div>
    </a>
  );
}
