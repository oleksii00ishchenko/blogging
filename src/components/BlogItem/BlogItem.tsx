import Image from "next/image";
import Link from "next/link";

export default function BlogItem(
  { id, title,  label, description, image }:
  {id: string; title: string; label: string; description: string; image: string}) {
  return (
    <div className="w-[330px] border shadow hover:shadow-lg transition-shadow duration-300">
      <Image src={image} alt={"blog image"} width={600} height={400} className="w-full object-cover"/>
      <div className="p-4">
        <p>{label}</p>
        <h2 className="text-2xl font-bold mb-2">{title}</h2>
        <p className="text-gray-700 mb-4">
          {description}
        </p>
        <Link href={`/blog/${id}`}>Read more</Link>
      </div>
    </div>
  );
}
