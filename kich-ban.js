// kich-ban.js - TỰ SINH từ file Excel bằng tools/tao_kich_ban.py. KHÔNG sửa tay.
const SCEN = {
 "choices": {
  "B": [
   {
    "code": "B0",
    "label": "Có đủ đồ bảo hộ phù hợp",
    "points": 0,
    "stop": false,
    "remind": "Duy trì đồ bảo hộ theo hướng dẫn của sản phẩm."
   },
   {
    "code": "B1",
    "label": "Có bảo hộ nhưng chưa đầy đủ",
    "points": 1,
    "stop": false,
    "remind": "Bổ sung đồ bảo hộ còn thiếu trước khi làm."
   },
   {
    "code": "B2",
    "label": "Không có đồ bảo hộ cần thiết",
    "points": 2,
    "stop": true,
    "remind": "Chưa thao tác với thuốc; trang bị bảo hộ cần thiết trước."
   }
  ],
  "N": [
   {
    "code": "N0",
    "label": "Làm theo đúng hướng dẫn đã biết rõ",
    "points": 0,
    "stop": false,
    "remind": "Duy trì đúng cách pha, liều lượng và mục đích sử dụng."
   },
   {
    "code": "N1",
    "label": "Chưa rõ liều lượng hoặc cách dùng",
    "points": 1,
    "stop": true,
    "remind": "Tạm dừng để đọc hướng dẫn hoặc hỏi người có chuyên môn."
   },
   {
    "code": "N2",
    "label": "Dùng quá liều hoặc khác hướng dẫn",
    "points": 2,
    "stop": true,
    "remind": "Không dùng quá liều hoặc khác hướng dẫn đã biết."
   }
  ],
  "M": [
   {
    "code": "M0",
    "label": "Đã kiểm tra khu vực và bảo đảm điều kiện phù hợp",
    "points": 0,
    "stop": false,
    "remind": "Tiếp tục kiểm soát người, vật nuôi và nguồn nước."
   },
   {
    "code": "M1",
    "label": "Chưa kiểm tra đầy đủ khu vực xung quanh",
    "points": 1,
    "stop": false,
    "remind": "Kiểm tra người, vật nuôi, nguồn nước và thời tiết khi cần."
   },
   {
    "code": "M2",
    "label": "Có nguy cơ ảnh hưởng đến người, vật nuôi hoặc nguồn nước",
    "points": 2,
    "stop": true,
    "remind": "Chưa thao tác; khắc phục điều kiện gây phát tán hoặc tiếp xúc."
   }
  ]
 },
 "results": {
  "VIEW": {
   "title": "CHỈ XEM THÔNG TIN",
   "when": "Người dùng chọn tra cứu, không có tình huống thao tác.",
   "note": "Không chấm điểm."
  },
  "OK": {
   "title": "ĐÃ KIỂM TRA ĐIỀU KIỆN CƠ BẢN",
   "when": "B = N = M = 0 và không có điều kiện DỪNG.",
   "note": "Không có nghĩa thuốc an toàn tuyệt đối."
  },
  "CHECK": {
   "title": "CẦN BỔ SUNG TRƯỚC KHI SỬ DỤNG",
   "when": "Có ít nhất một mục 1 điểm và không có điều kiện DỪNG.",
   "note": "Phải khắc phục những nội dung còn thiếu."
  },
  "STOP": {
   "title": "DỪNG – KHẮC PHỤC TRƯỚC KHI SỬ DỤNG",
   "when": "Không có bảo hộ; chưa rõ cách dùng; dùng quá liều; hoặc có thể ảnh hưởng người, vật nuôi, nguồn nước.",
   "note": "Ưu tiên DỪNG bất kể tổng điểm."
  }
 },
 "groups": {
  "WP": {
   "label": "Bột thấm nước",
   "forms": [
    "WP"
   ],
   "stages": {
    "T01": {
     "name": "Mở gói, đong và pha bột thuốc",
     "note": "Tránh bụi bột bay vào mắt, mũi và da.",
     "qB": "Đồ bảo hộ có phù hợp khi đong, pha bột thuốc không?",
     "qN": "Đã biết rõ cách pha và liều dùng của sản phẩm chưa?",
     "qM": "Khu vực pha có thoáng và tránh được người, vật nuôi, nguồn nước không?",
     "m2": "Có bụi bay nhiều, người ở gần hoặc thuốc rơi xuống nguồn nước."
    },
    "T02": {
     "name": "Phun dung dịch đã pha",
     "note": "Chú ý sương phun và hướng gió.",
     "qB": "Đồ bảo hộ khi phun thuốc đã đầy đủ chưa?",
     "qN": "Đã biết đúng liều và nơi cần phun chưa?",
     "qM": "Thời tiết và khu vực phun có phù hợp không?",
     "m2": "Gió cuốn sương thuốc về phía người, vật nuôi hoặc nguồn nước."
    },
    "T05": {
     "name": "Rửa dụng cụ và thu gom bao bì",
     "note": "Tránh bột, dung dịch còn sót dính vào da và nguồn nước.",
     "qB": "Đồ bảo hộ khi vệ sinh đã đầy đủ chưa?",
     "qN": "Đã biết cách thu gom, xử lý sau khi dùng chưa?",
     "qM": "Nước rửa và bao bì có được kiểm soát không?",
     "m2": "Nước rửa có thể chảy vào nguồn nước hoặc người, vật nuôi tiếp xúc."
    }
   }
  },
  "WG": {
   "label": "Hạt pha nước",
   "forms": [
    "WG"
   ],
   "stages": {
    "T01": {
     "name": "Đong hạt và pha vào nước",
     "note": "Tránh hạt, bụi văng ra ngoài khi mở gói, pha.",
     "qB": "Đồ bảo hộ có phù hợp khi đong, pha không?",
     "qN": "Đã biết rõ cách pha và liều dùng chưa?",
     "qM": "Khu vực pha có tránh được người, vật nuôi và nguồn nước không?",
     "m2": "Hạt vương vãi hoặc nước pha có thể chảy vào nguồn nước."
    },
    "T02": {
     "name": "Phun dung dịch đã pha",
     "note": "Chú ý sương phun và hướng gió.",
     "qB": "Đồ bảo hộ khi phun đã đầy đủ chưa?",
     "qN": "Đã biết đúng liều và nơi cần phun chưa?",
     "qM": "Thời tiết và khu vực phun có phù hợp không?",
     "m2": "Gió cuốn sương thuốc về phía người, vật nuôi hoặc nguồn nước."
    },
    "T05": {
     "name": "Rửa dụng cụ và thu gom bao bì",
     "note": "Không để hạt còn sót hoặc nước rửa chảy ra môi trường.",
     "qB": "Đồ bảo hộ khi vệ sinh đã đầy đủ chưa?",
     "qN": "Đã biết cách xử lý bao bì, nước rửa chưa?",
     "qM": "Nước rửa và hạt còn lại có được kiểm soát không?",
     "m2": "Nước rửa hoặc hạt còn sót có thể chảy ra nguồn nước."
    }
   }
  },
  "LONG": {
   "label": "Dạng lỏng",
   "forms": [
    "EC",
    "SC",
    "SL",
    "OD",
    "CS"
   ],
   "stages": {
    "T01": {
     "name": "Đong, rót và pha thuốc lỏng",
     "note": "Tránh thuốc bắn vào da, mắt hoặc tràn đổ.",
     "qB": "Đồ bảo hộ khi đong, rót và pha đã đầy đủ chưa?",
     "qN": "Đã biết rõ liều lượng, cách pha và nơi dùng chưa?",
     "qM": "Khu vực pha có phù hợp, tránh người và nguồn nước không?",
     "m2": "Thuốc có thể đổ tràn hoặc tiếp xúc với người, vật nuôi."
    },
    "T02": {
     "name": "Phun dung dịch thuốc",
     "note": "Chú ý sương phun, hướng gió và thuốc bắn ngược.",
     "qB": "Đồ bảo hộ khi phun đã đầy đủ chưa?",
     "qN": "Đã biết đúng liều và nơi cần phun chưa?",
     "qM": "Thời tiết và khu vực phun có phù hợp không?",
     "m2": "Gió cuốn sương thuốc về phía người, vật nuôi hoặc nguồn nước."
    },
    "T05": {
     "name": "Rửa bình và thu gom bao bì",
     "note": "Tránh nước rửa và thuốc còn sót tiếp xúc với da, nguồn nước.",
     "qB": "Đồ bảo hộ khi vệ sinh đã đầy đủ chưa?",
     "qN": "Đã biết cách xử lý bao bì, nước rửa chưa?",
     "qM": "Nước rửa có được thu gom, tránh chảy ra môi trường không?",
     "m2": "Nước rửa hoặc thuốc còn lại có thể chảy vào nguồn nước."
    }
   }
  },
  "GR": {
   "label": "Hạt rải trực tiếp",
   "forms": [
    "GR"
   ],
   "stages": {
    "T03": {
     "name": "Rải hạt thuốc tại vị trí sử dụng",
     "note": "Tránh hạt rơi vãi, trẻ em và vật nuôi tiếp xúc.",
     "qB": "Đồ bảo hộ khi rải hạt đã phù hợp chưa?",
     "qN": "Đã biết đúng lượng rải và vị trí dùng chưa?",
     "qM": "Khu vực rải có tránh được người, vật nuôi và nguồn nước không?",
     "m2": "Có thể xảy ra tiếp xúc với trẻ em, vật nuôi hoặc nguồn nước."
    },
    "T05": {
     "name": "Thu gom hạt và bao bì còn lại",
     "note": "Không để hạt rơi vãi tại nơi người và vật nuôi có thể tiếp cận.",
     "qB": "Đồ bảo hộ khi thu gom đã đầy đủ chưa?",
     "qN": "Đã biết cách thu gom, xử lý hạt thừa chưa?",
     "qM": "Khu vực thu gom có tránh được người và vật nuôi không?",
     "m2": "Hạt thừa có thể bị người hoặc vật nuôi chạm, nuốt nhầm."
    }
   }
  },
  "BA": {
   "label": "Bả diệt chuột",
   "forms": [
    "WAX BLOCK"
   ],
   "stages": {
    "T04": {
     "name": "Đặt bả diệt chuột",
     "note": "Đặt bả đúng vị trí, tránh nơi trẻ em hoặc vật nuôi có thể lấy được.",
     "qB": "Đồ bảo hộ khi đặt bả có phù hợp chưa?",
     "qN": "Đã biết rõ nơi đặt và lượng bả theo nhãn chưa?",
     "qM": "Vị trí đặt có tránh được trẻ em, vật nuôi không?",
     "m2": "Bả trong tầm với của trẻ em, vật nuôi hoặc động vật khác."
    },
    "T05": {
     "name": "Thu gom bả thừa và bao bì",
     "note": "Không để bả thừa, xác chuột ở nơi dễ tiếp xúc.",
     "qB": "Đồ bảo hộ khi thu gom đã đầy đủ chưa?",
     "qN": "Đã biết cách thu gom bả thừa và xác chuột chưa?",
     "qM": "Nơi thu gom có tránh được trẻ em và vật nuôi không?",
     "m2": "Bả thừa hoặc xác chuột có thể bị trẻ em, vật nuôi tiếp xúc."
    }
   }
  }
 },
 "formToGroup": {
  "WP": "WP",
  "WG": "WG",
  "EC": "LONG",
  "SC": "LONG",
  "SL": "LONG",
  "OD": "LONG",
  "CS": "LONG",
  "GR": "GR",
  "WAX BLOCK": "BA"
 },
 "actives": {
  "Abamectin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Acetamiprid": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Tránh để thuốc bay sang khu vực có chim hoặc côn trùng có ích; hạn chế thuốc rơi vào đất và nguồn nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/11.htm"
  },
  "Atrazine": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Azoxystrobin": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "Hạn chế thuốc theo nước mưa, nước tưới chảy ra ao, hồ hoặc nguồn nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/54.htm"
  },
  "Bensulfuron-methyl": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Bifenthrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Không để thuốc hoặc nước rửa dụng cụ chảy vào ao, hồ.",
   "src": "https://aeru.herts.ac.uk/aeru/iupac/Reports/78.htm"
  },
  "Bismerthiazol": {
   "effect": "Giúp hạn chế tác nhân gây bệnh trên cây trồng.",
   "note": "",
   "src": ""
  },
  "Brodifacoum": {
   "effect": "Gây rối loạn quá trình đông máu ở chuột.",
   "note": "Bả diệt chuột có thể gây ngộ độc khi nuốt; tránh để trẻ em, vật nuôi và động vật khác tiếp cận.",
   "src": "https://npic.orst.edu/factsheets/rodenticides.html"
  },
  "Bromadiolone": {
   "effect": "Gây rối loạn quá trình đông máu ở chuột.",
   "note": "Tránh để trẻ em và vật nuôi tiếp cận bả; thu gom xác chuột theo hướng dẫn trên nhãn.",
   "src": "https://npic.orst.edu/factsheets/bromadgen.html"
  },
  "Buprofezin": {
   "effect": "Cản trở sâu, rầy hoặc nhện gây hại phát triển.",
   "note": "",
   "src": ""
  },
  "Cartap hydrochloride": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Chlorfenapyr": {
   "effect": "Làm gián đoạn quá trình tạo năng lượng của sinh vật gây hại.",
   "note": "Không tự đánh giá mức an toàn chỉ dựa vào hàm lượng ghi trên bao bì.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/136.htm"
  },
  "Cyazofamid": {
   "effect": "Làm gián đoạn quá trình sinh trưởng của sinh vật gây hại.",
   "note": "",
   "src": ""
  },
  "Cypermethrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Deltamethrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Diafenthiuron": {
   "effect": "Làm gián đoạn quá trình tạo năng lượng của sinh vật gây hại.",
   "note": "",
   "src": ""
  },
  "Difenoconazole": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "Tránh để thuốc phát tán ra khu vực có chim và nguồn nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/230.htm"
  },
  "Dimethoate": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Hạn chế thuốc dính vào da hoặc hít phải sương thuốc; chú ý bảo vệ ong và chim.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/244.htm"
  },
  "Dimethomorph": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Dinotefuran": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Tránh để thuốc tiếp xúc với ong và phát tán sang nguồn nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/1195.htm"
  },
  "Diquat dibromide": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Emamectin benzoate": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Hạn chế để thuốc tiếp xúc với người, chim và ong.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/1326.htm"
  },
  "Fenobucarb": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Flonicamid": {
   "effect": "Giúp hạn chế sinh vật gây hại theo cơ chế của hoạt chất.",
   "note": "",
   "src": ""
  },
  "Flumorph": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Fluoroglycofen-ethyl": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Fosetyl-aluminium": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Fosthiazate": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Glufosinate-ammonium": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "Tránh thuốc dính vào người và bay sang các cây trồng không cần xử lý.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/372.htm"
  },
  "Hexaconazole": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Imidacloprid": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Indoxacarb": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Isocycloseram": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Isoprothiolane": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Kasugamycin": {
   "effect": "Giúp hạn chế tác nhân gây bệnh trên cây trồng.",
   "note": "",
   "src": ""
  },
  "Lambda-cyhalothrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Đặc biệt tránh để thuốc chảy vào ao, hồ; hạn chế ảnh hưởng đến cá và ong.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/415.htm"
  },
  "Mancozeb": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Mefentrifluconazole": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Mesotrione": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Metaldehyde": {
   "effect": "Có tác dụng diệt ốc; cần tránh người và vật nuôi nuốt nhầm.",
   "note": "Không để trẻ em hoặc vật nuôi tiếp xúc, nuốt nhầm hạt thuốc trừ ốc.",
   "src": "https://npic.orst.edu/faq/snailbait.html"
  },
  "Ningnanmycin": {
   "effect": "Giúp hạn chế tác nhân gây bệnh trên cây trồng.",
   "note": "",
   "src": ""
  },
  "Nitenpyram": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Pencycuron": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Permethrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "",
   "src": ""
  },
  "Pretilachlor": {
   "effect": "Tác động đến quá trình sinh trưởng của cỏ dại.",
   "note": "",
   "src": ""
  },
  "Profenofos": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Chú ý tránh thuốc dính vào da và hít phải sương thuốc khi pha, phun.",
   "src": "https://aeru.herts.ac.uk/aeru/iupac/Reports/538.htm"
  },
  "Propineb": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "Chú ý tránh tiếp xúc trực tiếp khi pha và phun; không để thuốc lan ra môi trường.",
   "src": "https://aeru.herts.ac.uk/aeru/iupac/Reports/552.htm"
  },
  "Pydiflumetofen": {
   "effect": "Làm gián đoạn quá trình sinh trưởng của sinh vật gây hại.",
   "note": "",
   "src": ""
  },
  "Pymetrozine": {
   "effect": "Cản trở sâu, rầy hoặc nhện gây hại phát triển.",
   "note": "",
   "src": ""
  },
  "Pyraclostrobin": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Quinalphos": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Tránh để thuốc dính vào da hoặc hít phải sương thuốc.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/576.htm"
  },
  "Spirodiclofen": {
   "effect": "Làm gián đoạn quá trình sinh trưởng của sinh vật gây hại.",
   "note": "",
   "src": ""
  },
  "Spirotetramat": {
   "effect": "Làm gián đoạn quá trình sinh trưởng của sinh vật gây hại.",
   "note": "",
   "src": ""
  },
  "Streptomycin sulfate": {
   "effect": "Giúp hạn chế tác nhân gây bệnh trên cây trồng.",
   "note": "",
   "src": ""
  },
  "Tebuconazole": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Thiamethoxam": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Tránh thuốc tiếp xúc với ong và chảy vào ao, hồ.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/631.htm"
  },
  "Tolfenpyrad": {
   "effect": "Làm gián đoạn quá trình tạo năng lượng của sinh vật gây hại.",
   "note": "Tránh để thuốc phát tán sang khu vực có chim, cá hoặc nguồn nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/1687.htm"
  },
  "Tricyclazole": {
   "effect": "Ngăn nấm hoặc tác nhân gây bệnh phát triển trên cây.",
   "note": "",
   "src": ""
  },
  "Trifloxystrobin": {
   "effect": "Hạn chế nấm bệnh phát triển trên cây.",
   "note": "Không để thuốc chảy vào ao, hồ; hạn chế ảnh hưởng đến cá và sinh vật trong nước.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/664.htm"
  },
  "alpha-Cypermethrin": {
   "effect": "Ảnh hưởng hoạt động thần kinh của sâu, côn trùng gây hại.",
   "note": "Tránh thuốc bay sang khu vực có ong; không để thuốc chảy vào ao, hồ.",
   "src": "https://aeru.herts.ac.uk/aeru/ppdb/en/Reports/24.htm"
  }
 },
 "products": {
  "SP001": {
   "name": "ACTIVO SUPER 648WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Trifloxystrobin: 35 g/kg; Propineb: 613 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "1 gói 30 g/18–20 lít nước; khi bệnh nặng nhãn ghi 2 gói/18–20 lít",
   "phi": "7 ngày (xoài: 5 ngày)",
   "activeNote": "Không để thuốc chảy vào ao, hồ; hạn chế ảnh hưởng đến cá và sinh vật trong nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP002": {
   "name": "AGRISHOP SIÊU DIỆT CHUỘT – FORWARAT 0.005% WAX BLOCK",
   "loai": "Diệt chuột",
   "form": "WAX BLOCK",
   "formGroup": "Bả diệt chuột",
   "ing": "Brodifacoum: 0,005%",
   "expo": "Có thể bị nuốt nhầm khi bả nằm trong tầm với của trẻ em hoặc vật nuôi.",
   "prev": "Đặt bả đúng vị trí theo nhãn, tránh nơi trẻ em và vật nuôi có thể tiếp cận; thu gom bả thừa theo hướng dẫn.",
   "dose": "",
   "phi": "",
   "activeNote": "Bả diệt chuột có thể gây ngộ độc khi nuốt; tránh để trẻ em, vật nuôi và động vật khác tiếp cận.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "BA",
   "stages": [
    "T04",
    "T05"
   ]
  },
  "SP003": {
   "name": "ALFACUA 10EC",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "alpha-Cypermethrin: 10%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh thuốc bay sang khu vực có ong; không để thuốc chảy vào ao, hồ.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP004": {
   "name": "ALIETTE 800WG",
   "loai": "Trừ bệnh",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Fosetyl-aluminium: 800 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP006": {
   "name": "ANHEAD 12GR",
   "loai": "Trừ ốc",
   "form": "GR",
   "formGroup": "Hạt rải trực tiếp",
   "ing": "Metaldehyde: 12%",
   "expo": "Hạt có thể vương vãi, dính vào tay hoặc bị người và vật nuôi chạm phải.",
   "prev": "Rải đúng vị trí ghi trên nhãn; tránh hạt rơi vãi và không để trẻ em, vật nuôi tiếp xúc.",
   "dose": "",
   "phi": "",
   "activeNote": "Không để trẻ em hoặc vật nuôi tiếp xúc, nuốt nhầm hạt thuốc trừ ốc.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "GR",
   "stages": [
    "T03",
    "T05"
   ]
  },
  "SP009": {
   "name": "ANTRACOL 70WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Propineb: 700 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Chú ý tránh tiếp xúc trực tiếp khi pha và phun; không để thuốc lan ra môi trường.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP010": {
   "name": "ANVILANDO 5SC",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Hexaconazole: 5%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP011": {
   "name": "ARMAIZE XTRA 88WG",
   "loai": "Trừ cỏ",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Atrazine: 76%; Mesotrione: 12%",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP013": {
   "name": "AUSCHET 80WP",
   "loai": "Chưa xác định sản phẩm",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Nitenpyram: 40%; Pymetrozine: 40%",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP016": {
   "name": "BISECTOR 500EC",
   "loai": "Trừ sâu",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Dimethoate: 400 g/L; Fenobucarb: 100 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "Bọ trĩ/lúa 1,0 lít/ha; bọ xít hôi/lúa 1,2 lít/ha; rầy nâu/lúa 1,5 lít/ha; sâu khoang/lạc 0,9 lít/ha; rệp sáp/cà phê 0,3–0,4% 25 ml/16–25 lít nước",
   "phi": "14 ngày",
   "activeNote": "Hạn chế thuốc dính vào da hoặc hít phải sương thuốc; chú ý bảo vệ ong và chim.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP018": {
   "name": "BỌ TRĨ 360 – GOLDRA 250WG",
   "loai": "Chưa xác định sản phẩm",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Thiamethoxam: 240 g/kg; Acetamiprid: 10 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh thuốc tiếp xúc với ong và chảy vào ao, hồ.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP021": {
   "name": "BROMA 0,005AB",
   "loai": "Chưa xác định sản phẩm",
   "form": "",
   "formGroup": "",
   "ing": "Bromadiolone: 0,005%",
   "expo": "Tránh để thuốc dính vào da, mắt hoặc bị nuốt nhầm.",
   "prev": "Chỉ sử dụng khi đã biết rõ hướng dẫn ghi trên nhãn; nếu thiếu thông tin cần hỏi người có chuyên môn.",
   "dose": "",
   "phi": "",
   "activeNote": "Chưa có thông tin rõ về dạng thuốc để chọn công đoạn phù hợp.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "",
   "stages": []
  },
  "SP022": {
   "name": "CAMEL 860WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Tricyclazole: 410 g/kg; Isoprothiolane: 420 g/kg; Hexaconazole: 30 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "0,32 kg/ha 16 g/bình 16–20 lít nước",
   "phi": "10 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP023": {
   "name": "CARLOTTA 80WG – SẠCH BỆNH",
   "loai": "Chưa xác định sản phẩm",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Dimethomorph: 80%",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP024": {
   "name": "CEVYA 400SC",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Mefentrifluconazole: 400 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP025": {
   "name": "CHECKSAU TSC 500EC",
   "loai": "Trừ sâu và nhện",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Profenofos: 400 g/L; Permethrin: 100 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Chú ý tránh thuốc dính vào da và hít phải sương thuốc khi pha, phun.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP027": {
   "name": "COCHAY 200SL",
   "loai": "Trừ cỏ",
   "form": "SL",
   "formGroup": "Dạng lỏng",
   "ing": "Diquat dibromide: 200 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP028": {
   "name": "CÔNG PHÁ – MOSFLANNONG 600WG",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Acetamiprid: 600 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "2 bình/1.000 m² theo hướng dẫn trên nhãn 8–10 g/bình 20 lít",
   "phi": "Không sử dụng kể từ khi lúa trỗ (không ghi số ngày)",
   "activeNote": "Tránh để thuốc bay sang khu vực có chim hoặc côn trùng có ích; hạn chế thuốc rơi vào đất và nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP029": {
   "name": "CYFAMO 300SC",
   "loai": "Chưa xác định sản phẩm",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Cyazofamid: 100 g/L; Flumorph: 200 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP030": {
   "name": "CYFITOX 300EC",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Dimethoate: 280 g/L; alpha-Cypermethrin: 20 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Hạn chế thuốc dính vào da hoặc hít phải sương thuốc; chú ý bảo vệ ong và chim.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP031": {
   "name": "CYO SUPER 200WP",
   "loai": "Trừ sâu",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Dinotefuran: 200 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "Lúa: 260 g/ha; dưa chuột: 250 g/ha; chè: 250 g/ha",
   "phi": "Lúa, dưa chuột: 7 ngày; chè: 3 ngày",
   "activeNote": "Tránh để thuốc tiếp xúc với ong và phát tán sang nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP034": {
   "name": "ĐẦU TRÂU SƠN LA 200 – GLUFOSINATE AMMONIUM 200G/L",
   "loai": "Trừ cỏ",
   "form": "",
   "formGroup": "",
   "ing": "Glufosinate-ammonium: 200 g/L",
   "expo": "Tránh để thuốc dính vào da, mắt hoặc bị nuốt nhầm.",
   "prev": "Chỉ sử dụng khi đã biết rõ hướng dẫn ghi trên nhãn; nếu thiếu thông tin cần hỏi người có chuyên môn.",
   "dose": "",
   "phi": "",
   "activeNote": "Chưa có thông tin rõ về dạng thuốc để chọn công đoạn phù hợp.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "",
   "stages": []
  },
  "SP035": {
   "name": "DECIS 2.5EC REPEL – BAYER",
   "loai": "Chưa xác định sản phẩm",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Deltamethrin: 25 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP038": {
   "name": "DROPER 400WP",
   "loai": "Trừ cỏ",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Bensulfuron-methyl: 40 g/kg; Pretilachlor: 360 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "0,8–1,2 kg/ha Phun sau khi sạ 1–4 ngày",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP039": {
   "name": "DT – BAN MÊ 650WG",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Buprofezin: 150 g/kg; Pymetrozine: 500 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "300 g/ha",
   "phi": "14 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP041": {
   "name": "EMACAO-TP 75WG – SÓC NÂU",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Emamectin benzoate: 75 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "125 g/ha 10 g/bình 16–25 lít nước",
   "phi": "7 ngày",
   "activeNote": "Hạn chế để thuốc tiếp xúc với người, chim và ong.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP042": {
   "name": "EXCEED 440EC (HIỆU CHIẾN THẮNG)",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Profenofos: 400 g/L; Cypermethrin: 40 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Chú ý tránh thuốc dính vào da và hít phải sương thuốc khi pha, phun.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP043": {
   "name": "FAMYCINUSA 100WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Kasugamycin: 10 g/kg; Ningnanmycin: 40 g/kg; Streptomycin sulfate: 50 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "400 g/ha 10 g/bình 18–20 lít nước",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP044": {
   "name": "FINA KING 24OD",
   "loai": "Trừ cỏ",
   "form": "OD",
   "formGroup": "Dạng lỏng",
   "ing": "Fluoroglycofen-ethyl: 1.5%; Glufosinate-ammonium: 22.5%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh thuốc dính vào người và bay sang các cây trồng không cần xử lý.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP045": {
   "name": "FITTOC SUPER 90EC",
   "loai": "Chưa xác định sản phẩm",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Emamectin benzoate: 45 g/L; Lambda-cyhalothrin: 45 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Hạn chế để thuốc tiếp xúc với người, chim và ong.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP046": {
   "name": "FLINT PRO 648WG",
   "loai": "Trừ bệnh",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Propineb: 613 g/kg; Trifloxystrobin: 35 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "Lúa: 1 kg/ha; dưa chuột/ớt/dưa hấu: 1,25 kg/ha; xoài và cây khác: theo bảng nhãn 62,5 g/bình 25 lít (cho lúa và một số cây ghi trên nhãn)",
   "phi": "Xoài: 5 ngày; cây trồng khác: 7 ngày",
   "activeNote": "Chú ý tránh tiếp xúc trực tiếp khi pha và phun; không để thuốc lan ra môi trường.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP047": {
   "name": "FOSZATEHA 30CS (VUA TUYẾN TRÙNG)",
   "loai": "Trừ sâu và nhện",
   "form": "CS",
   "formGroup": "Dạng lỏng",
   "ing": "Fosthiazate: 30%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP048": {
   "name": "GLUFONATE 200SL",
   "loai": "Trừ cỏ",
   "form": "SL",
   "formGroup": "Dạng lỏng",
   "ing": "Glufosinate-ammonium: 200 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "3 lít/ha 100–150 ml/bình 16–25 lít",
   "phi": "",
   "activeNote": "Tránh thuốc dính vào người và bay sang các cây trồng không cần xử lý.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP051": {
   "name": "HABIRIN 25EC (HIỆU CHIẾN THẮNG KIẾN LỬA)",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Bifenthrin: 25 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Không để thuốc hoặc nước rửa dụng cụ chảy vào ao, hồ.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP054": {
   "name": "HIỆU BI 58 (FITEX 300EC)",
   "loai": "Chưa xác định sản phẩm",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Dimethoate: 286 g/L; Lambda-cyhalothrin: 14 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Hạn chế thuốc dính vào da hoặc hít phải sương thuốc; chú ý bảo vệ ong và chim.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP055": {
   "name": "HIỆU CHIẾN THẮNG BỌ TRĨ (SAMPYER 360SC)",
   "loai": "Chưa xác định sản phẩm",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Chlorfenapyr: 360 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Không tự đánh giá mức an toàn chỉ dựa vào hàm lượng ghi trên bao bì.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP057": {
   "name": "HIỆU SẠCH BỆNH SÁNG MÃ (STOP SICK)",
   "loai": "Chưa xác định sản phẩm",
   "form": "",
   "formGroup": "",
   "ing": "Azoxystrobin: 250 g/L; Difenoconazole: 150 g/L",
   "expo": "Tránh để thuốc dính vào da, mắt hoặc bị nuốt nhầm.",
   "prev": "Chỉ sử dụng khi đã biết rõ hướng dẫn ghi trên nhãn; nếu thiếu thông tin cần hỏi người có chuyên môn.",
   "dose": "",
   "phi": "",
   "activeNote": "Chưa có thông tin rõ về dạng thuốc để chọn công đoạn phù hợp.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "",
   "stages": []
  },
  "SP058": {
   "name": "HIỆU TRÁI CÀ ĐỎ USA (VAPOKO 250SC)",
   "loai": "Chưa xác định sản phẩm",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Lambda-cyhalothrin: 110 g/L; Thiamethoxam: 140 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Đặc biệt tránh để thuốc chảy vào ao, hồ; hạn chế ảnh hưởng đến cá và ong.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP059": {
   "name": "HIỆU TRĨ ĐỎ NIKCO (ZIGEN 15SC SUPER)",
   "loai": "Chưa xác định sản phẩm",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Tolfenpyrad: 15%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh để thuốc phát tán sang khu vực có chim, cá hoặc nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP060": {
   "name": "BOEMA 50WG",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Emamectin benzoate: 50 g/kg",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "Lúa: 150–200 g/ha; bắp cải: 150 g/ha Lúa: 5–10 g/bình 16–20 lít; bắp cải: 5–7 g/bình 16–20 lít",
   "phi": "7 ngày",
   "activeNote": "Hạn chế để thuốc tiếp xúc với người, chim và ong.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP061": {
   "name": "INCIPIO 100DC",
   "loai": "Trừ sâu và nhện",
   "form": "",
   "formGroup": "",
   "ing": "Isocycloseram: 100 g/L",
   "expo": "Tránh để thuốc dính vào da, mắt hoặc bị nuốt nhầm.",
   "prev": "Chỉ sử dụng khi đã biết rõ hướng dẫn ghi trên nhãn; nếu thiếu thông tin cần hỏi người có chuyên môn.",
   "dose": "",
   "phi": "",
   "activeNote": "Chưa có thông tin rõ về dạng thuốc để chọn công đoạn phù hợp.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "",
   "stages": []
  },
  "SP062": {
   "name": "ITARAY 10SC",
   "loai": "Trừ sâu và nhện",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Flonicamid: 10%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP063": {
   "name": "JANEIRO 25WP – VUA BỌ RẦY",
   "loai": "Trừ sâu",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Pymetrozine: 25%",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "0,2 kg/ha 25 g/bình 16–25 lít",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP064": {
   "name": "KACIE GOLD 250EC",
   "loai": "Trừ bệnh",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Difenoconazole: 250 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "13,5 ml với 18–25 lít nước; đối với cây họ bầu bí trước ra hoa: 13,5 ml/25 lít",
   "phi": "7 ngày",
   "activeNote": "Tránh để thuốc phát tán ra khu vực có chim và nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP067": {
   "name": "KHONGRAY 54WP",
   "loai": "Trừ sâu",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Acetamiprid: 24%; Buprofezin: 30%",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "0,30–0,35 kg/ha 15 g/bình 16–20 lít",
   "phi": "Không dùng từ khi lúa trỗ (nhãn không ghi số ngày)",
   "activeNote": "Tránh để thuốc bay sang khu vực có chim hoặc côn trùng có ích; hạn chế thuốc rơi vào đất và nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP068": {
   "name": "KOKO 25SC",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Pyraclostrobin: 25%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "15 ml (1 gói)/18–25 lít nước",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP069": {
   "name": "LEDAN 4GR",
   "loai": "Trừ sâu",
   "form": "GR",
   "formGroup": "Hạt rải trực tiếp",
   "ing": "Cartap hydrochloride: 40 g/kg (4%)",
   "expo": "Hạt có thể vương vãi, dính vào tay hoặc bị người và vật nuôi chạm phải.",
   "prev": "Rải đúng vị trí ghi trên nhãn; tránh hạt rơi vãi và không để trẻ em, vật nuôi tiếp xúc.",
   "dose": "15–20 kg/ha Rải thuốc đều trên mặt ruộng",
   "phi": "14 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "GR",
   "stages": [
    "T03",
    "T05"
   ]
  },
  "SP070": {
   "name": "LINACIN 40SL",
   "loai": "Trừ bệnh",
   "form": "SL",
   "formGroup": "Dạng lỏng",
   "ing": "Ningnanmycin: 38 g/L; Kasugamycin: 2 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP071": {
   "name": "LORITO 200SC",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Pydiflumetofen: 75 g/L; Difenoconazole: 125 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh để thuốc phát tán ra khu vực có chim và nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP072": {
   "name": "MAN XANH MB – SANCOZEB 80WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Mancozeb: 800 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "1–3 kg/ha (theo bảng nhãn) 50 g/18–25 lít nước hoặc 400 g/phuy 200 lít",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP074": {
   "name": "MI STOP 350SC (HIỆU ATOP 900",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Azoxystrobin: 200 g/L; Difenoconazole: 150 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Hạn chế thuốc theo nước mưa, nước tưới chảy ra ao, hồ hoặc nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP075": {
   "name": "MONCEREN 250SC",
   "loai": "Trừ bệnh",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Pencycuron: 250 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP076": {
   "name": "MOVENTO 150OD – BAYER",
   "loai": "Chưa xác định sản phẩm",
   "form": "OD",
   "formGroup": "Dạng lỏng",
   "ing": "Spirotetramat: 150 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP078": {
   "name": "NATIVO 300SC – BAYER",
   "loai": "Chưa xác định sản phẩm",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Tebuconazole: 200 g/L; Trifloxystrobin: 100 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Không để thuốc chảy vào ao, hồ; hạn chế ảnh hưởng đến cá và sinh vật trong nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP079": {
   "name": "NOFACOL 70WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Propineb: 70%",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "Nhãn ghi 0,4% (40 g/16–20 lít nước) 40 g/bình 16–20 lít nước",
   "phi": "10 ngày",
   "activeNote": "Chú ý tránh tiếp xúc trực tiếp khi pha và phun; không để thuốc lan ra môi trường.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP080": {
   "name": "NOFARA 35WG – KIẾN VÀNG",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Thiamethoxam: 35%",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "50–100 g/phuy 200 lít nước",
   "phi": "14 ngày",
   "activeNote": "Tránh thuốc tiếp xúc với ong và chảy vào ao, hồ.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP082": {
   "name": "PALMAN 240SC (HIỆU PHƯỢNG HOÀNG LỬA)",
   "loai": "Trừ sâu và nhện",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Spirodiclofen: 240 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP084": {
   "name": "PESIEU 500SC",
   "loai": "Trừ sâu và nhện",
   "form": "SC",
   "formGroup": "Dạng lỏng",
   "ing": "Diafenthiuron: 500 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP085": {
   "name": "SUPITOC 250EC – hiệu PICMEC",
   "loai": "Trừ sâu",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Quinalphos: 230 g/L; Lambda-cyhalothrin: 20 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "1,2 lít/ha 28 ml/bình 25 lít nước",
   "phi": "7 ngày",
   "activeNote": "Tránh để thuốc dính vào da hoặc hít phải sương thuốc.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP086": {
   "name": "PROBICOL 200WP",
   "loai": "Trừ bệnh",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Bismerthiazol: 190 g/kg; Kasugamycin: 10 g/kg",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "1,0–1,2 kg/ha 28 g/bình 18–25 lít nước",
   "phi": "10 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP087": {
   "name": "PRODIFES 5.8EC (HIỆU TRÁI CÀ + CỨNG ĐẦU)",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Emamectin benzoate: 5,8%",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Hạn chế để thuốc tiếp xúc với người, chim và ong.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP088": {
   "name": "PROFAST 210EC",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "alpha-Cypermethrin: 10 g/L; Profenofos: 200 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh thuốc bay sang khu vực có ong; không để thuốc chảy vào ao, hồ.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP090": {
   "name": "ROVERUSA 600EC",
   "loai": "Trừ sâu và nhện",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Buprofezin: 100 g/L; Fenobucarb: 500 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP092": {
   "name": "SẠCH RẦY – NOMIDA 10WP",
   "loai": "Trừ sâu",
   "form": "WP",
   "formGroup": "Bột thấm nước",
   "ing": "Imidacloprid: 10%",
   "expo": "Bụi thuốc khi mở gói, đong và pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Mở gói nhẹ tay, đong pha nơi thoáng; tránh bụi bay. Khi phun, tránh để sương thuốc bay sang người, vật nuôi và nguồn nước.",
   "dose": "0,25–0,30 kg/ha 10 g/14–16 lít nước",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WP",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP093": {
   "name": "SẠCH SÂU – SAMXACARB 145SC",
   "loai": "Trừ sâu",
   "form": "",
   "formGroup": "",
   "ing": "Indoxacarb: 14,5%",
   "expo": "Tránh để thuốc dính vào da, mắt hoặc bị nuốt nhầm.",
   "prev": "Chỉ sử dụng khi đã biết rõ hướng dẫn ghi trên nhãn; nếu thiếu thông tin cần hỏi người có chuyên môn.",
   "dose": "0,3 lít/ha 8,5 ml/bình 18–20 lít nước",
   "phi": "7 ngày",
   "activeNote": "Chưa có thông tin rõ về dạng thuốc để chọn công đoạn phù hợp.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "",
   "stages": []
  },
  "SP094": {
   "name": "SAMIDA 70WG",
   "loai": "Trừ sâu",
   "form": "WG",
   "formGroup": "Hạt pha nước",
   "ing": "Imidacloprid: 70%",
   "expo": "Hạt hoặc bụi có thể vương vãi khi pha; sương thuốc khi phun có thể dính vào da, mắt hoặc bị hít phải.",
   "prev": "Đong và hòa vào nước đúng hướng dẫn; tránh để hạt rơi vãi. Khi phun, tránh để thuốc bay sang người và nguồn nước.",
   "dose": "40 g/ha (theo nhãn) 10 g/20–25 lít nước",
   "phi": "7 ngày",
   "activeNote": "",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "WG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP097": {
   "name": "SANSINATE 200SL – THUỐC TRỪ CỎ",
   "loai": "Trừ cỏ",
   "form": "SL",
   "formGroup": "Dạng lỏng",
   "ing": "Glufosinate-ammonium: 200 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh thuốc dính vào người và bay sang các cây trồng không cần xử lý.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP098": {
   "name": "SCORE 250EC (HÃNG SYNGENTA)",
   "loai": "Trừ bệnh",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Difenoconazole: 250 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "",
   "phi": "",
   "activeNote": "Tránh để thuốc phát tán ra khu vực có chim và nguồn nước.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP099": {
   "name": "ACPRATIN 250EC – hiệu SHEPEMEC",
   "loai": "Trừ sâu",
   "form": "EC",
   "formGroup": "Dạng lỏng",
   "ing": "Quinalphos: 230 g/L; Abamectin: 20 g/L",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "0,5 lít/ha 20 ml/bình 18–20 lít nước",
   "phi": "7 ngày",
   "activeNote": "Tránh để thuốc dính vào da hoặc hít phải sương thuốc.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  },
  "SP100": {
   "name": "SHINA 18SL",
   "loai": "Trừ cỏ",
   "form": "SL",
   "formGroup": "Dạng lỏng",
   "ing": "Glufosinate-ammonium: 18% (tương đương 200 g/L)",
   "expo": "Thuốc có thể bắn vào da hoặc mắt khi đong rót, pha; có thể hít phải sương thuốc khi phun.",
   "prev": "Đong rót chậm, tránh thuốc bắn và tràn đổ; khi phun cần tránh gió đưa thuốc tới người, vật nuôi và nguồn nước.",
   "dose": "3,0 lít/ha 100 ml/20 lít nước hoặc 1 lít/phuy 200 lít nước",
   "phi": "",
   "activeNote": "Tránh thuốc dính vào người và bay sang các cây trồng không cần xử lý.",
   "missing": "Nhãn chưa có thông tin mục này",
   "group": "LONG",
   "stages": [
    "T01",
    "T02",
    "T05"
   ]
  }
 }
};
