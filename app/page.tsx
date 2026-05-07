import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f1e6] p-3 sm:p-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <Image
          src="/matryoshka.jpg"
          alt="Бронзовая медаль в Париже: как появилась матрёшка"
          width={1280}
          height={853}
          priority
          className="h-auto w-full"
        />
      </div>
    </main>
  );
}