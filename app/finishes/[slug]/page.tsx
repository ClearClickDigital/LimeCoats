import { notFound } from "next/navigation";
import { FinishDetail } from "@/components/site/FinishDetail";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { slugify } from "@/lib/finish-content";
import { finishes } from "@/lib/site-content";
import { getFinishImages } from "@/lib/finish-images";

export const generateStaticParams = () =>
  finishes
    .filter((f) => getFinishImages(f.name).length > 0)
    .map((f) => ({ slug: slugify(f.name) }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return finishes.find((f) => slugify(f.name) === slug);
};

export async function generateMetadata({ params }: Props) {
  const finish = await find(params);
  return finish ? { title: `${finish.name} Lime Plaster | Limecoats`, description: finish.note } : {};
}

export default async function FinishPage({ params }: Props) {
  const finish = await find(params);
  if (!finish) notFound();
  const images = getFinishImages(finish.name);
  if (!images.length) notFound();
  return (
    <>
      <SiteHeader solid />
      <main>
        <FinishDetail key={finish.name} name={finish.name} note={finish.note} images={images} />
      </main>
      <SiteFooter />
    </>
  );
}
