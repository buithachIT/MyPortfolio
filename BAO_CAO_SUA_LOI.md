# Báo cáo sửa lỗi UI/UX & source code

Ngày: 2026-12-14 · Phạm vi: toàn bộ `src/`, cấu hình, dependency, tài liệu.

**Kết quả kiểm tra sau khi sửa:** `tsc --noEmit` sạch · `next lint` sạch · `next build` thành công · chạy `next start` và kiểm tra HTML thực tế (Hero được SSR, cookie `language=vn` cho ra `<html lang="vi">` + chuỗi tiếng Việt, không còn chữ "w", không còn số điện thoại/24-7).

> Chưa kiểm tra bằng mắt trên trình duyệt (responsive, contrast thực tế). Nên mở thử trang chủ ở mobile/desktop, light/dark trước khi deploy, đặc biệt vị trí máy bay và khối chữ Hero (xem mục "Cần bạn xem lại").

---

## 1. Bug đã sửa

| # | Vấn đề | Cách sửa |
|---|--------|----------|
| 1 | Chữ "w" thừa ở trang Projects | Xóa (bạn đã xóa dở, mình dọn nốt `{" "}`) — `Projects.tsx` |
| 2 | Nút GitHub hỏng ở Conte và HTX9 | Chỉ render khi `project.github` có giá trị; thêm `interface Project` (`github?`, `demo?`, `featured?`) |
| 3 | Avatar `./chongcam.png` | Dùng `PROFILE.avatar = "/chongcam.png"` |
| 4 | Badge FEATURED theo index | Thêm field `featured: true` trong `consts/project.ts` (Conte, HTX9) |
| 5 | Email/LinkedIn footer sai | Gom vào `src/consts/profile.ts` (`PROFILE`), Footer/About/Contact/Navbar/Projects đều dùng chung → hết lệch. Footer thêm `aria-label` |
| 6 | `<a>` avatar Navbar không có `href` | Trỏ tới GitHub, `target="_blank" rel="noopener noreferrer"`, `aria-label` |

## 2. UX

- **Hero không còn `return null`**: bỏ `mounted`, bỏ `dynamic(..., {ssr:false})`. Sun/Moon, mây, ảnh dark/light đổi bằng CSS `dark:` → HTML có nội dung ngay từ server, không còn flash trắng, `priority` của ảnh chibi có tác dụng.
- **Vị trí hardcode**: máy bay `left-[600px] bottom-65` → `hidden lg:block left-[55%] bottom-64` (chỉ hiện ở màn rộng, tính theo %); `md:translate-x-1/4 md:pr-72` → `md:pl-[35%]`. Đã bỏ `pb-15` (class không tồn tại) ở Navbar.
- **Menu mobile**: bỏ 3 nút giả (Search/Volume/Rss); chỉ giữ Language + Theme (trước đó thiếu Theme); đóng khi bấm ra ngoài hoặc nhấn Esc; hamburger có `aria-label`, `aria-expanded`, `aria-controls`. Link đang active có `aria-current="page"`. Desktop không còn lặp toggle.
- **A11y icon button**: Theme, Language, hamburger, Music (`aria-pressed`), các link icon (GitHub/LinkedIn/Email/Facebook) đều có `aria-label` (song ngữ, key `a11y.*`). Ảnh trang trí (mây, máy bay, SVG sóng) `alt=""`/`aria-hidden`.
- **Contrast**: nút Hero đổi sang `sky-700/800` + chữ đậm trên nền `#a3d9ff`; nút Experience không còn chữ trắng trên nền xanh nhạt; logo Navbar `blue-700` (light) / `blue-400` (dark); nút nhạc, badge tech, "Live Demo" đổi sang tông `sky-700` đậm hơn.
- **Nhạc**: `audio.play()` có `try/catch` (state chỉ đổi khi phát thành công), `preload="none"`, tôn trọng `prefers-reduced-motion` (Hero mây/chibi, nút nhạc).
- **i18n Projects + Contact + Skills**: thêm key vào `translations/index.ts` (heading, intro, bio, nhãn, placeholder, thông báo validate của yup — schema giờ tạo bằng `useMemo` theo ngôn ngữ). Project descriptions (dữ liệu) vẫn là tiếng Anh.
- **Ngôn ngữ không còn nhấp nháy**: ngôn ngữ lưu thêm vào **cookie**; `layout.tsx` đọc cookie phía server → render đúng ngôn ngữ ngay lần đầu và đặt `<html lang="vi|en">`; client đồng bộ `document.documentElement.lang`. Người dùng cũ chỉ có `localStorage` được migrate tự động. (Lưu ý: layout giờ là dynamic vì dùng `cookies()`.)
- **`snap-start`** vô hiệu → bỏ khỏi Navbar/Hero/Skills/Experience.
- **Experience**: `<p>` trong `<h2>` → `<span>`.
- **Contact**: bỏ số điện thoại và "Working Hours 24/7/365"; thay bằng 4 thẻ Email / Location / GitHub / LinkedIn (có link); form thêm `autoComplete`, `inputMode`, `aria-invalid`, `role="alert"` cho lỗi.

