// UI strings for both languages. Vietnamese is served at `/vi/`, English at `/en/`.

export const languages = {
  vi: "VI",
  en: "EN",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "vi";
export const locales = Object.keys(languages) as Lang[];

const vi = {
  "site.description":
    "Blog của Bamboo về làm việc, tu dưỡng tâm thức và kết nối với mọi người: lập trình web, đạp xe xuyên Việt, sách hay và những thói quen nhỏ.",
  "home.hero.title":
    "Hôm nay là ngày bạn trẻ nhất trong suốt phần đời còn lại!",
  "home.hero.scroll": "Cuộn xuống",
  "home.intro.title": "Xin chào, bạn có thể gọi mình là Tre.",
  "home.intro.text":
    "Mình làm công việc của một lập trình viên, từng tham gia Đạp Xe Xuyên Việt và đang tập sống chậm lại. Hi vọng góc nhỏ trên internet này có thể làm điểm chạm giữa chúng ta lớn hơn.",
  "home.shortcut.mind.title": "Tất cả chỉ là ý nghĩ",
  "home.shortcut.mind.text":
    "Tâm có tĩnh thì tuệ mới sinh, tâm bạn đặt ở đâu thì cuộc đời bạn sẽ ở đó.",
  "home.shortcut.do.title": "Trí tuệ là điều quý giá nhất",
  "home.shortcut.do.text":
    "Có một kiểu người luôn yên ổn trước đã, làm gì tính sau.",
  "home.shortcut.people.title": "Con người là loài sống theo bầy đàn",
  "home.shortcut.people.text":
    "Ý chí của ta sẽ không bao giờ chiến thắng được môi trường.",
  "home.divider.text":
    "Nếu có ngày bạn chưa tìm thấy được ý nghĩa của cuộc sống, đó là ngày bạn chưa đủ hiểu mình.",
  "home.divider.cta": "Đọc thêm",
  "home.latest.title": "Mới trên blog",
  "home.latest.lead": "Những bài viết gần đây nhất.",
  "home.newsletter.title": "Nhận bài mới qua email",
  "home.newsletter.lead": "Mỗi khi có bài mới, bạn sẽ nhận được một email.",
  "home.newsletter.placeholder": "Nhập địa chỉ email của bạn",
  "home.newsletter.submit": "Đăng ký",
  "nav.home": "Trang chủ",
  "nav.map": "Bản đồ",
  "nav.series": "Chủ đề",
  "nav.shorts": "Video ngắn",
  "nav.projects": "Dự án",
  // Search-engine descriptions of the top-level pages; meta.short takes {channel} and {title}
  "meta.map":
    "Bản đồ toàn bộ blog: sáu lĩnh vực từ trí tuệ, tâm thức, sức khoẻ đến công việc, kết nối và tài chính, cùng mọi chủ đề và bài viết.",
  "meta.series":
    "Tất cả các chủ đề trên blog của Bamboo, mỗi chủ đề là một chuỗi bài đọc theo thứ tự.",
  "meta.shorts":
    "Những video ngắn chọn lọc về trí tuệ, tâm thức, sức khoẻ, công việc, kết nối và tài chính.",
  "meta.projects":
    "Những dự án Bamboo đã và đang làm: web, di động, đạp xe, tài chính, cộng đồng.",
  "meta.short": "Video ngắn từ kênh {channel}: {title}.",
  "short.prev": "Video trước",
  "short.next": "Video kế tiếp",
  "short.mute": "Tắt tiếng",
  "short.unmute": "Bật tiếng",
  "short.source": "Xem trên YouTube",
  "short.share": "Chia sẻ",
  "short.copied": "Đã chép link",
  "post.updated": "Cập nhật lần cuối",
  "post.part": "Bài",
  "post.prev": "Bài trước",
  "post.next": "Bài sau",
  "post.fallback":
    "Bài này chưa có bản tiếng Việt. Đang hiển thị bản tiếng Anh.",
  "post.readTime": "phút đọc",
  "post.save": "Lưu bài",
  "post.share": "Chia sẻ",
  "post.views": "lượt xem",
  "post.comments": "bình luận",
  "series.inThis": "Trong chủ đề này",
  "level.topic": "Lĩnh vực",
  "level.series": "Chủ đề",
  "count.oneSeries": "chủ đề",
  "count.series": "chủ đề",
  "count.post": "bài",
  "count.posts": "bài",
  "footer.license": "Bài viết dùng giấy phép",
  "404.title": "Không tìm thấy trang",
  "404.lead": "Trang bạn tìm không tồn tại.",
  "404.hint": "Có thể trang đã bị chuyển đi hoặc xoá.",
  "404.home": "Về trang chủ",
};

const en: Record<keyof typeof vi, string> = {
  "site.description":
    "Bamboo's blog about working, cultivating the mind and connecting with people: web development, cycling across Vietnam, good books and small habits.",
  "home.hero.title":
    "Today is the youngest you will be in all the rest of your life!",
  "home.hero.scroll": "Scroll down",
  "home.intro.title": "Hello, you can call me Bamboo.",
  "home.intro.text":
    "I work as a programmer, once took part in Cycling Across Vietnam, and I'm learning to live more slowly. I hope this little corner of the internet can make the point where we meet bigger.",
  "home.shortcut.mind.title": "It's all just thoughts",
  "home.shortcut.mind.text":
    "Only a still mind gives rise to wisdom; wherever you set your mind, that is where your life will be.",
  "home.shortcut.do.title": "Wisdom is the most precious thing",
  "home.shortcut.do.text":
    "There is a kind of person who is always at peace first, and works out what to do later.",
  "home.shortcut.people.title": "Humans are a species that lives in herds",
  "home.shortcut.people.text":
    "Our willpower will never win against our environment.",
  "home.divider.text":
    "If there is a day when you haven't found the meaning of life, that is the day you don't yet understand yourself enough.",
  "home.divider.cta": "Read more",
  "home.latest.title": "New on the blog",
  "home.latest.lead": "The most recent posts.",
  "home.newsletter.title": "Get new posts by email",
  "home.newsletter.lead": "Whenever there's a new post, you'll get an email.",
  "home.newsletter.placeholder": "Enter your email address",
  "home.newsletter.submit": "Subscribe",
  "nav.home": "Home",
  "nav.map": "Map",
  "nav.series": "Topics",
  "nav.shorts": "Shorts",
  "nav.projects": "Projects",
  "meta.map":
    "A map of the whole blog: six areas, from wisdom, mind and health to work, connection and finance, with every topic and post.",
  "meta.series":
    "All the topics on Bamboo's blog, each topic a series of posts to read in order.",
  "meta.shorts":
    "Selected short videos on wisdom, the mind, health, work, connection and finance.",
  "meta.projects":
    "Projects Bamboo has done and is working on: web, mobile, cycling, finance, community.",
  "meta.short": "A short video from the channel {channel}: {title}.",
  "short.prev": "Previous video",
  "short.next": "Next video",
  "short.mute": "Mute",
  "short.unmute": "Unmute",
  "short.source": "Watch on YouTube",
  "short.share": "Share",
  "short.copied": "Link copied",
  "post.updated": "Last updated",
  "post.part": "Part",
  "post.prev": "Previous post",
  "post.next": "Next post",
  "post.fallback":
    "This post is not available in English yet. Showing the Vietnamese version.",
  "post.readTime": "min read",
  "post.save": "Save",
  "post.share": "Share",
  "post.views": "views",
  "post.comments": "comments",
  "series.inThis": "In this topic",
  "level.topic": "Area",
  "level.series": "Topic",
  "count.oneSeries": "topic",
  "count.series": "topics",
  "count.post": "post",
  "count.posts": "posts",
  "footer.license": "Posts licensed under",
  "404.title": "Page not found",
  "404.lead": "The page you are looking for does not exist.",
  "404.hint": "The page may have been moved or deleted.",
  "404.home": "Back to home",
};

export const ui = { vi, en };

export type UIKey = keyof typeof vi;

export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages
    ? (currentLocale as Lang)
    : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key];
}

