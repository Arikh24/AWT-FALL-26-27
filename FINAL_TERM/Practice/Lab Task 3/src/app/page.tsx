import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f6fa] px-4 py-10 text-[#172235]">
      <div className="mx-auto max-w-md">
        <div className="flex items-center gap-4">
          <Image src="/fst.png" alt="FST logo" width={56} height={56} className="size-14 rounded-xl bg-white p-1 object-contain shadow-sm" />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">FST Dashboard</h1>
            <p className="text-sm text-[#68758b]">Faculty of Science &amp; Technology, AIUB</p>
          </div>
        </div>

        <Link
          href="/transport"
          className="mt-8 block rounded-[28px] border border-white bg-white p-7 shadow-[0_30px_90px_-42px_rgba(31,48,83,0.3)] hover:border-[#8696e7]"
        >
          <h2 className="text-xl font-semibold">Transport Pass</h2>
          <p className="mt-2 text-sm text-[#68758b]">Apply for a monthly bus pass</p>
          <span className="mt-6 inline-block rounded-xl bg-[#4b62c6] px-4 py-2 text-sm font-semibold text-white">
            Open
          </span>
        </Link>
      </div>
    </main>
  );
}