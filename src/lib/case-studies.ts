import type { GalleryImage } from "@/components/portfolio/proof-components";

/** Image files already uploaded to public/images. Others render as a named placeholder. */
export const uploadedImages = new Set([
  "fanviet-fb-page-121k.jpg",
  "fanviet-tiktok-channel-25k.jpg",
  "fanviet-tt-anh-trai-say-hi-107k.jpg",
  "fanviet-tt-thoai-quen-thuoc-82k.jpg",
  "fanviet-tt-mat-nham-mat-mo-34k.jpg",
  "fanviet-tt-cam-on-fans-17k.jpg",
  "fanviet-tt-mot-ngay-theo-chan-6k.jpg",
  "fanviet-fb-truyen-thong-121k.jpg",
  "fanviet-fb-khoanh-khac-20k.jpg",
  "dinhhuong-sephora-35k.jpg",
  "fanviet-fb-dung-bao-gio-bo-cuoc.jpg",
  "fanviet-fb-post-mat-nham-mat-mo.jpg",
  "fanviet-fb-post-thiet-bi.jpg",
  "dinhhuong-page-14k.jpg",
  "dinhhuong-top-san-pham-23k.jpg",
  "dinhhuong-review-den-18k.jpg",
  "dinhhuong-recap-dai-han-3k5.jpg",
  "dinhhuong-cap-toc-hay-dai-han-2k.jpg",
  "dinhhuong-boc-tach-1k3.jpg",
  "dinhhuong-co-dau-da-dau-1k2.jpg",
  "isfm-page-9k8.jpg",
  "isfm-post-look-like-duo.jpg",
  "isfm-post-be-giang-2026.jpg",
  "isfm-post-khai-khoa-2026.jpg",
  "glow-poster-main.jpg",
  "glow-team-roles.jpg",
  "glow-timeline.jpg",
  "glow-run-of-show.jpg",
  "glow-kpi-chart.jpg",
  "glow-logo.jpg",
  "glow-fanpage.jpg",
  "glow-teaser-post.jpg",
  "glow-speaker-demo.jpg",
  "glow-participants.jpg",
  "glow-team-photo.jpg",
  "glow-recap-post.jpg",
  "ailab-phamkhang-cover.jpg",
  "ailab-phamkhang-chapter1.jpg",
  "ailab-phamkhang-angles.jpg",
  "ailab-phamkhang-skin.jpg",
  "ailab-phamkhang-foundation-errors.jpg",
  "ailab-powernap-infographic.jpg",
  "ailab-powernap-app-ui.jpg",
  "ailab-minhlong-concept.jpg",
  "ailab-minhlong-before-after.jpg",
  "ailab-minhlong-app.jpg",
  "ailab-crystaljade-blueprint.jpg",
  "ailab-portrait-before-blurred.jpg",
  "ailab-portrait-after-blurred.jpg",
  "duee-logo.jpg",
  "duee-exam-screen.jpg",
  "duee-my-mistakes.jpg",
  "duee-flashcard.jpg",
  "duee-how-it-works.jpg",
  "duee-hero.jpg",
  "about-scholarship-award.jpg",
]);

export function caseImage(file: string, alt: string): GalleryImage {
  return { src: `/images/${file}`, alt, pending: !uploadedImages.has(file) };
}

export type ProofItem = { title: string; metric: string; image: GalleryImage; url?: string };

