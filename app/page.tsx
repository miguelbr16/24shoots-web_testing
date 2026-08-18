import { HomeCta } from "@/components/home/HomeCta";
import { HomeCuts } from "@/components/home/HomeCuts";
import { HomeEncargosBridge } from "@/components/home/HomeEncargosBridge";
import { HomeTagline } from "@/components/home/HomeTagline";
import { WorkIndex } from "@/components/home/WorkIndex";

export default function HomePage() {
  return (
    <>
      <HomeCuts />
      <HomeTagline />
      <WorkIndex />
      <HomeEncargosBridge />
      <HomeCta />
    </>
  );
}
