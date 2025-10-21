import Image from "next/image";

export default function Footer() {
  return (
    <div className={"bg-black text-white flex flex-col items-center p-4 mt-10"}>
      <Image src={"/images/blogging-white.png"} width={200} height={100} alt={"footer"} />
      <p>&copy; {new Date().getFullYear()} BloggIng. All rights reserved.</p>
    </div>
  );
}
