
import { DayPlan, CostCategory, EmergencyContact, TipCategory, Phrase, BookingGuideItem } from './types';

export const itineraryData: DayPlan[] = [
  {
    id: 'day1',
    date: '25/12',
    title: 'Đến Thượng Hải',
    icon: 'plane',
    highlight: 'Arrival & Christmas Night',
    weather: '5-10°C',
    sections: [
      {
        period: 'All Day',
        activities: [
          {
            title: 'Đáp chuyến bay & Nhập cảnh',
            description: 'Làm thủ tục nhập cảnh, lấy hành lý và di chuyển về khách sạn.',
            notes: [
              'Check-in khách sạn, nghỉ ngơi sau chuyến bay',
              'Đảm bảo eSIM/Roaming đã hoạt động',
              'Kích hoạt Alipay/WeChat Pay và link thẻ quốc tế'
            ],
            checklist: ['Passport', 'Vé máy bay', 'Tiền CNY (Mới)', 'Alipay TourPass', 'eSIM China']
          },
          {
            title: 'Bữa tối Giáng Sinh',
            description: 'Tận hưởng không khí Noel đầu tiên tại Thượng Hải.',
            location: 'Khu vực gần khách sạn',
            notes: ['Có thể đi dạo nhẹ nhàng quanh People\'s Square nếu còn sức']
          }
        ]
      }
    ]
  },
  {
    id: 'day2',
    date: '26/12',
    title: 'Shanghai Disneyland',
    icon: 'castle',
    highlight: 'Magic Kingdom (Thứ 6)',
    weather: 'Sunny',
    sections: [
      {
        period: 'All Day',
        activities: [
          {
            title: 'Shanghai Disney Resort',
            location: '310 Huangzhao Road, Pudong',
            time: '08:30 - 21:30',
            price: '475-799 CNY/người (Peak)',
            contact: '+86 21 2099 0000',
            description: 'Dành trọn vẹn 1 ngày tại công viên Disney lớn nhất Châu Á.',
            notes: [
              'Zootopia Land mới mở cửa - Must visit!',
              'Pirates of Caribbean, TRON Lightcycle Power Run',
              'Mua Disney Premier Access nếu không muốn xếp hàng 60p+'
            ],
            links: [{ label: 'Check App Disney', url: 'https://www.shanghaidisneyresort.com/en/tickets/' }],
            checklist: ['Vé đã mua (QR Code)', 'Giày đi bộ êm chân', 'Sạc dự phòng dung lượng lớn', 'Bình nước giữ nhiệt']
          }
        ]
      }
    ]
  },
  {
    id: 'day3',
    date: '27/12',
    title: 'The Bund & Fine Dining',
    icon: 'building',
    highlight: 'Luxury Saturday',
    sections: [
      {
        period: 'Morning',
        activities: [
          {
            title: 'Checkout & Transfer',
            description: 'Chuyển sang khách sạn cao cấp khu vực Bến Thượng Hải (The Bund).',
            notes: [
              'Gợi ý KS 2025: Edition Shanghai (+86 21 5368 9999), Bulgari Hotel, hoặc W Shanghai',
              'Gửi hành lý tại Lobby nếu chưa đến giờ check-in'
            ]
          }
        ]
      },
      {
        period: 'Lunch',
        activities: [
          {
            title: 'Hakkasan hoặc Xuyan',
            location: 'Bund 18',
            price: '300-600 CNY/người',
            contact: 'Hakkasan: +86 21 6321 5888',
            description: 'Thưởng thức ẩm thực Quảng Đông/Thượng Hải cao cấp.',
            notes: ['Xuyan (旭宴) cũng là lựa chọn tuyệt vời: +86 21 5396 5177'],
            checklist: ['Đã đặt bàn trước 2 tuần', 'Dress code: Smart casual']
          }
        ]
      },
      {
        period: 'Afternoon',
        activities: [
          {
            title: 'Coffee & Chill',
            location: 'Rockbund Art Museum Area',
            time: '14:00 - 17:00',
            price: '~80-120 CNY',
            description: 'Khu vực Rockbund mới được tu sửa rất đẹp.',
            notes: ['Check-in % Arabica tại Rockbund', 'Đi dạo ngắm kiến trúc thuộc địa'],
            checklist: ['Mang kính râm', 'Sạc đầy pin máy ảnh']
          }
        ]
      },
      {
        period: 'Evening',
        activities: [
          {
            title: 'Dinner at The Bund',
            description: 'Bữa tối sang trọng ngắm cảnh Lujiazui.',
            notes: [
              'Mr & Mrs Bund: Modern French (+86 21 6323 9898)',
              'Mercato: Italian by Jean-Georges (+86 21 6321 9922)',
              'Lưu ý: Giá cuối tuần (Thứ 7) thường cao hơn và full bàn sớm'
            ],
            checklist: ['Confirm booking', 'Chuẩn bị trang phục lộng lẫy']
          },
          {
            title: 'Rooftop Bar Night',
            description: 'Nightlife tối Thứ 7.',
            contact: 'FLAIR: +86 21 2020 1717',
            notes: [
              'FLAIR (Ritz-Carlton) - View đẹp nhất nhưng cần minimum spend',
              'Ce La Vi Shanghai - Vừa bar vừa club'
            ],
            checklist: ['Mang theo ID/Passport photo']
          }
        ]
      }
    ]
  },
  {
    id: 'day4',
    date: '28/12',
    title: 'Anfu & Local Vibe',
    icon: 'shopping-bag',
    highlight: 'Sunday Shopping',
    sections: [
      {
        period: 'Morning',
        activities: [
          {
            title: 'Wukang Road & Anfu Road',
            location: 'Xuhui District',
            time: '10:00 - 14:00',
            description: 'Chủ Nhật là thời điểm tấp nập nhất của giới trẻ Thượng Hải.',
            notes: [
              'Check-in Wukang Mansion (Vũ Khang Đại Lâu)',
              'Shopping tại các local brand concept stores',
              'Xếp hàng mua bánh tại Sunflour'
            ],
            checklist: ['Túi tote shopping', 'Giày thoải mái']
          }
        ]
      },
      {
        period: 'Lunch',
        activities: [
          {
            title: 'Đại tiệc Cua Lông',
            price: '200-400 CNY/người',
            contact: 'Cheng Long Hang: +86 21 5169 0777',
            description: 'Mùa cua lông cuối vụ (béo nhất).',
            notes: [
              'Mì cua (Crab Noodle) ~100-150 CNY/bát',
              'Cua hấp nguyên con (giá theo size)'
            ],
            checklist: ['Đặt bàn phòng riêng cho 15 người']
          }
        ]
      },
      {
        period: 'Evening',
        activities: [
          {
            title: 'Yuyuan Garden & Lanterns',
            location: 'Old City',
            description: 'Ngắm đèn lồng chuẩn bị cho năm mới.',
            notes: [
              'Dự Viên (Yuyuan Garden) buổi tối rất đông nhưng đẹp',
              'Ăn vặt: Bánh bao nước (Tangbao) bằng ống hút tại Nanxiang (+86 21 6355 4206)'
            ],
            checklist: ['Giữ ví cẩn thận (đông người)']
          }
        ]
      }
    ]
  },
  {
    id: 'day5',
    date: '29/12',
    title: 'Culture & Farewell',
    icon: 'camera',
    highlight: 'Last Full Day',
    sections: [
      {
        period: 'Morning',
        activities: [
          {
            title: 'Xintiandi & Shikumen',
            location: 'Taicang Road',
            description: 'Cafe sáng tại khu phố Tây trong lòng Thượng Hải cũ.',
            notes: ['Mua sắm quà lưu niệm cao cấp', 'Chụp ảnh kiến trúc gạch xám']
          }
        ]
      },
      {
        period: 'Lunch',
        activities: [
          {
            title: 'Lunch Tùy Chọn',
            description: 'Tự do khám phá ẩm thực tại Xintiandi Style Mall.',
            notes: [
              'Shake Shack (View đẹp)',
              'Ye Shanghai (Món bản địa): +86 21 6311 2323'
            ]
          }
        ]
      },
      {
        period: 'Afternoon',
        activities: [
          {
            title: 'Starbucks Reserve Roastery',
            location: 'Nanjing West Road',
            description: 'Tiệm Starbucks lớn nhất nhì thế giới.',
            notes: [
              'Xem quy trình rang xay cà phê',
              'Mua cốc lưu niệm Shanghai Edition 2025'
            ]
          },
          {
            title: 'Mua sắm Last Minute',
            description: 'Nanjing Road Pedestrian Street.',
            checklist: ['Mua bánh kẹo làm quà', 'Tiêu nốt tiền mặt lẻ']
          }
        ]
      },
      {
        period: 'Evening',
        activities: [
          {
            title: 'Farewell Dinner',
            description: 'Bữa tiệc chia tay chuyến đi.',
            contact: 'Haidilao (Nanjing Rd): +86 21 6352 2333',
            notes: [
              'Haidilao Hotpot (Dịch vụ tốt nhất) - Mở xuyên đêm',
              'Hoặc một quán nướng BBQ kiểu Trung'
            ],
            checklist: ['Tổng kết chi phí chung']
          }
        ]
      }
    ]
  },
  {
    id: 'day6',
    date: '30/12',
    title: 'Tạm biệt Thượng Hải',
    icon: 'plane',
    highlight: 'Về nhà đón Tết Dương',
    sections: [
      {
        period: 'Morning',
        activities: [
          {
            title: 'Ra sân bay Pudong (PVG)',
            description: 'Di chuyển bằng Maglev Train hoặc xe đưa đón.',
            notes: ['Maglev chạy 300-430km/h chỉ mất 8 phút ra sân bay'],
            checklist: [
              'Checkout khách sạn',
              'Check lại hộ chiếu',
              'Ra sân bay trước 3-4 tiếng (Thủ tục lâu)',
              'Hoàn thuế tại sân bay'
            ]
          }
        ]
      }
    ]
  }
];