## 3. Source code / cấu hình

- **Dependency**
  - Gỡ không dùng: `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `gsap`, `@studio-freight/lenis`, `use-sound`, `resend`, `next-seo`, `class-variance-authority`, `clsx`, `@tailwindcss/postcss` (v4, lệch với Tailwind v3).
  - Thêm khai báo: `@bprogress/core` (đang import `@bprogress/core/css`), `sharp` (để tối ưu ảnh), `prettier` (dev).
  - `eslint-config-next` 15.3.2 → 15.5.20 khớp `next`.
  - Thống nhất **một** hệ i18n: `translations/index.ts`.
- **`about.component`**: bỏ `dangerouslySetInnerHTML`; thay bằng component `RichText` nhỏ chỉ hiểu `<br/>` và `<strong>`, xuống dòng đúng.
- **`next.config.js`**: bỏ header CORS `*`; `images.domains` → `remotePatterns`; bỏ `unoptimized: true` (ảnh giờ được Next tối ưu; `sharp` đã có).
- **SEO**: `metadataBase`, `title.template`, `openGraph`, `twitter`, `viewport` (+ `themeColor`) trong `layout.tsx`; metadata riêng cho `/projects`, `/contact`; bỏ `"use client"` thừa ở `app/page.tsx`, `projects/page.tsx`, `contact/page.tsx`. URL site lấy từ `NEXT_PUBLIC_SITE_URL` (mặc định URL Vercel hiện tại). Font Outfit thêm subset `latin-ext` (Outfit không có subset `vietnamese`).
- **Đặt tên file** thống nhất PascalCase: `Hero/About/Skills/Experience/Footer/PlayMusic.tsx`, `contact/Contact.tsx`.
- **Prettier**: thêm `.prettierrc`, `.prettierignore`, script `npm run format` / `npm run typecheck`; đã format toàn bộ `src/` (nên diff rất lớn do đổi indent 4 → 2 và quote).
- **`instrumentation.ts`**: thêm TODO ghi rõ khi nào gỡ shim.
- **Tài liệu**: xóa `RESEND_SETUP.md` (code không dùng Resend); `EMAILJS_SETUP.md` bỏ mục Resend, thêm hướng dẫn bảo vệ key client (allowed domains, reCAPTCHA); README sửa "Next.js 14" → 15.
- **Phát hiện thêm khi sửa:** `LanguageContext` ban đầu export hằng số từ file `"use client"` rồi import vào server layout → giá trị không đọc được. Đã tách `LANGUAGE_COOKIE` sang `consts/language.ts`. Kiểu `LanguageCode` trong `global.d.ts` không hoạt động (file không phải module) → thay bằng `Language = keyof typeof translations`.

## 4. Chưa/không sửa được — cần bạn quyết định

1. **Tên "Porfolio"**: là tên repo GitHub (`MyPorfolio`) và subdomain Vercel (`my-porfolio-...`) — nằm ngoài code, phải đổi trên GitHub/Vercel rồi cập nhật link trong `consts/project.ts`. Mình giữ nguyên để link không chết.
2. **EmailJS dashboard**: cần bạn vào bật *Allowed domains* + reCAPTCHA (đã hướng dẫn trong `EMAILJS_SETUP.md`).
3. **Dockerfile `COPY .env.production`**: file này bị `.gitignore` (`.env*`) nên workflow GitHub Actions (checkout sạch) sẽ không có file → build image CI có thể fail. Nên truyền `NEXT_PUBLIC_*` qua `--build-arg`/secrets. Mình chưa động vào vì ảnh hưởng quy trình deploy.
4. **Cảnh báo npm**: `npm` cảnh báo install-script của `sharp` / `unrs-resolver` (chỉ cảnh báo, build vẫn chạy).
5. Cần chạy `npm ci` trên CI/Docker để kiểm tra lockfile mới (đã cập nhật `package-lock.json` bằng `npm`).

## 5. Cần bạn xem lại bằng mắt

- Vị trí máy bay (chỉ ≥ `lg`) và khối chữ Hero ở nhiều độ rộng (đã đổi từ px cứng sang %).
- Màu mới của nút Hero ở light/dark.
- Trang Contact sau khi bỏ số điện thoại (nếu muốn giữ, thêm lại vào `PROFILE` và `infoCards`).

Chưa commit gì — toàn bộ thay đổi đang ở working tree (đã dùng `git mv` nên lịch sử file được giữ).
