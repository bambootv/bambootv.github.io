# Bamboo Blog

Blog cá nhân dựng bằng [Astro](https://astro.build), xuất ra file tĩnh và chạy trên GitHub Pages tại <https://bambootv.github.io>. Giao diện dùng theme Bootstrap Blog (Bootstrap Temple). Nội dung song ngữ: tiếng Việt ở `/`, tiếng Anh ở `/en/`.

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

## Nội dung: chủ đề → loạt bài → bài viết

Cố định ba cấp: chủ đề và loạt bài là thư mục có `index.md`, bài viết là file đánh số trong thư mục loạt bài.

```
src/content/topics/
  vi/
    than-suc-khoe/                   chủ đề (topic)
      index.md
      dap-xe-xuyen-viet/             loạt bài (series)
        index.md
        01-chon-xe-va-do-nghe.md     Bài 1 của loạt bài
        02-luyen-the-luc-truoc-chuyen-di.md     Bài 2
    tam-thuc/
  en/                                bản dịch, chỉ tạo khi có (xem "Bản tiếng Anh")
```

Sáu chủ đề, nở dần từ trong ra ngoài theo `order`: Trí tuệ (`tri-tue`), Tâm thức (`tam-thuc`), Thân - Sức khoẻ (`than-suc-khoe`), Công việc (`cong-viec`), Kết nối (`ket-noi`), Tài chính (`tai-chinh`).

| Đường dẫn | Trang |
|---|---|
| `/` | Trang chủ; ba khối featured là ba shortcut cố định (xem "Ba shortcut ở trang chủ") |
| `/topics/` | Mọi chủ đề (menu "Chủ đề"), mỗi chủ đề một cụm: hàng link loạt bài và năm bài mới nhất theo `pubDate` |
| `/series/` | Mọi loạt bài của mọi chủ đề (menu "Loạt bài") |
| `/than-suc-khoe/series/` | Một chủ đề và các loạt bài của nó |
| `/than-suc-khoe/series/dap-xe-xuyen-viet/` | Một loạt bài và các bài |
| `/than-suc-khoe/series/dap-xe-xuyen-viet/chon-xe-va-do-nghe/` | Một bài viết |
| `/random/` | Lưới video ngắn (menu "Ngẫu nhiên"), xáo lại mỗi lần mở; `/blog/` cũ chuyển hướng về đây |
| `/random/<mã video>/` | Trình xem dọc kiểu YouTube Shorts |

Quy tắc:

- **Đường dẫn đi theo thư mục**, có thêm chữ `series` ngay sau tên chủ đề, và dùng chung cho cả hai ngôn ngữ. Đổi tên hay chuyển thư mục là đổi đường dẫn.
- **Bài viết chỉ nằm trong thư mục loạt bài**, và trong loạt bài không có thư mục con. Tên file bài phải bắt đầu bằng số.
- **Tên chủ đề không được trùng trang sẵn có**: `blog`, `random`, `topics`, `series`, `en`, `vi`, `img`, `css`, `js`, `fonts`.
- **Số ở đầu tên file** là thứ tự bài trong loạt bài. Số này không nằm trong đường dẫn: `01-chon-xe-va-do-nghe.md` thành `.../dap-xe-xuyen-viet/chon-xe-va-do-nghe/`. Đổi thứ tự bài thì đổi số, link không đổi.
- **Thứ tự chủ đề, loạt bài** theo trường `order` trong `index.md`.
- **"Bài n/N"** đếm trong loạt bài. Nút bài trước / bài sau dừng ở đầu, cuối loạt bài.
- Build báo lỗi chỉ rõ file khi vi phạm các quy tắc trên, khi thư mục thiếu `index.md`, và khi một bài trùng tên với một thư mục cùng cấp.

### Ba shortcut ở trang chủ

Ba khối featured có tên, mô tả và ảnh riêng, không lấy từ chủ đề. Chữ nằm ở các khoá `home.shortcut.*` trong `src/i18n/ui.ts`; ảnh và chủ đề mà mỗi khối dẫn tới nằm ở `shortcuts` trong `src/pages/index.astro` (hiện là `tam-thuc`, `cong-viec`, `ket-noi`). Đổi tên thư mục của một chủ đề đang được trỏ tới thì build báo lỗi.

### Thêm chủ đề hoặc loạt bài

Tạo thư mục kèm file `index.md`: trong `src/content/topics/vi/` là chủ đề, trong thư mục chủ đề là loạt bài. Cả hai dùng chung các trường:

```md
---
title: 'Đạp xe xuyên Việt'
description: 'Mô tả ngắn, hiện trên thẻ và ở đầu trang.'
cover: '../../../../../assets/ten-anh-bia.jpg'   # thư mục loạt bài; chủ đề thì bớt một ../
order: 1          # vị trí so với các thư mục cùng cấp
---

Đoạn giới thiệu, hiện ở đầu trang.
```

### Thêm một bài

Tạo file `NN-ten-bai.md` (hoặc `.mdx`) trong thư mục loạt bài:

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
  channel: 'Pháp Thoại Vô Biên',
  topic: 'tri-tue',               // thư mục chủ đề
  series: 'tu-duy-ro-rang',       // thư mục loạt bài, tuỳ chọn
},
```

Build báo lỗi khi link không phải video YouTube, video bị lặp, hoặc chủ đề, loạt bài không tồn tại. Video bị xoá hay chặn nhúng trên YouTube thì trình xem tự bỏ qua. Danh sách này chưa nối với các loạt bài "Video ngắn" của từng chủ đề.

### Bản tiếng Anh

Chỉ cần viết trong `vi/`. Mọi trang đều có sẵn ở `/en/...` với giao diện tiếng Anh; chủ đề, loạt bài hay bài nào chưa có file tiếng Anh thì trang đó hiện nội dung tiếng Việt, kèm một dòng báo cho người đọc.

Khi muốn dịch, tạo file **cùng tên, cùng thư mục** bên `src/content/topics/en/`. Có thể dịch từng file một: dịch một bài mà chưa dịch `index.md` của loạt bài hay chủ đề cũng được.

```
src/content/topics/
  vi/ket-noi/ky-nang-giao-tiep/01-lang-nghe-chu-dong.md
  en/ket-noi/ky-nang-giao-tiep/01-lang-nghe-chu-dong.md     trang /en/ dùng file này thay cho bản tiếng Việt
