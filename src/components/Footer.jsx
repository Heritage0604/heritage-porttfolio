import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-3 px-5 py-8 text-[13px] text-ink-soft dark:text-white/50 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p>© {new Date().getFullYear()} {profile.name}. {profile.location}.</p>
          <p className="text-[12px]">
            3D model: "<a href="https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66" target="_blank" rel="noreferrer" className="underline">Gaming Desktop PC</a>" by Yolala1232, CC BY 4.0
          </p>
        </div>
        <div className="flex gap-6">
          <a href={`mailto:${profile.email}`} className="hover:text-ink dark:hover:text-white">Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink dark:hover:text-white">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink dark:hover:text-white">GitHub</a>
          <a href={profile.cv} download className="hover:text-ink dark:hover:text-white">CV</a>
          <a href="#top" className="font-medium text-accent hover:underline dark:text-accent-dark">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
