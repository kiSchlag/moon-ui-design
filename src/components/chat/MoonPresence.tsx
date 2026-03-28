import { MoonIcon } from "../MoonIcon";

interface MoonPresenceProps {
  activity?: string;
}

export function MoonPresence({ activity }: MoonPresenceProps) {
  return (
    <div className="relative py-4">
      <div className="flex gap-3 items-center">
        <MoonIcon size={28} state="generating" darkMode={false} />
        {activity ? (
          <p className="text-[13.5px] text-teal-600/55">{activity}</p>
        ) : (
          <div className="flex items-center gap-[5px]">
            <span className="w-[5px] h-[5px] rounded-full bg-teal-400/40 animate-breathe" />
            <span className="w-[5px] h-[5px] rounded-full bg-teal-400/40 animate-breathe [animation-delay:0.6s]" />
            <span className="w-[5px] h-[5px] rounded-full bg-teal-400/40 animate-breathe [animation-delay:1.2s]" />
          </div>
        )}
      </div>
    </div>
  );
}
