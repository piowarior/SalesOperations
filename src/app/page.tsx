import { DarkModeToggle } from "@/components/common/darkmode-toggel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Button>Submit</Button>
      <Input placeholder="Masukkan sesuatu "></Input>
      <DarkModeToggle />
    </div>

  );
}
