// src/components/LockerList.tsx
import type { Locker } from "../types/types";
import { LockerCard } from "./LockerCard";
import { useEffect, useState } from "react";
import { lockerService } from "../api/lockerService";
import { LockerForm } from "./LockerForm";
import { Modal } from "./Modal";

export const LockerList = () => {
  //　Locker の初期値を返す関数
  const getEmptyLocker = (): Locker => ({
    lockernumber: 0,
    shoesboxnumber: 0,
    status: "空き",
    name: "",
    memo: "",
  });
  const [lockers, setLockers] = useState<Locker[]>([]);
  const [selectedLocker, setSelectedLocker] = useState<Locker | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newLocker, setNewLocker] = useState<Locker>(getEmptyLocker());
  const [searchNumber, setSearchNumber] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 42;

  // Supabaseから初回データ取得。[]は最初の1回だけ実行
  useEffect(() => {
    lockerService.fetchAll().then(setLockers);
  }, []);

  // 更新
  const handleSave = async (updatedLocker: Locker) => {
    await lockerService.update(updatedLocker);
    setLockers((prev) =>
      prev.map((l) =>
        l.lockernumber === updatedLocker.lockernumber ? updatedLocker : l
      )
    );
    setSelectedLocker(null); //←このnullはモーダルを閉じる処理
  };

  // 新規登録
  const handleAddNewLocker = async () => {
    const added = await lockerService.insert(newLocker);
    if (added) setLockers((prev) => [...prev, added]);
    setIsAddModalOpen(false); //モーダル（新規登録フォーム）を閉じる
    setNewLocker(getEmptyLocker()); //新規フォームをリセットして初期状態に戻す
  };

  // 削除
  const handleDelete = async (lockernumber: number) => {
    await lockerService.remove(lockernumber);
    setLockers((prev) => prev.filter((l) => l.lockernumber !== lockernumber));
    setSelectedLocker(null);
  };

  // 検索＋ページング処理
  const filteredLockers = lockers.filter((locker) => {
    const matchNumber = searchNumber
      ? locker.lockernumber === Number(searchNumber)
      : true;
    const matchStatus = searchStatus ? locker.status === searchStatus : true;
    return matchNumber && matchStatus;
  });

  const totalPages = Math.ceil(lockers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedLockers =
    searchNumber || searchStatus
      ? filteredLockers
      : filteredLockers.slice(startIndex, endIndex);

  return (
    <div>
      <div className="sticky top-0 text-black bg-white p-3 flex justify-between items-center mb-4">
        <button className="btn text-lg" onClick={() => setIsAddModalOpen(true)}>
          +新規ロッカー登録
        </button>

        <div className="flex gap-2">
          <input
            placeholder="ロッカー番号を入力"
            className="input input-bordered w-60 text-lg bg-transparent"
            value={searchNumber}
            onChange={(e) => setSearchNumber(e.target.value)}
          />

          <select
            className="select select-bordered w-40 text-lg dark:bg-white"
            value={searchStatus}
            onChange={(e) => setSearchStatus(e.target.value)}
          >
            <option value="">全表示</option>
            <option value="空き">空き</option>
            <option value="使用中">使用中</option>
            <option value="使用不可">使用不可</option>
            <option value="常連キープ">常連キープ</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 gap-3">
        {displayedLockers.length > 0 ? (
          displayedLockers.map((locker) => (
            <LockerCard
              key={locker.lockernumber}
              locker={locker}
              setSelectedLocker={setSelectedLocker}
            />
          ))
        ) : (
          <p className="col-span-10 text-center text-gray-500">
            該当するロッカーはありません
          </p>
        )}
      </div>

      {/* 編集・更新モーダル */}
      {selectedLocker && (
        <Modal
          title={`ロッカー ${selectedLocker.lockernumber}`}
          onClose={() => setSelectedLocker(null)}
        >
          <LockerForm locker={selectedLocker} onChange={setSelectedLocker} />

          <div className="flex justify-between mt-4">
            <button
              className="btn bg-gray-500 text-white text-lg"
              onClick={() => setSelectedLocker(null)}
            >
              戻る
            </button>

            <div className="flex gap-2">
              <button
                className="btn bg-red-500 text-white text-lg"
                onClick={() => handleDelete(selectedLocker.lockernumber)}
              >
                削除
              </button>
              <button
                className="btn bg-blue-700 text-white text-lg"
                onClick={() => handleSave(selectedLocker)}
              >
                保存
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* 新規追加ーダル */}
      {isAddModalOpen && (
        <Modal
          title="新規ロッカー登録"
          onClose={() => setIsAddModalOpen(false)}
        >
          <LockerForm
            locker={newLocker}
            onChange={setNewLocker}
            showLockerNumber={true}
          />

          <div className="flex justify-between mt-4">
            <button
              className="btn bg-gray-500 text-white text-lg"
              onClick={() => setIsAddModalOpen(false)}
            >
              キャンセル
            </button>
            <button
              className="btn bg-blue-700 text-white text-lg"
              onClick={handleAddNewLocker}
            >
              登録
            </button>
          </div>
        </Modal>
      )}

      {!searchNumber && !searchStatus && (
        <div className="join mt-3 flex justify-center gap-2 sticky bottom-0 bg-white p-3 text-black">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className="join-item btn"
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
