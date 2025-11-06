// src/components/LockerCard.tsx
import type { Locker } from "../types/types";

interface Props {
  locker: Locker;
  setSelectedLocker: (locker: Locker) => void;
}

export const LockerCard = ({ locker, setSelectedLocker }: Props) => {
  const getStatusColor = (status: Locker["status"]) => {
    switch (status) {
      case "空き":
        return "bg-green-300";
      case "使用中":
        return "bg-red-300";
      case "使用不可":
        return "bg-gray-300";
      case "常連キープ":
        return "bg-yellow-300";
      default:
        return "bg-gray-100";
    }
  };

  return (
    <div
      className={`p-2 rounded-lg shadow-lg text-lg text-black ${getStatusColor(locker.status)}`}
    >
      <p className="font-semibold">ロッカー番号： {locker.lockernumber}</p>
      <p>靴箱番号： {locker.shoesboxnumber}</p>
      <p>状態： {locker.status}</p>
      <p>常連： {locker.name}</p>
      <div className="mt-2 flex justify-center gap-4">
        <button
          className="p-1 bg-green-50 rounded-sm text-lg text-black cursor-pointer"
          onClick={() => setSelectedLocker(locker)}
        >
          詳細・編集
        </button>
      </div>
    </div>
  );
};
