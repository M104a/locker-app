// src/api/lockerService.ts
import { supabase } from "../lib/supabaseClient";
import type { Locker } from "../types/types";

// Supabase の CRUD（取得・登録・更新・削除）をまとめた共通関数
export const lockerService = {
  // 全件取得
  async fetchAll(): Promise<Locker[]> {
    const { data, error } = await supabase
      .from("lockers")
      .select("*")
      .order("lockernumber", { ascending: true });
    if (error) {
      console.error("取得エラー:", error.message);
      return [];
    }
    return data ?? [];
  },

  // 更新
  async update(locker: Locker): Promise<void> {
    const { error } = await supabase
      .from("lockers")
      .update(locker)
      .eq("lockernumber", locker.lockernumber);
    if (error) console.error("更新エラー:", error.message);
  },

  // 新規追加
  async insert(locker: Locker): Promise<Locker | null> {
    const { data, error } = await supabase.from("lockers").insert([locker]).select();
    if (error) {
      console.error("追加エラー:", error.message);
      return null;
    }
    return data ? data[0] : null;
  },

  // 削除
  async remove(lockernumber: number): Promise<void> {
    const { error } = await supabase
      .from("lockers")
      .delete()
      .eq("lockernumber", lockernumber);
    if (error) console.error("削除エラー:", error.message);
  },
};