export const preTripChecklist = {
  weeksBefore: [
    'Săn vé máy bay (Book trước 3-4 tháng)',
    'Book khách sạn (Ưu tiên hủy miễn phí)',
    'Xin Visa TQ (Sớm 1 tháng)',
    'Mua vé Disney (Canh khuyến mãi)',
    'Đặt bàn nhà hàng Hot (Hakkasan, v.v.)',
    'Mua bảo hiểm du lịch quốc tế'
  ],
  oneWeekBefore: [
    'Cài Alipay & Link thẻ Visa/Master',
    'Mua eSIM (Không cần VPN vật lý)',
    'Đổi tiền mặt (~3000 CNY/người)',
    'Lưu offline maps trên điện thoại',
    'Photo Passport & Visa (2 bản)',
    'Check dự báo thời tiết (Lạnh!)'
  ],
  packing: [
    'Passport (Còn hạn 6 tháng)',
    'Visa rời (Nếu làm visa đoàn)',
    'Sạc dự phòng (Bắt buộc mang xách tay)',
    'Adapter 3 chấu (Type I)',
    'Áo Heattech/Giữ nhiệt',
    'Miếng dán giữ nhiệt (Kailuobao)',
    'Thuốc cảm cúm/tiêu hóa'
  ]
};

export const emergencyContacts: EmergencyContact[] = [
  { name: 'Hotline Du Lịch', number: '12345' },
  { name: 'Cấp cứu', number: '120' },
  { name: 'Cảnh sát', number: '110' },
  { name: 'Đại sứ quán VN', number: '+86 21 6275 5871', address: 'Huachen Financial Mansion, Pudong' }
];

