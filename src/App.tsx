import { useState, useMemo, FormEvent, useEffect } from "react";
import { 
  translations, 
  Language, 
  articlesList, 
  eventsList,
  ArticleItem
} from "./translations";
import { 
  Briefcase, 
  Trophy, 
  Sparkles, 
  Globe, 
  Phone, 
  Mail, 
  Calendar, 
  Heart, 
  Users, 
  Target, 
  Award, 
  Building, 
  ArrowRight,
  TrendingUp,
  X,
  CheckCircle,
  Copy,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Menu,
  FileText,
  Play,
  Video,
  Maximize2,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Send,
  ShieldCheck,
  UserRoundPlus,
  Compass,
  BookOpen,
  Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CPTBLogo } from "./components/CPTBLogo";
import { isSupabaseConfigured, supabase } from "./lib/supabase";
import footballSprintImg from "./assets/images/media/football-sprint.jpeg";
import footballTeamImg from "./assets/images/media/football-team.jpeg";
import footballDrillImg from "./assets/images/media/football-drill.jpeg";
import danceAwardImg from "./assets/images/media/dance-award.jpeg";
import missBurundiImg from "./assets/images/media/miss-burundi.jpeg";
import festivalPresenterImg from "./assets/images/media/festival-presenter.jpeg";
import acrobatPerformanceImg from "./assets/images/media/acrobat-performance.jpeg";
import traditionalDanceImg from "./assets/images/media/traditional-dance.jpeg";
import communityCelebrationImg from "./assets/images/media/community-celebration.jpeg";
import personalImg from "./assets/images/personal.jpeg";
import whatsApp181201_4 from "./assets/images/WhatsApp Image 2026-05-11 at 18.12.01 (4).jpeg";
import whatsApp181202_1 from "./assets/images/WhatsApp Image 2026-05-11 at 18.12.02 (1).jpeg";
import whatsApp181202_3 from "./assets/images/WhatsApp Image 2026-05-11 at 18.12.02 (3).jpeg";
import whatsApp181238 from "./assets/images/WhatsApp Image 2026-05-11 at 18.12.38.jpeg";
import whatsApp181311 from "./assets/images/WhatsApp Image 2026-05-11 at 18.13.11.jpeg";
import whatsApp181327 from "./assets/images/WhatsApp Image 2026-05-11 at 18.13.27.jpeg";
import whatsApp181514 from "./assets/images/WhatsApp Image 2026-05-11 at 18.15.14.jpeg";
import kumwanyaFcTeamActual from "./assets/images/WhatsApp Image 2026-05-11 at 18.12.02.jpeg";
import globilinkerLogo from "./assets/partners/globilinker-logo.jpeg";
import ealcLogo from "./assets/partners/ealc.jpeg";
import kodLogo from "./assets/partners/kod.jpeg";
import bicLogo from "./assets/partners/bic.png";
import agicoLogo from "./assets/partners/agico.jpeg";

const talentFestivalCeremony = whatsApp181238;
const acrobaticsPyramid = whatsApp181327;
const academySoccerBlue = whatsApp181202_1;
const kumwanyaFcTeam = kumwanyaFcTeamActual;
const academySoccerOrange = kumwanyaFcTeam;
const traditionalDrumDance = whatsApp181514;
const blueSoccerGroup = whatsApp181202_3;
const LANGUAGE_STORAGE_KEY = "cptb-language";

const getSavedLanguage = (): Language => {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return savedLanguage === "fr" || savedLanguage === "en" || savedLanguage === "ru" ? savedLanguage : "fr";
  } catch {
    return "fr";
  }
};

export interface MediaItem {
  id: number;
  url: string;
  fallbackUrl: string;
  category: "festival" | "dance" | "soccer" | "acrobatics";
  translations: {
    en: { title: string; desc: string };
    fr: { title: string; desc: string };
    ru: { title: string; desc: string };
  };
}

export const legacyMediaItems: MediaItem[] = [
  {
    id: 1,
    url: personalImg,
    fallbackUrl: talentFestivalCeremony,
    category: "festival",
    translations: {
      en: { title: "C.P.T.B. Music Category Ceremony", desc: "Laureates of the Music category receiving their award certificate alongside Miss Burundi 2025." },
      fr: { title: "Lauréats C.P.T.B. Catégorie Musique", desc: "Les lauréats de la catégorie Musique recevant leur chèque d'accompagnement aux côtés de Miss Burundi 2025." },
      ru: { title: "Лауреаты C.P.T.B. в категории Музыка", desc: "Лауреаты категории «Музыка» получают сертификат поддержки на сцене совместно с Мисс Бурунди 2025." }
    }
  },
  {
    id: 2,
    url: whatsApp181201_4,
    fallbackUrl: blueSoccerGroup,
    category: "soccer",
    translations: {
      en: { title: "Tigers FC Tactical Agility Drills", desc: "Conducting youth soccer coordination and agility exercises with professional cones and coaching supervision." },
      fr: { title: "Entraînement Tactique du Tigers FC", desc: "Séance d'entraînement d'agilité et de technique dirigée par notre staff professionnel sur le terrain." },
      ru: { title: "Тактическая тренировка Tigers FC", desc: "Детские футбольные тренировки на выносливость и маневренность под руководством профессионального наставника." }
    }
  },
  {
    id: 3,
    url: academySoccerOrange,
    fallbackUrl: academySoccerOrange,
    category: "soccer",
    translations: {
      en: { title: "Kumwanya FC Academy Team", desc: "Our official youth squad posing proudly on the home development pitch with their head coach in Burundi." },
      fr: { title: "Effectif Kumwanya FC Académie", desc: "Notre véritable équipe de jeunes posant fièrement sur le terrain d'entraînement avec leur entraîneur principal au Burundi." },
      ru: { title: "Команда Академии Kumwanya FC", desc: "Официальный состав нашей молодежной футбольной команды с главным тренером в Бурунди." }
    }
  },
  {
    id: 4,
    url: whatsApp181202_1,
    fallbackUrl: academySoccerBlue,
    category: "soccer",
    translations: {
      en: { title: "Speed & Sprint Training Runs", desc: "Youth players performing lateral agility and high-speed sprint drills during soccer academy sessions." },
      fr: { title: "Exercices d'Accélération et de Course", desc: "Nos jeunes joueurs exécutant des exercices d'échauffement dynamique et de vitesse latérale." },
      ru: { title: "Разминка на скорость и скоростные забеги", desc: "Юные футболисты выполняют упражнения на маневренность на тренировочной площадке." }
    }
  },
  {
    id: 5,
    url: whatsApp181202_3,
    fallbackUrl: academySoccerBlue,
    category: "soccer",
    translations: {
      en: { title: "Academy Stretching & Warmups", desc: "Our squad in green athletic jerseys forming a circle for coordinated full-body pre-match stretching with their coach." },
      fr: { title: "Séance d'Échauffement Collectif", desc: "Nos jeunes talents en maillots verts effectuant des étirements collectifs en cercle avant l'entraînement." },
      ru: { title: "Коллективная растяжка и разминка", desc: "Юные футболисты в зеленой форме выполняют упражнения на гибкость вместе с наставником." }
    }
  },
  {
    id: 6,
    url: whatsApp181238,
    fallbackUrl: talentFestivalCeremony,
    category: "festival",
    translations: {
      en: { title: "Miss Burundi 2025 Guest Speech", desc: "Miss Burundi 2025 speaking to young talents at the festival, encouraging dedication, art, and character." },
      fr: { title: "Discours Inspirant de Miss Burundi 2025", desc: "Miss Burundi 2025 prononçant un discours inspirant sur les valeurs d'excellence, de culture et d'art." },
      ru: { title: "Вдохновляющее обращение Мисс Бурунди 2025", desc: "Мисс Бурунди 2025 выступает с речью перед молодежью, подчеркивая важность творчества и настойчивости." }
    }
  },
  {
    id: 7,
    url: whatsApp181311,
    fallbackUrl: talentFestivalCeremony,
    category: "festival",
    translations: {
      en: { title: "Gymnastics Category Prize Giving", desc: "Awarding the championship certificate of C.P.T.B. to our talented young gymnasts and acrobat coaches." },
      fr: { title: "Remise du Prix de Gymnastique C.P.T.B.", desc: "Remise officielle du chèque de soutien C.P.T.B. à l'équipe de gymnastique acrobatique." },
      ru: { title: "Награждение C.P.T.B. в категории Гимнастика", desc: "Вручение чека спонсорской поддержки талантливой команде по акробатике." }
    }
  },
  {
    id: 8,
    url: whatsApp181327,
    fallbackUrl: acrobaticsPyramid,
    category: "acrobatics",
    translations: {
      en: { title: "Professional Human Pyramid Acrobatics", desc: "Acrobats from our group demonstrating immense core strength and flawless coordination in a vertical 6-person pyramid." },
      fr: { title: "Pyramide Humaine de Haut Vol", desc: "Notre équipe de jeunes acrobates formant une spectaculaire pyramide humaine de six personnes." },
      ru: { title: "Акробатическая пирамида юных талантов", desc: "Показательное выступление — построение сложной живой пирамиды из шести участников." }
    }
  },
  {
    id: 9,
    url: whatsApp181514,
    fallbackUrl: traditionalDrumDance,
    category: "festival",
    translations: {
      en: { title: "Preserving Authentic Cultural Roots", desc: "Traditional dancers in beautiful national colors celebrating beside Miss Burundi 2025 on the national stage." },
      fr: { title: "Danseuses Traditionnelles & Miss Burundi", desc: "Préservation de notre patrimoine culturel burundais avec les participantes en tenues traditionnelles." },
      ru: { title: "Традиционный бурундийский танец и наследие", desc: "Сохранение культурных истоков — участницы фестиваля в ярких традиционных нарядах и Мисс Бурунди." }
    }
  }
];

const mediaAssets: Record<string, string> = {
  "football-sprint.jpeg": footballSprintImg,
  "football-team.jpeg": footballTeamImg,
  "football-drill.jpeg": footballDrillImg,
  "dance-award.jpeg": danceAwardImg,
  "miss-burundi.jpeg": missBurundiImg,
  "festival-presenter.jpeg": festivalPresenterImg,
  "acrobat-performance.jpeg": acrobatPerformanceImg,
  "traditional-dance.jpeg": traditionalDanceImg,
  "community-celebration.jpeg": communityCelebrationImg
};

const mediaPath = (file: string) => mediaAssets[file];

const heroTalentImages = [
  mediaPath("traditional-dance.jpeg"),
  mediaPath("acrobat-performance.jpeg"),
  mediaPath("football-sprint.jpeg"),
  mediaPath("football-team.jpeg"),
  mediaPath("football-drill.jpeg")
];

const curatedMediaItems: MediaItem[] = [
  { id: 1, url: mediaPath("football-sprint.jpeg"), fallbackUrl: whatsApp181201_4, category: "soccer", translations: {
    fr: { title: "Vitesse, Coordination et Confiance", desc: "De jeunes joueurs de l'académie franchissent ensemble un parcours d'accélération sur le terrain rouge. L'exercice travaille la réaction, l'équilibre et la maîtrise du corps dès les premières années de formation." },
    en: { title: "Speed, Coordination and Confidence", desc: "Young academy players move together through an acceleration course on the red-clay pitch. The exercise develops reaction, balance, and body control from the earliest stages of training." },
    ru: { title: "Скорость, Координация и Уверенность", desc: "Юные игроки академии вместе проходят упражнения на ускорение на поле с красным покрытием. Тренировка развивает реакцию, равновесие и контроль тела с первых этапов подготовки." }
  }},
  { id: 2, url: mediaPath("football-team.jpeg"), fallbackUrl: kumwanyaFcTeam, category: "soccer", translations: {
    fr: { title: "Kumwanya FC, Une Équipe qui Grandit Ensemble", desc: "Les joueurs de Kumwanya FC posent avec leur entraîneur après une séance collective. Cette image met en valeur l'appartenance, la régularité et le rôle essentiel de l'encadrement." },
    en: { title: "Kumwanya FC, Growing as One Team", desc: "Kumwanya FC players pose with their coach after a collective session. The image highlights belonging, consistency, and the essential role of committed coaching." },
    ru: { title: "Kumwanya FC — Команда, Которая Растёт Вместе", desc: "Игроки Kumwanya FC фотографируются с тренером после совместного занятия. Кадр подчёркивает чувство принадлежности, постоянство и важную роль наставника." }
  }},
  { id: 3, url: mediaPath("football-drill.jpeg"), fallbackUrl: academySoccerOrange, category: "soccer", translations: {
    fr: { title: "Apprendre à Décider sous Pression", desc: "Deux jeunes joueurs disputent le ballon pendant un exercice technique en espace réduit. La situation les aide à observer rapidement, protéger le ballon et choisir une action avec assurance." },
    en: { title: "Learning to Decide Under Pressure", desc: "Two young players contest the ball during a close-control technical drill. The situation teaches them to scan quickly, protect possession, and choose their next action with confidence." },
    ru: { title: "Учимся Принимать Решения под Давлением", desc: "Два юных игрока борются за мяч во время технического упражнения на ограниченном пространстве. Такая ситуация учит быстро оценивать поле, сохранять мяч и уверенно выбирать следующее действие." }
  }},
  { id: 4, url: mediaPath("traditional-dance.jpeg"), fallbackUrl: traditionalDrumDance, category: "dance", translations: {
    fr: { title: "La Danse Traditionnelle Mise à l'Honneur", desc: "Nos danseurs en costumes traditionnels donnent vie aux rythmes, aux gestes et au patrimoine culturel du Burundi sur la scène du Burundi Talent Festival." },
    en: { title: "Traditional Dance Takes the Spotlight", desc: "Our dancers in traditional costumes bring Burundi’s rhythms, movement, and cultural heritage to life on the Burundi Talent Festival stage." },
    ru: { title: "Традиционный Танец в Центре Внимания", desc: "Победители в категории традиционного танца получают награду на сцене Burundi Talent Festival. Церемония соединяет общественное признание с дальнейшей поддержкой их развития после события." }
  }},
  { id: 5, url: mediaPath("miss-burundi.jpeg"), fallbackUrl: personalImg, category: "festival", translations: {
    fr: { title: "Une Présence qui Inspire la Jeunesse", desc: "Miss Burundi 2025 partage un moment attentif au cœur du festival. Sa présence rapproche les jeunes talents de modèles visibles de confiance, de service et d'ambition." },
    en: { title: "A Presence that Inspires Young People", desc: "Miss Burundi 2025 shares an attentive moment at the heart of the festival. Her presence connects young talent with a visible example of confidence, service, and ambition." },
    ru: { title: "Пример, Который Вдохновляет Молодёжь", desc: "Мисс Бурунди 2025 участвует в важном моменте фестиваля. Её присутствие даёт молодым талантам яркий пример уверенности, служения обществу и амбициозности." }
  }},
  { id: 6, url: mediaPath("festival-presenter.jpeg"), fallbackUrl: whatsApp181238, category: "festival", translations: {
    fr: { title: "Prendre la Parole avec Conviction", desc: "Une jeune intervenante s'exprime seule sur scène devant le public du festival. Ce moment illustre le courage de présenter ses idées et la confiance construite par une préparation sérieuse." },
    en: { title: "Speaking with Purpose and Conviction", desc: "A young speaker addresses the festival audience alone on stage. The moment reflects the courage to present ideas publicly and the confidence built through serious preparation." },
    ru: { title: "Говорить Уверенно и по Существу", desc: "Молодая участница самостоятельно выступает перед аудиторией фестиваля. Этот момент показывает смелость открыто выражать идеи и уверенность, приобретённую благодаря серьёзной подготовке." }
  }},
  { id: 7, url: mediaPath("acrobat-performance.jpeg"), fallbackUrl: acrobaticsPyramid, category: "acrobatics", translations: {
    fr: { title: "Maîtrise, Équilibre et Audace", desc: "Un acrobate maintient son équilibre pendant une séquence spectaculaire exécutée sur scène. La performance révèle la précision, la maîtrise émotionnelle et les heures de répétition nécessaires derrière chaque geste." },
    en: { title: "Control, Balance and Courage", desc: "An acrobat maintains his balance during a spectacular stage sequence. The performance reveals the precision, emotional control, and many hours of rehearsal behind every movement." },
    ru: { title: "Мастерство, Равновесие и Смелость", desc: "Акробат сохраняет равновесие во время зрелищного сценического номера. Выступление демонстрирует точность, эмоциональный контроль и многие часы репетиций, стоящие за каждым движением." }
  }},
  { id: 8, url: mediaPath("dance-award.jpeg"), fallbackUrl: talentFestivalCeremony, category: "dance", translations: {
    fr: { title: "Des Danseurs Reconnus et Accompagnés", desc: "Les lauréats de la catégorie danses traditionnelles reçoivent leur distinction et l’engagement du CPTB à les accompagner dans leurs activités tout au long de l’année." },
    en: { title: "Dancers Recognized and Supported", desc: "Traditional-dance laureates receive their distinction and CPTB’s commitment to support their activities throughout the year." },
    ru: { title: "Наследие в Движении", desc: "Танцоры в костюмах из природных материалов энергично исполняют традиционную хореографию. Их выступление передаёт культурные истории, ритмы и движения новому поколению." }
  }},
  { id: 9, url: mediaPath("community-celebration.jpeg"), fallbackUrl: whatsApp181514, category: "festival", translations: {
    fr: { title: "Célébrer les Réussites en Communauté", desc: "Des invités, une jeune médaillée et Miss Burundi partagent un moment chaleureux après les distinctions. Cette rencontre montre que la réussite d'un enfant prend plus de force lorsqu'elle est reconnue par toute une communauté." },
    en: { title: "Celebrating Achievement as a Community", desc: "Guests, a young medal recipient, and Miss Burundi share a warm moment after the awards. The gathering shows how a child's achievement becomes more powerful when it is recognized by an entire community." },
    ru: { title: "Празднуем Достижения Вместе", desc: "Гости, юный обладатель медали и Мисс Бурунди делятся тёплым моментом после награждения. Встреча показывает, насколько значимее становится успех ребёнка, когда его признаёт всё сообщество." }
  }}
];

