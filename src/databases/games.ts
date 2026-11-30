export type GameVisual = "nebula" | "ember";

export type Game = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  genre: string;
  platform: string;
  status: string;
  description: string;
  overview: string;
  features: string[];
  visual: GameVisual;
};

export const games: Game[] = [
  {
    slug: "starfall",
    number: "01",
    title: "Starfall",
    tagline: "Khám phá những thế giới chưa được kể.",
    genre: "Phiêu lưu · Hành động",
    platform: "PC · Console",
    status: "Đang phát triển",
    description:
      "Một cuộc phiêu lưu đưa người chơi qua những vùng đất kỳ ảo, nơi mỗi lựa chọn mở ra một hướng đi mới.",
    overview:
      "Starfall là concept game phiêu lưu hành động tập trung vào khám phá, kể chuyện và những lựa chọn của người chơi. Đây là nội dung minh họa cho trang giới thiệu; thông tin chính thức sẽ được cập nhật khi game được công bố.",
    features: [
      "Khám phá thế giới được xây dựng giàu chi tiết",
      "Theo dõi câu chuyện qua lựa chọn của người chơi",
      "Trải nghiệm phiêu lưu được thiết kế cho chơi đơn",
    ],
    visual: "nebula",
  },
  {
    slug: "emberbound",
    number: "02",
    title: "Emberbound",
    tagline: "Tập hợp đồng đội. Viết nên chiến thuật của riêng bạn.",
    genre: "Chiến thuật · Nhập vai",
    platform: "PC",
    status: "Đang phát triển",
    description:
      "Một concept game chiến thuật nhập vai, nơi xây dựng đội hình và phối hợp kỹ năng quyết định cục diện trận đấu.",
    overview:
      "Emberbound là concept game chiến thuật nhập vai với trọng tâm là xây dựng đội hình và thử nghiệm nhiều cách phối hợp. Đây là nội dung minh họa cho trang giới thiệu; chi tiết về gameplay và ngày phát hành sẽ được cập nhật sau.",
    features: [
      "Xây dựng đội hình theo phong cách chơi riêng",
      "Kết hợp kỹ năng để tạo lợi thế chiến thuật",
      "Mở rộng thế giới và nội dung qua các bản cập nhật",
    ],
    visual: "ember",
  },
];
