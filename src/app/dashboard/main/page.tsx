import { WidgetsGrid } from "@/src/components";

export const metadata = {
  title: "Pokemon Page",
  description: 'Pokemon homepage',
};

export default function MainPage() {
  return (
    <div className="text-black p-2">
      <h1 className="mt-2 text-xl">Dashboard</h1>
      <span className="text-xl" >Informacion general</span>

      <WidgetsGrid />

    </div>
  );
}