const clientGalleryModules = import.meta.glob(
  "./assets/images/client-gallery/*.jpeg",
  { eager: true, query: "?url", import: "default" }
) as Record<string, string>;

const curatedSourceNames = new Set([
  "WhatsApp Image 2026-08-25 at 08.14.38.jpeg",
  "WhatsApp Image 2026-08-25 at 08.14.34.jpeg",
  "WhatsApp Image 2026-08-25 at 08.14.30.jpeg",
  "WhatsApp Image 2026-08-25 at 07.42.59.jpeg",
  "WhatsApp Image 2026-08-25 at 07.40.38.jpeg",
  "WhatsApp Image 2026-08-25 at 07.21.25.jpeg",
  "WhatsApp Image 2026-08-25 at 07.20.15.jpeg",
  "WhatsApp Image 2026-08-25 at 07.19.35 (2).jpeg",
  "WhatsApp Image 2026-08-25 at 07.19.39.jpeg"
]);

const additionalMediaItems: MediaItem[] = Object.entries(clientGalleryModules)
  .sort(([left], [right]) => left.localeCompare(right))
  .filter(([path]) => !curatedSourceNames.has(path.split("/").pop() ?? ""))
  .map(([path, url], index) => {
    const fileName = path.split("/").pop() ?? "";
    const isSoccer = fileName.includes("08.14");
    const category: MediaItem["category"] = isSoccer ? "soccer" : "festival";
    const number = String(index + 1).padStart(2, "0");
    return {
      id: 100 + index,
      url,
      fallbackUrl: url,
      category,
      translations: {
        fr: {
          title: isSoccer ? `Archives Kumwanya FC • ${number}` : `Archives du Burundi Talent Festival • ${number}`,
          desc: isSoccer
            ? "Cette photographie documente un moment authentique du programme de football jeunesse de Kumwanya FC. Elle conserve la mémoire du travail, de la progression et des relations construites sur le terrain. Elle permet également aux familles, aux partenaires et à la communauté de suivre le parcours des jeunes accompagnés par le CPTB."
            : "Cette photographie documente un moment authentique des activités culturelles et communautaires du CPTB. Elle préserve la mémoire des personnes, des prestations et des rencontres qui ont donné vie au Burundi Talent Festival. Elle permet également aux participants, aux familles et aux partenaires de retrouver leur contribution à cette histoire collective."
        },
        en: {
          title: isSoccer ? `Kumwanya FC Archive • ${number}` : `Burundi Talent Festival Archive • ${number}`,
          desc: isSoccer
            ? "This photograph documents an authentic moment from the Kumwanya FC youth football program. It preserves the work, progress, and relationships developed on the training field. It also allows families, partners, and the wider community to follow the journey of young people supported by CPTB."
            : "This photograph documents an authentic moment from CPTB's cultural and community activities. It preserves the people, performances, and encounters that brought the Burundi Talent Festival to life. It also allows participants, families, and partners to recognize their contribution to this shared story."
        },
        ru: {
          title: isSoccer ? `Архив Kumwanya FC • ${number}` : `Архив Burundi Talent Festival • ${number}`,
          desc: isSoccer
            ? "Эта фотография сохраняет подлинный момент молодёжной футбольной программы Kumwanya FC. Она показывает работу, развитие и отношения, которые формируются на тренировочном поле. Благодаря этому семьи, партнёры и сообщество могут следить за путём молодых людей, которых поддерживает CPTB."
            : "Эта фотография сохраняет подлинный момент культурной и общественной деятельности CPTB. Она передаёт память о людях, выступлениях и встречах, благодаря которым состоялся Burundi Talent Festival. Участники, семьи и партнёры могут увидеть свой вклад в эту общую историю."
        }
      }
    };
  });

const mediaItems: MediaItem[] = [...curatedMediaItems, ...additionalMediaItems];

export const eventHighlightsData = {
  tech: {
    images: [personalImg, whatsApp181311, whatsApp181238],
    videoUrl: "https://www.youtube.com/embed/f9ezMEAGEuA?si=i6NHN406st2D4ArP",
    title: {
      fr: "Highlights - Soirée Idées & Rires",
      en: "Highlights - Tech & Laughs Evening",
      ru: "Ключевые моменты - ИТ, идеи и улыбки"
    },
    desc: {
      fr: "Découvrez la remise des prix de la catégorie Innovation & Technologie ainsi que les présentations inspirantes des lauréats devant le comité du jury du Burundi Talent Festival.",
      en: "Discover the prize-giving ceremonies for the Innovation & Tech categories, alongside inspiring winner presentations before the Burundi Talent Festival jury.",
      ru: "Вручение премий в категории Инновации и Технологии, а также вдохновляющие презентации победителей перед жюри Фестиваля Талантов Бурунди."
    }
  },
  entrepreneurship: {
    images: [whatsApp181311, personalImg, whatsApp181238],
    videoUrl: "https://www.youtube.com/embed/f9ezMEAGEuA?si=i6NHN406st2D4ArP",
    title: {
      fr: "Highlights - Créathon Pratique",
      en: "Highlights - Fast-Paced Hackathon",
      ru: "Ключевые моменты - Креатон «От Идеи до Практики»"
    },
    desc: {
      fr: "Vivez l'effervescence du prototypage rapide et de l'innovation locale. De jeunes constructeurs et inventeurs burundais ont présenté des solutions tangibles.",
      en: "Experience the excitement of rapid prototyping and grassroots innovation. Young Burundian builders pitched smart solutions to industry experts.",
      ru: "Почувствуйте азарт быстрого прототипирования и местных инноваций. Молодые бурундийские изобретатели представили умные решения для бытовых нужд."
    }
  },
  art: {
    images: [whatsApp181514, whatsApp181327, whatsApp181238],
    videoUrl: "https://www.youtube.com/embed/f9ezMEAGEuA?si=i6NHN406st2D4ArP",
    title: {
      fr: "Highlights - Festival de Créativité",
      en: "Highlights - Festival of Colors & Voices",
      ru: "Ключевые моменты - Фестиваль Красок и Свободный Микрофон"
    },
    desc: {
      fr: "Un aperçu des spectacles acoustiques inspirants, des ateliers de peinture libre et des prouesses physiques d'acrobaties collectives célébrées en direct.",
      en: "A glimpse into acoustic solo stages, collaborative canvas painting, and high-flying group acrobatics celebrated together.",
      ru: "Взгляд на акустические соло-выступления, совместное рисование на холстах и захватывающую дух групповую акробатику."
    }
  },
  sport: {
    images: [kumwanyaFcTeam, whatsApp181201_4, whatsApp181202_1, whatsApp181202_3],
    title: {
      fr: "Highlights - Tournoi d'Amitié",
      en: "Highlights - Friendship Tournament League",
      ru: "Ключевые моменты - Кубок Вежливости и Сплоченности"
    },
    desc: {
      fr: "Revivez les séances d'entraînement intenses et les tournois de notre académie de football. Agilité, vitesse et esprit sportif incarnés sur terre battue.",
      en: "Relive intense team training drills and tournaments of our football academy. Agility, tactical teamwork, and absolute fair-play on red clay.",
      ru: "Посмотрите на интенсивные футбольные тренировки нашей академии. Ловкость, тактическая работа и абсолютный дух честной игры на глиняном поле."
    }
  }
};

const legalDocumentsContent = {
  notices: {
    title: {
      fr: "Mentions Légales",
      en: "Legal Notices",
      ru: "Правовая информация"
    },
    sections: {
      fr: [
        { label: "1. Éditeur du Site", content: "Centre de Promotion des Talents du Burundi (CPTB), NIF 4002959502, RC 0065476/25. Siège social : Excellence House, 3e étage, bureau 3.03, Bujumbura, Burundi. Représentant légal : NIMUBONA Emmanuel, Coordinateur." },
        { label: "2. Direction de Publication", content: "La gestion éditoriale ainsi que la direction de la publication sont prises en charge directement par le bureau administratif et l'équipe de direction de l'Académie C.P.T.B. Burundi." },
        { label: "3. Hébergement du Site", content: "La plateforme informatique est hébergée sur l'infrastructure Cloud Run en Europe via les serveurs sécurisés de Google." },
        { label: "4. Propriété Intellectuelle", content: "L'ensemble du contenu (textes, vidéos récapitulatives de compétitions, logos officiels, et photographies d'époque ou d'équipe comme le cliché de Kumwanya FC) est la propriété exclusive du C.P.T.B. Burundi ou de ses concédants de licence. Toute reproduction ou distribution sans avis formel et écrit préalable de l'association est strictement interdite." }
      ],
      en: [
        { label: "1. Publisher of the Site", content: "Centre de Promotion des Talents du Burundi (CPTB), NIF 4002959502, RC 0065476/25. Registered office: Excellence House, 3rd floor, office 3.03, Bujumbura, Burundi. Legal representative: NIMUBONA Emmanuel, Coordinator." },
        { label: "2. Director of Publication", content: "Webmaster activities and general publication control are managed by the executive administrative board of the C.P.T.B. Burundi Academy." },
        { label: "3. Hosting Service", content: "The service is hosted via Cloud Run container architecture in Europe running on secure Google Cloud servers." },
        { label: "4. Intellectual Property", content: "All text elements, video timelines, official vector illustrations, and team photographs (including the official team composition of Kumwanya FC) represent the design property of C.P.T.B. Burundi. Unauthorized mirroring or redistribution is explicitly prohibited." }
      ],
      ru: [
        { label: "1. Издатель", content: "Центр технического мастерства в Бужумбуре (C.P.T.B. Burundi). Некоммерческая организация, занимающаяся развитием способностей у молодежи, организацией спортивных лиг и культурных программ. Адрес: Холм CPTB, Бужумбура, Бурунди." },
        { label: "2. Дирекция публикации", content: "Редакционное управление находится в ведении исполнительной администрации Академии C.P.T.B. Burundi." },
        { label: "3. Хостинг веб-сайта", content: "Данная информационная страница размещена на базе облачного контейнера Cloud Run в Европе через защищенные серверы Google." },
        { label: "4. Интеллектуальные права", content: "Весь контент (текстовые публикации, видеорепортажи, графические эмблемы и оригинальные фотографии команды, включая фото Kumwanya FC) является интеллектуальной собственностью C.P.T.B. Burundi. Копирование без письменного соглашения запрещено." }
      ]
    }
  },
  privacy: {
    title: {
      fr: "Politique de Confidentialité",
      en: "Privacy Policy",
      ru: "Политика конфиденциальности"
    },
    sections: {
      fr: [
        { label: "1. Respect de la Vie Privée", content: "Nous accordons une importance primordiale à votre confidentialité. Ce portail numérique est informatif et n'impose aucun suivi invasif pour naviguer sur ses pages." },
        { label: "2. Données Collectées", content: "Nous traitons les informations fournies volontairement dans les formulaires de contact et de candidature : nom, coordonnées, localité, tranche d'âge, type de candidature, domaine d'intérêt et message de motivation. Elles servent uniquement à répondre aux demandes et à examiner les candidatures." },
        { label: "3. Hébergement & Confidentialité", content: "Les candidatures sont hébergées par notre prestataire technique Supabase avec des règles d'accès limitant leur consultation à l'équipe autorisée du C.P.T.B. Burundi. Nous ne vendons ni ne louons ces informations à des annonceurs ou à des tiers commerciaux." },
        { label: "4. Utilisation des Témoins (Cookies)", content: "Notre portail n'utilise pas d'outils analytiques externes intrusifs ou de scripts tiers publicitaires. Les cookies présents sont purement fonctionnels, servant à retenir la langue d'affichage préférentielle (ex. Français, Anglais, Russe) pour une navigation fluide." },
        { label: "5. Droits de Rectification & Retrait", content: "Pour toute question concernant notre politique de protection, ou si vous souhaitez l'effacement immédiat des formulaires de communication de nos bases de données, veuillez écrire à cptb@gmail.com." }
      ],
      en: [
        { label: "1. Commitment to Privacy", content: "Protecting your configuration details is our top directive. This website acts in an informational capacity and does not track you to surf." },
        { label: "2. Data We Collect", content: "We process information voluntarily provided through our contact and application forms: name, contact details, location, age group, application type, area of interest, and motivation. We use it only to respond to enquiries and review applications." },
        { label: "3. Hosting & Confidentiality", content: "Applications are hosted by our technical provider Supabase with access rules that restrict viewing to authorized C.P.T.B. Burundi staff. We do not sell or rent this information to advertisers or commercial third parties." },
        { label: "4. Usage of Cookies", content: "Our site avoids invasive marketing trackers. Cookies are deployed strictly as non-persistent utilities to remember your language selector layout (e.g. English, French, Russian) during your visit." },
        { label: "5. Removal & Management Rights", content: "Users hold complete control over their messaging history. To inspect or request deletion of correspondence records, write to cptb@gmail.com." }
      ],
      ru: [
        { label: "1. Уважение к частной жизни", content: "Защита конфиденциальной информации — наш высший приоритет. Данная веб-платформа носит чисто ознакомительный характер." },
        { label: "2. Собираемая информация", content: "Мы обрабатываем данные, добровольно указанные в формах связи и заявки: имя, контакты, местоположение, возрастную группу, тип заявки, сферу интересов и мотивацию. Они используются только для ответа и рассмотрения заявки." },
        { label: "3. Хранение и конфиденциальность", content: "Заявки хранятся у нашего технического провайдера Supabase. Правила доступа разрешают просмотр только уполномоченным сотрудникам C.P.T.B. Burundi. Мы не продаем и не сдаем эти данные рекламным или коммерческим организациям." },
        { label: "4. Использование файлов Cookies", content: "Мы не внедряем рекламные или аналитические скрипты. Файлы cookies используются исключительно для запоминания выбранного языка (французского, английского или русского)." },
        { label: "5. Права на удаление данных", content: "Вы можете запросить удаление переписки, написав по официальному адресу: cptb@gmail.com." }
      ]
    }
  }
};

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayValue(value);
      return;
    }
    let frame = 0;
    const duration = 1700;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{displayValue.toLocaleString()}{suffix}</>;
}