export const costs: CostCategory[] = [
  { category: 'Khách sạn (5 đêm)', budget: '1,500', mid: '4,500', luxury: '8,500' },
  { category: 'Ăn uống (6 ngày)', budget: '2,000', mid: '3,000', luxury: '5,000' },
  { category: 'Vé tham quan', budget: '1,000', mid: '1,500', luxury: '2,500' },
  { category: 'Di chuyển (Taxi/Metro)', budget: '500', mid: '800', luxury: '1,200' },
  { category: 'Shopping & Gifts', budget: '1,000', mid: '2,500', luxury: '5,000' },
];

export const travelTips: TipCategory[] = [
  {
    title: 'Thanh Toán 2025',
    icon: 'smartphone',
    color: 'text-blue-600',
    items: [
      'Tiền mặt ít được dùng, 99% dùng Alipay/WeChat',
      'Alipay đã cho link thẻ Visa/Master quốc tế',
      'Chuẩn bị ít tiền lẻ cho máy bán nước tự động',
      'Luôn thủ sẵn 200-500 CNY mặt phòng khi lỗi mạng'
    ]
  },
  {
    title: 'Internet & App',
    icon: 'shield',
    color: 'text-green-600',
    items: [
      'Nên mua eSIM du lịch (vượt tường lửa sẵn)',
      'Cài Didi (bản tiếng Anh) để gọi xe',
      'Cài Gaode Maps (Cao Đức) chính xác hơn Google',
      'Dùng Apple Maps cũng khá ổn ở Thượng Hải'
    ]
  },
  {
    title: 'An Toàn & Lừa Đảo',
    icon: 'alert-triangle',
    color: 'text-red-600',
    items: [
      'Cảnh giác cò mồi "Trà đạo" ở Bến Thượng Hải',
      'Không chụp ảnh với nhân vật hoạt hình dạo',
      'Đồ fake ở chợ ngầm Science Museum phải mặc cả 80%',
      'Luôn mang theo giấy vệ sinh/khăn ướt'
    ]
  }
];

