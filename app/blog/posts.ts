type Article = {
  title: string;
  summary: string;
  sections: { heading: string; text: string }[];
  action: string;
};

export const topics = {
  engineering: { en: "Development", tr: "Yazılım" },
  design: { en: "Design", tr: "Tasarım" },
};

export type Post = {
  slug: string;
  topic: keyof typeof topics;
  cover: string;
  related: string;
  published?: string;
  en: Article;
  tr: Article;
};

export const posts: Post[] = [
  {
    slug: "travel-map",
    topic: "engineering",
    cover: "/nordic-map.svg",
    related: "/travel",
    en: {
      title: "Two cities, one travel map",
      summary: "On a world map, Oslo and Copenhagen almost share a pin. How should a travel journal open when its first two stops are so close together?",
      sections: [
        {
          heading: "Start with the places",
          text: "Try switching the travel map to World. The two orange markers nearly touch. Switch back to Visited and there’s room to read both labels. The map makes this choice using the coordinates of the cities in the journal.",
        },
        {
          heading: "Let the coordinates set the frame",
          text: "Leaflet draws an invisible rectangle around the city coordinates with latLngBounds. Then fitBounds finds the closest view that fits that rectangle on screen. Extra space above and below the pins keeps the top controls clear. A zoom limit handles the case where the journal has only one stop.",
        },
        {
          heading: "Keep one list",
          text: "Each city has a country ID that matches a shape in the map data. The same list powers the pins, the highlighted countries and the counters. Adding a second city in Denmark would move the city count from two to three while the country count stays at two.",
        },
      ],
      action: "Try the travel map",
    },
    tr: {
      title: "İki şehir, tek seyahat haritası",
      summary: "Dünya haritasında Oslo ve Kopenhag’ın işaretleri neredeyse üst üste geliyor. İlk iki durağı birbirine bu kadar yakın olan bir seyahat günlüğü nasıl açılmalı?",
      sections: [
        {
          heading: "İlk bakışta iki şehir de görünsün",
          text: "Seyahat haritasında Dünya düğmesine basınca iki turuncu nokta neredeyse birleşiyor. Gezdiğim yerler görünümüne dönünce iki şehrin adını da rahatça okuyabiliyorsun. Harita bu görünümü günlükteki şehirlerin koordinatlarından hesaplıyor.",
        },
        {
          heading: "Çerçeveyi koordinatlar belirliyor",
          text: "Leaflet’in latLngBounds işlevi şehirleri içine alan bir dikdörtgen oluşturuyor. Ardından fitBounds, bu alanın tamamını ekrana sığdıran en yakın görünümü buluyor. İşaretlerin üstüne ve altına eklenen boşluk, şehir adlarını harita düğmelerinden uzak tutuyor. Yakınlaştırmaya bir üst sınır koymak da günlükte tek bir şehir olduğunda işe yarıyor.",
        },
        {
          heading: "Tek listeden üç sayaç",
          text: "Her şehir kaydında, haritadaki ülke sınırlarıyla eşleşen bir ülke kodu var. Şehir işaretleri, renklendirilen ülkeler ve sayaçlar aynı listeden geliyor. Örneğin Danimarka’dan bir şehir daha eklenirse şehir sayısı üçe çıkarken ülke sayısı ikide kalacak.",
        },
      ],
      action: "Haritayı dene",
    },
  },
  {
    slug: "digital-postcards",
    topic: "design",
    cover: "/copenhagen.svg",
    related: "/travel/copenhagen",
    en: {
      title: "Drawing Copenhagen in SVG",
      summary: "A single window, repeated across twelve houses, gives the Copenhagen postcard its rhythm.",
      sections: [
        {
          heading: "One window, twelve façades",
          text: "Look closely at the canal houses. The windows have the same pale frames and dark panes, even as the colors and rooflines change. The SVG defines that window once and places copies with the use element. A change to the original frame reaches every house.",
        },
        {
          heading: "Turn the waterfront upside down",
          text: "The houses form a group called shore. A second copy flips the entire group vertically and compresses it to 70% of its height. At 40% opacity, the colors of the houses blend into the blue of the canal. Short horizontal strokes break up the reflection.",
        },
        {
          heading: "Keep the picture intact",
          text: "On a phone, the city name and download link move below the illustration. The boats and rooftops stay together, and the same SVG serves as the downloadable postcard.",
        },
      ],
      action: "See the Copenhagen postcard",
    },
    tr: {
      title: "SVG ile Kopenhag’ı çizmek",
      summary: "Kopenhag kartpostalında kanal boyunca sıralanan on iki evi birbirine bağlayan ayrıntı, tekrar eden tek bir pencere çizimi.",
      sections: [
        {
          heading: "Tek pencere, on iki cephe",
          text: "Kanal evlerine yakından bakınca çatıların ve duvar renklerinin değiştiğini, pencerelerin açık renk çerçevelerinin ise aynı kaldığını görebilirsin. SVG dosyasında pencere bir kez çiziliyor. Her evde use öğesiyle aynı çizimin kopyaları yerleştiriliyor. Çerçeve rengini tek bir yerden değiştirince bütün sokak güncelleniyor.",
        },
        {
          heading: "Kıyıyı ters çevirmek",
          text: "Evler SVG içinde shore adlı bir grupta toplanıyor. Grubun ikinci kopyası dikey olarak ters çevriliyor ve yüksekliği özgün çizimin yüzde 70’ine indiriliyor. Kopyanın opaklığı yüzde 40 olunca evlerin renkleri kanalın mavisine karışıyor. Kısa yatay çizgiler de sudaki yansımayı bölüyor.",
        },
        {
          heading: "Telefon ekranında kartpostal",
          text: "Dar ekranda şehir adı ve indirme bağlantısı çizimin altına geçiyor. Böylece tekneler ve çatılar aynı karede kalıyor. Kartpostalı indir düğmesi de ekranda gördüğün SVG dosyasını veriyor.",
        },
      ],
      action: "Kopenhag kartpostalını gör",
    },
  },
];

export function readingTime(article: Article) {
  const words = [article.summary, ...article.sections.map(s => s.heading + " " + s.text)]
    .join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
