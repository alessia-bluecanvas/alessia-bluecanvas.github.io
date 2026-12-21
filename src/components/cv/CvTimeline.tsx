import { getCvData } from "@/data/cv";
import { getSiteCopy } from "@/data/site-copy";
import type { Locale } from "@/lib/locale-store";

export function CvTimeline({ locale }: { locale: Locale }) {
  const cv = getCvData(locale);
  const copy = getSiteCopy(locale).sections.cv;

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <section className="border-t border-ink pt-4">
        <h3 className="micro-label text-vermilion-ink">{copy.educationHeading}</h3>
        {cv.education.map((entry) => (
          <div key={entry.id} className="mt-5 space-y-1">
            <p className="font-mono-tech text-xs text-muted-text">{entry.period}</p>
            <h4 className="font-display text-xl font-medium">{entry.degree}</h4>
            <p className="text-sm text-muted-text">{entry.institution}</p>
          </div>
        ))}
      </section>
      <section className="border-t border-ink pt-4">
        <h3 className="micro-label text-vermilion-ink">{copy.experienceHeading}</h3>
        {cv.experience.map((entry) => (
          <div key={entry.id} className="mt-5 space-y-1">
            <p className="font-mono-tech text-xs text-muted-text">{entry.period}</p>
            <h4 className="font-display text-xl font-medium">{entry.role}</h4>
            <p className="text-sm leading-relaxed text-muted-text">{entry.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
