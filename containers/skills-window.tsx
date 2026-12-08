import { Group, WindowBody } from "@/components/win98/window-frame";
import type { SanitySkill } from "@/sanity/types";

export default function SkillsWindow({ skills }: { skills: SanitySkill[] }) {
  return (
    <WindowBody className="space-y-3 p-2">
      {skills.map((cat) => (
        <Group key={cat._id} legend={<b>{cat.category}</b>}>
          <h3 className="sr-only">{cat.category}</h3>
          <dl className="text-[13px]">
            {cat.skillGroups?.map((g) => (
              <div
                key={g.groupName}
                className="grid gap-x-3 py-1 sm:grid-cols-[170px_1fr]"
              >
                <dt className="font-bold">{g.groupName}</dt>
                <dd>{g.skills?.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Group>
      ))}
    </WindowBody>
  );
}
