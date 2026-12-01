import type { corsi } from "../data/corsi.ts";
import { slugify } from "./utils.ts";

type Searchable = {
  title: string;
  description: string;
};

export function courseSearchEntries(courses: typeof corsi) {
  return courses.map((course) => {
    const id = slugify(course.title);
    return {
      id,
      title: course.title,
      subtitle: course.subtitle ?? "",
      excerpt: course.paragraphs[0] ?? "",
      description: [
        course.subtitle,
        course.audience,
        ...course.paragraphs,
        ...(course.sections ?? []).flatMap((section) => [
          section.title,
          ...(section.paragraphs ?? []),
          ...(section.items ?? []),
        ]),
      ]
        .filter(Boolean)
        .join("\n\n"),
      href: `/corsi#${id}`,
    };
  });
}

export function searchItems<T extends Searchable>(items: T[], query: string): T[] {
  const term = query.trim().toLocaleLowerCase("it");
  if (!term) return [];

  return items.filter(({ title, description }) =>
    title.toLocaleLowerCase("it").includes(term) ||
    description.toLocaleLowerCase("it").includes(term),
  );
}
