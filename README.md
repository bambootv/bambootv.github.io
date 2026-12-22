# Bamboo Blog

Blog cá nhân dựng bằng [Astro](https://astro.build), xuất ra file tĩnh và chạy trên GitHub Pages tại <https://bambootv.github.io>. Giao diện dùng theme Bootstrap Blog (Bootstrap Temple). Nội dung song ngữ: tiếng Việt ở `/vi/`, tiếng Anh ở `/en/`. Vào `/` thì tự chuyển sang `/vi/` hoặc `/en/`: theo lựa chọn VI/EN lần trước, chưa chọn thì theo ngôn ngữ trình duyệt (có tiếng Việt → `/vi/`, còn lại → `/en/`).

## Lệnh

```bash
npm install            # cài thư viện
npm run dev            # chạy thử tại http://localhost:4321
npm run check          # kiểm tra kiểu
npm run build          # build ra dist/
npm run preview        # xem bản build
```

Sau khi sửa `src/content.config.ts` hoặc đổi tên thư mục nội dung, nếu trang báo lỗi lạ thì dừng dev server và chạy `npm run dev -- --force` để dựng lại bộ đệm nội dung.

Push lên nhánh `deployment` thì GitHub Actions tự build và deploy (`.github/workflows/deploy.yml`).

## Nội dung: lĩnh vực → chủ đề → bài viết

Cố định ba cấp: lĩnh vực và chủ đề là thư mục có `index.md`, bài viết là file đánh số trong thư mục chủ đề.

```
src/content/topics/
  vi/
    cong-viec/                  lĩnh vực (topic)
      index.md
      dap-xe-xuyen-viet/             chủ đề (series)
        index.md
        01-chon-xe-va-do-nghe.md     Bài 1 của chủ đề
        02-luyen-the-luc-truoc-chuyen-di.md     Bài 2
    tam-thuc/
  en/                                bản tiếng Anh, tên thư mục và file tiếng Anh (xem "Bản tiếng Anh")
    work/                            = vi/cong-viec
      cycling-across-vietnam/        = vi/cong-viec/dap-xe-xuyen-viet
        01-choosing-a-bike-and-gear.md = Bài 1
```

Sáu lĩnh vực, nở dần từ trong ra ngoài theo `order`: Tâm thức (`tam-thuc`), Trí tuệ (`tri-tue`), Sức khoẻ (`suc-khoe`), Công việc (`cong-viec`), Kết nối (`ket-noi`), Tài chính (`tai-chinh`).

| Đường dẫn | Trang |
|---|---|
| `/vi/` | Trang chủ; ba khối featured là ba shortcut cố định (xem "Ba shortcut ở trang chủ") |
| `/vi/ban-do/` | Bản đồ: mọi lĩnh vực (menu "Bản đồ"), mỗi lĩnh vực một cụm: hàng link chủ đề và năm bài mới nhất theo `pubDate` |
| `/vi/chu-de/` | Mọi chủ đề của mọi lĩnh vực (menu "Chủ đề") |
| `/vi/suc-khoe/chu-de/` | Một lĩnh vực và các chủ đề của nó |
| `/vi/cong-viec/chu-de/dap-xe-xuyen-viet/` | Một chủ đề và các bài |
| `/vi/cong-viec/chu-de/dap-xe-xuyen-viet/chon-xe-va-do-nghe/` | Một bài viết |
| `/vi/video-ngan/` | Lưới video ngắn (menu "Video ngắn"), xáo lại mỗi lần mở |
| `/vi/video-ngan/<mã video>/` | Trình xem dọc kiểu YouTube Shorts |
| `/vi/du-an/` | Dự án (menu "Dự án"), hiện là các thẻ mẫu viết tay trong `src/pages/vi/du-an/index.astro` |

Bản tiếng Anh dùng đường dẫn tiếng Anh: trang menu là `/en/map/`, `/en/topics/`, `/en/shorts/`, `/en/projects/`; lĩnh vực, chủ đề, bài lấy tên thư mục và file bên `en/`, với `topics` thay cho `chu-de`, ví dụ `/en/work/topics/cycling-across-vietnam/choosing-a-bike-and-gear/`. Bảng tên đường dẫn theo ngôn ngữ là `pages` trong `src/i18n/ui.ts`; nút VI/EN tự chuyển sang đúng trang.

Link tới bài khác viết trong Markdown phải có đầu `/vi/` (hoặc `/en/`), ví dụ `[Đông y và Tây y: khác biệt và bổ trợ](/vi/suc-khoe/chu-de/y-hoc-dong-tay/khac-biet-va-bo-tro/)`; bài tiếng Anh link tới đường dẫn tiếng Anh (`/en/health/topics/eastern-and-western-medicine/differences-and-complements/`). Link cũ không có `/vi/`, hoặc còn `series` trong đường dẫn tiếng Việt, vẫn mở được vì trang 404 tự chuyển sang đường dẫn mới.

Quy tắc:

- **Đường dẫn đi theo thư mục** của từng ngôn ngữ, có thêm `chu-de` (tiếng Anh: `topics`) ngay sau tên lĩnh vực. Đổi tên hay chuyển thư mục là đổi đường dẫn.
- **Bài viết chỉ nằm trong thư mục chủ đề**, và trong chủ đề không có thư mục con. Tên file bài phải bắt đầu bằng số.
- **Tên lĩnh vực không được trùng trang sẵn có**: tên đường dẫn của các trang menu ở cả hai ngôn ngữ (`ban-do`, `map`, `chu-de`, `topics`, `video-ngan`, `shorts`, `du-an`, `projects`), `en`, `vi`, `img`, `css`, `js`, `fonts`.
- **Số ở đầu tên file** là thứ tự bài trong chủ đề. Số này không nằm trong đường dẫn: `01-chon-xe-va-do-nghe.md` thành `.../dap-xe-xuyen-viet/chon-xe-va-do-nghe/`. Đổi thứ tự bài thì đổi số, link không đổi.
- **Thứ tự lĩnh vực, chủ đề** theo trường `order` trong `index.md`.
- **"Bài n/N"** đếm trong chủ đề. Nút bài trước / bài sau dừng ở đầu, cuối chủ đề.
- Build báo lỗi chỉ rõ file khi vi phạm các quy tắc trên, khi thư mục thiếu `index.md`, và khi một bài trùng tên với một thư mục cùng cấp.

### Ba shortcut ở trang chủ

Ba khối featured có tên, mô tả và ảnh riêng, không lấy từ lĩnh vực. Chữ nằm ở các khoá `home.shortcut.*` trong `src/i18n/ui.ts`; ảnh và lĩnh vực mà mỗi khối dẫn tới nằm ở `shortcuts` trong `src/pages/vi/index.astro` (hiện là `tam-thuc`, `tri-tue`, `suc-khoe`). Đổi tên thư mục của một lĩnh vực đang được trỏ tới thì build báo lỗi.

### Thêm lĩnh vực hoặc chủ đề

Tạo thư mục kèm file `index.md`: trong `src/content/topics/vi/` là lĩnh vực, trong thư mục lĩnh vực là chủ đề. Cả hai dùng chung các trường:

```md
---
title: 'Đạp xe xuyên Việt'
description: 'Mô tả ngắn, hiện trên thẻ và ở đầu trang.'
cover: '../../../../../assets/ten-anh-bia.jpg'   # thư mục chủ đề; lĩnh vực thì bớt một ../
order: 1          # vị trí so với các thư mục cùng cấp
---

Đoạn giới thiệu, hiện ở đầu trang.
```

### Thêm một bài

Tạo file `NN-ten-bai.md` (hoặc `.mdx`) trong thư mục chủ đề:

```md
---
title: 'Tiêu đề bài'
description: 'Mô tả ngắn, hiện trên thẻ bài.'
pubDate: 'Aug 07 2026'
heroImage: '../../../../../assets/ten-anh.jpg'   # tuỳ chọn
updatedDate: 'Aug 10 2026'                    # tuỳ chọn
author: 'Bamboo'                              # tuỳ chọn, mặc định lấy từ src/consts.ts
authorAvatar: '/img/avatar-1.jpg'             # tuỳ chọn
commentCount: 12                              # tuỳ chọn, số gõ tay
---

Nội dung viết bằng Markdown.
```

Ảnh dùng trong frontmatter đặt ở `src/assets/` để Astro tự nén. Đường dẫn ảnh tính từ vị trí file, nên file nằm sâu thêm một cấp thư mục thì thêm một `../`. Schema của các trường nằm trong `src/content.config.ts`.

### Thêm một video ngắn

Thêm một mục vào danh sách trong `src/data/shorts.ts`. Video nhúng từ YouTube bằng link, không lưu trong repo:

```ts
{
  url: 'https://www.youtube.com/shorts/tZstL2MH8aI',
  title: 'Bác Tư: Con cháu ta phải học lịch sử',
  titleEn: 'Uncle Tư: our children must learn history',   // tên hiện ở /en/shorts/
  channel: 'Pháp Thoại Vô Biên',
  topic: 'tri-tue',               // thư mục lĩnh vực, tên tiếng Việt
  series: 'hoc-cach-hoc',         // thư mục chủ đề, tên tiếng Việt, tuỳ chọn
},
```

Build báo lỗi khi link không phải video YouTube, video bị lặp, hoặc lĩnh vực, chủ đề không tồn tại. Video bị xoá hay chặn nhúng trên YouTube thì trình xem tự bỏ qua. Video ngắn chỉ xem được từ trang "Video ngắn"; các lĩnh vực, chủ đề không liệt kê chúng, `topic`/`series` chỉ để gắn video vào đúng chỗ.

### Trang bài viết

Đầu bài xếp theo kiểu Medium: thẻ lĩnh vực, chủ đề, "Bài n/N" → tiêu đề → `description` làm phụ đề → tác giả, số phút đọc (tự tính từ độ dài bài), ngày đăng → thanh lượt xem, bình luận, lưu, chia sẻ (còn là mẫu) → ảnh bìa `heroImage`. Trang bài không có sidebar: nội dung là một cột ở giữa để chỉ tập trung đọc. Hết bài mới hiện danh sách mọi bài trong chủ đề (bài đang đọc in đậm), rồi tới nút bài trước, bài sau.

Ảnh đứng riêng một dòng trong bài có chú thích nhỏ bên dưới. Chú thích lấy từ phần trong ngoặc kép, không có thì lấy chữ trong ngoặc vuông:

```md
![Chiếc xe touring](/img/xe.jpg "Chiếc xe đi cùng mình suốt 2.000 km")
```

### Bản tiếng Anh

Mọi file trong `vi/` đều có bản dịch bên `src/content/topics/en/`, dịch sát bản tiếng Việt, kể cả tên thư mục và tên file (thành đường dẫn tiếng Anh). Viết bài mới thì viết bản tiếng Việt rồi thêm bản tiếng Anh:

- **Thư mục** (lĩnh vực, chủ đề) đặt tên tiếng Anh, và `index.md` của nó ghi `vi:` là tên thư mục tiếng Việt mà nó dịch. Thư mục cha phải là bản dịch của thư mục cha bên `vi/`.
- **Bài** đặt tên file tiếng Anh nhưng **giữ nguyên số đầu**: bài tiếng Anh ghép với bài tiếng Việt cùng số trong cùng chủ đề.

```
src/content/topics/
  vi/ket-noi/ky-nang-giao-tiep/01-lang-nghe-chu-dong.md
  en/connection/communication-skills/index.md                ghi  vi: ky-nang-giao-tiep
  en/connection/communication-skills/01-active-listening.md  bản dịch của bài 01 ở trên
```

Chưa kịp dịch thì trang `/en/` vẫn có, dùng nội dung và tên thư mục tiếng Việt, kèm một dòng báo cho người đọc. Build báo lỗi khi `vi:` trỏ tới thư mục không có, khi hai bài trong một chủ đề trùng số, hay khi hai trang trùng đường dẫn.

Video ngắn có thêm `titleEn` trong `src/data/shorts.ts` để hiện tên tiếng Anh ở `/en/shorts/`.

RSS tiếng Việt ở `/vi/rss.xml`. Bài chưa dịch không xuất hiện trong RSS tiếng Anh (`/en/rss.xml`), và trang `/en/` của nó khai `canonical` về trang tiếng Việt.

## Mã nguồn

```
src/
  content.config.ts    schema của lĩnh vực, chủ đề và bài viết
  consts.ts            tên site, tác giả mặc định
  data/shorts.ts       danh sách video ngắn
  i18n/ui.ts           chuỗi giao diện tiếng Việt và tiếng Anh
  lib/posts.ts         dựng cây ba cấp, kiểm tra cấu trúc, đường dẫn, bài trước/sau
  lib/shorts.ts        kiểm tra danh sách video, nối với lĩnh vực, chủ đề
  lib/feed.ts          RSS
  layouts/             MainLayout (khung chung), PostLayout (trang bài viết)
  components/          thẻ và khối giao diện (PostCard, SeriesCard, TopicIndex, TopicBanner, Sidebar...),
                       SeriesView (lĩnh vực, chủ đề) và PostView (bài) là hai dạng trang dưới /<topic>/chu-de/
  pages/vi/            trang tiếng Việt
  pages/en/            bọc lại các trang trong pages/vi/ cho tiếng Anh
  pages/index.astro    trang gốc /, chỉ chuyển sang /vi/ hoặc /en/
  pages/404.astro      trang lỗi; link cũ không có /vi/ thì chuyển sang /vi/...
  styles/prose.css     kiểu chữ cho nội dung Markdown
public/                CSS, JS, ảnh của theme (giữ nguyên bản gốc)
```

## Giấy phép

Bài viết dùng giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): ai cũng được chép, sửa, dùng lại, kể cả để kiếm tiền, miễn ghi nguồn. Dòng này ở chân trang (`footer.license` trong `src/i18n/ui.ts`). Giấy phép chỉ áp dụng cho bài viết, không áp dụng cho ảnh và mã của theme.

## Phần còn là mẫu

Các phần sau chép từ theme và chưa nối dữ liệu thật: trang chủ, sidebar (tìm kiếm, bài mới, chuyên mục, tag), tag và lượt xem ở trang bài viết, khối bình luận và form bình luận, form liên hệ, form newsletter, footer (vị trí, email, mạng xã hội, ba bài mới: dữ liệu mẫu ở `footerInfo` trong `src/layouts/MainLayout.astro`; link menu và RSS là thật), các thẻ ở trang Dự án. Các bài và series hiện có cũng là dữ liệu giả.
