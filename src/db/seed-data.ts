/** Dữ liệu mẫu: nạp tự động khi CSDL còn trống. Ảnh tạm lấy từ Unsplash. */

export const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  market: "photo-1488459716781-31db52582fe9",
  marketStall: "photo-1550989460-0adf9ea622e2",
  vegPile: "photo-1566385101042-1a0aa0c1268c",
  vegDark: "photo-1518843875459-f738682238a6",
  vegWhite: "photo-1597362925123-77861d3fbac7",
  broccoliCrates: "photo-1557844352-761f2565b576",
  cucumberCarrot: "photo-1464226184884-fa280b87c399",
  spinach: "photo-1574316071802-0d684efa7bf5",
  asparagus: "photo-1595855759920-86582396756a",
  salad: "photo-1540420773420-3366772f4999",
  fruits: "photo-1610832958506-aa56368176cf",
  fruitMarket: "photo-1498579397066-22750a3cb424",
  mango: "photo-1553279768-865429fa0078",
  dragonfruit: "photo-1527325678964-54921661f888",
  pineapple: "photo-1550258987-190a2d41a8ba",
  strawberry: "photo-1601004890684-d8cbf643f5f2",
  meatBoard: "photo-1607623814075-e51df1bdc82f",
  steak: "photo-1603048297172-c92544798d5a",
  porkRaw: "photo-1604503468506-a8da13d82791",
  ribs: "photo-1544025162-d76694265947",
  seafoodIce: "photo-1615141982883-c7ad0e69fd62",
  salmonFillet: "photo-1599084993091-1cb5c0721cc6",
  wholeFish: "photo-1611171711912-e3f6b536f532",
  shrimpDish: "photo-1559847844-5315695dadae",
  salmonSeared: "photo-1580959375944-abd7e991f971",
  eggs: "photo-1587486913049-53fc88980cfc",
  rice: "photo-1586201375761-83865001e31c",
  field: "photo-1592982537447-7440770cbfc9",
  cornRows: "photo-1625246333195-78d9c38ad449",
  seedlings: "photo-1523348837708-15d4a09cfac2",
  wheatField: "photo-1500937386664-56d1dfef3854",
  kitchenTeam: "photo-1556910103-1c02745aae4d",
  coldStore: "photo-1601599561213-832382fd07ba",
  foodSpread: "photo-1606787366850-de6330128bfc",
  supermarket: "photo-1542838132-92c53300491e",
} as const;

type SeedProduct = {
  slug: string;
  name: string;
  category: string;
  unit: string;
  price: number;
  salePrice?: number;
  origin: string;
  image: string;
  shortDesc: string;
  description: string;
  featured?: boolean;
};