// "2 chủ đề" / "1 topic", "4 posts"
export function useCounts(lang: Lang) {
  const t = useTranslations(lang);
  return {
    series: (n: number) =>
      `${n} ${t(n === 1 ? "count.oneSeries" : "count.series")}`,
    posts: (n: number) => `${n} ${t(n === 1 ? "count.post" : "count.posts")}`,
  };
}

// '/en/shorts/abc/' -> 'shorts/abc/', '/vi/video-ngan/' -> 'video-ngan/'
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return first in languages ? rest.join("/") : pathname.slice(1);
}

// Top-level pages, with their URL segment in each language: '/vi/ban-do/' and '/en/map/' are one page.
// The Vietnamese page lives in src/pages/vi/<vi>/, its English wrapper in src/pages/en/<en>/.
export const pages = {
  map: { vi: "ban-do", en: "map" },
  series: { vi: "chu-de", en: "topics" },
  shorts: { vi: "video-ngan", en: "shorts" },
  projects: { vi: "du-an", en: "projects" },
} as const satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof pages;

// The URL segment between a topic and its series, per language ('Chủ đề' / 'Topics'):
// '/vi/suc-khoe/chu-de/an-ngu-tho/' and '/en/health/topics/eat-sleep-breathe/' are one page.
// The route folder in src/pages/<lang>/[topic]/ must carry the same name.
export const seriesSegment = {
  vi: "chu-de",
  en: "topics",
} as const satisfies Record<Lang, string>;

// pagePath('shorts', 'en', 'abc') -> 'shorts/abc', for getRelativeLocaleUrl
export function pagePath(key: PageKey, lang: Lang, rest = ""): string {
  return [pages[key][lang], rest].filter(Boolean).join("/");
}

// A path without its locale, moved to another language: 'video-ngan/abc/' -> 'shorts/abc/'.
// Topics, series and posts have their own path per language (`paths` in lib/posts.ts) instead.
export function translatePath(path: string, from: Lang, to: Lang): string {
  const [first, ...rest] = path.split("/");
  const page = Object.values(pages).find((slugs) => slugs[from] === first);
  return page ? [page[to], ...rest].join("/") : path;
}
