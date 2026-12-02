// UI strings for both languages. Vietnamese is served at `/`, English at `/en/`.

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
  "home.hero.cta": "Cùng trải nghiệm",
  "home.hero.scroll": "Cuộn xuống",
  "home.intro.title": "Xin chào, bạn có thể gọi mình là Tre.",
  "home.intro.text":
    "Mình làm công việc của một lập trình viên, từng tham gia Đạp Xe Xuyên Việt và đang tập sống chậm lại. Hi vọng góc nhỏ trên internet này có thể làm điểm chạm giữa chúng ta lớn hơn.",
  "home.shortcut.mind.title": "Tất cả chỉ là ý nghĩ",
  "home.shortcut.mind.text": "Tâm mình đặt ở đâu, cuộc đời mình sẽ ở đó.",
  "home.shortcut.do.title": "Làm cái gì đó đi",
  "home.shortcut.do.text":
    "Mỗi ngày, bạn thường đóng vai người sản xuất hay người tiêu thụ.",
  "home.shortcut.people.title": "Con người là loài sống theo bầy đàn",
  "home.shortcut.people.text":
    "Nếu chỉ sống một mình trên Trái Đất này, ta sẽ sống như thế nào?",
  "home.divider.text":
    "Nếu có ngày bạn cảm thấy cuộc sống này không còn ý nghĩa, đó là ngày bạn không còn tạo ra giá trị.",
  "home.divider.cta": "Đọc thêm",
  "home.latest.title": "Mới trên blog",
  "home.latest.lead": "Những bài viết gần đây nhất.",
  "home.newsletter.title": "Nhận bài mới qua email",
  "home.newsletter.lead": "Mỗi khi có bài mới, bạn sẽ nhận được một email.",
  "home.newsletter.placeholder": "Nhập địa chỉ email của bạn",
  "home.newsletter.submit": "Đăng ký",
  "nav.home": "Trang chủ",
  "nav.topics": "Chủ đề",
  "nav.series": "Loạt bài",
  "nav.random": "Ngẫu nhiên",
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
  "level.topic": "Chủ đề",
  "level.series": "Loạt bài",
  "count.series": "loạt bài",
  "count.post": "bài",
  "count.posts": "bài",
  "series.inThis": "Trong loạt bài này",
  "footer.rights": "Đã đăng ký bản quyền.",
  "404.title": "Không tìm thấy trang",
  "404.lead": "Trang bạn tìm không tồn tại.",
  "404.hint": "Có thể trang đã bị chuyển đi hoặc xoá.",
  "404.home": "Về trang chủ",
};

const en: Record<keyof typeof vi, string> = {
  "site.description":
    "Bamboo's blog about work, inner calm and connecting with people: web development, cycling across Vietnam, good books and small habits.",
  "home.hero.title":
    "Learning a craft, cycling across Vietnam and practising calm",
  "home.hero.cta": "Explore the topics",
  "home.hero.scroll": "Scroll Down",
  "home.intro.title": "Hi, I'm Bamboo",
  "home.intro.text":
    "I'm a <strong>web developer</strong> learning to go fullstack, someone who loves <strong>cycling across Vietnam</strong>, and someone learning to slow down. This blog records the three things I care about most: <strong>doing</strong> good work, keeping a <strong>calm mind</strong>, and <strong>connecting</strong> with the people around me.",
  "home.shortcut.mind.title": "It's all just thoughts",
  "home.shortcut.mind.text":
    "Where you place your mind is where your life will be.",
  "home.shortcut.do.title": "Go and do something",
  "home.shortcut.do.text":
    "Each day, are you more of a producer or a consumer?",
  "home.shortcut.people.title": "Humans are herd animals",
  "home.shortcut.people.text": "What if you lived alone on this Earth?",
  "home.divider.text": "Stay calm, and no one will dare look down on you.",
  "home.divider.cta": "Read more",
  "home.latest.title": "Latest from the blog",
  "home.latest.lead": "The most recent posts.",
  "home.newsletter.title": "Get new posts by email",
  "home.newsletter.lead":
    "Whenever there's a new post on programming, cycling or self-cultivation, I'll send a short email. No ads, unsubscribe any time.",
  "home.newsletter.placeholder": "Type your email address",
  "home.newsletter.submit": "Subscribe",
  "nav.home": "Home",
  "nav.topics": "Topics",
  "nav.series": "Series",
  "nav.random": "Random",
  "short.prev": "Previous video",
  "short.next": "Next video",
  "short.mute": "Mute",
  "short.unmute": "Unmute",
  "short.source": "Watch on YouTube",
  "short.share": "Share",
  "short.copied": "Link copied",
  "post.updated": "Last updated on",
  "post.part": "Part",
  "post.prev": "Previous Post",
  "post.next": "Next Post",
  "post.fallback":
    "This post is not available in English yet. Showing the Vietnamese version.",
  "level.topic": "Topic",
  "level.series": "Series",
  "count.series": "series",
  "count.post": "post",
  "count.posts": "posts",
  "series.inThis": "In this series",
  "footer.rights": "All rights reserved.",
  "404.title": "Page Not Found",
  "404.lead": "The page you are looking for doesn't exist.",
  "404.hint": "It might have been moved or deleted.",
  "404.home": "Back to Home",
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

// "2 loạt bài" / "1 post", "4 posts"
export function useCounts(lang: Lang) {
  const t = useTranslations(lang);
  return {
    series: (n: number) => `${n} ${t("count.series")}`,
    posts: (n: number) => `${n} ${t(n === 1 ? "count.post" : "count.posts")}`,
  };
}

// '/en/series/mobile-app/' -> 'series/mobile-app/', '/random/' -> 'random/'
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return first !== defaultLang && first in languages
    ? rest.join("/")
    : pathname.slice(1);
}
