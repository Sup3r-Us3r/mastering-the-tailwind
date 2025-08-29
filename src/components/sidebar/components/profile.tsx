import { LogOut } from 'lucide-react';

export const Profile = () => {
  return (
    <div className="flex items-center gap-3">
      <img
        className="w-10 h-10 rounded-full"
        src="https://github.com/Sup3r-Us3r.png"
        alt="Profile image"
      />

      <div className="flex flex-col truncate">
        <span className="text-sm font-semibold text-zinc-700">Sup3r-Us3r</span>
        <span className="text-sm text-zinc-500 truncate">
          maydersonmello@gmail.com
        </span>
      </div>

      <button className="ml-auto p-2 rounded-md hover:bg-zinc-50" type="button">
        <LogOut className="w-5 h-5 text-zinc-500 hover:text-zinc-700" />
      </button>
    </div>
  );
};
