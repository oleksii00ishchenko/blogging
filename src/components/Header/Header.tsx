import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <div>
      <h1 className={"text-5xl text-center"}>Latest Blogs</h1>
      <p className={"text-xl text-center p-4"}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Animi asperiores, aut consectetur consequatur consequuntur<br/>
                corporis delectus deserunt error
      </p>
      <div className={"mt-5 flex max-w-1/3 m-auto border-1 border-black p-4"}>
        <Input type="email" placeholder="Enter your email" className="border-0 shadow-none"/>
        <Button variant="ghost">Subscribe</Button>
      </div>
    </div>
  );
}