export const commonPhrases: Phrase[] = [
  { cn: '你好', pinyin: 'Nǐ hǎo', vi: 'Xin chào' },
  { cn: '谢谢', pinyin: 'Xièxiè', vi: 'Cảm ơn' },
  { cn: '多少钱?', pinyin: 'Duōshǎo qián?', vi: 'Bao nhiêu tiền?' },
  { cn: '太贵了', pinyin: 'Tài guì le', vi: 'Đắt quá' },
  { cn: '买单', pinyin: 'Mǎidān', vi: 'Thanh toán' },
  { cn: '厕所在哪?', pinyin: 'Cèsuǒ zài nǎ?', vi: 'Toilet ở đâu?' },
  { cn: '不要辣', pinyin: 'Bù yào là', vi: 'Không ăn cay' },
  { cn: '我要这个', pinyin: 'Wǒ yào zhège', vi: 'Tôi muốn cái này' },
  { cn: '我听不懂', pinyin: 'Wǒ tīng bù dǒng', vi: 'Tôi không hiểu' },
  { cn: '救命', pinyin: 'Jiùmìng', vi: 'Cứu tôi (Khẩn cấp)' },
];

export const bookingGuide: BookingGuideItem[] = [
  {
    title: 'Đặt bàn cho nhóm lớn (15 người)',
    content: [
      'Luôn đặt phòng riêng (Baoxiang - 包厢) để có không gian riêng tư và service tốt hơn.',
      'Cần đặt cọc (Deposit) khoảng 200-500 CNY/người cho nhà hàng fine dining.',
      'Nên nhờ Concierge (Lễ tân) khách sạn đặt giúp là cách uy tín nhất.',
      'Đặt trước ít nhất 2 tuần cho các ngày lễ (Giáng sinh/Năm mới).'
    ]
  },
  {
    title: 'Sử dụng App Dianping (大众点评)',
    content: [
      'Đây là app review và đặt bàn số 1 TQ (giống Foody/Yelp).',
      'Cách dùng: Tìm tên nhà hàng -> Chọn nút Đặt chỗ (Ding Zuo - 订座) -> Chọn ngày giờ & số người.',
      'Nếu app không cho đặt (do cần số ĐT TQ), hãy tìm số hotline trên app và nhờ KS gọi.'
    ]
  }
];
