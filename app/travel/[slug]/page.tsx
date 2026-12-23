import { notFound } from "next/navigation";
import { places } from "../places";
import City from "./city";
import "./city.css";

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

async function getPlace(params: PageProps<"/travel/[slug]">["params"]) {
  const { slug } = await params;
  const place = places.find(item => item.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: PageProps<"/travel/[slug]">) {
  const place = await getPlace(params);
  return {
    title: `${place.city.en}, ${place.country.en}`,
    description: `An illustrated postcard from ${place.city.en} in Emre Akbaş’s travel journal.`,
  };
}

export default async function CityPage({ params }: PageProps<"/travel/[slug]">) {
  return <City place={await getPlace(params)} />;
}
