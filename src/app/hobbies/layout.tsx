import HobbiesNavBar from "@/components/HobbiesNavBar";

export default function HobbiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-[#eee9d8]">
      <HobbiesNavBar />
      {/* Container principal avec du padding top pour ne pas passer sous la nav */}
      <div>
        {children}
      </div>
    </div>
  );
}