export const seedProducts: SeedProduct[] = [
  {
    slug: "cai-bo-xoi-da-lat",
    name: "Cải bó xôi Đà Lạt",
    category: "rau-cu-qua",
    unit: "500g",
    price: 32000,
    origin: "Đơn Dương, Lâm Đồng",
    image: img(photos.spinach),
    shortDesc: "Lá non, cuống giòn, cắt lúc 4 giờ sáng và vào kho lạnh ngay tại vườn.",
    description:
      "Cải bó xôi trồng nhà màng theo quy trình VietGAP tại Đơn Dương. Rau được cắt khi trời còn sương, rửa sơ, để ráo và đóng túi thoáng khí.\n\n**Gợi ý dùng:** xào tỏi, nấu canh tôm, xay sinh tố xanh.\n\n**Bảo quản:** ngăn mát 2–5°C, dùng trong 3 ngày.",
    featured: true,
  },
  {
    slug: "rau-cu-tong-hop",
    name: "Giỏ rau củ gia đình",
    category: "rau-cu-qua",
    unit: "giỏ 3kg",
    price: 189000,
    salePrice: 165000,
    origin: "Lâm Đồng & Củ Chi",
    image: img(photos.vegWhite),
    shortDesc: "Đủ rau củ cho 4 người ăn trong 3 ngày, thay đổi theo mùa.",
    description:
      "Mỗi giỏ gồm 8–10 loại rau củ đang vào vụ: cà chua, cà rốt, súp lơ, đậu que, ớt chuông, khoai tây, rau lá và gia vị tươi. Thành phần thay đổi theo mùa để luôn ngon nhất.\n\nPhù hợp cho gia đình bận rộn muốn đặt một lần cho cả nửa tuần.",
    featured: true,
  },
  {
    slug: "sup-lo-xanh",
    name: "Súp lơ xanh",
    category: "rau-cu-qua",
    unit: "kg",
    price: 58000,
    origin: "Đà Lạt, Lâm Đồng",
    image: img(photos.broccoliCrates),
    shortDesc: "Bông chắc, màu xanh đậm, không dập úng.",
    description: "Súp lơ xanh Đà Lạt, chọn bông 350–500g. Luộc, xào hoặc nướng đều giữ được độ giòn.",
  },
  {
    slug: "mang-tay-xanh",
    name: "Măng tây xanh",
    category: "rau-cu-qua",
    unit: "500g",
    price: 85000,
    origin: "Ninh Thuận",
    image: img(photos.asparagus),
    shortDesc: "Thân mập, đầu búp kín, ngọt khi xào hoặc áp chảo.",
    description: "Măng tây xanh Ninh Thuận, cắt tỉa sẵn phần gốc xơ. Bó 500g, tươi trong 4 ngày ở ngăn mát.",
  },
  {
    slug: "dua-leo-ca-rot-cu-chi",
    name: "Combo dưa leo & cà rốt",
    category: "rau-cu-qua",
    unit: "kg",
    price: 39000,
    origin: "Củ Chi, TP.HCM",
    image: img(photos.cucumberCarrot),
    shortDesc: "Hái trong ngày từ vườn đối tác Củ Chi.",
    description: "Mỗi kg gồm khoảng 500g dưa leo và 500g cà rốt. Thích hợp ăn sống, làm gỏi, nước ép.",
  },
  {
    slug: "xoai-cat-hoa-loc",
    name: "Xoài cát Hòa Lộc",
    category: "trai-cay",
    unit: "kg",
    price: 95000,
    origin: "Cái Bè, Tiền Giang",
    image: img(photos.mango),
    shortDesc: "Chín cây, thịt vàng mịn, thơm đặc trưng.",
    description: "Xoài cát Hòa Lộc loại 1, trái 400–550g. Giao trái già, chín tự nhiên sau 1–2 ngày.",
    featured: true,
  },
  {
    slug: "thanh-long-ruot-do",
    name: "Thanh long ruột đỏ",
    category: "trai-cay",
    unit: "kg",
    price: 45000,
    salePrice: 39000,
    origin: "Chợ Gạo, Tiền Giang",
    image: img(photos.dragonfruit),
    shortDesc: "Ngọt thanh, ruột đỏ đậm, trái đều 400g.",
    description: "Thanh long ruột đỏ trồng theo VietGAP, cắt cuống sạch, không xử lý chất bảo quản.",
  },
  {
    slug: "dua-queo-tien-giang",
    name: "Dứa Queen Tiền Giang",
    category: "trai-cay",
    unit: "trái",
    price: 25000,
    origin: "Tân Phước, Tiền Giang",
    image: img(photos.pineapple),
    shortDesc: "Mắt nhỏ, ngọt đậm, thơm lâu.",
    description: "Dứa Queen (khóm) trái 900g–1,1kg. Có thể gọt sẵn theo yêu cầu khi đặt hàng.",
  },
  {
    slug: "dau-tay-da-lat",
    name: "Dâu tây Đà Lạt",
    category: "trai-cay",
    unit: "hộp 500g",
    price: 120000,
    origin: "Đà Lạt, Lâm Đồng",
    image: img(photos.strawberry),
    shortDesc: "Giống Mỹ Đá, trái to, chua ngọt cân bằng.",
    description: "Dâu tây trồng giá thể trong nhà kính, hái chọn trái chín 80%. Đóng hộp có lót giấy thấm.",
  },
  {
    slug: "thit-bo-than-ngoai",
    name: "Thăn ngoại bò",
    category: "thit",
    unit: "500g",
    price: 245000,
    origin: "Trang trại đối tác, Tây Ninh",
    image: img(photos.steak),
    shortDesc: "Cắt miếng dày 2,5cm, vân mỡ đều, hợp áp chảo.",
    description:
      "Thăn ngoại bò được pha lóc tại xưởng đạt chuẩn HACCP, đóng gói hút chân không và giữ 0–4°C suốt quá trình giao.\n\n**Gợi ý:** áp chảo lửa lớn 2 phút mỗi mặt, nghỉ 5 phút trước khi cắt.",
    featured: true,
  },
  {
    slug: "thit-heo-nac-dui",
    name: "Thịt heo nạc đùi",
    category: "thit",
    unit: "kg",
    price: 135000,
    origin: "Đồng Nai",
    image: img(photos.porkRaw),
    shortDesc: "Heo nuôi thả, giết mổ trong đêm, giao trước 10 giờ sáng.",
    description: "Thịt heo có tem truy xuất nguồn gốc, kiểm dịch thú y đầy đủ. Có thể thái lát, xay hoặc để nguyên miếng.",
  },
  {
    slug: "suon-non-heo",
    name: "Sườn non heo",
    category: "thit",
    unit: "kg",
    price: 189000,
    origin: "Đồng Nai",
    image: img(photos.ribs),
    shortDesc: "Sườn non chặt khúc 4cm, nhiều thịt, ít xương ống.",
    description: "Sườn non phù hợp nướng, ram mặn, nấu canh chua. Đóng khay 500g hoặc 1kg.",
  },
  {
    slug: "set-thit-nuong-cuoi-tuan",
    name: "Set nướng cuối tuần",
    category: "thit",
    unit: "set 1,2kg",
    price: 459000,
    salePrice: 419000,
    origin: "Tổng hợp",
    image: img(photos.meatBoard),
    shortDesc: "Bò, heo, xúc xích và rau ăn kèm cho 4–5 người.",
    description: "Gồm bò thăn, ba chỉ heo, xúc xích tươi, nấm, cà chua và gia vị ướp riêng. Giao kèm hướng dẫn nướng.",
    featured: true,
  },
  {
    slug: "ca-hoi-phi-le",
    name: "Cá hồi phi lê",
    category: "ca-hai-san",
    unit: "300g",
    price: 165000,
    origin: "Nhập khẩu Na Uy",
    image: img(photos.salmonFillet),
    shortDesc: "Phần lưng, còn da, cắt khi nhận đơn.",
    description: "Cá hồi Na Uy nhập nguyên con theo đường hàng không, phi lê tại xưởng và giữ lạnh 0–2°C. Ăn sống, áp chảo hay nướng đều được.",
    featured: true,
  },
  {
    slug: "ca-dieu-hong-nguyen-con",
    name: "Cá diêu hồng làm sạch",
    category: "ca-hai-san",
    unit: "con ~800g",
    price: 89000,
    origin: "Bè nuôi sông Tiền",
    image: img(photos.wholeFish),
    shortDesc: "Đánh vảy, bỏ mang ruột sẵn, sẵn sàng nấu.",
    description: "Cá diêu hồng nuôi bè nước chảy, thịt chắc, không mùi bùn. Làm sạch tại xưởng, đóng túi hút chân không.",
  },
  {
    slug: "hai-san-tong-hop",
    name: "Mẹt hải sản tươi",
    category: "ca-hai-san",
    unit: "mẹt 1,5kg",
    price: 590000,
    origin: "Cảng cá Vũng Tàu",
    image: img(photos.seafoodIce),
    shortDesc: "Tôm, mực, nghêu, cá theo con nước về sáng nay.",
    description: "Thành phần thay đổi theo chuyến tàu: tôm sú, mực lá, nghêu, cá thu cắt khúc. Ướp đá vảy suốt quá trình vận chuyển.",
  },
];

