// src/components/LockerForm.tsx
import type { Locker } from "../types/types";

interface LockerFormProps {
  locker: Locker;
  onChange: (updated: Locker) => void;
  showLockerNumber?: boolean;
}

export const LockerForm = ({ locker, onChange, showLockerNumber = false }: LockerFormProps) => (
  <>
    {/* 新規登録時だけ表示 */}
    {showLockerNumber && (
      <>
        <label className="text-lg">ロッカー番号</label>
        <input
          className="input input-bordered w-full mb-4 text-lg bg-transparent"
          value={locker.lockernumber}
          onChange={(e) =>
            onChange({ ...locker, lockernumber: Number(e.target.value) })
          }
        />
      </>
    )}

    <label className="text-lg">靴箱番号</label>
    <input
      className="input input-bordered w-full mb-4 text-lg bg-transparent"
      value={locker.shoesboxnumber}
      onChange={(e) =>
        onChange({ ...locker, shoesboxnumber: Number(e.target.value) })
      }
    />

    <label className="text-lg">状態</label>
    <select
      className="select select-bordered w-full mb-4 text-lg dark:bg-white"
      value={locker.status}
      onChange={(e) =>
        onChange({ ...locker, status: e.target.value as Locker["status"] })
      }
    >
      {["空き", "使用中", "使用不可", "常連キープ"].map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>

    <label className="text-lg">常連</label>
    <input
      className="input input-bordered w-full mb-4 text-lg bg-transparent"
      value={locker.name ?? ""}
      onChange={(e) => onChange({ ...locker, name: e.target.value })}
    />

    <label className="text-lg">メモ</label>
    <textarea
      className="textarea textarea-bordered w-full mb-4 text-lg bg-transparent"
      value={locker.memo ?? ""}
      onChange={(e) => onChange({ ...locker, memo: e.target.value })}
    />
  </>
);
