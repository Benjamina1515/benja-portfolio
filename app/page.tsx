import Image from "next/image";
import BEN_PROFILE from "../public/model/profile.jpg";
export default function Home() {
  return (
    <div className="flex flex-col items-center p-24">
      <h1 className="text-4xl font-semibold">Welcome to Benjamina Portfolio</h1>
      <div className="mt-8 rounded-full overflow-hidden w-48 h-48">
        <Image
          src={BEN_PROFILE}
          alt="Profile Picture"
          width={200}
          height={200}
        />
      </div>
    </div>
  );
}