```

Bài chưa dịch không xuất hiện trong RSS tiếng Anh (`/en/rss.xml`), và trang `/en/` của nó khai `canonical` về trang tiếng Việt.

## Mã nguồn

```
src/
  content.config.ts    schema của chủ đề, loạt bài và bài viết
  consts.ts            tên site, tác giả mặc định
  data/shorts.ts       danh sách video ngắn
  i18n/ui.ts           chuỗi giao diện tiếng Việt và tiếng Anh
  lib/posts.ts         dựng cây ba cấp, kiểm tra cấu trúc, đường dẫn, bài trước/sau
  lib/shorts.ts        kiểm tra danh sách video, nối với chủ đề, loạt bài
  lib/feed.ts          RSS
  layouts/             MainLayout (khung chung), PostLayout (trang bài viết)
  components/          thẻ và khối giao diện (PostCard, SeriesCard, TopicIndex, TopicBanner, Sidebar...),
                       SeriesView (chủ đề, loạt bài) và PostView (bài) là hai dạng trang dưới /<topic>/series/
  pages/               trang tiếng Việt; pages/en/ bọc lại cho tiếng Anh
  styles/prose.css     kiểu chữ cho nội dung Markdown
public/                CSS, JS, ảnh của theme (giữ nguyên bản gốc)
```

## Phần còn là mẫu

Các phần sau chép từ theme và chưa nối dữ liệu thật: trang chủ, sidebar (tìm kiếm, bài mới, chuyên mục, tag), tag và lượt xem ở trang bài viết, khối bình luận và form bình luận, form liên hệ, form newsletter. Các bài và series hiện có cũng là dữ liệu giả.
