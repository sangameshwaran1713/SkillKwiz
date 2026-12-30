import { Edit, User } from "lucide-react";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        <div
          className="w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden bg-gradient-to-br from-[#335f92] to-[#00418d] border-2 border-white/30 shadow-md flex items-center justify-center flex-shrink-0"
          role="img"
          aria-label="Robert Jane profile avatar"
        >
          <User className="w-20 h-20 text-white/90" aria-hidden="true" />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl font-bold mb-2">Robert Jane</h1>
            <button className="text-white hover:text-blue-200">
              <Edit className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-2xl mb-4">Amazon</h2>

          <div className="space-y-2">
            <p className="text-lg">
              <span className="font-medium">Department : </span>
              Human Resource
            </p>
            <p className="text-lg">
              <span className="font-medium">Contact No : </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
