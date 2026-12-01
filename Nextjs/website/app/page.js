import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h1 className = "text-xl font-bold">Next.js Api routes</h1>
    </div>
    <div className="container">
      <Image
        className=" container mx-auto my-4"
        width={100}
        height={100}
        src="https://imgs.search.brave.com/BxETzYUISD414SrVHLq6QVBbFbZvSwYiZbiUc8azMtY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y29kaW5nbmVwYWx3/ZWIuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDI0LzExL0hv/dy10by1DcmVhdGUt/QS1SZXNwb25zaXZl/LUltYWdlLVNsaWRl/ci1pbi1IVE1MLUNT/Uy1KYXZhU2NyaXB0/LmpwZw"
        alt=""
      />
    </div>
  );
} 
