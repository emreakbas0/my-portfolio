export const email = "emre.akb25@gmail.com";

export const profiles = {
  LinkedIn: "",
  GitHub: "",
  Instagram: "",
};

export const experience = [
  {
    company: "Doğuş Teknoloji", city: "İstanbul", start: "2025-06", end: "2026-04",
    role: { en: "Software Developer", tr: "Yazılım Geliştirici" },
    summary: {
      tr: "Kurumsal filo yönetimi için araç, sürücü ve rezervasyon API’leri geliştirdim. Araç bağlantısını ve telemetri verilerini izleyen arka plan görevleri yazdım.",
      en: "I built APIs for vehicles, drivers and reservations in a B2B fleet management platform. I also automated checks on vehicle connectivity and telemetry data.",
    },
    tools: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "React", "Next.js", "TypeScript", "Redis", "Consul", "Firebase"],
  },
  {
    company: "Turkcell", city: "İstanbul", start: "2024-08", end: "2024-09",
    role: { en: "Software Developer Intern", tr: "Yazılım Geliştirme Stajyeri" },
    summary: {
      tr: "Java ve Spring Boot ile kurumsal uygulamaların sunucu tarafında çalıştım. Servislerin Oracle veritabanıyla entegrasyonuna ve birim testlerine katkıda bulundum.",
      en: "I worked on backend services in Java and Spring Boot, helped integrate them with Oracle Database and contributed to unit tests.",
    },
    tools: ["Java", "Spring Boot", "Oracle Database"],
  },
  {
    company: "Piton Technology", city: "Eskişehir", start: "2024-07", end: "2024-08",
    role: { en: "Backend Developer Intern", tr: "Backend Geliştirme Stajyeri" },
    summary: {
      tr: "ASP.NET Core ile REST API’leri geliştirdim. PostgreSQL’de veritabanı yapılarını tasarladım, saklı yordamlar, fonksiyonlar ve tetikleyiciler yazdım.",
      en: "I developed REST APIs with ASP.NET Core and designed PostgreSQL database structures, including stored procedures, functions and triggers.",
    },
    tools: ["C#", "ASP.NET Core", "PostgreSQL"],
  },
  {
    company: "Kraft Heinz", city: "Balıkesir", start: "2023-07", end: "2023-09",
    role: { en: "Production Operator Assistant (Seasonal)", tr: "Üretim Operatör Yardımcısı (Sezonluk)" },
    summary: {
      tr: "Üretim hattında makine kullanımı, ekipman takibi ve rutin bakım işlerinde operatörlere destek verdim. Günlük üretim kayıtlarını tuttum.",
      en: "I assisted production operators with running machinery, monitoring equipment and performing routine maintenance. I also kept daily production records.",
    },
    tools: [],
  },
];

export const categories = {
  all: { en: "All", tr: "Tümü" },
  ai: { en: "Artificial intelligence", tr: "Yapay zekâ" },
  fullstack: { en: "Full stack", tr: "Full stack" },
  management: { en: "Management systems", tr: "Yönetim sistemleri" },
};

export type Project = {
  slug: string;
  name: string | Record<"en" | "tr", string>;
  category: Exclude<keyof typeof categories, "all">;
  subtitle: Record<"en" | "tr", string>;
  description: Record<"en" | "tr", string>;
  tools: string[];
  summary: Record<"en" | "tr", string>;
};

export function projectTitle(project: Project, lang: "en" | "tr") {
  return typeof project.name === "string" ? project.name : project.name[lang];
}