export const seedPosts = [
  {
    slug: "cach-chon-rau-tuoi-o-cho",
    title: "5 cách nhận biết rau còn tươi khi đi chợ",
    excerpt: "Nhìn cuống, sờ lá, ngửi mùi: những dấu hiệu đơn giản giúp bạn chọn đúng rau vừa hái.",
    category: "Mẹo chọn thực phẩm",
    cover: img(photos.vegPile),
    content: `Rau tươi không chỉ ngon hơn mà còn giữ được nhiều vitamin hơn. Dưới đây là những dấu hiệu mà đội thu mua của Thiên Hưng Thịnh dùng mỗi sáng.

## 1. Nhìn vết cắt ở cuống

Vết cắt còn ướt, màu sáng nghĩa là rau mới cắt trong vài giờ. Cuống thâm, khô hoặc đã se lại là rau để qua ngày.

## 2. Lá căng, không mềm rũ

Rau lá tươi có độ căng tự nhiên. Khi cầm lên, lá đứng chứ không rũ xuống.

## 3. Mùi thơm nhẹ, không hăng

Rau tươi có mùi đặc trưng nhẹ. Mùi hăng hoặc chua là dấu hiệu rau bắt đầu hỏng.

## 4. Không quá bóng, không quá to bất thường

Lá bóng loáng hoặc to bất thường có thể do dùng thuốc kích thích. Hãy chọn rau có kích thước đều, màu tự nhiên.

## 5. Hỏi về nguồn gốc

Người bán đáng tin luôn trả lời được rau đến từ đâu và cắt lúc nào. Tại Thiên Hưng Thịnh, mỗi túi rau đều có tem ghi vùng trồng và ngày thu hoạch.

> Mẹo nhỏ: rau mua về nên để ráo, bọc giấy báo rồi cho vào ngăn mát để giữ tươi lâu hơn.`,
  },
  {
    slug: "bao-quan-ca-va-hai-san-tuoi",
    title: "Bảo quản cá và hải sản tươi đúng cách tại nhà",
    excerpt: "Cá, tôm, mực xuống cấp rất nhanh ở nhiệt độ thường. Vài mẹo đơn giản giúp giữ độ tươi lâu hơn.",
    category: "Mẹo chọn thực phẩm",
    cover: img(photos.seafoodIce),
    content: `Cá và hải sản là nhóm thực phẩm xuống cấp nhanh nhất. Chỉ cần vài giờ ở nhiệt độ thường, chất lượng đã giảm rõ rệt.

## Cho vào tủ lạnh ngay khi nhận hàng

Hải sản nên được cất vào ngăn mát hoặc ngăn đông càng sớm càng tốt. Đừng để trên bàn bếp trong lúc làm việc khác.

## Làm sạch trước khi trữ đông

Cá nên được đánh vảy, bỏ mang ruột, rửa sạch và để ráo trước khi chia phần, cho vào túi kín và trữ đông.

## Rã đông trong ngăn mát

Chuyển hải sản từ ngăn đông xuống ngăn mát từ tối hôm trước. Không rã đông bằng nước nóng.

> Cá tươi có mắt trong, mang đỏ, thịt chắc và đàn hồi khi ấn tay.`,
  },
  {
    slug: "thuc-don-tuan-cho-gia-dinh-4-nguoi",
    title: "Thực đơn 7 ngày cho gia đình 4 người với 1,2 triệu đồng",
    excerpt: "Một tuần ăn đủ rau, đạm và trái cây mà vẫn vừa túi tiền. Kèm danh sách đi chợ.",
    category: "Công thức",
    cover: img(photos.foodSpread),
    content: `Lên thực đơn trước giúp bạn tiết kiệm thời gian và hạn chế lãng phí. Đây là gợi ý của bếp trưởng đối tác.

## Nguyên tắc

- Mỗi bữa có đủ rau, đạm và tinh bột
- Xoay vòng thịt heo, bò, cá và trứng
- Ưu tiên rau củ đang vào mùa để giá tốt

## Gợi ý theo ngày

- **Thứ Hai:** cá diêu hồng kho tộ, canh cải bó xôi, dưa leo
- **Thứ Ba:** sườn non ram mặn, súp lơ xào tỏi
- **Thứ Tư:** bò xào măng tây, canh bí đỏ
- **Thứ Năm:** cá hồi áp chảo, salad rau củ
- **Thứ Sáu:** thịt heo luộc, rau muống xào, canh chua
- **Thứ Bảy:** set nướng cuối tuần
- **Chủ Nhật:** lẩu hải sản

Bạn có thể đặt **Giỏ rau củ gia đình** và chọn thêm thịt cá theo thực đơn trên ngay tại trang sản phẩm.`,
  },
  {
    slug: "thien-hung-thinh-dat-chung-nhan-haccp",
    title: "Thiên Hưng Thịnh được chứng nhận hệ thống HACCP",
    excerpt: "Hệ thống phân tích mối nguy và điểm kiểm soát tới hạn được IQS chứng nhận cho hoạt động cung cấp rau, củ quả, thịt, thủy hải sản.",
    category: "Tin công ty",
    cover: "/company/khu-so-che.jpg",
    content: `Công ty TNHH MTV Thực phẩm Thiên Hưng Thịnh đã được IQS Certification chứng nhận hệ thống HACCP theo tiêu chuẩn TCVN 5603:2008 (CXC 1-1969, Rev 5:2020), số chứng nhận IQS1509-HA-22.

## Phạm vi chứng nhận

Cung cấp thực phẩm rau, củ quả, thịt, thủy hải sản.

## Ý nghĩa với khách hàng

HACCP giúp kiểm soát các mối nguy về an toàn thực phẩm ở từng công đoạn: nhập hàng, sơ chế, bảo quản và vận chuyển. Đây là yêu cầu quan trọng với các bếp ăn công nghiệp và doanh nghiệp chế biến thực phẩm.

Xem bản scan chứng nhận tại trang [Chứng nhận](/chung-nhan).`,
  },
  {
    slug: "cung-cap-thuc-pham-cho-bep-an-cong-nghiep",
    title: "Cung cấp thực phẩm cho bếp ăn công nghiệp: những điều cần lưu ý",
    excerpt: "Bếp ăn công nghiệp cần thực phẩm an toàn, đúng giờ và ổn định về giá. Đây là cách Thiên Hưng Thịnh đáp ứng.",
    category: "Dịch vụ",
    cover: "/company/xe-van-chuyen.jpg",
    content: `Bếp ăn công ty và nhà máy phục vụ số lượng lớn suất ăn mỗi ngày, nên nguồn nguyên liệu phải an toàn, đúng giờ và ổn định.

## Đúng giờ theo ca

Hàng được giao bằng xe của công ty, kịp để bếp sơ chế cho bữa ăn của người lao động.

## Hồ sơ đầy đủ

Thiên Hưng Thịnh có chứng nhận HACCP, bảo hiểm trách nhiệm sản phẩm và xuất hóa đơn VAT cho doanh nghiệp.

## Giá bán buôn

Liên kết trực tiếp với nhà vườn giúp giá ổn định hơn, phù hợp ngân sách suất ăn.

Liên hệ hotline để nhận bảng giá sỉ.`,
  },
];
