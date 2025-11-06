
export interface Locker {
  lockernumber: number,
  shoesboxnumber: number,
  status: "空き" | "使用中" | "使用不可" | "常連キープ",
  name?: string, // 常連客の名前
  memo?: string,
};
