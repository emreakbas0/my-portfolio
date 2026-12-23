"use client";

import Image from "next/image";
import Link from "next/link";
import { usePortfolio } from "../../shell";
import { coordinates, places, type Place } from "../places";

export default function City({ place }: { place: Place }) {
  const { lang, t, tr } = usePortfolio();
  const index = places.findIndex(item => item.slug === place.slug);
  const next = places[(index + 1) % places.length];
  const { city, country, postcard, dates, notes, photos } = place;

  return (
    <main className="inside city">
      <Link href="/travel" className="back">←　{t.journal}</Link>
      <article>
        <div className="box postcard">
          <Image src={postcard.src} alt={postcard.alt[lang]} width={1500} height={840} unoptimized />
          <div className="postmark">
            <span className="tag">{country[lang]}</span>
            <h1>{city[lang]}<span>.</span></h1>
            <small>{coordinates(place)}</small>
            {dates && <p>{dates[lang]}</p>}
            <a href={postcard.src} className="primary" download={place.slug + ".svg"}>
              {tr ? "Kartpostalı indir" : "Download postcard"}　↓
            </a>
          </div>
        </div>
        {!!notes?.length && (
          <section className="diary">
            <h2>{t.notes}</h2>
            {notes.map((note, i) => <p key={i}>{note[lang]}</p>)}
          </section>
        )}
        {!!photos?.length && (
          <section className="album">
            <h2>{tr ? "Fotoğraflar" : "Photos"}</h2>
            <div className="collection">
              {photos.map(({ src, alt, width, height }) => (
                <a key={src} href={src}>
                  <Image src={src} alt={alt[lang]} width={width} height={height}
                    sizes="(max-width: 720px) 92vw, (max-width: 1240px) 46vw, 560px" />
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
      {places.length > 1 && (
        <Link className="next-city" href={`/travel/${next.slug}`}>
          <Image src={next.postcard.src} alt="" width={104} height={58} unoptimized />
          <span><span className="tag">{tr ? "Diğer şehir" : "Explore another city"}</span>
            <strong>{next.city[lang]} →</strong>
          </span>
        </Link>
      )}
    </main>
  );
}
