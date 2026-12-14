export const PROFILE = {
  name: "Bùi Công Thạch",
  username: "buithachIT",
  email: "buithach.it@gmail.com",
  github: "https://github.com/buithachIT",
  linkedin:
    "https://www.linkedin.com/in/b%C3%B9i-c%C3%B4ng-th%E1%BA%A1ch-938497347/",
  facebook: "https://www.facebook.com/3110607TH/",
  avatar: "/chongcam.png",
  location: "Ho Chi Minh City, Vietnam",
} as const;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://my-porfolio-bui-cong-thachs-projects.vercel.app";