export const fanvietTikTok: readonly ProofItem[] = [
  {
    title: "Anh Trai Say Hi – Xin chào và hẹn gặp lại",
    metric: "107.9K views",
    image: caseImage(
      "fanviet-tt-anh-trai-say-hi-107k.jpg",
      "FansViet TikTok clip Anh Trai Say Hi with 107.9K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7447424577099123976",
  },
  {
    title: "Thoại quen thuộc khi đi sự kiện (trend format)",
    metric: "82K views",
    image: caseImage(
      "fanviet-tt-thoai-quen-thuoc-82k.jpg",
      "FansViet TikTok trend clip about familiar event lines with 82K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7697587844251995400",
  },
  {
    title: "Mắt nhắm mắt mở – Day 3 in Hà Nội",
    metric: "34.2K views",
    image: caseImage(
      "fanviet-tt-mat-nham-mat-mo-34k.jpg",
      "FansViet TikTok clip from Mat Nham Mat Mo Day 3 in Hanoi with 34.2K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7704717398896676104",
  },
  {
    title: "Cảm ơn quý Fans trong và ngoài nước",
    metric: "17K views",
    image: caseImage(
      "fanviet-tt-cam-on-fans-17k.jpg",
      "FansViet TikTok thank-you clip to fans with 17K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7702032443661995271",
  },
  {
    title: "Một ngày theo chân FansViet",
    metric: "6.6K views",
    image: caseImage(
      "fanviet-tt-mot-ngay-theo-chan-6k.jpg",
      "FansViet TikTok day-in-the-life clip with 6.6K views",
    ),
  },
];

export const fanvietFacebook: readonly ProofItem[] = [
  {
    title: "Truyền thống FansViet vươn tầm thế giới",
    metric: "121K views",
    image: caseImage(
      "fanviet-fb-truyen-thong-121k.jpg",
      "FansViet Facebook video about its tradition going global with 121K views",
    ),
    url: "https://www.facebook.com/share/v/1Zt9fq3tZ9/",
  },
  {
    title: "Khoảnh khắc dễ thương cùng FansViet",
    metric: "20K views",
    image: caseImage(
      "fanviet-fb-khoanh-khac-20k.jpg",
      "FansViet Facebook reel of cute moments with 20K views",
    ),
    url: "https://www.facebook.com/share/r/1CZS63KbiV/",
  },
  {
    title: "Đừng bao giờ bỏ cuộc nhá (HIEUTHUHAI concert)",
    metric: "6.4K reactions · 58 comments · 36 shares",
    image: caseImage(
      "fanviet-fb-dung-bao-gio-bo-cuoc.jpg",
      "FansViet Facebook video from the HIEUTHUHAI concert",
    ),
    url: "https://www.facebook.com/share/v/1FbKjDEdea/",
  },
  {
    title: "Post: FansViet x HIEUTHUHAI – Mắt Nhắm Mắt Mở Day 3",
    metric: "1.3K reactions · 23 shares",
    image: caseImage(
      "fanviet-fb-post-mat-nham-mat-mo.jpg",
      "FansViet Facebook post for HIEUTHUHAI Mat Nham Mat Mo Day 3",
    ),
  },
  {
    title: "Post: Đằng sau một sự kiện chỉn chu…",
    metric: "183 reactions",
    image: caseImage("fanviet-fb-post-thiet-bi.jpg", "FansViet Facebook post about event equipment"),
  },
];

export const dinhHuongTop: readonly ProofItem[] = [
  {
    title: "Những sản phẩm phải mua – Sephora Sale",
    metric: "35K views",
    image: caseImage(
      "dinhhuong-sephora-35k.jpg",
      "Dinh Huong Sephora sale must-buy products reel with 35K views",
    ),
    url: "https://www.facebook.com/reel/989846813748620",
  },
  {
    title: "Top các sản phẩm Hương dùng nhiều nhất 2026",
    metric: "23K views",
    image: caseImage(
      "dinhhuong-top-san-pham-23k.jpg",
      "Dinh Huong top products of 2026 reel with 23K views",
    ),
    url: "https://www.facebook.com/reel/3770688669767433",
  },
  {
    title: "Review các loại đèn Hương dùng chụp makeup",
    metric: "18K views",
    image: caseImage(
      "dinhhuong-review-den-18k.jpg",
      "Dinh Huong makeup lighting review reel with 18K views",
    ),
    url: "https://www.facebook.com/reel/1809768743567357",
  },
];

export const dinhHuongOther: readonly ProofItem[] = [
  {
    title: "Course recap “Nâng cao dài hạn”",
    metric: "3.5K views",
    image: caseImage(
      "dinhhuong-recap-dai-han-3k5.jpg",
      "Dinh Huong long-term advanced course recap video",
    ),
  },
  {
    title: "Nên học nâng cao cấp tốc hay dài hạn",
    metric: "2K views",
    image: caseImage(
      "dinhhuong-cap-toc-hay-dai-han-2k.jpg",
      "Dinh Huong video comparing intensive and long-term courses",
    ),
  },
  {
    title: "“Bóc tách” class clip",
    metric: "1.3K views",
    image: caseImage("dinhhuong-boc-tach-1k3.jpg", "Dinh Huong Boc tach class clip"),
  },
  {
    title: "Makeup cho cô dâu da dầu",
    metric: "1.2K views",
    image: caseImage(
      "dinhhuong-co-dau-da-dau-1k2.jpg",
      "Dinh Huong bridal makeup for oily skin video",
    ),
  },
];

export type WritingSample = {
  id: string;
  label: string;
  image: GalleryImage;
  metric?: string;
  text: string;
};

export const isfmWritingSamples: readonly WritingSample[] = [
  {
    id: "playful",
    label: "Playful / trend",
    image: caseImage(
      "isfm-post-look-like-duo.jpg",
      "ISFM Look like Duo Facebook post with a folding-phone visual",
    ),
    metric: "33 reactions · 1 comment · 1 share",
    text: `📱 Look like Duo - Chọn 1 được 2 cùng ISFM
Chỉ với 1 quyết định chọn học tại Viện Đào tạo Quốc tế, bạn sẽ ngay lập tức "unlock" đặc quyền kép cho tương lai sự nghiệp của mình:
🥇 Học trường Công lập, Nhận bằng Quốc tế:
Tận hưởng môi trường của đại học công lập uy tín (UFM) nhưng sở hữu bằng Cử nhân có giá trị toàn cầu do chính các đại học đối tác danh giá tại Anh, Mỹ, Pháp, Canada, Malaysia cấp.
🥇 Học phí Việt Nam, Giáo trình Ngoại:
Trải nghiệm 100% giáo trình nguyên bản từ nước ngoài với mức chi phí tối ưu, đặc biệt nhà trường cam kết không tăng học phí trong suốt lộ trình 3 năm học.
Một lựa chọn thông minh, nhân đôi bệ phóng vững chắc. Bạn đã sẵn sàng "Từ giảng đường bước ra thế giới" cùng ISFM chưa?`,
  },
  {
    id: "emotional",
    label: "Emotional / formal",
    image: caseImage(
      "isfm-post-be-giang-2026.jpg",
      "ISFM Class of 2026 graduation Facebook post and ceremony photographs",
    ),
    text: `🎓 KHÉP LẠI MỘT CHẶNG ĐƯỜNG, MỞ RA MỘT THẾ GIỚI – NHÌN LẠI NHỮNG KHOẢNH KHẮC RỰC RỠ NHẤT CỦA CLASS OF 2026 🌟
Khoảnh khắc bước lên bục danh dự và tự hào đón nhận tấm bằng tốt nghiệp trên tay cũng là lúc một chương thanh xuân tươi đẹp dưới mái trường UFM chính thức khép lại.
Dưới ánh đèn sân khấu, chúng ta đã nhìn thấy những nụ cười rạng rỡ, những cái ôm thật chặt từ thầy cô, bè bạn, và cả những giọt nước mắt hạnh phúc lấp lánh trong mắt Quý Phụ huynh.
"Stay hungry. Stay foolish. Stay curious."
"From this classroom, step into the world."`,
  },
  {
    id: "event-recap",
    label: "Event recap",
    image: caseImage(
      "isfm-post-khai-khoa-2026.jpg",
      "ISFM 2026 opening ceremony recap Facebook post",
    ),
    metric: "47 reactions · 4 shares",
    text: `[RECAP] LỄ KHAI KHÓA ISFM 2026: NƠI HÀNH TRÌNH BƯỚC RA THẾ GIỚI BẮT ĐẦU 🎓✨
Ngay từ sớm, cả hội trường đã được lấp đầy bởi sự háo hức và những nụ cười rạng rỡ của các bạn tân sinh viên…
🚀 Bật mí nho nhỏ: Những khoảnh khắc bùng nổ vinh danh các cá nhân xuất sắc nhất vinh dự nhận Học bổng Đầu vào sẽ được ISFM "giữ sóng" và công bố trong một bài viết vinh danh đặc biệt tiếp theo.`,
  },
];

export const glowResults = [
  { number: "28", label: "attendees, from 30 registrations" },
  { number: "9.6/10", label: "participant satisfaction" },
  { number: "92%", label: "check-in rate" },
  { number: "4", label: "working teams coordinated" },
] as const;