export const projects: Project[] = [
  {
    slug: "federated-learning", category: "ai",
    name: {
      en: "Brain Tumor Classification with Federated Learning",
      tr: "Federe Öğrenme ile Beyin Tümörü Sınıflandırma",
    },
    subtitle: { en: "TÜBİTAK 2209-A graduation project", tr: "TÜBİTAK 2209-A bitirme projesi" },
    description: {
      tr: "MR görüntülerindeki beyin tümörlerini sınıflandıran modelleri karşılaştırdım ve federe öğrenme deneyleri yaptım.",
      en: "I compared models for classifying brain tumors in MRI scans and ran federated learning experiments.",
    },
    tools: ["VGG16", "ResNet50", "AlexNet", "Grad-CAM", "FedAvg"],
    summary: {
      en: "I compared three CNN architectures using transfer learning on MRI scans. I used Grad-CAM to visualize which regions influenced each classification and FedAvg to test federated training.",
      tr: "MR görüntüleri üzerinde transfer öğrenmeyle üç CNN mimarisini karşılaştırdım. Grad-CAM ile sınıflandırmayı etkileyen bölgeleri görselleştirdim ve FedAvg ile federe eğitim deneyleri yaptım.",
    },
  },
  {
    slug: "real-estate-platform", name: "Real Estate Platform", category: "fullstack",
    subtitle: { en: "Full-stack development", tr: "Full-stack geliştirme" },
    description: {
      tr: "Emlak ilanlarını ve fotoğraflarını yönetmek için mobil uyumlu bir arayüz ve REST API’leri geliştirdim.",
      en: "I built a responsive interface and REST APIs for managing property listings and photos.",
    },
    tools: ["ASP.NET Core", "PostgreSQL", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    summary: {
      en: "I built REST APIs with ASP.NET Core and PostgreSQL for listing and managing properties. The Next.js interface supports photo uploads and media management across screen sizes.",
      tr: "İlanları listelemek ve yönetmek için ASP.NET Core ve PostgreSQL ile REST API’leri geliştirdim. Next.js arayüzüne farklı ekran boyutlarında çalışan fotoğraf yükleme ve medya yönetimi özellikleri ekledim.",
    },
  },
  {
    slug: "banking-management", name: "Banking Management System", category: "management",
    subtitle: { en: "Banking software", tr: "Bankacılık yazılımı" },
    description: {
      tr: "Bankacılık işlemleri için JWT ile kimlik doğrulama ve yetkilendirme sağlayan REST API’leri geliştirdim.",
      en: "I built REST APIs for banking operations with JWT authentication and authorization.",
    },
    tools: ["C#", "ASP.NET Core", "PostgreSQL", "JWT", "DDD"],
    summary: {
      en: "I organized the banking backend around domain-driven design and a layered architecture. I implemented access controls with JWT and wrote PostgreSQL stored procedures, functions and triggers.",
      tr: "Bankacılık uygulamasının sunucu tarafını alan odaklı tasarım ve katmanlı mimariyle geliştirdim. JWT ile erişim kontrolü sağladım ve PostgreSQL’de saklı yordamlar, fonksiyonlar ve tetikleyiciler yazdım.",
    },
  },
  {
    slug: "blog-management", name: "Blog Management System", category: "management",
    subtitle: { en: "Content management", tr: "İçerik yönetimi" },
    description: {
      tr: "Blog yazılarını oluşturmak, görüntülemek, düzenlemek ve silmek için bir web uygulaması geliştirdim.",
      en: "I built a web app for creating, viewing, editing and deleting blog posts.",
    },
    tools: ["C#", "ASP.NET Core"],
    summary: {
      en: "I implemented the four core content operations in C# and ASP.NET Core so authors can create, read, update and delete posts from a web interface.",
      tr: "Yazarların web arayüzünden içerik oluşturabilmesi, yazıları okuyup güncelleyebilmesi ve silebilmesi için C# ve ASP.NET Core ile temel içerik yönetimi işlemlerini geliştirdim.",
    },
  },
  {
    slug: "pneumonia-detection", name: "Pneumonia Detection", category: "ai",
    subtitle: { en: "Artificial intelligence", tr: "Yapay zekâ" },
    description: {
      tr: "Göğüs röntgenlerinde zatürre tespiti için evrişimli sinir ağı eğittim ve performansını değerlendirdim.",
      en: "I trained and evaluated a convolutional neural network to detect pneumonia in chest X-rays.",
    },
    tools: ["CNN"],
    summary: {
      en: "I preprocessed chest X-rays, trained a convolutional neural network to classify the images and evaluated its performance on the pneumonia detection task.",
      tr: "Göğüs röntgenlerini ön işleme adımlarıyla eğitime hazırladım. Görüntüleri sınıflandırmak için evrişimli bir sinir ağı eğittim ve modelin zatürre tespitindeki performansını değerlendirdim.",
    },
  },
];

export const skills = [
  ["Backend", "Backend", "C#", ".NET", "Java", "Spring Boot", "PostgreSQL"],
  ["Frontend", "Frontend", "React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  ["Data & AI", "Veri ve yapay zekâ", "Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas"],
  ["DevOps & Tools", "DevOps ve araçlar", "Docker", "Git", "Redis", "RabbitMQ", "Grafana"],
];

export const copy = {
  en: {
    projects: "Projects", experience: "Experience", skills: "Skills", travel: "Travel",
    about: "About me", contact: "Let’s talk", role: "Software Engineer",
    hello: "Hi, I’m Emre Akbaş", intro: "I build backend systems, explore AI and write about the places I visit.",
    view: "View projects", selected: "Selected work", tools: "Tech stack",
    journal: "Travel journal", notes: "Notes from the road",
    upcoming: "My first travel story and photos are coming soon.",
    bio: "I’m Emre, a software engineer interested in backend development and artificial intelligence. My projects range from real estate software to federated learning for brain tumor detection. Outside of work, I enjoy traveling.",
    theme: "Switch theme", home: "Home", blog: "Blog",
  },
  tr: {
    projects: "Projeler", experience: "Deneyim", skills: "Yetenekler", travel: "Seyahat",
    about: "Hakkımda", contact: "İletişim", role: "Yazılım Mühendisi",
    hello: "Merhaba, ben Emre Akbaş", intro: "Backend sistemleri geliştiriyor, yapay zekâ üzerine çalışıyor ve gezdiğim yerleri yazıyorum.",
    view: "Projeleri gör", selected: "Öne çıkan projeler", tools: "Teknolojiler",
    journal: "Seyahat günlüğü", notes: "Yoldan notlar",
    upcoming: "İlk seyahat yazım ve fotoğraflarım yakında burada olacak.",
    bio: "Ben Emre. Backend geliştirme ve yapay zekâyla ilgilenen bir yazılım mühendisiyim. Projelerim arasında bir emlak platformu ve federe öğrenmeyle beyin tümörü tespiti yer alıyor. Boş zamanlarımda seyahat etmeyi seviyorum.",
    theme: "Temayı değiştir", home: "Ana sayfa", blog: "Blog",
  },
};
