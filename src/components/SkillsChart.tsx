import type { Skill } from "../data/site";
import { useState } from 'react';
import type React from 'react';

interface Props {
    skills: Skill[]
}

export default function SkillsChart({ skills }: Props) {
    const [selected, setSelected] = useState<string | null>(null); // <...> = the state's type

    // .find() returns the first matching item, or undefined if none matches
    const current = skills.find((s) => s.label === selected);

    return (
        <>
            <figure className="m">{
                skills.map((s) => (
                    <button key={s.label} className={s.deep ? 'c deep' : 'c'} style={{ '--h': s.depth } as React.CSSProperties}
                        // clicking the selected bar again clears it
                        onClick={() => setSelected(selected === s.label ? null : s.label)} aria-pressed={selected === s.label}>
                        <i />
                        <small>{s.label}</small>
                    </button>
                ))
            }</figure>
            {/* aria-live makes screen readers announce the note when it changes */}
            <p className="cap" aria-live="polite">
                {current?.note ?? 'Select a skill to see where I’ve used it.'}
            </p>
        </>
    );
}
