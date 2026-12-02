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
      "Fanviet TikTok clip Anh Trai Say Hi with 107.9K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7447424577099123976",
  },
  {
    title: "Thoại quen thuộc khi đi sự kiện (trend format)",
    metric: "82K views",
    image: caseImage(
      "fanviet-tt-thoai-quen-thuoc-82k.jpg",
      "Fanviet TikTok trend clip about familiar event lines with 82K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7697587844251995400",
  },
  {
    title: "Mắt nhắm mắt mở – Day 3 in Hà Nội",
    metric: "34.2K views",
    image: caseImage(
      "fanviet-tt-mat-nham-mat-mo-34k.jpg",
      "Fanviet TikTok clip from Mat Nham Mat Mo Day 3 in Hanoi with 34.2K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7704717398896676104",
  },
  {
    title: "Cảm ơn quý Fans trong và ngoài nước",
    metric: "17K views",
    image: caseImage(
      "fanviet-tt-cam-on-fans-17k.jpg",
      "Fanviet TikTok thank-you clip to fans with 17K views",
    ),
    url: "https://www.tiktok.com/@fansvietxinchao/video/7702032443661995271",
  },
  {
    title: "Một ngày theo chân FansViet",
    metric: "6.6K views",
    image: caseImage(
      "fanviet-tt-mot-ngay-theo-chan-6k.jpg",
      "Fanviet TikTok day-in-the-life clip with 6.6K views",
    ),
  },
];

export const fanvietFacebook: readonly ProofItem[] = [
  {
    title: "Truyền thống FansViet vươn tầm thế giới",
    metric: "121K views",
    image: caseImage(
      "fanviet-fb-truyen-thong-121k.jpg",
      "Fanviet Facebook video about its tradition going global with 121K views",
    ),
    url: "https://www.facebook.com/share/v/1Zt9fq3tZ9/",
  },
  {
    title: "Khoảnh khắc dễ thương cùng FansViet",
    metric: "20K views",
    image: caseImage(
      "fanviet-fb-khoanh-khac-20k.jpg",
      "Fanviet Facebook reel of cute moments with 20K views",
    ),
    url: "https://www.facebook.com/share/r/1CZS63KbiV/",
  },
  {
    title: "Đừng bao giờ bỏ cuộc nhá (HIEUTHUHAI concert)",
    metric: "6.4K reactions · 58 comments · 36 shares",
    image: caseImage(
      "fanviet-fb-dung-bao-gio-bo-cuoc.jpg",
      "Fanviet Facebook video from the HIEUTHUHAI concert",
    ),
    url: "https://www.facebook.com/share/v/1FbKjDEdea/",
  },
  {
    title: "Post: FansViet x HIEUTHUHAI – Mắt Nhắm Mắt Mở Day 3",
    metric: "1.3K reactions · 23 shares",
    image: caseImage(
      "fanviet-fb-post-mat-nham-mat-mo.jpg",
      "Fanviet Facebook post for HIEUTHUHAI Mat Nham Mat Mo Day 3",
    ),
  },
  {
    title: "Post: Đằng sau một sự kiện chỉn chu…",
    metric: "183 reactions",
    image: caseImage("fanviet-fb-post-thiet-bi.jpg", "Fanviet Facebook post about event equipment"),
  },
];

export const dinhHuongTop: readonly ProofItem[] = [
  {
    title: "Những sản phẩm phải mua – Sephora Sale",
    metric: "35K views",
    image: caseImage(
      "dinhhuong-sephora-35k.jpg",
  "fanviet-fb-dung-bao-gio-bo-cuoc.jpg",
  "fanviet-fb-post-mat-nham-mat-mo.jpg",
  "fanviet-fb-post-thiet-bi.jpg",
  "dinhhuong-page-14k.jpg",
  "dinhhuong-top-san-pham-23k.jpg",
  "dinhhuong-review-den-18k.jpg",
  "dinhhuong-recap-dai-han-3k5.jpg",
  "dinhhuong-cap-toc-hay-dai-han-2k.jpg",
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
