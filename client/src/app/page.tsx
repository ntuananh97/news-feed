import LeftSideBar from "@/features/home/LeftSideBar";
import MainContent from "@/features/home/MainContent";
import RightSideBar from "@/features/home/RightSideBar";

export default function Home() {
  return (
    <div className="flex min-h-screen">
      <div className="fixed w-1/4">
        <LeftSideBar />
      </div>
      <div className="w-1/4">
        {/* Spacer div to prevent content overlap */}
      </div>
      <main className="w-3/4 flex">
        <div className="w-2/3 border-gray-300 border-l border-r">
          <MainContent />
        </div>
        <div className="w-1/3">
          <div className="fixed w-[calc(25%_-_1rem)]">
            <RightSideBar />
          </div>
        </div>
      </main>
    </div>
  );
}
