const baseData = {
  groom: "Trung Đức",
  bride: "Ngọc Thảo",
  date: "29.12.26",
  initial: "D T",
  quote: "It's been a long time, see you at the \nwedding!",
  event: {
    title: "Happy Wedding",
    subtitle: "THIỆP MỜI CƯỚI CỦA CHÚNG MÌNH",
    inviteText: "Trân trọng kính mời",
    inviteName: "Bạn Trang và anh Nam",
    description: "ĐẾN DỰ BUỔI TIỆC CHUNG VUI CÙNG GIA ĐÌNH CHÚNG TÔI VÀO LÚC",
    dayLabel: "THỨ SÁU",
    time: "16:00",
    day: "28",
    month: "10",
    year: "26",
    lunar: "(Tức ngày 9 tháng 10 âm lịch)"
  },
  ceremony: {
    title: "NHÀ HÀNG TRỐNG ĐỒNG",
    address: "SỐ 9 - NGÁCH 2, NGÕ 33 ĐƯỜNG HÙNG VƯƠNG, PHƯỜNG VĨNH YÊN, TỈNH PHÚ THỌ",
    mapNote: "Địa điểm tổ chức",
    callText: "GỌI NGAY CHÚ RỂ\nGỌI NGAY CÔ DÂU",

    ceremonyTitle: "LỄ THÀNH HÔN\nĐƯỢC TỔ CHỨC VÀO",
    dayLabel: "THỨ BẢY",
    time: "18:00",
    note: "(Tại gia đình nhà trai)",
    date: "29.11.2025"
  },
  loveSection: {
    title: "Fall in Love \nWedding",
    subTitle: "My Lover",
    description: `Gửi đến bạn tấm thiệp cưới đầy yêu thương.
Những ai nhận được lời mời này đều là những người đặc biệt với bọn mình.
Mong bạn và gia đình sẽ đến chung vui.
Cùng chứng kiến khoảnh khắc hạnh phúc nhất của hai đứa.
Cảm ơn vì luôn bên cạnh và yêu thương.
Bọn mình rất mong được gặp bạn trong ngày vui này!`
  },
  parentsSection: {
    titleTop: "Trung Đức",
    titleBottom: "Ngọc Thảo",

    groomSide: {
      label: "NHÀ TRAI",
      father: "BỐ: NGUYỄN VIẾT CƯỜNG",
      mother: "MẸ: TRẦN THỊ MƠ",
      address: "(Hồng Sơn, Hà Nội)"
    },

    brideSide: {
      label: "NHÀ GÁI",
      father: "BỐ: NGUYỄN VIẾT CƯỜNG",
      mother: "MẸ: TRẦN THỊ MƠ",
      address: "(Vĩnh Yên, Phú Thọ)"
    },
  },
  storySection: {
    content: `Mình gặp nhau vào mùa nắng đẹp nhất của năm. Ngày 30 tháng 3 - bình yên như bao ngày khác.
Chỉ là từ hôm đó, thế giới của hai đứa bỗng có thêm một người để chờ đợi, để nhớ, để thương.

Ba tháng sau, chúng mình chẳng cần lý do gì lớn lao. Chỉ biết là muốn cùng nhau đi hết đoạn đường còn lại.
Và thế là, một đám cưới ra đời – tròn tám tháng kể từ ngày bắt đầu yêu.`
  },
  welcomeSection: {
    title: "Wedding to\nWellcome",
    description: `Mình chẳng có những buổi hẹn hò cầu kỳ, chỉ là cùng nhau ăn một bữa cơm, đi dạo quanh phố, kể chuyện linh tinh đến khuya. Nhưng hóa ra, hạnh phúc đôi khi chỉ giản dị vậy thôi`,
  },

  timelineSection: {
    topText: "FALL IN LOVE WEDDING",
    leftDate: "28.10",
    rightYear: "2026",
    time: "16:00",
    day: "THỨ BẢY",
    lunar: "Âm lịch 10/10 | 10:00 AM",
    description: `Thương một, để sau mỗi năm lại thương lên mười
Em có anh ở trong đời, anh có em, là được rồi

Tụi mình đã cùng nhau chọn từng bông hoa,
từng bộ trang phục cho ngày ấy. Mỗi chi tiết
nhỏ đều mang trong đó một chút hồi hộp,
một chút háo hức, và rất nhiều yêu thương.`
  },
  sweetSection: {
    title: "Sweet\nWedding \nInvitation",
    description: `Ngày mình chính thức gọi nhau là vợ chồng, là ngày câu chuyện nhỏ của hai đứa viết sang một chương mới. Cảm ơn vì đã tìm thấy nhau, và chọn ở lại - mãi mãi.`
  },
  rsvpSection: {
  title: "XÁC NHẬN THAM DỰ",
  question: "Bạn sẽ tham dự chứ?",

  acceptText: "Nhất định rồi.\nmình sẽ tham dự",
  declineText: "Tiếc quá.\nmình không tham dự được",

  quantityLabel: "SỐ LƯỢNG NGƯỜI THAM DỰ",
  confirmBtn: "XÁC NHẬN",

  giftTitle: "QUÀ MỪNG CƯỚI",
  thankYou: "Cảm ơn tình cảm của mọi người đã dành cho chúng mình."
}

};


export const invitationData = {
  chung: {
    ...baseData,

  },

  nhaTrai: {
    ...baseData,
    ceremony: {
      ...baseData.ceremony,
      title: "TƯ GIA NHÀ TRAI",
      callText: "GỌI NGAY CHÚ RỂ",
      note: "(Tại gia đình nhà trai)",
    },
     rsvpSection: {
    ...baseData.rsvpSection,
    acceptText: "Mình sẽ tham dự\nnhà Trai"
  }
  },

  nhaGai: {
    ...baseData,
    ceremony: {
      ...baseData.ceremony,
      title: "TƯ GIA NHÀ GÁI",
      callText: "GỌI NGAY CÔ DÂU",
      ceremonyTitle: "LỄ VU QUY\nĐƯỢC TỔ CHỨC VÀO",
      note: "(Tại gia đình nhà gái)",
    },
      rsvpSection: {
    ...baseData.rsvpSection,
    acceptText: "Mình sẽ tham dự\nnhà Gái"
  }
  },
};