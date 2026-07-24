import { skills } from "../../../content/profile";
import { Tag } from "@/components/ui/Tag";

export function SkillsGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {skills.map((group) => (
        <div key={group.title}>
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {group.title}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
