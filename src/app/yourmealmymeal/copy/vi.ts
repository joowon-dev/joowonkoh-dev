import type { Copy } from "./types";

const vi: Copy = {
  appName: "Cơm bạn, cơm mình",
  quote: ["“", "”"],
  store: { download: "Tải về" },

  landing: {
    meta: {
      title: "Cơm bạn, cơm mình",
      description:
        "Ứng dụng giúp bạn lấp từng ô trên khay cơm bằng ảnh bữa sáng, trưa, tối và cùng gia đình, bạn bè quan tâm nhau. Trang giới thiệu và hỗ trợ của ứng dụng “Cơm bạn, cơm mình” trên iOS và Android.",
      ogTitle: "Cơm bạn, cơm mình — Thay vì hỏi “Ăn cơm chưa?”",
      ogDescription:
        "Ứng dụng giúp bạn lấp từng ô trên khay cơm bằng ảnh bữa sáng, trưa, tối và cùng gia đình, bạn bè quan tâm nhau.",
      ogAlt: "Ảnh giới thiệu “Cơm bạn, cơm mình”: khay cơm trắng trên nền vàng lòng đỏ trứng, chỉ ô bữa trưa được tô màu cà chua",
    },
    trayTitle: "Khay cơm của “Cơm bạn, cơm mình”",
    greetings: ["Hôm nay ăn gì thế?", "Ăn uống đầy đủ chưa?", "Bữa trưa ngon không?", "Bữa tối nay, như đang ăn cùng nhau"],
    tagline: "Chỉ một tấm ảnh bữa ăn, chia sẻ khay cơm hôm nay với gia đình, bạn bè.",
    together: {
      title: "Mâm cơm chung",
      lead: "Khay cơm của 2–12 người tụ lại bằng mã mời được đặt chung một mâm. Ai chưa ăn, không cần hỏi cũng thấy.",
    },
    featuresTitle: "Bạn có thể làm gì",
    features: [
      { title: "Từng ô một", tail: "Chụp hoặc chọn từ album, đặt gọn vào ô" },
      { title: "Tự chọn khung ảnh", tail: "Kéo, phóng to để món ăn không bị cắt" },
      { title: "Ô trống thì Chọc", tail: "Chưa ăn thì khẽ chọc một cái" },
      { title: "Một khay cơm thôi", tail: "Đăng một lần, hiện ở mọi nhóm" },
      { title: "Cảm xúc · Bình luận", tail: "Một câu “Trông ngon quá” là đủ" },
      { title: "Cả ngày trong một ảnh", tail: "Lưu khay cơm hôm đó vào thư viện ảnh" },
    ],
    statement: { before: "Thay vì hỏi “Ăn cơm chưa?”, ", em: "ô trống", after: " sẽ lên tiếng trước." },
    story: [
      "Với người sống một mình, bữa ăn thường là thứ đầu tiên bị qua loa. Cách duy nhất để biết là gọi điện hỏi, và câu trả lời hầu như luôn là “Ăn rồi”.",
      "Vì vậy, thay vì hỏi, chúng tôi làm cho mọi người nhìn thấy được. Đây không phải ứng dụng tự động hóa lời cằn nhằn, mà là ứng dụng giúp bớt công hỏi han nhau. Vì thế nó không trách móc ô trống. Mỗi ngày có ba bữa chính, bữa phụ chỉ là thêm vào.",
    ],
    faqTitle: "Câu hỏi thường gặp",
    faq: [
      {
        q: "Ai có thể xem ảnh của tôi?",
        a: "Chỉ những người cùng nhóm với bạn. Giới hạn này được đặt ngay trong cơ sở dữ liệu chứ không phải trên giao diện ứng dụng, nên dù có sửa ứng dụng cũng không lấy được bữa ăn của người khác. Kho ảnh là riêng tư và liên kết xem ảnh chỉ có hiệu lực trong thời gian ngắn.",
      },
      {
        q: "Tôi có thể vào cả nhóm gia đình lẫn nhóm bạn bè không?",
        a: "Được. Mỗi người chỉ có một khay cơm, nên đăng bữa sáng một lần là nó hiện ở tất cả các nhóm bạn tham gia. Không cần đăng riêng cho từng nhóm.",
      },
      {
        q: "Tôi có thể gửi Chọc bao nhiêu lần?",
        a: "Để không thành “bom thông báo”, máy chủ đếm số lần mỗi ngày. Dùng hết thì bạn có thể xem một quảng cáo ngắn để nhận thêm vài lần, và việc này cũng có giới hạn mỗi ngày. Ô bữa phụ chỉ là thêm vào nên không Chọc được.",
      },
      {
        q: "Ứng dụng có quảng cáo không?",
        a: "Có một dòng quảng cáo được vẽ hợp với giao diện ứng dụng ở phía trên màn hình Máy ảnh, Nhóm và Tôi, quảng cáo toàn màn hình thỉnh thoảng hiện ra sau khi bạn xem xong ảnh hoặc đăng ảnh xong, và quảng cáo có thưởng chỉ xem khi bạn muốn nhận thêm lượt Chọc. Chúng tôi cũng thu thập số liệu sử dụng để cải thiện ứng dụng. Chi tiết có trong Chính sách quyền riêng tư.",
      },
      {
        q: "Xóa tài khoản thì sẽ thế nào?",
        a: "Bạn có thể xóa ngay trong ứng dụng. Mọi ảnh và ghi chép đã đăng sẽ biến mất và không thể khôi phục. Nhóm bạn tạo sẽ được chuyển cho người ở lâu nhất trong số những người còn lại; nếu không còn ai, nhóm cũng bị xóa theo.",
      },
    ],
    closing: {
      title: "Bữa tối nay, như đang ăn cùng nhau",
      body: "Nếu có góp ý tính năng hay câu hỏi, cứ gửi email cho chúng tôi bất cứ lúc nào nhé.",
      privacy: "Chính sách quyền riêng tư",
      deleteAccount: "Hướng dẫn xóa tài khoản",
    },
  },

  join: {
    meta: {
      title: "Ăn cơm chưa? · Cơm bạn, cơm mình",
      description:
        "Bạn được mời vào mâm cơm. Hãy ghi lại bữa ăn hôm nay lên khay cơm. Sao chép mã mời và nhập vào ứng dụng để vào nhóm.",
      ogTitle: "Ăn cơm chưa?",
      ogDescription: "Bạn được mời vào mâm cơm · Hãy ghi lại bữa ăn hôm nay lên khay cơm",
      ogAlt: "Ảnh lời mời: khay cơm trắng với bốn ô còn trống ở giữa nền vàng nhạt, hai bên là thìa màu cà chua và nĩa màu bạc hà",
    },
    trayTitle: "Khay cơm trống, chưa có gì",
    title: "Ăn cơm chưa?",
    sub: "Ghi lại bữa ăn hôm nay lên khay cơm nhé!",
    pill: "Được mời vào mâm cơm · Cùng lấp đầy",
    step1: "Sao chép mã mời",
    copyAria: "Sao chép mã mời {code}",
    noCodeAria: "Không có mã mời",
    copied: "Đã sao chép!",
    missing: ["Liên kết không có mã mời hoặc bị cắt mất.", "Hãy xin lại mã từ người đã mời bạn."],
    step2: "Cài ứng dụng rồi nhập mã",
    hint: { before: "Tab ", tab: "Nhóm", after: " ở dưới", add: "Thêm nhóm", join: "Vào nhóm bằng mã mời" },
    openInApp: "Đã có ứng dụng? · Mở trong ứng dụng",
    limit: "Mỗi nhóm tối đa 12 người. Đủ người rồi thì không vào được.",
    about: "Giới thiệu",
    privacy: "Quyền riêng tư",
  },

  shell: {
    homeAria: "Về trang đầu Cơm bạn, cơm mình",
    about: "Giới thiệu",
    privacy: "Quyền riêng tư",
    terms: "Điều khoản sử dụng",
    deleteAccount: "Xóa tài khoản",
    language: "Ngôn ngữ",
  },

  legal: {
    badge: "Cơm bạn, cơm mình · Legal",
    updated: "Cập nhật lần cuối",
    koreanPrevails: "Đây là bản dịch; nếu có khác biệt, bản tiếng Hàn sẽ được ưu tiên.",
    koreanLink: "Xem bản tiếng Hàn",
  },

  privacy: {
    title: "Chính sách quyền riêng tư của Cơm bạn, cơm mình",
    description:
      "Hướng dẫn về thông tin mà ứng dụng “Cơm bạn, cơm mình” trên iOS và Android xử lý, ai có thể xem ảnh và ghi chép bữa ăn, và cách xóa tài khoản.",
    updatedAt: "Ngày 30 tháng 11 năm 2026",
    sections: [
      {
        h: "1. Tổng quan",
        blocks: [
          {
            p: "“Cơm bạn, cơm mình” (네밥내밥, sau đây gọi là “Ứng dụng”) là ứng dụng iOS và Android giúp ghi lại bữa ăn hôm nay bằng ảnh và chia sẻ với những người cùng nhóm. Chính sách này giải thích thông tin mà Ứng dụng xử lý, mục đích xử lý và các lựa chọn của người dùng.",
          },
          { p: "Tóm tắt như sau." },
          {
            ul: [
              "Ảnh và ghi chép bữa ăn **chỉ hiển thị với những người cùng nhóm với bạn**.",
              "Ứng dụng hiển thị **quảng cáo gốc (native), quảng cáo toàn màn hình và quảng cáo có thưởng của Google AdMob**. Quảng cáo gốc hiện thành một dòng được vẽ hợp với giao diện Ứng dụng ở phía trên màn hình Máy ảnh, Nhóm và Tôi; quảng cáo toàn màn hình thỉnh thoảng hiện ra chiếm cả màn hình sau khi bạn xem xong ảnh hoặc đăng ảnh xong; quảng cáo có thưởng do người dùng tự chọn xem khi đã dùng hết lượt Chọc. Ứng dụng dùng Google Analytics for Firebase để thống kê sử dụng. Tên, email, ảnh và ghi chép bữa ăn không được chuyển cho các dịch vụ này.",
              "Trên iOS, sau khi đăng nhập, Ứng dụng sẽ **hỏi trước bạn có cho phép theo dõi quảng cáo hay không**; dù từ chối, bạn vẫn dùng được mọi tính năng của Ứng dụng.",
              "Bạn có thể **tự xóa tài khoản ngay trong Ứng dụng**; khi xóa, ảnh và ghi chép cũng bị xóa theo.",
              "Trong **Quán ăn cùng nhau** (không gian thời gian thực để cùng ngồi ăn mà không cần trò chuyện), tên, nhân vật và chuyển động của bạn hiển thị với những người cùng phòng. Ở quán ăn một mình, nơi ai cũng vào được, ảnh **chỉ hiển thị khi bạn bật “Cho xem cơm của mình”**.",
            ],
          },
          { p: "Mọi thắc mắc xin vui lòng liên hệ [contact@joowonkoh.com](contact)." },
        ],
      },
      {
        h: "2. Thông tin thu thập",
        blocks: [
          {
            ul: [
              "**Địa chỉ email** — Nhận qua đăng nhập Apple hoặc Google. Chỉ dùng để xác định người đăng nhập là ai.",
              "**Tên hiển thị** — Tên mà những người trong nhóm nhìn thấy. Người dùng tự đặt và có thể sửa bất cứ lúc nào.",
              "**Ảnh bữa ăn** — Ảnh do người dùng tự chụp hoặc chọn từ album. Đây chính là mục đích của Ứng dụng.",
              "**Ngày và bữa ăn** — Cần để xác định đó là bữa nào của ngày nào.",
              "**Mã thông báo đẩy (push token) của thiết bị** — Lưu lại để biết gửi thông báo đến đâu.",
              "**Bình luận** — Nội dung để lại dưới bữa ăn của người cùng nhóm. Chỉ hiển thị với người trong nhóm đó.",
              "**Ảnh đại diện** — Ảnh do người dùng tự tải lên. Chỉ hiển thị với những người cùng nhóm với bạn.",
              "**Ghi nhận báo cáo và chặn** — Ai đã báo cáo nội dung gì và vì sao, đã chặn ai. Chỉ dùng để xử lý nội dung không phù hợp.",
              "**Mã định danh tài khoản** — Chuỗi ký tự ngẫu nhiên được tạo tự động khi đăng ký. Chỉ dùng để liên kết ảnh và ghi chép với chủ sở hữu, và khác với tên hay email, nó không hiện trên màn hình.",
              "**Biệt danh** — Tên bạn tự đặt cho người cùng nhóm. Chỉ người đặt mới thấy, người được đặt biệt danh sẽ không biết.",
              "**Khóa tiện ích và mã thông báo đẩy của tiện ích** — Khi bạn dùng tiện ích (widget) trên màn hình chính, được lưu theo từng thiết bị để tiện ích lấy khay cơm hôm nay của những người đã chọn và vẽ lại khi có bữa ăn mới được đăng. Bị xóa cùng khi bạn đăng xuất hoặc xóa tài khoản.",
              "**Thông tin sử dụng Quán ăn cùng nhau** — Quán đã vào và chỗ đã ngồi, vị trí đã đi qua, lời chào đã nhấn (như “Chúc ngon miệng!”), bữa ăn trên khay cơm đang mang theo và ảnh đã chọn. Chỉ dùng để hiển thị với người cùng phòng trong lúc bạn ở trong phòng, và bị xóa khi bạn rời phòng. Nếu vào với tư cách khách bằng trình duyệt bên ngoài Ứng dụng, một mã định danh khách ngẫu nhiên sẽ được lưu trên thiết bị đó.",
            ],
          },
          { p: "Các thông tin sau được xử lý cho quảng cáo và thống kê sử dụng." },
          {
            ul: [
              "**Thông tin sử dụng ứng dụng** — Màn hình đã xem và tính năng đã nhấn, ID phiên bản ứng dụng (app instance ID), loại thiết bị và hệ điều hành, khu vực ước lượng. Dùng để biết tính năng nào được sử dụng và cải thiện ứng dụng; do Google Analytics for Firebase xử lý.",
              "**Mã định danh quảng cáo và thông tin quảng cáo** — IDFA trên iOS hoặc ID quảng cáo trên Android, thông tin hiển thị và nhấp quảng cáo. Dùng để hiển thị quảng cáo và đo hiệu quả; do Google AdMob xử lý. Trên iOS, nếu bạn từ chối “Cho phép ứng dụng theo dõi”, IDFA sẽ không được dùng và quảng cáo không cá nhân hóa sẽ được hiển thị.",
            ],
          },
          {
            p: "Ứng dụng không truy cập vị trí chính xác, danh bạ, lịch sử cuộc gọi, thông tin sức khỏe hay thông tin thanh toán.",
          },
          { p: "Việc thanh toán cho gói đăng ký “Gỡ quảng cáo” do Apple App Store hoặc Google Play xử lý, và Ứng dụng không nhận số thẻ hay thông tin phương thức thanh toán nào khác. Để kiểm tra bạn có đang đăng ký hay không và cho phép bạn tiếp tục dùng gói trên nhiều thiết bị, mã định danh tài khoản và lịch sử mua của bạn (sản phẩm đăng ký, thời điểm mua và hết hạn, mã định danh giao dịch của cửa hàng) được gửi đến RevenueCat, một dịch vụ quản lý gói đăng ký." },
        ],
      },
      {
        h: "3. Ai có thể xem",
        blocks: [
          {
            p: "Ảnh và ghi chép bữa ăn chỉ hiển thị với những người cùng nhóm. Giới hạn này **được đặt ngay trong cơ sở dữ liệu** (Row Level Security) chứ không phải trên giao diện ứng dụng, nên dù sửa ứng dụng hay trực tiếp giả lập kết nối cũng không lấy được bữa ăn của người khác.",
          },
          { p: "Kho ảnh là riêng tư, và liên kết để xem ảnh chỉ có hiệu lực trong thời gian ngắn." },
          {
            p: "Mã thông báo đẩy được lưu trong một bảng riêng mà chỉ chính bạn đọc được. Ngay cả người cùng nhóm cũng không thấy. Lý do là ai biết mã này có thể gửi thông báo tùy ý đến thiết bị đó.",
          },
          {
            p: "Bình luận và cảm xúc **chỉ hiển thị trong nhóm nơi chúng được để lại**. Dù cùng một bức ảnh, người ở nhóm khác cũng không thấy. Nội dung đã báo cáo hoặc chặn sẽ không còn hiển thị với người báo cáo hoặc chặn kể từ lúc đó.",
          },
          {
            p: "Tiện ích trên màn hình chính tuân theo cùng quy tắc với màn hình ứng dụng. Vì tiện ích cũng có thể hiện trên màn hình khóa, phạm vi được thu hẹp thêm một bước để ảnh của người đã chặn bạn cũng không hiển thị.",
          },
          {
            p: "Trong **Quán ăn cùng nhau**, những người cùng phòng sẽ thấy theo thời gian thực tên hiển thị của bạn (khách từ bên ngoài Ứng dụng hiện là “Khách”), màu nhân vật, chỗ ngồi và chuyển động, và lời chào. Không có tính năng trò chuyện.",
          },
          {
            ul: [
              "**Bàn nhóm** chỉ những người trong nhóm đó mới vào được. Máy chủ kiểm tra đăng nhập và tư cách thành viên nhóm. Người trong nhóm sẽ thấy ảnh bữa ăn hôm nay mà mỗi người tự chọn.",
              "**Quán ăn một mình** ai cũng vào được nên ảnh **mặc định không hiển thị** mà hiện thành hình vẽ cơm, canh và món ăn kèm. Chỉ khi bạn bật “Cho người trong quán xem cơm của mình”, ảnh đã chọn cho khay cơm mới được gửi tới những người trong phòng đó qua địa chỉ chỉ có hiệu lực trong một giờ. Bạn có thể tắt bất cứ lúc nào.",
              "Bạn có thể dùng “Ẩn” để không nhìn thấy người khác nữa.",
            ],
          },
        ],
      },
      {
        h: "4. Dịch vụ bên thứ ba",
        blocks: [
          {
            p: "Ứng dụng không bán thông tin cá nhân. Tên, email, ảnh và ghi chép bữa ăn không được cung cấp cho bên thứ ba vì mục đích quảng cáo hay phân tích. Các dịch vụ Ứng dụng sử dụng như sau.",
          },
          {
            ul: [
              "**Supabase** — Đăng nhập và lưu trữ dữ liệu. Máy chủ đặt tại Hàn Quốc (Seoul).",
              "**Cloudflare R2** — Lưu ảnh bữa ăn và ảnh đại diện. Được lưu riêng tư tại khu vực châu Á – Thái Bình Dương, và sau khi xác nhận quyền xem, ảnh được cung cấp qua địa chỉ chỉ có hiệu lực trong một giờ.",
              "**Expo** — Gửi thông báo. iOS đi qua Apple APNs, Android đi qua Google FCM. Nội dung thông báo và mã thiết bị được chuyển đi.",
              "**Apple / Google** — Đăng nhập. Nhận địa chỉ email.",
              "**Apple App Store / Google Play** — thanh toán và quản lý gói đăng ký “Gỡ quảng cáo”. Thông tin thanh toán do từng cửa hàng xử lý và không được chuyển cho Ứng dụng.",
              "**RevenueCat** — kiểm tra và quản lý trạng thái gói đăng ký “Gỡ quảng cáo”. Thông tin được gửi gồm mã định danh tài khoản, lịch sử mua (sản phẩm đăng ký, thời điểm mua và hết hạn, mã định danh giao dịch của cửa hàng), loại thiết bị và hệ điều hành, phiên bản ứng dụng và quốc gia. Máy chủ đặt tại Hoa Kỳ.",
              "**Google AdMob** — Quảng cáo gốc (native), quảng cáo toàn màn hình và quảng cáo có thưởng. Mã định danh quảng cáo, thông tin hiển thị và nhấp quảng cáo, thông tin thiết bị được chuyển đi.",
              "**Google Analytics for Firebase** — Thống kê sử dụng. Thông tin sử dụng ứng dụng, ID phiên bản ứng dụng, thông tin thiết bị được chuyển đi.",
              "**Cloudflare Workers và Durable Objects** — Màn hình Quán ăn cùng nhau và kết nối thời gian thực. Xử lý tên hiển thị, chỗ ngồi, chuyển động, lời chào trong lúc bạn ở trong phòng, cùng địa chỉ ảnh mà bạn đã chọn cho xem, và xóa khi bạn rời phòng. Một phần nhật ký yêu cầu được lưu vài ngày để sửa lỗi.",
              "**Apple APNs (tiện ích)** — Báo cho tiện ích iOS qua mã thông báo đẩy của tiện ích để vẽ lại khi có bữa ăn mới được đăng.",
            ],
          },
          {
            p: "Bạn có thể xem cách Google xử lý các thông tin này tại [Cách Google sử dụng dữ liệu từ các trang web và ứng dụng của đối tác](google).",
          },
        ],
      },
      {
        h: "5. Thời gian lưu trữ",
        blocks: [
          {
            p: "Thông tin được lưu trong thời gian tài khoản còn tồn tại và bị xóa cùng khi bạn xóa tài khoản. Không có bản sao nào được lưu riêng. Số liệu thống kê sử dụng không gắn với tài khoản và sẽ bị xóa sau 2 tháng theo cài đặt mặc định của Google Analytics.",
          },
          {
            p: "Chỗ ngồi, chuyển động, lời chào và địa chỉ ảnh trong Quán ăn cùng nhau bị xóa khi bạn rời phòng; chỉ giữ lại số người đang có mặt ở mỗi quán.",
          },
        ],
      },
      {
        h: "6. Xóa tài khoản",
        blocks: [
          { p: "Bạn có thể xóa ngay trong Ứng dụng: **Tôi > Xóa tài khoản**." },
          {
            p: "Khi xóa, hồ sơ và tên hiển thị, ảnh đại diện, tệp ảnh đã đăng, ghi chép bữa ăn, bình luận, cảm xúc, ghi nhận báo cáo và chặn, tư cách thành viên nhóm, mã thông báo đẩy, biệt danh (do bạn đặt và người khác đặt cho bạn), khóa tiện ích và mã thông báo đẩy của tiện ích đều bị xóa và không thể khôi phục.",
          },
          {
            p: "Nhóm bạn tạo sẽ được chuyển cho người ở lâu nhất trong số những người còn lại. Nếu không còn ai, nhóm cũng bị xóa theo. Một người rời đi không làm mất nhóm của những người khác.",
          },
        ],
      },
      {
        h: "7. Quyền của người dùng",
        blocks: [
          {
            ul: [
              "Bạn có thể sửa tên hiển thị trong Ứng dụng bất cứ lúc nào.",
              "Bạn có thể xóa ngay tài khoản và mọi ghi chép theo cách ở mục 6 bên trên. Nếu đã gỡ Ứng dụng, vui lòng xem [Hướng dẫn xóa tài khoản](deleteAccount).",
              "Bạn có thể bỏ chặn bất cứ lúc nào tại tab Tôi > Người đã chặn.",
              "Bạn có thể tắt thông báo bất cứ lúc nào trong cài đặt thiết bị.",
              "Bạn có thể tắt theo dõi quảng cáo hoặc xóa ID quảng cáo bất cứ lúc nào: trên iOS tại Cài đặt > Quyền riêng tư & Bảo mật > Theo dõi, trên Android tại Cài đặt > Google > Quảng cáo.",
              "Các yêu cầu xem, chỉnh sửa hoặc xóa khác, vui lòng liên hệ qua địa chỉ email ở trên.",
            ],
          },
        ],
      },
      {
        h: "8. Thông tin cá nhân của trẻ em",
        blocks: [
          {
            p: "Ứng dụng không dành cho trẻ em dưới 14 tuổi và không cố ý thu thập thông tin từ người dùng ở độ tuổi này.",
          },
        ],
      },
      {
        h: "9. Thay đổi chính sách",
        blocks: [
          {
            p: "Chính sách này có thể được sửa đổi để phản ánh thay đổi của pháp luật hoặc dịch vụ. Khi các mục thông tin được xử lý có thay đổi, chúng tôi sẽ cập nhật chính sách này trước khi phát hành phiên bản có tính năng đó và sửa ngày “Cập nhật lần cuối” cùng lúc.",
          },
        ],
      },
    ],
  },

  terms: {
    title: "Điều khoản sử dụng của Cơm bạn, cơm mình",
    description:
      "Hướng dẫn về điều kiện sử dụng, phạm vi trách nhiệm và thông tin đơn vị vận hành của “Cơm bạn, cơm mình”, ứng dụng chia sẻ ảnh bữa ăn với những người trong nhóm.",
    updatedAt: "Ngày 30 tháng 11 năm 2026",
    sections: [
      {
        h: "Điều 1 (Mục đích)",
        blocks: [
          {
            p: "Điều khoản này nhằm quy định điều kiện sử dụng ứng dụng iOS và Android “Cơm bạn, cơm mình” (sau đây gọi là “Dịch vụ”) do 바리바리스튜디오 (Baribari Studio) (người đại diện: 고주원 (Joowon Koh), sau đây gọi là “Đơn vị vận hành”) cung cấp, cùng quyền, nghĩa vụ và trách nhiệm của Đơn vị vận hành và người dùng.",
          },
        ],
      },
      {
        h: "Điều 2 (Nội dung Dịch vụ)",
        blocks: [
          {
            ol: [
              "Dịch vụ cung cấp tính năng để người dùng ghi lại ảnh bữa ăn và chia sẻ ảnh, cảm xúc, bình luận với những người cùng nhóm.",
              "Dịch vụ bao gồm các tính năng như tạo nhóm và mời, thông báo và Chọc, lịch ghi chép và ảnh ghép, tiện ích màn hình chính, Quán ăn cùng nhau (không gian thời gian thực để cùng ngồi ăn).",
              "Dịch vụ được cung cấp miễn phí, và quảng cáo được hiển thị trên màn hình Dịch vụ.",
              "Bạn có thể chọn gói đăng ký trả phí để gỡ quảng cáo (“Gỡ quảng cáo”). Điều kiện của gói này được quy định tại Điều 11.",
            ],
          },
        ],
      },
      {
        h: "Điều 3 (Hiệu lực và thay đổi Điều khoản)",
        blocks: [
          {
            ol: [
              "Điều khoản này có hiệu lực khi được đăng trên trang này, và người dùng được xem là đã đồng ý với Điều khoản khi đăng nhập vào Dịch vụ.",
              "Đơn vị vận hành có thể thay đổi Điều khoản trong phạm vi không trái với pháp luật liên quan. Khi thay đổi, ngày áp dụng và lý do sẽ được thông báo trên trang này từ 7 ngày trước ngày áp dụng; với thay đổi bất lợi cho người dùng, sẽ thông báo từ 30 ngày trước.",
              "Người dùng không đồng ý với Điều khoản đã thay đổi có thể ngừng sử dụng bằng cách xóa tài khoản.",
            ],
          },
        ],
      },
      {
        h: "Điều 4 (Tài khoản)",
        blocks: [
          {
            ol: [
              "Người dùng đăng nhập bằng tài khoản Apple hoặc Google để sử dụng Dịch vụ.",
              "Người dùng có thể xóa tài khoản bất cứ lúc nào ngay trong ứng dụng; khi xóa, ảnh và ghi chép đã đăng cũng bị xóa theo và không thể khôi phục. Cách làm chi tiết có tại [Hướng dẫn xóa tài khoản](deleteAccount).",
              "Việc xử lý thông tin cá nhân tuân theo [Chính sách quyền riêng tư](privacy).",
            ],
          },
        ],
      },
      {
        h: "Điều 5 (Nội dung do người dùng đăng)",
        blocks: [
          {
            ol: [
              "Quyền đối với nội dung người dùng đăng như ảnh, bình luận, tên thuộc về người dùng.",
              "Đơn vị vận hành chỉ sử dụng nội dung trong phạm vi cần thiết để cung cấp Dịch vụ (lưu trữ, hiển thị cho người cùng nhóm, tạo ảnh thu nhỏ, v.v.).",
              "Nội dung chỉ hiển thị với những người cùng nhóm; trong Quán ăn cùng nhau, nội dung hiển thị với người cùng phòng trong phạm vi người dùng đã chọn cho xem.",
            ],
          },
        ],
      },
      {
        h: "Điều 6 (Nghĩa vụ của người dùng)",
        blocks: [
          { p: "Người dùng không được đăng nội dung hoặc thực hiện hành vi như sau." },
          {
            ul: [
              "Nội dung khiêu dâm hoặc bạo lực, nội dung kích động thù ghét, phân biệt đối xử",
              "Nội dung quấy rối hoặc bôi nhọ danh dự người khác, xâm phạm thông tin cá nhân hoặc quyền hình ảnh của người khác",
              "Nội dung xâm phạm quyền tác giả hoặc quyền sở hữu trí tuệ khác của người khác",
              "Hành vi cản trở hoạt động bình thường của Dịch vụ, hoặc nhấn quảng cáo lặp đi lặp lại bằng cách gian lận",
            ],
          },
          {
            p: "Người dùng có thể báo cáo hoặc chặn nội dung hay người không phù hợp ngay trong ứng dụng. Đơn vị vận hành sẽ kiểm tra nội dung bị báo cáo và nếu vi phạm điều này, có thể xóa nội dung hoặc hạn chế việc sử dụng của người dùng đó.",
          },
        ],
      },
      {
        h: "Điều 7 (Quảng cáo)",
        blocks: [
          {
            ol: [
              "Để vận hành Dịch vụ, Đơn vị vận hành hiển thị quảng cáo gốc (native), quảng cáo toàn màn hình và quảng cáo có thưởng thông qua Google AdMob.",
              "Giao dịch hàng hóa, dịch vụ trong quảng cáo diễn ra giữa người dùng và nhà quảng cáo, và Đơn vị vận hành không chịu trách nhiệm về nội dung đó.",
              "Trong thời gian bạn dùng gói đăng ký trả phí tại Điều 11, quảng cáo gốc và quảng cáo toàn màn hình không được hiển thị, và các quyền lợi thường nhận được khi xem quảng cáo có thưởng sẽ được cung cấp mà không cần xem quảng cáo.",
            ],
          },
        ],
      },
      {
        h: "Điều 8 (Thay đổi và tạm ngừng Dịch vụ)",
        blocks: [
          {
            ol: [
              "Dịch vụ được cung cấp theo hiện trạng, và nội dung có thể thay đổi hoặc bị ngừng tùy theo nhu cầu vận hành, kỹ thuật.",
              "Khi chấm dứt Dịch vụ, chúng tôi sẽ cố gắng thông báo trước 30 ngày qua trang này và ứng dụng.",
            ],
          },
        ],
      },
      {
        h: "Điều 9 (Giới hạn trách nhiệm)",
        blocks: [
          {
            ol: [
              "Đơn vị vận hành không chịu trách nhiệm về nội dung người dùng đăng và tranh chấp giữa các người dùng, trừ trường hợp Đơn vị vận hành có lỗi cố ý hoặc lỗi nghiêm trọng.",
              "Đơn vị vận hành không chịu trách nhiệm về hậu quả phát sinh do không nhận được thông báo vì cài đặt thiết bị (tắt thông báo, chế độ im lặng, tiết kiệm pin, v.v.).",
              "Đơn vị vận hành không chịu trách nhiệm khi Dịch vụ bị gián đoạn do thiên tai hoặc sự kiện bất khả kháng tương tự.",
            ],
          },
        ],
      },
      {
        h: "Điều 10 (Giải quyết tranh chấp)",
        blocks: [
          {
            ol: [
              "Khi phát sinh tranh chấp liên quan đến việc sử dụng Dịch vụ, Đơn vị vận hành và người dùng sẽ thiện chí thương lượng để giải quyết.",
              "Nếu thương lượng không thành, có thể khởi kiện tại tòa án có thẩm quyền theo Luật Tố tụng Dân sự của Hàn Quốc. Điều khoản này tuân theo pháp luật Đại Hàn Dân Quốc.",
            ],
          },
        ],
      },
      {
        h: "Điều 11 (Gói đăng ký trả phí)",
        blocks: [
          {
            ol: [
              "“Gỡ quảng cáo” là gói đăng ký trả phí tự động gia hạn hằng tháng. Trong thời gian đăng ký, quảng cáo không hiển thị trên các màn hình của Dịch vụ. Giá được hiển thị trên màn hình mua và có thể khác nhau tùy quốc gia và cửa hàng ứng dụng.",
              "Việc thanh toán được thực hiện qua Apple App Store hoặc Google Play. Gói đăng ký gắn với tài khoản của bạn trong Dịch vụ, nên khi đăng nhập bằng cùng tài khoản, bạn có thể dùng không quảng cáo trên mọi thiết bị, dù là iOS hay Android. Việc đổi phương thức thanh toán, hủy và hoàn tiền được thực hiện tại cửa hàng mà bạn đã thanh toán.",
              "Nếu bạn không hủy ít nhất 24 giờ trước khi kỳ hiện tại kết thúc, gói đăng ký sẽ tự động gia hạn với cùng thời hạn và bạn bị tính giá đăng ký tại thời điểm đó. Bạn có thể hủy bất cứ lúc nào trong phần quản lý gói đăng ký của App Store hoặc Google Play; sau khi hủy, bạn vẫn dùng được đến hết kỳ đã thanh toán.",
              "Xóa tài khoản trong Dịch vụ hoặc gỡ ứng dụng không tự động hủy gói đăng ký. Để dừng, bạn phải tự hủy trong phần quản lý gói đăng ký của cửa hàng.",
              "Việc hoàn tiền tuân theo chính sách hoàn tiền của cửa hàng mà bạn đã thanh toán và được yêu cầu thông qua cửa hàng đó. Trường hợp pháp luật hiện hành trao cho bạn quyền rút lại giao dịch hoặc các quyền tương tự, Điều này không hạn chế các quyền đó.",
              "Khi giá hoặc nội dung của gói đăng ký thay đổi, bạn sẽ được thông báo trước theo thủ tục do cửa hàng quy định.",
            ],
          },
        ],
      },
      {
        h: "Thông tin đơn vị vận hành",
        blocks: [
          {
            ul: [
              "Tên cơ sở kinh doanh: 바리바리스튜디오 (Baribari Studio)",
              "Người đại diện: 고주원 (Joowon Koh)",
              "Số đăng ký kinh doanh: 895-14-03120",
              "Số đăng ký kinh doanh bán hàng từ xa: 2026-서울서초-3693",
              "Địa chỉ: 서울특별시 서초구 바우뫼로 91, 2층 가2호 (91 Baumoe-ro, 2F Ga-2, Seocho-gu, Seoul, Republic of Korea)",
              "Liên hệ: [contact@joowonkoh.com](contact)",
            ],
          },
        ],
      },
    ],
  },

  deleteAccount: {
    title: "Xóa tài khoản Cơm bạn, cơm mình",
    description:
      "Cách xóa tài khoản “Cơm bạn, cơm mình” cùng ảnh và ghi chép bữa ăn đã đăng. Bạn có thể xóa ngay trong ứng dụng, hoặc gửi yêu cầu qua email nếu không còn ứng dụng.",
    updatedAt: "Ngày 18 tháng 9 năm 2026",
    mailSubject: "[네밥내밥] Yêu cầu xóa tài khoản",
    sections: [
      {
        h: "Xóa ngay trong ứng dụng",
        blocks: [
          { p: "Đây là cách nhanh nhất. Không cần chờ xử lý yêu cầu, tài khoản bị xóa ngay tại chỗ." },
          {
            ol: [
              "Mở “Cơm bạn, cơm mình” và nhấn tab **Tôi** ở dưới màn hình.",
              "Nhấn **Xóa tài khoản**.",
              "Nhập **xóa** để xác nhận, nút sẽ được kích hoạt.",
            ],
          },
          {
            p: "Tab Tôi luôn hiển thị dù bạn không thuộc nhóm nào. Bạn có thể xóa ngay cả khi mới mở ứng dụng lần đầu và chỉ vừa đăng nhập.",
          },
        ],
      },
      {
        h: "Khi không còn ứng dụng",
        blocks: [
          {
            p: "Nếu bạn đã đổi thiết bị hoặc đã gỡ ứng dụng, vui lòng gửi yêu cầu qua email. Bạn cần gửi từ địa chỉ email đã dùng để đăng ký thì chúng tôi mới xác minh được danh tính.",
          },
          { p: "Gửi đến: [contact@joowonkoh.com](deleteMail)" },
          { p: "Chúng tôi sẽ xử lý trong vòng 7 ngày làm việc và phản hồi kết quả." },
        ],
      },
      {
        h: "Những gì bị xóa",
        blocks: [
          { p: "Các mục dưới đây bị xóa **ngay lập tức và không thể khôi phục**." },
          {
            ul: [
              "Tài khoản và thông tin đăng nhập (địa chỉ email, mã định danh tài khoản)",
              "Tên hiển thị",
              "Toàn bộ tệp ảnh bữa ăn đã đăng",
              "Ghi chép bữa ăn và ngày",
              "Cảm xúc đã để lại trên bữa ăn của người khác",
              "Tư cách thành viên nhóm",
              "Mã thông báo đẩy của thiết bị đã lưu để nhận thông báo",
            ],
          },
          {
            p: "Nhóm bạn tạo sẽ không biến mất. Nhóm được chuyển cho người ở lâu nhất trong số những người còn lại; nếu không còn ai, nhóm cũng bị xóa theo. Ghi chép của người khác không bị xóa theo.",
          },
        ],
      },
      {
        h: "Lưu lại bao lâu",
        blocks: [
          {
            p: "Không có thời gian lưu trữ riêng. Dữ liệu bị xóa vào thời điểm bạn nhấn xóa. Bản sao còn lại trên phương tiện sao lưu cũng sẽ biến mất trong tối đa 30 ngày theo chu kỳ sao lưu.",
          },
        ],
      },
      {
        h: "Xem thêm",
        blocks: [
          { p: "Chúng tôi thu thập thông tin gì và vì sao được ghi trong [Chính sách quyền riêng tư](privacy)." },
        ],
      },
    ],
  },
};

export default vi;
