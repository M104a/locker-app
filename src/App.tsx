// src/App.tsx
import { LockerList } from "./components/LockerList";
import image2 from "./assets/hot-spring_13329796.png";

export const App = () => {
  return (
    <div className="p-6">
      <h1 className="flex items-center justify-center text-4xl font-bold mb-4 gap-2">
        <img className="drop-shadow-border w-[30px]" src={image2} alt="PNG画像"/>
        スーパー銭湯のロッカー一覧
        <img className="drop-shadow-border w-[30px]" src={image2} alt="PNG画像"/>
      </h1>
      <LockerList />
    </div>
  );
};
