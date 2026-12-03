/** Folders inside public/ that hold one sub-folder of media per project / blog post. */
export const MEDIA_ROOTS = {
  projects: "media/projects",
  blog: "media/blog",
} as const;

export type MediaCollection = keyof typeof MEDIA_ROOTS;

/** Kept for existing imports: the projects media folder. */
export const MEDIA_ROOT = MEDIA_ROOTS.projects;