export default function App() {
  const isJoinPage = window.location.pathname.replace(/\/+$/, "") === "/join";
  // Local state managers
  const [lang, setLang] = useState<Language>(getSavedLanguage);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const languageOptions = useMemo(() => [
    { key: "fr" as Language, name: "Français", label: "FR", flag: "🇫🇷" },
    { key: "en" as Language, name: "English", label: "EN", flag: "🇬🇧" },
    { key: "ru" as Language, name: "Русский", label: "RU", flag: "🇷🇺" }
  ], []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // The selected language still works for this session when storage is unavailable.
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const [activeTab, setActiveTab] = useState<"stats" | "projection">("stats");
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [articlePage, setArticlePage] = useState(0);
  const [articlesPaused, setArticlesPaused] = useState(false);
  const [eventFilter, setEventFilter] = useState<string>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMediaFilter, setActiveMediaFilter] = useState<"all" | "festival" | "dance" | "soccer" | "acrobatics">("all");
  const [lightboxImage, setLightboxImage] = useState<MediaItem | null>(null);
  const [galleryCycle, setGalleryCycle] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [heroImageCycle, setHeroImageCycle] = useState(0);
  
  // States for interactive photo gallery slider
  const [gallerySlideIndex, setGallerySlideIndex] = useState(0);
  const [galleryDirection, setGalleryDirection] = useState(1);
  const [autoplayActive, setAutoplayActive] = useState(true);
  
  // Custom states for Option 3: Media Pop-Ups (Lightboxes)
  const [activeHighlightCategory, setActiveHighlightCategory] = useState<"tech" | "entrepreneurship" | "art" | "sport" | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [mediaPopupTab, setMediaPopupTab] = useState<"photos" | "video">("photos");
  
  // Banking copy feedback states
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => setHeroImageCycle((current) => current + 1), 7000);
    return () => clearInterval(interval);
  }, []);

  // Legal & Privacy policy modals
  const [openLegalModal, setOpenLegalModal] = useState<"notices" | "privacy" | null>(null);

  // Form states
  const [formInputs, setFormInputs] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [joinInputs, setJoinInputs] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    ageGroup: "",
    applicationType: "partner_sponsor",
    interestArea: "",
    motivation: "",
    dateOfBirth: "",
    guardianName: "",
    guardianPhone: "",
    experienceLevel: "",
    availability: "",
    professionSkills: "",
    relevantExperience: "",
    organization: "",
    supportType: "",
    partnerType: "",
    contributionRange: "",
    partnershipTimeline: "",
    preferredContact: "",
    consent: false,
    website: ""
  });
  const [joinStatus, setJoinStatus] = useState<"idle" | "submitting" | "success" | "error" | "not-configured">("idle");

  const activeTranslations = useMemo(() => translations[lang], [lang]);
  const activeArticles = useMemo(() => articlesList[lang], [lang]);
  const activeEvents = useMemo(() => eventsList[lang], [lang]);
  const joinCopy = useMemo(() => ({
    fr: {
      eyebrow: "Partenariats CPTB", title: "Construisons un impact durable ensemble.",
      description: "Entreprises, organisations et bienfaiteurs peuvent proposer un partenariat ou soutenir un programme du CPTB. Votre proposition sera transmise directement à notre équipe.",
      fullName: "Nom de la personne de contact", email: "Adresse e-mail professionnelle", phone: "Téléphone / WhatsApp", location: "Pays ou localisation",
      age: "Tranche d’âge", type: "Je souhaite", interest: "Programme ou domaine à soutenir", motivation: "Détails de votre proposition",
      consent: "J’autorise le CPTB à utiliser ces informations uniquement pour examiner cette proposition et me contacter.",
      submit: "Envoyer la proposition", sending: "Envoi en cours…", success: "Proposition de partenariat reçue. L’équipe CPTB vous contactera après examen.",
      error: "La proposition n’a pas pu être envoyée. Vérifiez votre connexion et réessayez.",
      config: "Le formulaire sécurisé est prêt, mais la connexion Supabase doit encore être configurée par l’administrateur.",
      select: "Sélectionner", types: { partner_sponsor: "Partenaire ou sponsor" },
      typeDescriptions: { partner_sponsor: "Construire ou soutenir un programme du CPTB" },
      dateOfBirth: "Date de naissance", guardianName: "Nom du parent ou tuteur", guardianPhone: "Téléphone du parent ou tuteur", experienceLevel: "Niveau d’expérience actuel", availability: "Disponibilité", professionSkills: "Profession et compétences", relevantExperience: "Expérience pertinente", organization: "Organisation", supportType: "Comment souhaitez-vous soutenir le CPTB ?",
      supportOptions: { financial: "Parrainage financier", equipment: "Équipements ou matériel", expertise: "Formation et expertise professionnelle", venue: "Locaux ou installations", technology: "Technologie et équipement numérique", media: "Médias et promotion d’événements", opportunities: "Emplois ou stages", joint_program: "Réalisation conjointe d’un programme", other: "Autre forme de soutien" },
      partnerType: "Type de partenaire", partnerTypes: { company: "Entreprise", ngo: "ONG ou association", foundation: "Fondation", government: "Institution publique", media: "Organisation média", individual: "Sponsor individuel", other: "Autre" },
      contributionRange: "Contribution ou budget envisagé", contributionOptions: { under_500: "Moins de 500 USD", "500_2000": "500–2 000 USD", "2000_10000": "2 000–10 000 USD", over_10000: "Plus de 10 000 USD", in_kind: "Contribution en nature", discuss: "À discuter" },
      timeline: "Calendrier souhaité", timelineOptions: { immediate: "Dès que possible", one_three_months: "Dans 1 à 3 mois", three_six_months: "Dans 3 à 6 mois", later: "Plus tard dans l’année", flexible: "Flexible" },
      preferredContact: "Mode de contact préféré", contactOptions: { email: "E-mail", phone: "Appel téléphonique", whatsapp: "WhatsApp" },
      optional: "Facultatif", availabilityOptions: { weekday_mornings: "Matins en semaine", weekday_afternoons: "Après-midis en semaine", evenings: "Soirées", weekends: "Week-ends", school_holidays: "Vacances scolaires", flexible: "Flexible / à convenir" },
      interests: { education: "Éducation", technology: "Technologie", entrepreneurship: "Entrepreneuriat", arts: "Arts et culture", sports: "Sport", other: "Autre" },
      ages: { under_18: "Moins de 18 ans", "18_24": "18–24 ans", "25_34": "25–34 ans", "35_plus": "35 ans et plus" },
      privacy: "Données privées", privacyText: "Les visiteurs ne peuvent pas consulter les candidatures. Seule l’équipe autorisée du CPTB y aura accès."
    },
    en: {
      eyebrow: "CPTB Partnerships", title: "Let’s build lasting impact together.",
      description: "Companies, organizations and supporters can propose a partnership or sponsor a CPTB program. Your proposal will go directly to our team.",
      fullName: "Contact person’s name", email: "Work email address", phone: "Phone / WhatsApp", location: "Country or location",
      age: "Age group", type: "I want to", interest: "Program or domain to support", motivation: "Partnership proposal details",
      consent: "I authorize CPTB to use this information only to review this proposal and contact me.",
      submit: "Send Partnership Proposal", sending: "Submitting…", success: "Partnership proposal received. The CPTB team will contact you after review.",
      error: "Your proposal could not be submitted. Check your connection and try again.",
      config: "The secure form is ready, but the administrator still needs to connect Supabase.",
      select: "Select", types: { partner_sponsor: "Partner or Sponsor a Program" },
      typeDescriptions: { partner_sponsor: "Build or support a CPTB program" },
      dateOfBirth: "Date of birth", guardianName: "Parent or guardian name", guardianPhone: "Parent or guardian phone", experienceLevel: "Current experience level", availability: "Availability", professionSkills: "Profession and skills", relevantExperience: "Relevant experience", organization: "Organization", supportType: "How would you like to support CPTB?",
      supportOptions: { financial: "Financial sponsorship", equipment: "Equipment or materials", expertise: "Training and professional expertise", venue: "Venue or facilities", technology: "Technology and digital equipment", media: "Media and event promotion", opportunities: "Employment or internship opportunities", joint_program: "Joint program delivery", other: "Other support" },
      partnerType: "Partner type", partnerTypes: { company: "Company", ngo: "NGO or association", foundation: "Foundation", government: "Government institution", media: "Media organization", individual: "Individual sponsor", other: "Other" },
      contributionRange: "Expected contribution or budget", contributionOptions: { under_500: "Under USD 500", "500_2000": "USD 500–2,000", "2000_10000": "USD 2,000–10,000", over_10000: "Over USD 10,000", in_kind: "In-kind contribution", discuss: "To be discussed" },
      timeline: "Preferred partnership timeline", timelineOptions: { immediate: "As soon as possible", one_three_months: "Within 1–3 months", three_six_months: "Within 3–6 months", later: "Later this year", flexible: "Flexible" },
      preferredContact: "Preferred contact method", contactOptions: { email: "Email", phone: "Phone call", whatsapp: "WhatsApp" },
      optional: "Optional", availabilityOptions: { weekday_mornings: "Weekday mornings", weekday_afternoons: "Weekday afternoons", evenings: "Evenings", weekends: "Weekends", school_holidays: "School holidays", flexible: "Flexible / to be discussed" },
      interests: { education: "Education", technology: "Technology", entrepreneurship: "Entrepreneurship", arts: "Arts and culture", sports: "Sports", other: "Other" },
      ages: { under_18: "Under 18", "18_24": "18–24", "25_34": "25–34", "35_plus": "35 and above" },
      privacy: "Private information", privacyText: "Website visitors cannot view applications. Only authorized CPTB staff will have access."
    },
    ru: {
      eyebrow: "Партнерство с CPTB", title: "Создадим устойчивое влияние вместе.",
      description: "Компании, организации и благотворители могут предложить партнерство или поддержать программу CPTB. Предложение поступит непосредственно нашей команде.",
      fullName: "Имя контактного лица", email: "Рабочая электронная почта", phone: "Телефон / WhatsApp", location: "Страна или местоположение",
      age: "Возрастная группа", type: "Я хочу", interest: "Программа или направление поддержки", motivation: "Подробности партнерского предложения",
      consent: "Я разрешаю CPTB использовать эти данные только для рассмотрения предложения и связи со мной.",
      submit: "Отправить предложение", sending: "Отправка…", success: "Партнерское предложение получено. Команда CPTB свяжется с вами после рассмотрения.",
      error: "Не удалось отправить предложение. Проверьте соединение и попробуйте снова.",
      config: "Защищенная форма готова, но администратору еще нужно подключить Supabase.",
      select: "Выберите", types: { partner_sponsor: "Партнер или спонсор программы" },
      typeDescriptions: { partner_sponsor: "Создать или поддержать программу CPTB" },
      dateOfBirth: "Дата рождения", guardianName: "Имя родителя или опекуна", guardianPhone: "Телефон родителя или опекуна", experienceLevel: "Текущий уровень опыта", availability: "Доступность", professionSkills: "Профессия и навыки", relevantExperience: "Соответствующий опыт", organization: "Организация", supportType: "Как вы хотели бы поддержать CPTB?",
      supportOptions: { financial: "Финансовое спонсорство", equipment: "Оборудование или материалы", expertise: "Обучение и профессиональная экспертиза", venue: "Помещения или инфраструктура", technology: "Технологическое и цифровое оборудование", media: "Медиа и продвижение мероприятий", opportunities: "Работа или стажировки", joint_program: "Совместная реализация программы", other: "Другая поддержка" },
      partnerType: "Тип партнера", partnerTypes: { company: "Компания", ngo: "НКО или ассоциация", foundation: "Фонд", government: "Государственное учреждение", media: "Медиаорганизация", individual: "Индивидуальный спонсор", other: "Другое" },
      contributionRange: "Предполагаемый вклад или бюджет", contributionOptions: { under_500: "До 500 USD", "500_2000": "500–2 000 USD", "2000_10000": "2 000–10 000 USD", over_10000: "Более 10 000 USD", in_kind: "Натуральный вклад", discuss: "Обсудить позднее" },
      timeline: "Желаемые сроки партнерства", timelineOptions: { immediate: "Как можно скорее", one_three_months: "В течение 1–3 месяцев", three_six_months: "В течение 3–6 месяцев", later: "Позже в этом году", flexible: "Гибкие сроки" },
      preferredContact: "Предпочтительный способ связи", contactOptions: { email: "Электронная почта", phone: "Телефонный звонок", whatsapp: "WhatsApp" },
      optional: "Необязательно", availabilityOptions: { weekday_mornings: "Утро в будни", weekday_afternoons: "День в будни", evenings: "Вечера", weekends: "Выходные", school_holidays: "Школьные каникулы", flexible: "Гибкий график / по договоренности" },
      interests: { education: "Образование", technology: "Технологии", entrepreneurship: "Предпринимательство", arts: "Искусство и культура", sports: "Спорт", other: "Другое" },
      ages: { under_18: "До 18 лет", "18_24": "18–24", "25_34": "25–34", "35_plus": "35 и старше" },
      privacy: "Конфиденциальные данные", privacyText: "Посетители сайта не могут видеть заявки. Доступ будет только у уполномоченных сотрудников CPTB."
    }
  })[lang], [lang]);

  const partnershipStory = {
    fr: { label: "Partenariat avec le CPTB", headline: "Aidez cinq académies actives à poursuivre leur mission.", steps: ["Équiper", "Former", "Pérenniser"], domains: ["4 académies de football", "1 académie de basketball", "10 entraîneurs", "216 jeunes accompagnés"], impact: "Équipement, formation, logistique ou infrastructures : construisons un partenariat mesurable." },
    en: { label: "Partner with CPTB", headline: "Help five active academies continue their mission.", steps: ["Equip", "Train", "Sustain"], domains: ["4 football academies", "1 basketball academy", "10 coaches", "216 youth supported"], impact: "Equipment, training, logistics or facilities: let’s build a measurable partnership." },
    ru: { label: "Партнерство с CPTB", headline: "Помогите пяти действующим академиям продолжить свою миссию.", steps: ["Оснастить", "Обучить", "Укрепить"], domains: ["4 футбольные академии", "1 баскетбольная академия", "10 тренеров", "216 молодых участников"], impact: "Оборудование, обучение, логистика или инфраструктура: создадим измеримое партнерство." }
  }[lang];

  const officialPartners = [
    { name: "GlobiLinker", logo: globilinkerLogo, href: "https://globilinker.cptb.bi/" },
    { name: "EALC", fullName: "East African Language Center · EALC International", logo: ealcLogo, href: "https://ealc.cptb.bi/" },
    { name: "KOD", fullName: "The Key of Development Universe · Building Tomorrow Through Innovation", logo: kodLogo },
    { name: "BIC", fullName: "Business Insurance & Reinsurance Company", logo: bicLogo, href: "https://www.bic.bi/", logoOnlyLink: true },
    { name: "AGICO", fullName: "AGICO Assurance", logo: agicoLogo }
  ];

  const partnersHeading = lang === "fr" ? "Nos partenaires" : lang === "ru" ? "Наши партнёры" : "Our Partners";

  const talentJourney = {
    fr: {
      eyebrow: "Le parcours CPTB",
      title: "Du potentiel brut à une voie d’avenir.",
      description: "Nous ne nous contentons pas d’identifier un talent. Chaque jeune avance dans un parcours humain qui relie encadrement, pratique, visibilité et opportunités.",
      cta: "Commencer le parcours",
      note: "Un accompagnement adapté au rythme et au domaine de chaque jeune.",
      steps: [
        { number: "01", title: "Découvrir", text: "Identifier les aptitudes, les passions et les ambitions grâce à l’écoute et à la mise en situation." },
        { number: "02", title: "Connecter", text: "Mettre chaque jeune en relation avec des encadreurs, des coachs et une communauté qui croit en son potentiel." },
        { number: "03", title: "Développer", text: "Renforcer les compétences par la pratique, les ateliers, les projets et un accompagnement régulier." },
        { number: "04", title: "Propulser", text: "Créer des scènes, des compétitions, des collaborations et des passerelles vers des opportunités durables." }
      ]
    },
    en: {
      eyebrow: "The CPTB journey",
      title: "From raw potential to a real pathway.",
      description: "We do more than identify talent. Every young person follows a human-centered journey connecting guidance, practice, visibility, and opportunity.",
      cta: "Start the journey",
      note: "Support shaped around each young person’s pace and field.",
      steps: [
        { number: "01", title: "Discover", text: "Identify strengths, passions, and ambitions through listening, observation, and practical activities." },
        { number: "02", title: "Connect", text: "Match each young person with mentors, coaches, and a community that believes in their potential." },
        { number: "03", title: "Develop", text: "Build skills through practice, workshops, projects, and consistent personal guidance." },
        { number: "04", title: "Elevate", text: "Create showcases, competitions, collaborations, and pathways to lasting opportunities." }
      ]
    },
    ru: {
      eyebrow: "Путь CPTB",
      title: "От природного потенциала к реальным возможностям.",
      description: "Мы не просто выявляем талант. Каждый молодой человек проходит путь, объединяющий наставничество, практику, признание и новые возможности.",
      cta: "Начать путь",
      note: "Поддержка с учетом темпа и направления каждого участника.",
      steps: [
        { number: "01", title: "Раскрыть", text: "Определить способности, интересы и стремления через общение, наблюдение и практику." },
        { number: "02", title: "Объединить", text: "Связать участника с наставниками, тренерами и сообществом, которое верит в его потенциал." },
        { number: "03", title: "Развить", text: "Укреплять навыки через практику, мастер-классы, проекты и регулярное сопровождение." },
        { number: "04", title: "Продвинуть", text: "Создавать площадки, конкурсы, сотрудничество и пути к долгосрочным возможностям." }
      ]
    }
  }[lang];

  const getExpandedMediaDescription = (item: MediaItem) => {
    const context = {
      fr: {
        festival: "Ce moment témoigne de la manière dont le CPTB crée des scènes où les jeunes peuvent être vus, encouragés et reconnus pour leur travail.",
        dance: "Cette image présente des talents de la danse traditionnelle et leur parcours artistique au sein du CPTB.",
        soccer: "Au-delà de l'entraînement physique, cette activité développe la discipline, la confiance, la communication et le sens des responsabilités collectives.",
        acrobatics: "Chaque mouvement repose sur la confiance, la concentration et de longues heures de préparation collective accompagnée par nos encadreurs."
      },
      en: {
        festival: "This moment reflects how CPTB creates stages where young people can be seen, encouraged, and recognized for the work behind their talent.",
        dance: "This image presents traditional-dance talent and their artistic development through CPTB.",
        soccer: "Beyond physical training, this activity develops discipline, confidence, communication, and responsibility toward the whole team.",
        acrobatics: "Every movement depends on trust, concentration, and many hours of collective preparation supported by our mentors."
      },
      ru: {
        festival: "Этот момент показывает, как CPTB создаёт площадки, где молодые люди могут раскрыться, получить поддержку и признание своего труда.",
        dance: "На этой фотографии представлены исполнители традиционного танца и их творческий путь в CPTB.",
        soccer: "Помимо физической подготовки, эти занятия развивают дисциплину, уверенность, общение и ответственность перед командой.",
        acrobatics: "Каждое движение требует доверия, концентрации и многих часов совместной подготовки под руководством наставников."
      }
    }[lang][item.category];
    return `${item.translations[lang].desc} ${context}`;
  };

  const articlePageCount = Math.max(1, Math.ceil(activeArticles.length / 3));
  const visibleArticles = useMemo(() => {
    const normalizedPage = articlePage % Math.max(1, Math.ceil(activeArticles.length / 3));
    return activeArticles.slice(normalizedPage * 3, normalizedPage * 3 + 3);
  }, [activeArticles, articlePage]);

  useEffect(() => {
    setArticlePage(0);
  }, [lang]);

  useEffect(() => {
    if (articlesPaused || articlePageCount <= 1 || selectedArticle) return;
    const interval = setInterval(() => {
      setArticlePage((current) => (current + 1) % articlePageCount);
    }, 7000);
    return () => clearInterval(interval);
  }, [articlesPaused, articlePageCount, selectedArticle]);

  // Handle contact submission
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formInputs.name || !formInputs.email || !formInputs.subject || !formInputs.message) {
      setFormStatus("error");
      return;
    }
    setFormStatus("success");
    setFormInputs({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setFormStatus("idle"), 8000);
  };

  const onJoinSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (joinInputs.website) return;
    if (!isSupabaseConfigured || !supabase) {
      setJoinStatus("not-configured");
      return;
    }

    setJoinStatus("submitting");
    const birthDate = joinInputs.dateOfBirth ? new Date(`${joinInputs.dateOfBirth}T00:00:00`) : null;
    const applicantAge = birthDate && !Number.isNaN(birthDate.getTime())
      ? new Date().getFullYear() - birthDate.getFullYear() - (new Date() < new Date(new Date().getFullYear(), birthDate.getMonth(), birthDate.getDate()) ? 1 : 0)
      : null;
    const derivedAgeGroup = applicantAge === null ? null : applicantAge < 18 ? "under_18" : applicantAge < 25 ? "18_24" : applicantAge < 35 ? "25_34" : "35_plus";
    const { error } = await supabase.from("join_applications").insert({
      full_name: joinInputs.fullName.trim(),
      email: joinInputs.email.trim() || null,
      phone: joinInputs.phone.trim(),
      location: joinInputs.location.trim(),
      age_group: derivedAgeGroup,
      application_type: joinInputs.applicationType === "young_talent" || joinInputs.applicationType === "child" ? "participant" : joinInputs.applicationType === "partner_sponsor" ? "partner" : joinInputs.applicationType,
      interest_area: joinInputs.interestArea,
      motivation: joinInputs.motivation.trim(),
      preferred_language: lang,
      consent_given: joinInputs.consent,
      status: "new",
      application_details: {
        pathway: joinInputs.applicationType,
        date_of_birth: joinInputs.dateOfBirth || null,
        guardian_name: joinInputs.guardianName || null,
        guardian_phone: joinInputs.guardianPhone || null,
        experience_level: joinInputs.experienceLevel || null,
        availability: joinInputs.availability || null,
        profession_skills: joinInputs.professionSkills || null,
        relevant_experience: joinInputs.relevantExperience || null,
        organization: joinInputs.organization || null,
        support_type: joinInputs.supportType || null,
        partner_type: joinInputs.partnerType || null,
        contribution_range: joinInputs.contributionRange || null,
        partnership_timeline: joinInputs.partnershipTimeline || null,
        preferred_contact: joinInputs.preferredContact || null
      }
    });

    if (error) {
      console.error("CPTB join submission failed", error.message);
      setJoinStatus("error");
      return;
    }

    setJoinStatus("success");
    setJoinInputs({ fullName: "", email: "", phone: "", location: "", ageGroup: "", applicationType: "partner_sponsor", interestArea: "", motivation: "", dateOfBirth: "", guardianName: "", guardianPhone: "", experienceLevel: "", availability: "", professionSkills: "", relevantExperience: "", organization: "", supportType: "", partnerType: "", contributionRange: "", partnershipTimeline: "", preferredContact: "", consent: false, website: "" });
  };

  // Helper function to copy text to clipboard
  const handleCopyText = (text: string, fieldKey: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldKey);
    setTimeout(() => {
      setCopiedField(null);
    }, 2000);
  };

  // Project growth coordinates for simple beautiful dynamic svg rendering
  const growthProjections = useMemo(() => [
    { year: "01", projection: 36, label: activeTranslations.dashboard.projections.p2026 },
    { year: "02", projection: 98, label: activeTranslations.dashboard.projections.p2028 },
    { year: "03", projection: 178, label: activeTranslations.dashboard.projections.p2030 },
    { year: "04", projection: 216, label: activeTranslations.dashboard.projections.p2032 },
    { year: "05", projection: 265, label: activeTranslations.dashboard.projections.p2034 }
  ], [activeTranslations]);

  // Dynamically computed statistic cards with metadata & translations
  const statsCards = useMemo(() => [
    {
      id: "youth",
      value: "216",
      label: activeTranslations.dashboard.currentYouth,
      desc: activeTranslations.dashboard.currentYouthDesc,
      icon: Users,
      bg: "bg-emerald-100",
      text: "text-emerald-800",
    },
    {
      id: "target",
      value: "98",
      label: activeTranslations.dashboard.targetInTenYears,
      desc: activeTranslations.dashboard.targetInTenYearsDesc,
      icon: Target,
      bg: "bg-rose-50",
      text: "text-[#ce2029]",
    },
    {
      id: "success",
      value: "5",
      label: activeTranslations.dashboard.successRate,
      desc: activeTranslations.dashboard.successRateDesc,
      icon: Award,
      bg: "bg-amber-50",
      text: "text-amber-700",
    },
    {
      id: "partnerships",
      value: "1",
      label: activeTranslations.dashboard.partnershipsActive,
      desc: activeTranslations.dashboard.partnershipsActiveDesc,
      icon: Building,
      bg: "bg-blue-50",
      text: "text-blue-700",
    },
    {
      id: "programs",
      value: "2",
      label: activeTranslations.dashboard.programsOffered,
      desc: activeTranslations.dashboard.programsOfferedDesc,
      icon: FileText,
      bg: "bg-purple-50",
      text: "text-purple-700",
    },
  ], [activeTranslations]);

  const maxProjectionValue = 265;

  // Filter dynamic events list
  const filteredEvents = useMemo(() => {
    if (eventFilter === "all") return activeEvents;
    return activeEvents.filter(ev => ev.category === eventFilter);
  }, [eventFilter, activeEvents]);

  // Filter media gallery items dynamically
  const filteredMediaItems = useMemo(() => {
    if (activeMediaFilter === "all") return mediaItems;
    return mediaItems.filter(item => item.category === activeMediaFilter);
  }, [activeMediaFilter]);

  // A rotating window creates a living photo wall: one image leaves while the rest reflow.
  const animatedGalleryItems = useMemo(() => {
    const total = filteredMediaItems.length;
    if (total <= 1) return filteredMediaItems;
    const visibleCount = Math.min(6, total - 1);
    return Array.from({ length: visibleCount }, (_, offset) => (
      filteredMediaItems[(galleryCycle + offset) % total]
    ));
  }, [filteredMediaItems, galleryCycle]);

  useEffect(() => {
    setGalleryCycle(0);
  }, [activeMediaFilter]);

  useEffect(() => {
    if (galleryPaused || filteredMediaItems.length <= 1) return;
    const interval = setInterval(() => {
      setGalleryCycle((current) => (current + 1) % filteredMediaItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [galleryPaused, filteredMediaItems.length]);

  // Autoplay effect for the interactive photo slider
  useEffect(() => {
    if (!autoplayActive || filteredMediaItems.length <= 1) return;
    const interval = setInterval(() => {
      setGalleryDirection(1);
      setGallerySlideIndex((prev) => (prev + 1) % filteredMediaItems.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [autoplayActive, filteredMediaItems.length]);

  // Unique event tags for filter tabs
  const eventTags = useMemo(() => [
    { id: "all", label: activeTranslations.events.filters.all },
    { id: "tech", label: activeTranslations.events.filters.tech },
    { id: "entrepreneurship", label: activeTranslations.events.filters.entrepreneurship },
    { id: "art", label: activeTranslations.events.filters.art },
    { id: "sport", label: activeTranslations.events.filters.sport }
  ], [activeTranslations]);

  return (
    <div className={`${isJoinPage ? "join-route" : "home-route"} site-shell min-h-screen w-full overflow-x-hidden bg-[#f6f4ee] text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900`}>
      
      {/* 1. Header & Navigation */}
      <header className="site-header sticky top-0 z-40 w-full border-b border-white/70 bg-[#fffdf8]/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-10 xl:px-14">
          
          {/* Logo & Brand title */}
          <a href="/" className="flex min-w-0 items-center gap-2.5 group focus:outline-none sm:gap-3">
            <CPTBLogo className="h-12 w-auto max-w-[52px] shrink-0 transition-transform group-hover:scale-105 sm:h-14 sm:max-w-[180px]" iconOnly={true} />
            <div>
              <span className="block font-display text-base font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors sm:text-lg">
                {activeTranslations.navigation.brand}
              </span>
              <span className="block text-[10px] font-mono tracking-widest text-[#ce2029] uppercase font-bold">
                {activeTranslations.navigation.brandDescriptor}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <a href="/#about" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.about}
            </a>
            <a href="/#domains" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.domains}
            </a>
            <a href="/#partners" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {lang === "fr" ? "Partenaires" : lang === "ru" ? "Партнёры" : "Partners"}
            </a>
            <a href="/#articles" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.articles}
            </a>
            <a href="/#gallery" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.events}
            </a>
            <a href="/#dashboard" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.dashboard}
            </a>
            <a href="/#contact" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-emerald-700">
              {activeTranslations.navigation.contact}
            </a>
          </nav>

          {/* Language Selector Dropdown */}
          <div className="relative flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 active:scale-95 duration-150 sm:gap-2 sm:px-3"
                aria-haspopup="true"
                aria-expanded={langDropdownOpen}
                id="language-dropdown-btn"
              >
                <span className="hidden text-sm select-none leading-none sm:inline">
                  {languageOptions.find((o) => o.key === lang)?.flag}
                </span>
                <span className="uppercase tracking-wider font-bold">
                  {languageOptions.find((o) => o.key === lang)?.label}
                </span>
                <ChevronDown 
                  className="h-3.4 w-3.4 text-slate-400 font-medium transition-transform duration-200" 
                  style={{ transform: langDropdownOpen ? "rotate(180deg)" : "none" }}
                />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <>
                    {/* Invisible full screen backdrop to capture clicks outside */}
                    <div 
                      className="fixed inset-0 z-40 bg-transparent" 
                      onClick={() => setLangDropdownOpen(false)}
                      id="language-dropdown-overlay"
                    />
                    
                    {/* Animated Dropdown Menu options container */}
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute right-0 mt-2 w-44 origin-top-right rounded-2xl border border-slate-100 bg-white p-1.5 shadow-xl ring-1 ring-black/5 z-50 overflow-hidden"
                      id="language-dropdown-menu"
                    >
                      <div className="px-2.5 py-1.5 mb-1 border-b border-slate-50">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {lang === "fr" ? "Traduire en" : lang === "ru" ? "Перевести на" : "Translate to"}
                        </span>
                      </div>
                      
                      {languageOptions.map((option) => (
                        <button
                          key={option.key}
                          onClick={() => {
                            setLang(option.key);
                            setLangDropdownOpen(false);
                          }}
                          className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left text-xs transition-colors duration-150 ${
                            lang === option.key
                              ? "bg-emerald-50/70 text-emerald-800 font-bold"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                          }`}
                          id={`lang-opt-${option.key}`}
                        >
                          <span className="text-base select-none leading-none">{option.flag}</span>
                          <span className="font-semibold text-slate-700">{option.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <a
              href="/join"
              className="ml-1 hidden items-center rounded-full bg-[#e14b43] px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-md shadow-rose-900/10 transition-all hover:-translate-y-0.5 hover:bg-[#c93e37] md:inline-flex"
            >
              {activeTranslations.navigation.join}
            </a>

            {/* Mobile Menu Icon Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 z-30 border-b border-slate-100 bg-white px-4 py-6 shadow-xl md:hidden"
          >
            <div className="grid gap-3">
              <a 
                href="/#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.about}
              </a>
              <a 
                href="/#domains" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.domains}
              </a>
              <a
                href="/#partners"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {lang === "fr" ? "Partenaires" : lang === "ru" ? "Партнёры" : "Partners"}
              </a>
              <a 
                href="/#articles" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.articles}
              </a>
              <a 
                href="/#gallery" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.events}
              </a>
              <a 
                href="/#dashboard" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.dashboard}
              </a>
              <a 
                href="/#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-slate-50 p-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              >
                {activeTranslations.navigation.contact}
              </a>
              <a
                href="/join"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-[#e14b43] p-3.5 text-center text-sm font-bold text-white shadow-md shadow-rose-900/10 transition-all hover:bg-[#c93e37]"
              >
                {activeTranslations.navigation.join}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 2. HERO SECTION */}
      <section id="home" className="hero-section relative overflow-hidden bg-[#0d2f22] py-16 text-white lg:py-24">
        <div className="hero-media-wall" aria-label="CPTB youth talent in action">
          <figure className="hero-media-wall__panel hero-media-wall__panel--lead">
            <AnimatePresence mode="wait">
              <motion.img key={`hero-lead-${heroImageCycle}`} src={heroTalentImages[heroImageCycle % heroTalentImages.length]} alt="Young CPTB dancers, acrobats and football players developing their talent" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.025 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }} />
            </AnimatePresence>
          </figure>
          <figure className="hero-media-wall__panel hero-media-wall__panel--sport">
            <AnimatePresence mode="wait">
              <motion.img key={`hero-sport-wall-${heroImageCycle}`} src={heroTalentImages[(heroImageCycle + 2) % heroTalentImages.length]} alt="CPTB youth sport development" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.025 }} exit={{ opacity: 0 }} transition={{ duration: .85, delay: .08 }} />
            </AnimatePresence>
          </figure>
          <figure className="hero-media-wall__panel hero-media-wall__panel--award">
            <AnimatePresence mode="wait">
              <motion.img key={`hero-award-${heroImageCycle}`} src={heroTalentImages[(heroImageCycle + 1) % heroTalentImages.length]} alt="Young CPTB dancers and acrobats performing" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.025 }} exit={{ opacity: 0 }} transition={{ duration: .9, delay: .16 }} />
            </AnimatePresence>
          </figure>
          <figure className="hero-media-wall__panel hero-media-wall__panel--mentor">
            <AnimatePresence mode="wait">
              <motion.img key={`hero-mentor-${heroImageCycle}`} src={heroTalentImages[(heroImageCycle + 3) % heroTalentImages.length]} alt="CPTB football players training together" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.025 }} exit={{ opacity: 0 }} transition={{ duration: .95, delay: .24 }} />
            </AnimatePresence>
          </figure>
          <figure className="hero-media-wall__panel hero-media-wall__panel--community">
            <AnimatePresence mode="wait">
              <motion.img key={`hero-community-${heroImageCycle}`} src={heroTalentImages[(heroImageCycle + 4) % heroTalentImages.length]} alt="CPTB dancers, acrobats and football players in action" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1.025 }} exit={{ opacity: 0 }} transition={{ duration: 1, delay: .32 }} />
            </AnimatePresence>
          </figure>
        </div>
        
        {/* Abstract background blobs for premium aesthetic */}
        <div className="hero-grid absolute inset-0 opacity-25" />
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-emerald-400/15 blur-3xl" />
        <div className="absolute -bottom-40 right-1/4 h-[460px] w-[460px] rounded-full bg-[#db4b43]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column Text Content */}
            <div className="hero-copy lg:col-span-12">
              {/* Burundi Country Badge indicator */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold text-emerald-100 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-[#f2c96d]" />
                <span className="tracking-wider uppercase">{activeTranslations.hero.badge}</span>
              </div>

              {/* Outstanding title with customized responsive fonts */}
              <h1 className="mt-7 max-w-3xl font-display text-5xl font-extrabold tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.8rem] leading-[0.98]">
                {activeTranslations.hero.title}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-emerald-50/75 sm:text-lg">
                {activeTranslations.hero.subtitle}
              </p>

              {/* Dynamic trust indicators with real statistics summaries */}
              <div className="hero-stats mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div>
                  <span className="block font-display text-3xl font-extrabold text-white"><AnimatedNumber value={216} /></span>
                  <span className="mt-1 block text-[10px] font-semibold text-emerald-100/60 uppercase tracking-[0.16em]">{activeTranslations.dashboard.currentYouth}</span>
                </div>
                <div>
                  <span className="block font-display text-3xl font-extrabold text-[#f2c96d]"><AnimatedNumber value={5} /></span>
                  <span className="mt-1 block text-[10px] font-semibold text-emerald-100/60 uppercase tracking-[0.16em]">{activeTranslations.dashboard.successRate}</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="block font-display text-3xl font-extrabold text-[#ef675f]"><AnimatedNumber value={2} /></span>
                  <span className="mt-1 block text-[10px] font-semibold text-emerald-100/60 uppercase tracking-[0.16em]">{activeTranslations.dashboard.targetInTenYears}</span>
                </div>
              </div>

            </div>

            {/* Right Column: institutional editorial collage */}
            <motion.div
              initial={{ opacity: 0, x: 45 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="hero-showcase relative lg:col-span-6 lg:pl-8"
            >
              <div className="hero-collage mx-auto grid max-w-xl grid-cols-12 grid-rows-[230px_145px_130px] gap-2 rounded-[2rem] border border-white/10 bg-white/[0.06] p-2 shadow-2xl shadow-black/35 sm:grid-rows-[245px_165px_125px]">
                <div className="group relative col-span-8 row-span-2 overflow-hidden rounded-[1.45rem_0.6rem_0.6rem_0.6rem]">
                  <img src={mediaPath("traditional-dance.jpeg")} alt="CPTB traditional dancers performing together" className="hero-main-image h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b14]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#f2c96d]">CPTB • Burundi</span>
                    <p className="mt-1 max-w-xs font-display text-lg font-bold leading-tight text-white">{activeTranslations.hero.philosophyTitle}</p>
                  </div>
                </div>

                <div className="group relative col-span-4 overflow-hidden rounded-[0.6rem_1.45rem_0.6rem_0.6rem]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`hero-sport-${heroImageCycle % 3}`}
                      src={[mediaPath("football-team.jpeg"), mediaPath("football-sprint.jpeg"), mediaPath("football-drill.jpeg")][heroImageCycle % 3]}
                      alt="CPTB youth development in action"
                      initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="hero-support-image absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  <Trophy className="absolute bottom-4 left-4 h-5 w-5 text-white" />
                </div>

                <div className="group relative col-span-4 overflow-hidden rounded-[0.6rem]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={`hero-culture-${heroImageCycle % 3}`}
                      src={[mediaPath("dance-award.jpeg"), mediaPath("miss-burundi.jpeg"), mediaPath("community-celebration.jpeg")][heroImageCycle % 3]}
                      alt="CPTB culture and talent programs"
                      initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="hero-support-image absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                  <Sparkles className="absolute bottom-4 left-4 h-5 w-5 text-white" />
                </div>

                <div className="col-span-12 flex items-center justify-between gap-5 rounded-[0.6rem_0.6rem_1.45rem_1.45rem] border border-white/10 bg-white/[0.07] px-5 py-4 backdrop-blur-sm">
                  <div>
                    <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f2c96d]">
                      <span className="h-px w-6 bg-[#f2c96d]" /> {activeTranslations.hero.philosophyTag}
                    </div>
                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/65">{activeTranslations.hero.philosophyDesc}</p>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <span className="block font-display text-3xl font-extrabold text-white">06</span>
                    <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-white/40">{activeTranslations.navigation.domains}</span>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-1 top-16 hidden rounded-2xl border border-white/15 bg-[#f7f3e8] px-4 py-3 text-[#0d2f22] shadow-xl lg:block"
              >
                <span className="block font-display text-xl font-extrabold">216</span>
                <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-emerald-900/55">{activeTranslations.dashboard.currentYouth}</span>
              </motion.div>
            </motion.div>

          </div>
        </div>

      </section>


      {/* 3. MISSION & VISION DOCK */}
      <section className="relative -mt-8 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* Mission Card */}
          <div className="feature-card rounded-[1.75rem] bg-[#fffdf8] p-8 shadow-xl shadow-slate-900/5 border border-white hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ce2029]/10 text-[#ce2029]">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900">
              {activeTranslations.mission.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {activeTranslations.mission.content}
            </p>
          </div>

          {/* Vision Card */}
          <div className="feature-card rounded-[1.75rem] bg-[#fffdf8] p-8 shadow-xl shadow-slate-900/5 border border-white hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 group">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900">
              {activeTranslations.vision.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {activeTranslations.vision.content}
            </p>
          </div>

        </div>
      </section>


      {/* TALENT JOURNEY — inspired by discovery, mentorship and opportunity platforms */}
      <section id="journey" className="talent-journey" aria-labelledby="talent-journey-title">
        <div className="talent-journey__halo talent-journey__halo--one" />
        <div className="talent-journey__halo talent-journey__halo--two" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="talent-journey__intro"
            >
              <span className="talent-journey__eyebrow"><Compass className="h-4 w-4" />{talentJourney.eyebrow}</span>
              <h2 id="talent-journey-title">{talentJourney.title}</h2>
              <p>{talentJourney.description}</p>
              <a href="/join" className="talent-journey__cta">
                {talentJourney.cta}<ArrowRight className="h-4 w-4" />
              </a>
              <div className="talent-journey__portrait">
                <img src={traditionalDanceImg} alt="CPTB traditional dancers performing" />
                <div>
                  <span><Sparkles className="h-3.5 w-3.5" /> CPTB Burundi</span>
                  <p>{talentJourney.note}</p>
                </div>
              </div>
            </motion.div>

            <div className="talent-journey__steps">
              {talentJourney.steps.map((step, index) => {
                const icons = [Compass, UserRoundPlus, BookOpen, Rocket];
                const StepIcon = icons[index];
                return (
                  <motion.article
                    key={step.number}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="talent-journey__step"
                  >
                    <div className="talent-journey__step-icon"><StepIcon className="h-5 w-5" /></div>
                    <div>
                      <span>{step.number}</span>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                    <ChevronRight className="talent-journey__arrow h-5 w-5" />
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>


      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-24 bg-white relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column Text Content */}
            <div className="lg:col-span-7">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
                {activeTranslations.about.title}
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {activeTranslations.about.heading}
              </h2>

              <p className="mt-6 text-base font-semibold leading-relaxed text-slate-800">
                {activeTranslations.about.intro}
              </p>

              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
                <p>{activeTranslations.about.para1}</p>
                <p>{activeTranslations.about.para2}</p>
                <p>{activeTranslations.about.para3}</p>
              </div>
            </div>

            {/* Right Column visual: Concept illustration styled like a high-end mosaic grid representation */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-gradient-to-tr from-slate-900 to-emerald-900 p-8 text-white overflow-hidden shadow-2xl">
                
                {/* Geometric decoration */}
                <div className="absolute top-1/2 right-0 h-40 w-40 rounded-full bg-emerald-500/20 blur-2xl" />

                <h3 className="font-display text-xl font-bold">{activeTranslations.about.ecosystemTitle}</h3>
                <p className="mt-2 text-xs text-emerald-200">{activeTranslations.about.ecosystemSubtitle}</p>

                <div className="mt-8 space-y-4">
                  
                  {/* Item 1 */}
                  <div className="flex items-center gap-4 border-b border-emerald-900/60 pb-3">
                    <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono tracking-wider uppercase text-emerald-400">{activeTranslations.about.pillarLabel} 01</span>
                      <span className="block text-sm font-medium">{activeTranslations.about.pillar1Title}</span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center gap-4 border-b border-emerald-900/60 pb-3">
                    <div className="rounded-lg bg-amber-500/15 p-2 text-amber-400">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono tracking-wider uppercase text-amber-400">{activeTranslations.about.pillarLabel} 02</span>
                      <span className="block text-sm font-medium">{activeTranslations.about.pillar2Title}</span>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-rose-500/15 p-2 text-rose-300">
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono tracking-wider uppercase text-rose-300">{activeTranslations.about.pillarLabel} 03</span>
                      <span className="block text-sm font-medium">{activeTranslations.about.pillar3Title}</span>
                    </div>
                  </div>

                </div>

                {/* Micro badge representing Burundi flag colors */}
                <div className="mt-8 flex items-center justify-between bg-emerald-950 p-3 rounded-xl border border-emerald-800">
                  <span className="text-[10px] font-mono tracking-wider text-emerald-300">{activeTranslations.about.heritageLabel}</span>
                  <div className="flex items-center gap-1.5 shadow-inner">
                    <span className="h-3 w-5 rounded-sm bg-[#ce2029]" title={activeTranslations.about.colorRed} />
                    <span className="h-3 w-3 rounded-full bg-white border border-slate-300" title={activeTranslations.about.colorWhite} />
                    <span className="h-3 w-5 rounded-sm bg-[#27683c]" title={activeTranslations.about.colorGreen} />
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>


      {/* WHY PARTNER WITH US — cinematic text story */}
      <section id="partners" className="partner-story" aria-labelledby="partner-story-title">
        <div className="partner-story__grid" />
        <div className="partner-story__beam partner-story__beam--one" />
        <div className="partner-story__beam partner-story__beam--two" />
        <div className="partner-story__orb partner-story__orb--outer"><span /></div>
        <div className="partner-story__orb partner-story__orb--inner"><span /></div>
        <div className="partner-story__content mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.7 }} className="partner-story__eyebrow"><Sparkles className="h-4 w-4" /> {partnershipStory.label}</motion.p>
          <motion.h2 id="partner-story-title" initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }} whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.55 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>{partnersHeading}</motion.h2>
          <div className="partner-story__partners">
            {officialPartners.map((partner, index) => {
              const partnerLogo = partner.href && partner.logoOnlyLink ? (
                <a href={partner.href} target="_blank" rel="noreferrer" className="partner-story__partner-mark partner-story__partner-logo-link" aria-label="Visit BIC website">
                  <img src={partner.logo} alt={`${partner.name} logo`} />
                </a>
              ) : (
                <span className="partner-story__partner-mark"><img src={partner.logo} alt={`${partner.name} logo`} /></span>
              );
              const partnerContent = <>
                {partnerLogo}
                <span><strong>{partner.name}</strong>{partner.fullName && <em>{partner.fullName}</em>}</span>
              </>;
              const animation = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.7 }, transition: { duration: 0.6, delay: index * 0.12 } };
              return partner.href && !partner.logoOnlyLink ? (
                <motion.a key={partner.name} href={partner.href} target="_blank" rel="noreferrer" {...animation} className="partner-story__partner">{partnerContent}</motion.a>
              ) : (
                <motion.div key={partner.name} {...animation} className="partner-story__partner partner-story__partner--static">{partnerContent}</motion.div>
              );
            })}
          </div>
          <div className="partner-story__sequence">
            {partnershipStory.steps.map((step, index) => <motion.div key={step} initial={{ opacity: 0, y: 48, rotateX: 35 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 0.75, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }} className="partner-story__step"><span>0{index + 1}</span><strong>{step}</strong></motion.div>)}
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.7 }} className="partner-story__domains">{partnershipStory.domains.map((domain, index) => <span key={domain} style={{ animationDelay: `${index * .6}s` }}>{domain}</span>)}</motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.85 }} className="partner-story__action"><p>{partnershipStory.impact}</p><a href="/join">{activeTranslations.navigation.join}<ArrowRight className="h-4 w-4" /></a></motion.div>
        </div>
      </section>


      {/* 5. DOMAINS OF EXCELLENCE GRID */}
      <section id="domains" className="py-24 bg-slate-50/50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
              {activeTranslations.domains.title}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {activeTranslations.domains.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {activeTranslations.domains.subtitle}
            </p>
          </motion.div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
            
            {/* Art & Culture Card */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <h3 className="rounded-xl bg-pink-100 px-5 py-4 font-display text-lg font-extrabold text-pink-900">
                {activeTranslations.domains.artCulture.title}
              </h3>
              <p className="mt-2.5 text-xs text-slate-500 font-semibold tracking-wider uppercase font-mono">{activeTranslations.domains.badgeArt}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeTranslations.domains.artCulture.description}
              </p>
            </div>

            {/* Education Card */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <h3 className="rounded-xl bg-blue-100 px-5 py-4 font-display text-lg font-extrabold text-blue-900">
                {activeTranslations.domains.education.title}
              </h3>
              <p className="mt-2.5 text-xs text-slate-500 font-semibold tracking-wider uppercase font-mono">{activeTranslations.domains.badgeEducation}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeTranslations.domains.education.description}
              </p>
            </div>

            {/* Innovation Card */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <h3 className="rounded-xl bg-emerald-100 px-5 py-4 font-display text-lg font-extrabold text-emerald-900">
                {activeTranslations.domains.innovation.title}
              </h3>
              <p className="mt-2.5 text-xs text-slate-500 font-semibold tracking-wider uppercase font-mono">{activeTranslations.domains.badgeInnovation}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeTranslations.domains.innovation.description}
              </p>
            </div>

            {/* Sport Card */}
            <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <h3 className="rounded-xl bg-amber-100 px-5 py-4 font-display text-lg font-extrabold text-amber-900">
                {activeTranslations.domains.sport.title}
              </h3>
              <p className="mt-2.5 text-xs text-slate-500 font-semibold tracking-wider uppercase font-mono">{activeTranslations.domains.badgeSport}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeTranslations.domains.sport.description}
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* 6. ARTICLES SECTION */}
      <section id="articles" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
                {activeTranslations.articles.title}
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {activeTranslations.articles.title}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                {activeTranslations.articles.subtitle}
              </p>
            </div>
          </div>

          {/* Three-card rotating editorial stage */}
          <div
            className="relative mt-12"
            onMouseEnter={() => setArticlesPaused(true)}
            onMouseLeave={() => setArticlesPaused(false)}
            onFocusCapture={() => setArticlesPaused(true)}
            onBlurCapture={() => setArticlesPaused(false)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`article-page-${articlePage % articlePageCount}-${lang}`}
                className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  hidden: { transition: { staggerChildren: 0.09 } },
                  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
                  exit: { transition: { staggerChildren: 0.08 } }
                }}
              >
            {visibleArticles.map((art, index) => (
              <motion.article
                key={art.id}
                variants={{
                  hidden: { opacity: 0, y: 95, scale: 0.94, rotateX: -10, filter: "blur(10px)" },
                  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" },
                  exit: { opacity: 0, y: -115, scale: 0.93, rotateZ: index % 2 === 0 ? -2 : 2, filter: "blur(12px)" }
                }}
                transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="article-motion-card group relative flex min-h-[275px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-emerald-950/10"
              >
                <span aria-hidden="true" className="pointer-events-none absolute right-5 top-3 z-0 select-none font-display text-5xl font-extrabold text-slate-50 transition-colors group-hover:text-emerald-50/70">
                  {String(art.id).padStart(2, "0")}
                </span>
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase font-mono">
                    <span>{art.date}</span>
                    <span className="text-[#ce2029]">{art.author.split(' ').pop()}</span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {art.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-500 line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-5 border-t border-slate-50">
                  <button
                    onClick={() => setSelectedArticle(art)}
                    className="inline-flex items-center text-xs font-bold text-slate-900 group-hover:text-emerald-700 transition-all gap-1 hover:gap-2.5 focus:outline-none"
                  >
                    <span>{activeTranslations.articles.readMore}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform" />
                  </button>
                </div>
              </motion.article>
            ))}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-3">
              {Array.from({ length: articlePageCount }, (_, pageIndex) => (
                <button
                  key={pageIndex}
                  type="button"
                  onClick={() => setArticlePage(pageIndex)}
                  className="relative h-2.5 w-10 overflow-hidden rounded-full bg-slate-200"
                  aria-label={`Show article group ${pageIndex + 1}`}
                >
                  {articlePage % articlePageCount === pageIndex && (
                    <motion.span
                      layoutId="activeArticlePage"
                      className="absolute inset-0 bg-[#0d3a2a]"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              ))}
              <span className="ml-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                <span className={`h-1.5 w-1.5 rounded-full bg-[#e14b43] ${articlesPaused ? "" : "animate-pulse"}`} />
                {articlesPaused ? (lang === "fr" ? "En pause" : lang === "ru" ? "Пауза" : "Paused") : (lang === "fr" ? "Lecture auto" : lang === "ru" ? "Автопоказ" : "Auto rotation")}
              </span>
            </div>
          </div>

        </div>
      </section>


      {/* 7. LIVE ARTICLE DETAIL DIALOG POPUP OVERLAY */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            
            {/* Modal box container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100"
            >
              
              {/* Dismiss X action button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 focus:outline-none"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Styled article contents */}
              <div>
                
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 uppercase tracking-widest font-mono">
                  CPTB EDITORIAL
                </span>

                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-950 sm:text-3xl leading-tight">
                  {selectedArticle.title}
                </h2>

                {/* Meta properties */}
                <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-slate-100 py-3 text-xs font-semibold text-slate-400">
                  <div>
                    <span className="text-slate-500 mr-1 font-mono uppercase text-[10px]">
                      {activeTranslations.articles.modalDateLabel} :
                    </span>
                    <span className="text-slate-800">{selectedArticle.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 mr-1 font-mono uppercase text-[10px]">
                      {activeTranslations.articles.modalAuthorLabel} :
                    </span>
                    <span className="text-slate-800">{selectedArticle.author}</span>
                  </div>
                  <div className="rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-600 text-[10px]">
                    ★ 5 min read
                  </div>
                </div>

                {/* Substantive text body */}
                <div className="mt-6 max-h-[350px] overflow-y-auto pr-2 text-sm leading-relaxed text-slate-600 space-y-4 font-serif">
                  <p className="text-base text-slate-800 font-medium leading-relaxed italic border-l-4 border-emerald-500 pl-4 py-1">
                    "{selectedArticle.excerpt}"
                  </p>
                  <p className="whitespace-pre-line tracking-normal">
                    {selectedArticle.content}
                  </p>
                </div>

                {/* Bottom dismissal */}
                <div className="mt-8 flex items-center justify-end border-t border-slate-100 pt-5">
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="rounded-xl bg-slate-100 px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors"
                  >
                    {activeTranslations.articles.closeBtn}
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7.5 MEDIA LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {lightboxImage && (
          <div 
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-white p-2 sm:p-3 shadow-2xl border border-slate-800/20 cursor-default"
            >
              {/* Dismiss X action button */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-colors focus:outline-none"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Styled image display */}
              <div className="relative aspect-video sm:aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-950">
                <img 
                  src={lightboxImage.url} 
                  alt={lightboxImage.translations[lang].title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== lightboxImage.fallbackUrl) {
                      target.src = lightboxImage.fallbackUrl;
                    }
                  }}
                />
              </div>

              {/* Styled details content footer */}
              <div className="p-4 sm:p-5">
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-extrabold text-emerald-800 uppercase tracking-widest font-mono">
                  {lightboxImage.category === "festival" ? "Burundi Talent Festival" : lightboxImage.category === "dance" ? "Traditional Dance" : lightboxImage.category === "soccer" ? "Soccer Academy" : "Acrobatics Mastery"}
                </span>

                <h3 className="mt-2.5 font-display text-lg font-extrabold text-slate-950 leading-tight">
                  {lightboxImage.translations[lang].title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {getExpandedMediaDescription(lightboxImage)}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7.6 EVENT HIGHLIGHTS LIGHTBOX MODAL (OPTION 3) */}
      <AnimatePresence>
        {activeHighlightCategory && (() => {
          const activeHighlights = eventHighlightsData[activeHighlightCategory];
          if (!activeHighlights) return null;
          const imagesCount = activeHighlights.images.length;
          const hasVideo = "videoUrl" in activeHighlights && !!activeHighlights.videoUrl;

          return (
            <div 
              onClick={() => setActiveHighlightCategory(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md cursor-zoom-out"
              id="event-highlights-lightbox"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full rounded-2xl md:rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-100 cursor-default flex flex-col"
                id="event-highlights-content"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveHighlightCategory(null)}
                  className="absolute top-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 hover:bg-slate-900 text-white backdrop-blur-md shadow-md transition-all cursor-pointer"
                  aria-label="Close highlights overview"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Header Navigation Tab Selectors (renders only if category has video url) */}
                {hasVideo && (
                  <div className="flex border-b border-slate-150 bg-slate-100/60 p-1.5 gap-1">
                    <button
                      onClick={() => setMediaPopupTab("photos")}
                      className="relative flex-1 sm:flex-initial rounded-xl px-5 py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                    >
                      {mediaPopupTab === "photos" && (
                        <motion.span
                          layoutId="activeMediaPopupTab"
                          className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-150/50"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className={`relative z-10 flex items-center gap-1.5 ${mediaPopupTab === "photos" ? "text-emerald-800" : "text-slate-500 hover:text-slate-800"}`}>
                        <span>📸 Photos</span>
                        <span className="rounded-full bg-emerald-50 text-emerald-800 px-2 py-0.5 text-[9px] font-extrabold font-mono">
                          {imagesCount}
                        </span>
                      </span>
                    </button>
                    <button
                      onClick={() => setMediaPopupTab("video")}
                      className="relative flex-1 sm:flex-initial rounded-xl px-5 py-2.5 text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                    >
                      {mediaPopupTab === "video" && (
                        <motion.span
                          layoutId="activeMediaPopupTab"
                          className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-150/50"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className={`relative z-10 flex items-center gap-1.5 ${mediaPopupTab === "video" ? "text-emerald-800" : "text-slate-500 hover:text-slate-800"}`}>
                        <Video className="h-3.5 w-3.5 text-emerald-600" />
                        <span>🎥 Video Recap</span>
                      </span>
                    </button>
                  </div>
                )}

                {/* Dynamic Media Stage */}
                <div className="relative aspect-video sm:aspect-[16/9] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
                  {mediaPopupTab === "video" && hasVideo ? (
                    /* YouTube Embed Frame */
                    <iframe 
                      className="absolute inset-0 w-full h-full border-none"
                      src={`${activeHighlights.videoUrl}&autoplay=1`} 
                      title="Event highlights video recap"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin" 
                      allowFullScreen
                    />
                  ) : (
                    /* Images Slider */
                    <div className="relative w-full h-full flex items-center justify-center group/stage select-none">
                      {/* Active image */}
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeSlideIndex}
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.25 }}
                          src={activeHighlights.images[activeSlideIndex]}
                          alt={activeHighlights.title[lang]}
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </AnimatePresence>

                      {/* Directional navigation action buttons */}
                      {imagesCount > 1 && (
                        <>
                          {/* Prev Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSlideIndex((prevIndex) => (prevIndex - 1 + imagesCount) % imagesCount);
                            }}
                            className="absolute left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm shadow-md transition-all active:scale-95 cursor-pointer md:opacity-0 md:group-hover/stage:opacity-100"
                            aria-label="Previous photo"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>

                          {/* Next Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveSlideIndex((prevIndex) => (prevIndex + 1) % imagesCount);
                            }}
                            className="absolute right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm shadow-md transition-all active:scale-95 cursor-pointer md:opacity-0 md:group-hover/stage:opacity-100"
                            aria-label="Next photo"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}

                      {/* Dots Index indicator */}
                      {imagesCount > 1 && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                          {activeHighlights.images.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlideIndex(idx);
                              }}
                              className={`h-2 w-2 rounded-full transition-all duration-200 cursor-pointer ${
                                activeSlideIndex === idx ? "w-4 bg-white" : "bg-white/40"
                              }`}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Dynamic Highlights Translation Text Frame */}
                <div className="p-6 md:p-8 bg-white max-h-[40vh] overflow-y-auto">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-extrabold text-emerald-800 uppercase tracking-widest font-mono">
                      {lang === "fr" ? "Aperçu de l'événement" : lang === "ru" ? "Итоги программы" : "Event Coverage"}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">
                      • C.P.T.B. Burundi
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg sm:text-xl font-extrabold text-slate-950 leading-tight">
                    {activeHighlights.title[lang]}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500">
                    {activeHighlights.desc[lang]}
                  </p>

                  {/* Footer close option */}
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-slate-400">
                      {lang === "fr" ? `Image ${activeSlideIndex + 1} sur ${imagesCount}` : lang === "ru" ? `Изображение ${activeSlideIndex + 1} из ${imagesCount}` : `Slide ${activeSlideIndex + 1} of ${imagesCount}`}
                    </span>
                    <button
                      onClick={() => setActiveHighlightCategory(null)}
                      className="rounded-xl bg-slate-100 px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors shadow-sm cursor-pointer"
                    >
                      {activeTranslations.articles.closeBtn}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* 8. EVENTS TIMELINE / FILTERED SCHEDULE */}
      <section id="gallery" className="py-24 bg-slate-50/70 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="hidden"
          >
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
              {activeTranslations.events.title}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {activeTranslations.events.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {activeTranslations.events.subtitle}
            </p>
          </motion.div>

          {/* Categorized filter selection bar */}
          <div className="hidden">
            {eventTags.map(tg => {
              const isActive = eventFilter === tg.id;
              return (
                <button
                  key={tg.id}
                  onClick={() => setEventFilter(tg.id)}
                  className="relative rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer focus:outline-none"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeEventTagPill"
                      className="absolute inset-0 bg-slate-900 rounded-xl shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? "text-white" : "text-slate-600 hover:text-slate-900"}`}>
                    {tg.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Program listing grid with fluid layout transitions */}
          <motion.div 
            layout
            className="hidden"
          >
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((ev, index) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.94, rotate: index % 2 === 0 ? -1 : 1 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, y: -16 }}
                  whileHover={{ y: -8, rotate: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
                  key={ev.title}
                  className="event-card relative overflow-hidden rounded-2xl border border-slate-150/60 bg-white p-6 shadow-sm flex flex-col justify-between group hover:shadow-xl hover:shadow-emerald-950/10 hover:border-emerald-500/35"
                >
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 via-[#f2c96d] to-[#e14b43] transition-transform duration-500 group-hover:scale-x-100" />
                <div>
                  <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-extrabold text-emerald-800 uppercase tracking-widest font-mono">
                    {ev.tag}
                  </span>
                  <h4 className="mt-4 font-display font-bold leading-snug text-slate-950 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {ev.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 line-clamp-3">
                    {ev.description}
                  </p>
                </div>
                
                <div className="mt-5 space-y-4">
                  {/* Option 3: Media Pop-Ups (Lightboxes) Action Trigger */}
                  <button
                    onClick={() => {
                      setActiveHighlightCategory(ev.category as any);
                      setActiveSlideIndex(0);
                      setMediaPopupTab("photos");
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-50 hover:bg-emerald-800 border border-slate-100 hover:border-emerald-800 px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-white transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-sm"
                  >
                    <Video className="h-4 w-4 text-emerald-600 group-hover:text-emerald-300 group-hover:hover:text-white transition-colors shrink-0" />
                    <span className="tracking-wide">
                      {lang === "fr" ? "Voir les highlights" : lang === "ru" ? "Посмотреть итоги" : "View Highlights"}
                    </span>
                  </button>

                  <div className="flex items-center justify-between text-[10px] font-mono font-semibold text-slate-400 uppercase pt-4 border-t border-slate-50">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-emerald-600" />
                      <span>{activeTranslations.events.seasonLabel}</span>
                    </span>
                    <span className="text-emerald-700">{activeTranslations.events.freeAccessLabel}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

          {/* Media Highlights and Gallery Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029] flex items-center justify-center gap-1.5">
                <Video className="h-4 w-4 text-emerald-600" />
                {lang === "fr" ? "DÉCRACHÉ VISUEL" : lang === "ru" ? "ВИЗУАЛЬНЫЙ ОБЗОР" : "VISUAL SPOTLIGHT"}
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                {lang === "fr" ? "Histoires, Talents & Impact" : lang === "ru" ? "Истории, Таланты и Влияние" : "Stories, Talent & Impact"}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {lang === "fr" ? "Découvrez les personnes, les efforts et les progrès derrière chaque image. Cet espace rassemble nos récits de terrain, nos vidéos, nos disciplines et les étapes qui donnent vie à la mission du CPTB." : lang === "ru" ? "Познакомьтесь с людьми, усилиями и прогрессом, стоящими за каждым кадром. Здесь собраны полевые истории, видео, программы и важные этапы миссии CPTB." : "Meet the people, effort, and progress behind every image. This space brings together field stories, videos, programs, and milestones that make the CPTB mission visible."}
              </p>
            </motion.div>

            {/* Featured editorial story */}
            <motion.article
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-12 grid overflow-hidden rounded-[2rem] bg-[#0a2d21] shadow-2xl shadow-emerald-950/15 lg:grid-cols-12"
            >
              <button onClick={() => setLightboxImage(mediaItems[3])} className="group relative min-h-[320px] overflow-hidden text-left lg:col-span-7">
                <img src={mediaItems[3].url} alt={mediaItems[3].translations[lang].title} className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1800ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a2d21]/55" />
                <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">{lang === "fr" ? "Histoire à la une" : lang === "ru" ? "Главная история" : "Featured story"}</span>
              </button>
              <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:col-span-5">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#f2c96d]">CPTB Field Notes • 01</span>
                <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight sm:text-3xl">{mediaItems[3].translations[lang].title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-emerald-50/65">{getExpandedMediaDescription(mediaItems[3])}</p>
                <button onClick={() => setLightboxImage(mediaItems[3])} className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-bold text-white transition-colors hover:text-[#f2c96d]">
                  {lang === "fr" ? "Voir l'histoire en image" : lang === "ru" ? "Открыть историю" : "Open the visual story"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>

            {/* Layout Grid: Video Left & Gallery Right */}
            <div className="grid items-stretch gap-6 rounded-[2rem] bg-[#071f17] p-4 shadow-2xl shadow-emerald-950/15 sm:p-6 lg:grid-cols-12">
              <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between lg:col-span-12">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#f2c96d]">CPTB Media Center</span>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">{lang === "fr" ? "Explorer nos histoires de terrain" : lang === "ru" ? "Истории с наших площадок" : "Explore our stories from the field"}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["all", "festival", "dance", "soccer", "acrobatics"] as const).map((cat) => {
                    const label = {
                      fr: { all: "Tout", festival: "Talents & Art", dance: "Danse", soccer: "Football", acrobatics: "Acrobaties" },
                      en: { all: "All", festival: "Talent & Art", dance: "Dance", soccer: "Football", acrobatics: "Acrobatics" },
                      ru: { all: "Все", festival: "Таланты", dance: "Танец", soccer: "Футбол", acrobatics: "Акробатика" }
                    }[lang][cat];
                    return (
                      <button key={cat} onClick={() => setActiveMediaFilter(cat)} className={`relative overflow-hidden rounded-full px-3.5 py-2 text-[10px] font-bold transition-all ${activeMediaFilter === cat ? "text-[#082218]" : "border border-white/10 text-white/55 hover:bg-white/10 hover:text-white"}`}>
                        {activeMediaFilter === cat && <motion.span layoutId="mediaCenterFilter" className="absolute inset-0 bg-[#f2c96d]" />}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              
              {/* Left Column: Embedded YouTube Video (Spans 5 cols on lg) */}
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="h-full lg:col-span-5"
              >
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-white transition-all duration-500 hover:border-white/20">
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md border border-slate-200 bg-slate-900 flex items-center justify-center">
                    <iframe 
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/f9ezMEAGEuA?si=i6NHN406st2D4ArP" 
                      title="YouTube video player" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      referrerPolicy="strict-origin-when-cross-origin" 
                      allowFullScreen
                    />
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
                      <Play className="h-4 w-4 fill-emerald-800" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-white font-display">
                        {lang === "fr" ? "Burundi Talent Festival 2025" : lang === "ru" ? "Фестиваль Талантов Бурунди 2025" : "Burundi Talent Festival 2025"}
                      </h5>
                      <p className="mt-1 text-[11px] leading-relaxed text-white/50">
                        {lang === "fr" ? "Présentation des performances artistiques, acrobatiques et de la remise des prix sous le haut parrainage de Miss Burundi 2025." : lang === "ru" ? "Репортаж о музыкальных и акробатических выступлениях, а также вручении премий под спонсорством Мисс Бурунди 2025." : "Celebrating performance excellence, musical acts, and awarding ceremonies under the sponsorship of Miss Burundi 2025."}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: animated editorial masonry gallery */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 min-w-0"
              >
                <div className="hidden">
                  {(["all", "festival", "dance", "soccer", "acrobatics"] as const).map((cat) => {
                    const label = {
                      fr: { all: "Tout", festival: "Talents & Art", dance: "Danse", soccer: "Football Club", acrobatics: "Acrobaties" },
                      en: { all: "All Media", festival: "Talents & Art", dance: "Dance", soccer: "Soccer Club", acrobatics: "Acrobatics" },
                      ru: { all: "Все медиа", festival: "Таланты и искусство", dance: "Танец", soccer: "Футбол", acrobatics: "Акробатика" }
                    }[lang][cat];

                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveMediaFilter(cat)}
                        className={`relative overflow-hidden rounded-full px-4 py-2 text-[11px] font-bold transition-all ${
                          activeMediaFilter === cat
                            ? "text-white shadow-md shadow-emerald-900/15"
                            : "border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-800 hover:shadow-sm"
                        }`}
                      >
                        {activeMediaFilter === cat && (
                          <motion.span layoutId="mosaicGalleryFilter" className="absolute inset-0 bg-[#0d3a2a]" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  layout
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setGalleryPaused(true);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") setGalleryPaused(false);
                  }}
                  className="gallery-mosaic gallery-wall grid auto-rows-[130px] grid-cols-2 gap-[3px] overflow-hidden bg-[#071b14] p-[3px] sm:auto-rows-[155px] sm:grid-cols-4"
                >
                  <AnimatePresence mode="popLayout">
                    {animatedGalleryItems.map((item, index) => {
                      const tileShape = index % 6;
                      const spanClass = tileShape === 0
                        ? "col-span-2 row-span-2"
                        : tileShape === 1 || tileShape === 4 || tileShape === 5
                          ? "col-span-2 row-span-1"
                          : "col-span-1 row-span-1";

                      return (
                        <motion.button
                          layout
                          key={item.id}
                          initial={{ opacity: 0, y: 28, filter: "blur(18px)", clipPath: "inset(48% 0 48% 0)" }}
                          animate={{ opacity: 1, y: 0, filter: "blur(0px) saturate(1)", clipPath: "inset(0% 0% 0% 0%)" }}
                          exit={{ opacity: 0, y: -28, filter: "blur(20px) saturate(0)", clipPath: "inset(0 50% 0 50%)" }}
                          whileHover={{ y: -3, zIndex: 10 }}
                          whileTap={{ opacity: 0.92 }}
                          transition={{ duration: 1.2, delay: index * 0.055, ease: [0.16, 1, 0.3, 1], layout: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } }}
                          onClick={() => setLightboxImage(item)}
                          className={`gallery-tile group relative overflow-hidden bg-[#0a281d] text-left ${spanClass}`}
                        >
                          <img
                            src={item.url}
                            alt={item.translations[lang].title}
                            referrerPolicy="no-referrer"
                            className="gallery-tile-image h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            onError={(e) => {
                              const target = e.currentTarget;
                              if (target.src !== item.fallbackUrl) target.src = item.fallbackUrl;
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#03110c]/95 via-[#03110c]/5 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
                          <div className="absolute left-3 top-3 flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.18em] text-white/70">
                            <span className="h-px w-5 bg-[#f2c96d]" /> {String(item.id).padStart(2, "0")}
                          </div>
                          <div className="gallery-expand absolute right-3 top-3 flex h-8 w-8 translate-y-1 items-center justify-center rounded-full bg-white text-[#0a281d] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <Maximize2 className="h-3.5 w-3.5" />
                          </div>
                          <div className="gallery-tile-caption absolute inset-x-0 bottom-0 translate-y-2 p-4 transition-transform duration-500 group-hover:translate-y-0">
                            <span className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#f2c96d]">
                              {item.category === "festival" ? "Burundi Talent" : item.category === "dance" ? "Traditional Dance" : item.category === "soccer" ? "Soccer Academy" : "Acrobatics"}
                            </span>
                            <h4 className={`${tileShape === 0 ? "text-base sm:text-xl" : "text-xs"} mt-1 line-clamp-2 font-display font-bold leading-tight text-white`}>
                              {item.translations[lang].title}
                            </h4>
                            {tileShape === 0 && (
                              <p className="mt-2 hidden max-w-md text-[11px] leading-relaxed text-white/65 sm:line-clamp-2">
                                {getExpandedMediaDescription(item)}
                              </p>
                            )}
                          </div>
                          <span className="gallery-tile-glow pointer-events-none absolute inset-0" />
                        </motion.button>
                      );
                    })}
                  </AnimatePresence>
                  <div className="pointer-events-none absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.16em] text-white/60 backdrop-blur-md">
                    <span className={`h-1.5 w-1.5 rounded-full bg-[#f2c96d] ${galleryPaused ? "" : "animate-pulse"}`} />
                    {galleryPaused ? (lang === "fr" ? "En pause" : lang === "ru" ? "Пауза" : "Paused") : (lang === "fr" ? "Galerie vivante" : lang === "ru" ? "Живая галерея" : "Living gallery")}
                  </div>
                </motion.div>

                <div className="mt-4 border-t border-white/10 pt-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
                      {lang === "fr" ? "Toutes les photos du client" : lang === "ru" ? "Все фотографии клиента" : "Complete client archive"}
                    </span>
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-[9px] font-bold text-[#f2c96d]">{filteredMediaItems.length} {lang === "fr" ? "photos" : lang === "ru" ? "фото" : "photos"}</span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
                    {filteredMediaItems.map((item) => (
                      <button
                        key={`archive-${item.id}`}
                        onClick={() => setLightboxImage(item)}
                        className="group relative h-20 w-20 flex-none overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all hover:-translate-y-1 hover:border-[#f2c96d]/70"
                        title={item.translations[lang].title}
                      >
                        <img src={item.url} alt={item.translations[lang].title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Legacy carousel retained off-screen while the masonry gallery replaces its UI */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="hidden"
              >
                
                {/* Media Filters */}
                <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-4">
                  {(["all", "festival", "dance", "soccer", "acrobatics"] as const).map((cat) => {
                    const label = {
                      fr: { all: "Tout", festival: "Talents & Art", dance: "Danse", soccer: "Football Club", acrobatics: "Acrobaties" },
                      en: { all: "All Media", festival: "Talents & Art", dance: "Dance", soccer: "Soccer Club", acrobatics: "Acrobatics" },
                      ru: { all: "Все медиа", festival: "Таланты и искусство", dance: "Танец", soccer: "Футбол", acrobatics: "Акробатика" }
                    }[lang][cat];

                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          setGalleryDirection(1);
                          setActiveMediaFilter(cat);
                          setGallerySlideIndex(0);
                        }}
                        className={`relative overflow-hidden rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all ${
                          activeMediaFilter === cat
                            ? "text-white shadow-sm"
                            : "border border-white/10 bg-white/5 text-emerald-50/65 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {activeMediaFilter === cat && <motion.span layoutId="activeGalleryFilter" className="absolute inset-0 bg-emerald-800" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                        <span className="relative z-10">{label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Main Interactive Slider Card / Cover */}
                {filteredMediaItems.length > 0 && (() => {
                  const totalSlides = filteredMediaItems.length;
                  const activeSlideIdx = Math.max(0, Math.min(gallerySlideIndex, totalSlides - 1));
                  const activeSlideItem = filteredMediaItems[activeSlideIdx];

                  return (
                    <div className="space-y-4">
                      {/* Active Showcase Frame */}
                      <div className="gallery-stage relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950 shadow-2xl group/slider sm:aspect-[16/10]">
                        
                        {/* Slide transition overlay container for visual elegance */}
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeSlideItem.id}-${activeMediaFilter}`}
                            initial={{ opacity: 0, x: galleryDirection * 90, scale: 1.12, rotate: galleryDirection * 1.5, filter: "blur(12px)" }}
                            animate={{ opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, x: galleryDirection * -90, scale: 0.96, rotate: galleryDirection * -1.5, filter: "blur(10px)" }}
                            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                            className="absolute inset-0 w-full h-full cursor-zoom-in"
                            onClick={() => setLightboxImage(activeSlideItem)}
                          >
                            <img 
                              src={activeSlideItem.url} 
                              alt={activeSlideItem.translations[lang].title}
                              referrerPolicy="no-referrer"
                              className="gallery-active-image w-full h-full object-cover select-none transition-transform duration-[1800ms] ease-out group-hover/slider:scale-110"
                              onError={(e) => {
                                const target = e.currentTarget;
                                if (target.src !== activeSlideItem.fallbackUrl) {
                                  target.src = activeSlideItem.fallbackUrl;
                                }
                              }}
                            />
                            {/* Realistic slight overlay shade */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#03110c]/80 via-transparent to-slate-950/20 transition-all duration-500 group-hover/slider:from-[#03110c]/65" />
                            <div className="gallery-shine absolute inset-0 opacity-0 group-hover/slider:opacity-100" />
                          </motion.div>
                        </AnimatePresence>

                        {/* Top Overlays: Slide counter & Autoplay control */}
                        <div className="absolute top-4 left-4 z-10 bg-slate-950/50 backdrop-blur-md text-white text-[10px] font-bold font-mono px-3 py-1 rounded-full uppercase tracking-wider select-none border border-white/10">
                          {activeSlideIdx + 1} / {totalSlides}
                        </div>

                        <button 
                          onClick={(e) => { e.stopPropagation(); setAutoplayActive(!autoplayActive); }}
                          className={`absolute top-4 right-4 z-10 backdrop-blur-md text-[9px] font-bold font-mono px-3 py-2 rounded-full transition-all flex items-center gap-1.5 cursor-pointer border hover:scale-105 ${
                            autoplayActive 
                              ? "bg-emerald-600/80 hover:bg-emerald-700/80 text-white border-emerald-500/20" 
                              : "bg-slate-950/50 text-slate-200 hover:bg-slate-950/70 border-white/10"
                          }`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${autoplayActive ? 'bg-white animate-pulse' : 'bg-slate-400'}`} />
                          <span>{autoplayActive ? "AUTOPLAY ON" : "AUTOPLAY OFF"}</span>
                        </button>

                        {/* Slide Arrow Navigation Overlay Triggers */}
                        {totalSlides > 1 && (
                          <>
                            <button 
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                setGalleryDirection(-1);
                                setGallerySlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides); 
                              }} 
                              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white opacity-100 shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-[#0a281d] active:scale-95 cursor-pointer sm:-translate-x-1 sm:opacity-0 sm:group-hover/slider:translate-x-0 sm:group-hover/slider:opacity-100"
                              aria-label="Previous slide"
                            >
                              <ChevronLeft className="h-5 w-5" />
                            </button>
                            
                            <button 
                              onClick={(e) => { 
                                e.stopPropagation(); 
                                setGalleryDirection(1);
                                setGallerySlideIndex((prev) => (prev + 1) % totalSlides); 
                              }} 
                              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white opacity-100 shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-[#0a281d] active:scale-95 cursor-pointer sm:translate-x-1 sm:opacity-0 sm:group-hover/slider:translate-x-0 sm:group-hover/slider:opacity-100"
                              aria-label="Next slide"
                            >
                              <ChevronRight className="h-5 w-5" />
                            </button>
                          </>
                        )}

                        {autoplayActive && (
                          <motion.div
                            key={`progress-${activeSlideItem.id}-${activeMediaFilter}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 4.5, ease: "linear" }}
                            className="absolute inset-x-0 bottom-0 z-20 h-1 origin-left bg-gradient-to-r from-[#f2c96d] via-emerald-400 to-[#e14b43]"
                          />
                        )}
                      </div>

                      {/* Photo Description Caption Panel */}
                      <motion.div
                        key={`caption-${activeSlideItem.id}-${activeMediaFilter}`}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.38, delay: 0.08 }}
                        onClick={() => setLightboxImage(activeSlideItem)} 
                        className="group/caption cursor-zoom-in rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-white transition-all duration-300 hover:border-emerald-400/30 hover:bg-white/[0.1] sm:p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-block rounded-full bg-emerald-400/10 px-2.5 py-1 text-[8.5px] font-extrabold text-emerald-300 uppercase tracking-widest font-mono">
                            {activeSlideItem.category === "festival" ? "Burundi Talent" : activeSlideItem.category === "dance" ? "Traditional Dance" : activeSlideItem.category === "soccer" ? "Soccer Academy" : "Acrobatics Mastery"}
                          </span>
                          <span className="text-[10px] text-white/40 font-mono font-bold flex items-center gap-1 group-hover/caption:text-[#f2c96d] transition-colors">
                            <Maximize2 className="h-3 w-3" />
                            <span>ZOOM</span>
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-display text-base sm:text-lg font-extrabold text-white leading-tight group-hover/caption:text-emerald-200 transition-colors">
                          {activeSlideItem.translations[lang].title}
                        </h4>
                        <p className="mt-1.5 text-xs text-emerald-50/60 leading-relaxed font-sans">
                          {getExpandedMediaDescription(activeSlideItem)}
                        </p>
                      </motion.div>

                      {/* Interactive Horizontal Miniature Previews Strip (Thumbnail Bank) */}
                      {totalSlides > 1 && (
                        <div className="pt-2 w-full max-w-full overflow-hidden">
                          <p className="text-[9px] font-bold text-emerald-100/35 uppercase tracking-[0.16em] font-mono mb-3 px-1">
                            {lang === "fr" ? "PLANCHE DE CONTACT (SÉLECTEUR RAPIDE)" : lang === "ru" ? "ПАНЕЛЬ БЫСТРОГО ВЫБОРА" : "QUICK SLIDE INDEX SELECTOR"}
                          </p>
                          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                            {filteredMediaItems.map((item, idx) => (
                              <motion.button
                                key={item.id}
                                onClick={() => {
                                  setGalleryDirection(idx >= activeSlideIdx ? 1 : -1);
                                  setGallerySlideIndex(idx);
                                }}
                                whileHover={{ y: -4, scale: 1.07 }}
                                whileTap={{ scale: 0.94 }}
                                className={`relative flex-shrink-0 aspect-[4/3] w-20 sm:w-24 rounded-xl overflow-hidden border cursor-pointer transition-all duration-300 ${
                                  activeSlideIdx === idx 
                                    ? "border-[#f2c96d] ring-2 ring-[#f2c96d]/20 shadow-lg shadow-black/20" 
                                    : "border-white/10 opacity-55 hover:border-white/30 hover:opacity-100"
                                }`}
                              >
                                <img 
                                  src={item.url} 
                                  alt={item.translations[lang].title}
                                  referrerPolicy="no-referrer"
                                  className="h-full w-full object-cover"
                                  onError={(e) => {
                                    const target = e.currentTarget;
                                    if (target.src !== item.fallbackUrl) {
                                      target.src = item.fallbackUrl;
                                    }
                                  }}
                                />
                                {activeSlideIdx !== idx && (
                                  <div className="absolute inset-0 bg-slate-950/20 hover:bg-transparent transition-colors duration-200" />
                                )}
                                {activeSlideIdx === idx && <motion.span layoutId="activeThumbGlow" className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-white/70" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

              </motion.div>
            </div>
          </div>

        </div>
      </section>


      {/* 9. IMPACT JOURNEY */}
      <section id="dashboard" className="impact-journey relative overflow-hidden bg-[#f4f1e9] py-24">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-emerald-200/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <motion.div initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="relative max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
              {activeTranslations.dashboard.title}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {activeTranslations.dashboard.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {activeTranslations.dashboard.subtitle}
            </p>
          </motion.div>

          {/* Switch tabs to interact with KPIs vs dynamic chart projections */}
          <motion.div initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.12 }} className="relative mt-10 flex justify-start">
            <div className="inline-flex rounded-full border border-slate-200 bg-white/70 p-1.5 shadow-sm backdrop-blur-sm">
              <button
                onClick={() => setActiveTab("stats")}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  activeTab === "stats"
                    ? "bg-[#0d3a2a] text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {activeTranslations.dashboard.statsTab}
              </button>
              <button
                onClick={() => setActiveTab("projection")}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                  activeTab === "projection"
                    ? "bg-[#0d3a2a] text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {activeTranslations.dashboard.chartTab}
              </button>
            </div>
          </motion.div>

          {/* Interactive tabs contents */}
          <div className="mt-10">
            <AnimatePresence mode="wait">
              
              {activeTab === "stats" ? (
                <motion.div
                  key="stats"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid gap-6 lg:grid-cols-3"
                >
                  {statsCards.filter((card) => ["youth", "success", "programs"].includes(card.id)).map((card, idx) => {
                    const IconComponent = card.icon;
                    return (
                      <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 46, scale: 0.92, rotateX: 12 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{
                          type: "spring",
                          stiffness: 95,
                          damping: 15,
                          delay: idx * 0.14
                        }}
                        className="impact-score-card rounded-[1.75rem] border border-white bg-white/80 p-7 shadow-sm backdrop-blur-sm transition-all flex flex-col items-start gap-5 group hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.bg} ${card.text} transition-all duration-300 group-hover:scale-110`}>
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="block font-display text-4xl font-extrabold text-slate-900 tracking-tight"><AnimatedNumber value={Number(card.value)} /></span>
                          <span className="block text-xs font-semibold text-slate-600 mt-0.5">{card.label}</span>
                          <span className="block text-[11px] text-slate-400 leading-tight mt-0.5">{card.desc}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                  <p className="text-[10px] leading-relaxed text-slate-400 lg:col-span-3">
                    {lang === "fr" ? "Indicateurs de suivi du CPTB. Les résultats doivent être actualisés à partir des registres de programme et des rapports de participation." : lang === "ru" ? "Показатели мониторинга CPTB. Данные следует обновлять на основе программных реестров и отчётов об участии." : "CPTB monitoring indicators. Results should be updated from program registers and participation reports."}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="projection"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="rounded-[2rem] border border-white bg-white/80 p-6 sm:p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm"
                >
                  <div className="max-w-xl">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {activeTranslations.dashboard.growthProjection}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {lang === "fr" ? "Objectifs stratégiques à long terme — ces chiffres sont des cibles, pas des résultats déjà atteints." : lang === "ru" ? "Долгосрочные стратегические цели — это целевые показатели, а не уже достигнутые результаты." : "Long-term strategic goals — these figures are targets, not results already achieved."}
                    </p>
                  </div>

                  {/* Progressive bar chart with responsive sliding width transition */}
                  <div className="mt-10 space-y-5">
                    {growthProjections.map((item, index) => {
                      const percentage = (item.projection / maxProjectionValue) * 100;
                      return (
                        <div key={index} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-800 font-bold">{item.year} - {item.label}</span>
                            <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] text-amber-700">{lang === "fr" ? "CIBLE" : lang === "ru" ? "ЦЕЛЬ" : "TARGET"} • {item.projection.toLocaleString()}</span>
                          </div>
                          
                          {/* Progress container */}
                          <div className="relative h-3 w-full rounded-full bg-slate-100 overflow-hidden flex items-center border border-slate-200/40">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }} // smooth easeOutQuart
                              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-emerald-500 to-[#0d3a2a] rounded-full origin-left"
                            />
                            
                            {/* Visual highlight indicator with fading entry */}
                            <motion.span 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.4, delay: index * 0.1 + 0.6 }}
                              className="sr-only"
                            >
                              {percentage.toFixed(1)}%
                            </motion.span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Social Impact statement block */}
          <motion.div initial={{ opacity: 0, y: 32, scale: .98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: .45 }} transition={{ duration: .75, ease: [0.16, 1, 0.3, 1] }} className="impact-statement mt-12 rounded-[2rem] bg-gradient-to-tr from-slate-950 via-slate-900 to-emerald-950 p-8 text-white shadow-xl">
            <h3 className="font-display text-xl font-bold tracking-tight text-white border-l-4 border-emerald-500 pl-4">
              {activeTranslations.dashboard.impactTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-350 max-w-4xl text-slate-200">
              {activeTranslations.dashboard.impactDescription}
            </p>
          </motion.div>

        </div>
      </section>


      {/* 10. JOIN CPTB */}
      <section id="join" className="relative min-h-[calc(100vh-81px)] overflow-hidden bg-[#092f22] py-16 text-white sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 hero-grid opacity-30" />
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f2c96d]">
              <UserRoundPlus className="h-4 w-4" />
              {joinCopy.eyebrow}
            </div>
            <h2 className="mt-7 max-w-lg font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
              {joinCopy.title}
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-emerald-50/70 sm:text-base">
              {joinCopy.description}
            </p>

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/15 text-emerald-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">{joinCopy.privacy}</h3>
                  <p className="mt-2 text-xs leading-6 text-emerald-50/60">{joinCopy.privacyText}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[2rem] border border-white/60 bg-[#fffdf8] p-6 text-slate-900 shadow-2xl shadow-black/20 sm:p-9 lg:col-span-7"
          >
            <form onSubmit={onJoinSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="join-name" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.fullName} *</label>
                  <input id="join-name" required minLength={2} maxLength={120} autoComplete="name" value={joinInputs.fullName} onChange={(e) => setJoinInputs({ ...joinInputs, fullName: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10" />
                </div>
                <div>
                  <label htmlFor="join-phone" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.phone} *</label>
                  <input id="join-phone" required minLength={7} maxLength={30} type="tel" autoComplete="tel" value={joinInputs.phone} onChange={(e) => setJoinInputs({ ...joinInputs, phone: e.target.value })} placeholder="+257 ..." className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10" />
                </div>
                <div>
                  <label htmlFor="join-email" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.email} *</label>
                  <input id="join-email" required maxLength={254} type="email" autoComplete="email" value={joinInputs.email} onChange={(e) => setJoinInputs({ ...joinInputs, email: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10" />
                </div>
                <div>
                  <label htmlFor="join-location" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.location} *</label>
                  <input id="join-location" required minLength={2} maxLength={120} autoComplete="address-level2" value={joinInputs.location} onChange={(e) => setJoinInputs({ ...joinInputs, location: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10" />
                </div>
                <AnimatePresence mode="wait">
                  {(joinInputs.applicationType === "young_talent" || joinInputs.applicationType === "child") && (
                    <motion.div key="talent-fields" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="contents">
                      <div>
                        <label htmlFor="join-dob" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.dateOfBirth} *</label>
                        <input id="join-dob" required type="date" value={joinInputs.dateOfBirth} onChange={(e) => setJoinInputs({ ...joinInputs, dateOfBirth: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                      </div>
                      <div>
                        <label htmlFor="join-level" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.experienceLevel} <span className="font-medium text-slate-400">({joinCopy.optional})</span></label>
                        <input id="join-level" maxLength={120} value={joinInputs.experienceLevel} onChange={(e) => setJoinInputs({ ...joinInputs, experienceLevel: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                      </div>
                      {joinInputs.applicationType === "child" && (
                        <>
                          <div>
                            <label htmlFor="join-guardian" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.guardianName} *</label>
                            <input id="join-guardian" required maxLength={120} value={joinInputs.guardianName} onChange={(e) => setJoinInputs({ ...joinInputs, guardianName: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                          </div>
                          <div>
                            <label htmlFor="join-guardian-phone" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.guardianPhone} *</label>
                            <input id="join-guardian-phone" required type="tel" maxLength={30} value={joinInputs.guardianPhone} onChange={(e) => setJoinInputs({ ...joinInputs, guardianPhone: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                          </div>
                        </>
                      )}
                      <div className="sm:col-span-2">
                        <label htmlFor="join-availability" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.availability} *</label>
                        <select id="join-availability" required value={joinInputs.availability} onChange={(e) => setJoinInputs({ ...joinInputs, availability: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.availabilityOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {(joinInputs.applicationType === "coach" || joinInputs.applicationType === "volunteer") && (
                    <motion.div key="contributor-fields" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="contents">
                      <div className="sm:col-span-2">
                        <label htmlFor="join-skills" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.professionSkills} *</label>
                        <input id="join-skills" required maxLength={200} value={joinInputs.professionSkills} onChange={(e) => setJoinInputs({ ...joinInputs, professionSkills: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                      </div>
                      <div>
                        <label htmlFor="join-relevant-experience" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.relevantExperience} <span className="font-medium text-slate-400">({joinCopy.optional})</span></label>
                        <input id="join-relevant-experience" maxLength={200} value={joinInputs.relevantExperience} onChange={(e) => setJoinInputs({ ...joinInputs, relevantExperience: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                      </div>
                      <div>
                        <label htmlFor="join-contributor-availability" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.availability} *</label>
                        <select id="join-contributor-availability" required value={joinInputs.availability} onChange={(e) => setJoinInputs({ ...joinInputs, availability: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.availabilityOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                    </motion.div>
                  )}

                  {joinInputs.applicationType === "partner_sponsor" && (
                    <motion.div key="partner-fields" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="contents">
                      <div>
                        <label htmlFor="join-partner-type" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.partnerType} *</label>
                        <select id="join-partner-type" required value={joinInputs.partnerType} onChange={(e) => setJoinInputs({ ...joinInputs, partnerType: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.partnerTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="join-organization" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.organization} <span className="font-medium text-slate-400">({joinCopy.optional})</span></label>
                        <input id="join-organization" maxLength={160} value={joinInputs.organization} onChange={(e) => setJoinInputs({ ...joinInputs, organization: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600" />
                      </div>
                      <div>
                        <label htmlFor="join-support" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.supportType} *</label>
                        <select id="join-support" required value={joinInputs.supportType} onChange={(e) => setJoinInputs({ ...joinInputs, supportType: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.supportOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="join-contribution" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.contributionRange} <span className="font-medium text-slate-400">({joinCopy.optional})</span></label>
                        <select id="join-contribution" value={joinInputs.contributionRange} onChange={(e) => setJoinInputs({ ...joinInputs, contributionRange: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.contributionOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="join-timeline" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.timeline} *</label>
                        <select id="join-timeline" required value={joinInputs.partnershipTimeline} onChange={(e) => setJoinInputs({ ...joinInputs, partnershipTimeline: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.timelineOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="join-preferred-contact" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.preferredContact} *</label>
                        <select id="join-preferred-contact" required value={joinInputs.preferredContact} onChange={(e) => setJoinInputs({ ...joinInputs, preferredContact: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                          <option value="">{joinCopy.select}</option>
                          {Object.entries(joinCopy.contactOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                        </select>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <label htmlFor="join-interest" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.interest} *</label>
                <select id="join-interest" required value={joinInputs.interestArea} onChange={(e) => setJoinInputs({ ...joinInputs, interestArea: e.target.value })} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600">
                  <option value="">{joinCopy.select}</option>
                  {Object.entries(joinCopy.interests).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="join-motivation" className="mb-2 block text-[10px] font-extrabold uppercase tracking-widest text-slate-500">{joinCopy.motivation} *</label>
                <textarea id="join-motivation" required minLength={20} maxLength={1500} rows={5} value={joinInputs.motivation} onChange={(e) => setJoinInputs({ ...joinInputs, motivation: e.target.value })} className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10" />
                <div className="mt-1 text-right text-[10px] font-medium text-slate-400">{joinInputs.motivation.length}/1500</div>
              </div>

              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="join-website">Website</label>
                <input id="join-website" tabIndex={-1} autoComplete="off" value={joinInputs.website} onChange={(e) => setJoinInputs({ ...joinInputs, website: e.target.value })} />
              </div>

              <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">
                <input required type="checkbox" checked={joinInputs.consent} onChange={(e) => setJoinInputs({ ...joinInputs, consent: e.target.checked })} className="mt-0.5 h-4 w-4 accent-emerald-700" />
                <span>{joinCopy.consent} *</span>
              </label>

              {joinStatus !== "idle" && joinStatus !== "submitting" && (
                <div role="status" className={`rounded-2xl border p-4 text-xs font-semibold leading-5 ${joinStatus === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : joinStatus === "not-configured" ? "border-amber-200 bg-amber-50 text-amber-800" : "border-rose-200 bg-rose-50 text-rose-800"}`}>
                  {joinStatus === "success" ? joinCopy.success : joinStatus === "not-configured" ? joinCopy.config : joinCopy.error}
                </div>
              )}

              <button type="submit" disabled={joinStatus === "submitting"} className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#e14b43] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg shadow-rose-900/15 transition hover:-translate-y-0.5 hover:bg-[#c93e37] disabled:cursor-wait disabled:opacity-70">
                {joinStatus === "submitting" ? joinCopy.sending : joinCopy.submit}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>


      {/* 11. CONTACT FORM & BANK DETAILS */}
      <section id="contact" className="py-24 bg-slate-50/50 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#ce2029]">
              {activeTranslations.contact.title}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {activeTranslations.contact.heading}
            </h2>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            
            {/* Left Column: Form submissions */}
            <div className="hidden" aria-hidden="true">
              <h3 className="font-display text-lg font-bold text-slate-950">
                {activeTranslations.contact.heading}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {activeTranslations.contact.description}
              </p>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                
                {/* Form status triggers */}
                {formStatus === "success" && (
                  <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-100 flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs font-medium text-emerald-800">
                      {activeTranslations.contact.form.success}
                    </p>
                  </div>
                )}

                {formStatus === "error" && (
                  <div className="rounded-xl bg-rose-50 p-4 border border-rose-100">
                    <p className="text-xs font-medium text-rose-800">
                      {activeTranslations.contact.form.error}
                    </p>
                  </div>
                )}

                {/* Sender Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {activeTranslations.contact.form.name} <span className="text-[#ce2029]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formInputs.name}
                    onChange={(e) => setFormInputs({ ...formInputs, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    placeholder="Jean-Pierre N."
                  />
                </div>

                {/* Sender Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {activeTranslations.contact.form.email} <span className="text-[#ce2029]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formInputs.email}
                    onChange={(e) => setFormInputs({ ...formInputs, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    placeholder="email@example.bi"
                  />
                </div>

                {/* Substantive subject category dropdown */}
                <div>
                  <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {activeTranslations.contact.form.subject} <span className="text-[#ce2029]">*</span>
                  </label>
                  <select
                    id="subject"
                    required
                    value={formInputs.subject}
                    onChange={(e) => setFormInputs({ ...formInputs, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm bg-white outline-none transition-all focus:border-slate-900"
                  >
                    <option value="">{activeTranslations.contact.subjects.placeholder}</option>
                    <option value="General">{activeTranslations.contact.subjects.general}</option>
                    <option value="Arts">{activeTranslations.contact.subjects.artCulture}</option>
                    <option value="Education">{activeTranslations.contact.subjects.education}</option>
                    <option value="Tech">{activeTranslations.contact.subjects.innovation}</option>
                    <option value="Sports">{activeTranslations.contact.subjects.sport}</option>
                    <option value="Join">{activeTranslations.contact.subjects.joinUs}</option>
                    <option value="Invest">{activeTranslations.contact.subjects.investInUs}</option>
                  </select>
                </div>

                {/* Message Content */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {activeTranslations.contact.form.message} <span className="text-[#ce2029]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formInputs.message}
                    onChange={(e) => setFormInputs({ ...formInputs, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                    placeholder="Ecrivez votre texte..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-slate-900 py-3 text-xs font-extrabold text-white uppercase tracking-widest shadow-lg shadow-slate-900/15 transition-all hover:bg-emerald-650"
                >
                  {activeTranslations.contact.form.send}
                </button>

              </form>
            </div>

            {/* Right Column: Contact details and support banking copy coordinates */}
            <div className="mx-auto grid w-full max-w-3xl gap-8 lg:col-span-12 lg:items-start">
              
              {/* Phone & Mail cards */}
              <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="border-b border-slate-100 pb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-700">
                    {lang === "fr" ? "Contact direct" : lang === "ru" ? "Прямой контакт" : "Direct contact"}
                  </span>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {lang === "fr" ? "Pour une question générale, contactez directement notre équipe." : lang === "ru" ? "По общим вопросам свяжитесь напрямую с нашей командой." : "For general enquiries, contact our team directly."}
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                      {activeTranslations.contact.info.phone}
                    </span>
                    <a href="tel:+25766622622" className="block text-base font-bold text-slate-900 hover:text-emerald-700 transition-colors">
                      +257 66 622 622
                    </a>
                    <a href="https://wa.me/79013456101" target="_blank" rel="noreferrer" className="mt-0.5 block text-sm font-semibold text-slate-600 hover:text-emerald-700 transition-colors">
                      WhatsApp: +7 901 345 61 01
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-2 border-t border-slate-50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400 font-mono tracking-wider">
                      {activeTranslations.contact.info.email}
                    </span>
                    <a href="mailto:cptb@gmail.com" className="block text-base font-bold text-slate-900 hover:text-[#ce2029] transition-colors">
                      cptb@gmail.com
                    </a>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
                  <strong className="block text-slate-800">NIMUBONA Emmanuel — Coordinateur</strong>
                  Excellence House, 3e étage, bureau 3.03, Bujumbura, Burundi
                  <span className="mt-1 block font-mono text-[10px]">NIF 4002959502 · RC 0065476/25</span>
                </div>

              </div>

              {/* Banking details are withheld until confirmed in the official CPTB source. */}
              <div className="hidden">
                
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-800 text-white">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-emerald-700">
                    {lang === "fr" ? "Soutien financier" : lang === "ru" ? "Финансовая поддержка" : "Financial support"}
                  </span>
                  <h3 className="mt-1 font-display font-bold text-base text-slate-950">
                    {activeTranslations.contact.banking.title}
                  </h3>
                  <p className="mt-1 text-slate-400 leading-relaxed text-[11px]">
                    {activeTranslations.contact.banking.subtitle}
                  </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl border border-emerald-100 bg-white p-4">
                  
                  {/* Account Name */}
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {activeTranslations.contact.banking.accountName}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="font-display font-bold text-slate-900">CPTB</span>
                      <button
                        onClick={() => handleCopyText("CPTB", "accountName")}
                        className="text-slate-400 hover:text-slate-900 transition-colors"
                        title="Copy account name"
                        type="button"
                      >
                        {copiedField === "accountName" ? (
                          <span className="text-[10px] text-emerald-600 font-bold">Copied!</span>
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Account Number */}
                  <div className="pt-2 border-t border-slate-200">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {activeTranslations.contact.banking.accountNumber}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="font-mono font-bold text-slate-900">6691275888</span>
                      <button
                        onClick={() => handleCopyText("6691275888", "accountNum")}
                        className="text-slate-400 hover:text-slate-900 transition-colors"
                        title="Copy account number"
                        type="button"
                      >
                        {copiedField === "accountNum" ? (
                          <span className="text-[10px] text-emerald-600 font-bold">Copied!</span>
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Beneficiary Bank Group */}
                  <div className="pt-2 border-t border-slate-200">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {activeTranslations.contact.banking.beneficiaryBank}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="font-display font-semibold text-slate-800">KCB BANK KENYA LTD</span>
                      <button
                        onClick={() => handleCopyText("KCB BANK KENYA LTD", "bank")}
                        className="text-slate-400 hover:text-slate-900 transition-colors"
                        title="Copy details"
                        type="button"
                      >
                        {copiedField === "bank" ? (
                          <span className="text-[10px] text-emerald-600 font-bold">Copied!</span>
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* SWIFT Identification BIC */}
                  <div className="pt-2 border-t border-slate-200">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {activeTranslations.contact.banking.swiftCode}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <span className="font-mono font-bold text-slate-900">KCBLKENX</span>
                      <button
                        onClick={() => handleCopyText("KCBLKENX", "swift")}
                        className="text-slate-400 hover:text-slate-900 transition-colors"
                        title="Copy code"
                        type="button"
                      >
                        {copiedField === "swift" ? (
                          <span className="text-[10px] text-emerald-600 font-bold">Copied!</span>
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Bank Address */}
                  <div className="pt-2 border-t border-slate-200">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {activeTranslations.contact.banking.address}
                    </span>
                    <span className="block mt-1 text-[11px] text-slate-600 leading-relaxed font-sans">
                      KCB HEAD OFFICE, HOUSE, MOI, AVENUE, P.O BOX 48400-00100 NAIROBI
                    </span>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 11. FOOTER SECTION */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-slate-900">
            
            {/* Logo and brief details */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <CPTBLogo className="h-12 w-auto max-w-[150px]" iconOnly={true} />
                <div>
                  <span className="block text-sm font-extrabold tracking-widest text-[#ce2529]">
                    CPTB BURUNDI
                  </span>
                  <span className="block text-[11px] text-white font-semibold">
                    Centre de Promotion des Talents du Burundi
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 pt-2">
                {activeTranslations.footer.description}
              </p>
            </div>

            {/* Links section */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {activeTranslations.footer.quickLinks}
              </h4>
              <ul className="mt-4 space-y-2 text-xs">
                <li>
                  <a href="#about" className="hover:text-emerald-400 transition-colors">
                    {activeTranslations.navigation.about}
                  </a>
                </li>
                <li>
                  <a href="#domains" className="hover:text-emerald-400 transition-colors">
                    {activeTranslations.navigation.domains}
                  </a>
                </li>
                <li>
                  <a href="#articles" className="hover:text-emerald-400 transition-colors">
                    {activeTranslations.navigation.articles}
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-emerald-400 transition-colors">
                    {activeTranslations.navigation.events}
                  </a>
                </li>
                <li>
                  <a href="#dashboard" className="hover:text-emerald-400 transition-colors">
                    {activeTranslations.navigation.dashboard}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social handles */}
            <div className="lg:col-span-2">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {activeTranslations.footer.followUs}
              </h4>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a href="#follow" aria-label="Follow us on Facebook" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-[#1877F2] hover:text-white transition-all duration-200">
                  <Facebook className="h-4.5 w-4.5" />
                </a>
                <a href="#follow" aria-label="Follow us on X (Twitter)" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-black hover:text-white hover:border hover:border-neutral-800 transition-all duration-200">
                  <Twitter className="h-4.5 w-4.5" />
                </a>
                <a href="#follow" aria-label="Follow us on Instagram" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-[#E1306C] hover:text-white transition-all duration-200">
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a href="#follow" aria-label="Follow us on LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-[#0A66C2] hover:text-white transition-all duration-200">
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a href="https://www.youtube.com/@ctpbBurundi" target="_blank" rel="noopener noreferrer" aria-label="Follow our YouTube channel" className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-300 hover:bg-[#FF0000] hover:text-white transition-all duration-200">
                  <Youtube className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>

            {/* Support/Direct contacts */}
            <div className="lg:col-span-3">
              <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                {activeTranslations.footer.contactUs}
              </h4>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                +257 66 622 622 <br />
                cptb@gmail.com
              </p>
              <div className="mt-4 text-[10px] font-mono leading-relaxed text-slate-500">
                Excellence House, 3e étage, bureau 3.03, Bujumbura, Burundi
              </div>
            </div>

          </div>

          {/* Copy bottom rights */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
            <p>{activeTranslations.footer.copyright}</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setOpenLegalModal("notices")} 
                className="hover:underline hover:text-emerald-500 cursor-pointer transition-colors bg-transparent border-none text-[11px] font-medium"
              >
                {activeTranslations.footer.legalNotices}
              </button>
              <button 
                onClick={() => setOpenLegalModal("privacy")} 
                className="hover:underline hover:text-emerald-500 cursor-pointer transition-colors bg-transparent border-none text-[11px] font-medium"
              >
                {activeTranslations.footer.privacyPolicy}
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Dynamic Legal & Privacy Overlay Dialog */}
      <AnimatePresence>
        {openLegalModal && (() => {
          const doc = legalDocumentsContent[openLegalModal];
          return (
            <div 
              onClick={() => setOpenLegalModal(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm cursor-zoom-out"
              id="legal-notices-privacy-lightbox"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-2xl w-full rounded-2xl md:rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-100 cursor-default p-6 sm:p-8 flex flex-col justify-between"
                id="legal-notices-privacy-content"
              >
                {/* Dismiss X Action */}
                <button
                  onClick={() => setOpenLegalModal(null)}
                  className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-900 focus:outline-none cursor-pointer transition-colors"
                  aria-label="Dismiss terms overlay"
                >
                  <X className="h-4 w-4" />
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[9px] font-extrabold text-emerald-800 uppercase tracking-widest font-mono">
                      {lang === "fr" ? "Documents de l'Académie" : lang === "ru" ? "Правовые нормы" : "Academy Charter"}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-mono">
                      • C.P.T.B. Burundi
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-950 leading-tight">
                    {doc.title[lang]}
                  </h3>

                  {/* Body description entries */}
                  <div className="mt-6 max-h-[350px] overflow-y-auto pr-2 text-xs sm:text-sm leading-relaxed text-slate-600 space-y-5 font-sans">
                    {doc.sections[lang].map((sec, idx) => (
                      <div key={idx} className="border-l-2 border-slate-200/60 pl-4 py-0.5 hover:border-emerald-500/50 transition-colors">
                        <h4 className="font-display font-semibold text-slate-900 text-xs sm:text-sm">
                          {sec.label}
                        </h4>
                        <p className="mt-1.5 text-slate-500 leading-relaxed text-xs font-sans">
                          {sec.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer close action button */}
                <div className="mt-8 flex items-center justify-end border-t border-slate-100 pt-5">
                  <button
                    onClick={() => setOpenLegalModal(null)}
                    className="rounded-xl bg-slate-100 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer shadow-sm"
                  >
                    {activeTranslations.articles.closeBtn}
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

    </div>
  );
}
