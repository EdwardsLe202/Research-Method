# Kịch bản thuyết trình
## Hệ thống phát hiện và cảnh báo Deepfake trong cuộc gọi video Zalo
### Phần I: Giới thiệu · Phần II: Phương pháp nghiên cứu

> **Tổng thời gian:** 10 phút (bản tiếng Việt khi nói thường dài hơn bản tiếng Anh, nên tập bấm giờ)
> **Ký hiệu:** `[Click]` = chuyển slide

## Phân bổ thời gian

| # | Slide | Thời lượng | Cộng dồn |
|---|---|---|---|
| 1 | Trang tiêu đề | 0:10 | 0:10 |
| 2 | Nội dung trình bày | 0:10 | 0:20 |
| **Phần I** | **Giới thiệu** | **3:45** | |
| 3 | Bối cảnh & động lực | 0:40 | 1:00 |
| 4 | Nghiên cứu liên quan & khoảng trống | 0:40 | 1:40 |
| 5 | Các hướng giải pháp & lựa chọn | 0:50 | 2:30 |
| 6 | Hướng tiếp cận đề xuất | 0:45 | 3:15 |
| 7 | Câu hỏi, mục tiêu, giả thuyết | 0:50 | 4:05 |
| **Phần II** | **Phương pháp nghiên cứu** | **4:10** | |
| 8 | 1. Cách tiếp cận | 0:35 | 4:40 |
| 9 | 2. Thu thập dữ liệu | 0:55 | 5:35 |
| 10 | 3. Chọn mẫu | 0:45 | 6:20 |
| 11 | 4. Phân tích dữ liệu | 0:55 | 7:15 |
| 12 | 5. Hiệu lực & độ tin cậy | 0:30 | 7:45 |
| 13 | 6. Lý giải phương pháp | 0:30 | 8:15 |
| 14 | Tóm tắt, đóng góp & hạn chế | 0:35 | 8:50 |
| 15 | Kết luận | 0:10 | 9:00 |

---

## Slide 1: Trang tiêu đề (0:10)

Xin chào thầy/cô và các bạn. Đề tài của nhóm chúng em là **hệ thống phát hiện và cảnh báo deepfake trong cuộc gọi video Zalo**: chạy ngay trên điện thoại, bật sẵn mặc định và bảo vệ quyền riêng tư.

`[Click]`

## Slide 2: Nội dung trình bày (0:10)

Bài gồm hai phần: **Giới thiệu**, kết thúc bằng các câu hỏi nghiên cứu, và **Phương pháp nghiên cứu** với sáu quyết định. Cuối cùng là phần tóm tắt.

`[Click]`

---

# Phần I: Giới thiệu

## Slide 3: Bối cảnh & Động lực nghiên cứu (0:40)

Hãy tưởng tượng mẹ bạn gọi video qua Zalo, nhờ chuyển tiền gấp. Bạn thấy mặt mẹ, nghe giọng mẹ, và chuyển tiền. Nhưng đó là deepfake.

Ngày nay, khuôn mặt và giọng nói giả có thể được tạo ra **theo thời gian thực** ngay trong cuộc gọi. Kẻ lừa đảo ở Việt Nam dùng nó để giả danh người thân, sếp hay công an. Zalo, với hơn bảy mươi triệu người dùng mỗi tháng, là mục tiêu chính. Zalo đã dùng AI trong cuộc gọi để làm phụ đề và dịch, nhưng chưa có cảnh báo deepfake. Vì vậy người dùng cần được hỗ trợ **ngay trong** cuộc gọi. Đó là lĩnh vực (territory) của nghiên cứu này.

`[Click]`

## Slide 4: Nghiên cứu liên quan & Khoảng trống nghiên cứu (0:40)

Các mô hình phát hiện ngoại tuyến giảm độ chính xác khi cuộc gọi bị nén và với các kiểu deepfake mới. Phát hiện thời gian thực **đã tồn tại**: Pindrop, các đối tác của Microsoft Teams, blueprint của Zoom. Nhưng chúng đều chạy **trên máy chủ**, cho họp doanh nghiệp. Các bản mẫu nghiên cứu của CU Boulder và Fraunhofer vẫn ở mức proof-of-concept và chưa có trên điện thoại, còn Trend Micro ScamCheck thì phải tự bật. Điện thoại Honor thậm chí đã tích hợp sẵn bộ phát hiện, nhưng cũng phải tự bật mỗi cuộc gọi và chỉ có trên máy Honor.

Đây là khoảng trống (niche) mà nghiên cứu của chúng em hướng tới: còn ít nghiên cứu về phát hiện **trên thiết bị** cho người dùng phổ thông, thiếu bằng chứng rằng nó có thể **luôn bật**, và chưa có dữ liệu người Việt đã qua nén Zalo.

`[Click]`

## Slide 5: Các hướng giải pháp & Lựa chọn của nhóm (0:50)

Tiếp theo là cách chúng em lấp khoảng trống đó (occupy the niche). Chúng em đã cân nhắc **bốn hướng**. Một: gửi video lên để kiểm tra, quá muộn khi đang gọi. Hai: cắt clip gửi lên máy chủ, nên dữ liệu riêng tư rời khỏi điện thoại. Ba: một app riêng chụp màn hình. Cách này làm được trên Android, nhưng người dùng phải cấp quyền mỗi phiên, tức là phải nhớ tự bật. Bốn: tính năng **tích hợp sẵn trong Zalo, chạy trên máy và bật mặc định**.

Chúng em chọn hướng bốn. Nó giống như **phần mềm diệt virus trên máy tính**: bảo vệ thiết yếu không nên phụ thuộc vào người dùng, vì những người dễ bị lừa nhất không biết mình cần nó. Cái giá là bộ phát hiện phải **nhẹ** và **hiếm khi báo nhầm**. Đó chính là câu hỏi nghiên cứu thứ hai, và stakeholder của đề tài là Zalo.

`[Click]`

## Slide 6: Hướng tiếp cận đề xuất (0:45)

Chúng em làm theo hai giai đoạn. **Giai đoạn một** là bản mẫu nghiên cứu, không cần Zalo hỗ trợ: một ứng dụng Android chụp hình ảnh cuộc gọi và chạy bộ phát hiện ngay trên máy. **Giai đoạn hai** là đề xuất thiết kế, đặt cùng bộ phát hiện đó vào bên trong luồng cuộc gọi của Zalo.

Bộ phát hiện chỉ kiểm tra ba đến năm khung hình mỗi giây. Một **mô hình siêu nhẹ** luôn chạy, và chỉ khi thấy đáng nghi thì **mô hình mạnh hơn** mới vào cuộc. Điểm rủi ro được tích lũy trong vài giây. Cảnh báo hiện **ngay trên màn hình cuộc gọi**, đè lên video, nên người dùng thấy nó trong lúc vẫn đang nói chuyện. Cảnh báo chỉ nói video *có thể* bị chỉnh sửa, không bao giờ khẳng định người kia *là* giả.

`[Click]`

## Slide 7: Câu hỏi nghiên cứu, Mục tiêu & Giả thuyết (0:50)

Mục tiêu nghiên cứu là tìm hiểu liệu bộ phát hiện này có thể tích hợp vào Zalo và bật mặc định hay không.

**RQ1:** mô hình gọn nhẹ phát hiện deepfake trong cuộc gọi Zalo bị nén chính xác đến mức nào? **H1:** tinh chỉnh trên dữ liệu người Việt đã qua nén Zalo cho recall cao hơn so với chỉ dùng dữ liệu công khai, **ở cùng tỷ lệ báo nhầm**.

**RQ2:** nó có chạy theo thời gian thực trên điện thoại phổ thông, đủ nhẹ để luôn bật không? **H2:** thiết kế 2 tầng tốn ít năng lượng hơn đáng kể so với mô hình đầy đủ, **mà recall không giảm đáng kể**. Chúng em cũng đo độ trễ cảnh báo, số lần báo nhầm và ảnh hưởng tới chất lượng cuộc gọi.

`[Click]`

---

# Phần II: Phương pháp nghiên cứu

## Slide 8: 1. Cách tiếp cận nghiên cứu (0:35)

Cách tiếp cận là **định lượng và thực nghiệm**, vì cả hai câu hỏi đều về những thứ đo được. Nhánh A là thực nghiệm phát hiện cho RQ1. Nhánh B là đo hiệu năng cho RQ2: chúng em phát lại cùng các clip kiểm thử qua camera ảo vào cuộc gọi Zalo trực tiếp, **mỗi cuộc gọi sáu mươi giây**, lần lượt khi tắt bộ phát hiện, khi dùng mô hình đầy đủ và khi dùng thiết kế 2 tầng. Việc người dùng có làm theo cảnh báo hay không nằm **ngoài phạm vi**.

`[Click]`

## Slide 9: 2. Phương pháp thu thập dữ liệu (0:55)

Chúng em kết hợp **dữ liệu thứ cấp** là các bộ dữ liệu deepfake công khai, với **dữ liệu sơ cấp**: tình nguyện viên gọi Zalo thật qua Wi-Fi và 4G.

Để kiểm thử hệ thống, chúng em cần **cuộc gọi giả**, nên sẽ tự tạo, với sự đồng ý của người tham gia. Một laptop chạy công cụ hoán đổi khuôn mặt thời gian thực qua camera ảo, đổi giọng bằng công cụ chuyển giọng, rồi gọi qua Zalo.

Mỗi cuộc gọi được ghi ở **cả hai đầu**. Đầu gửi cho bản gốc, dùng để phát lại khi đo hiệu năng, nên mỗi cuộc gọi đo chỉ bị Zalo nén một lần. Đầu nhận cho bản đã qua nén Zalo, dùng để huấn luyện và kiểm thử. Khuôn mặt chỉ được hoán đổi giữa các tình nguyện viên đã đồng ý.

`[Click]`

## Slide 10: 3. Chiến lược chọn mẫu (0:45)

Tổng thể là người dùng Zalo trưởng thành tại Việt Nam. Ba mẫu là **phi xác suất**: tình nguyện viên chọn theo **hạn ngạch**, cho từng biến giới tính, nhóm tuổi, màu da và loại điện thoại; công cụ deepfake và điện thoại chọn theo **phán đoán**. Nhược điểm là có thể thiên lệch và khó khái quát hóa, nên chúng em giảm bớt bằng hạn ngạch và kiểm thử chéo bộ dữ liệu. Hai mẫu là **xác suất**: bộ dữ liệu được chia **phân tầng**, và clip đo hiệu năng được chọn theo **mẫu hệ thống**, mỗi clip thứ k từ một điểm bắt đầu ngẫu nhiên.

`[Click]`

## Slide 11: 4. Kỹ thuật phân tích dữ liệu (0:55)

Mọi dữ liệu đều qua kiểm định, chỉnh sửa ngoại lai và mã hóa trước khi phân tích.

Với **phát hiện**, chúng em so sánh các mô hình theo recall, precision và tỷ lệ báo nhầm. Giả thuyết không của H1 là hai recall bằng nhau ở tỷ lệ báo nhầm một phần trăm. Chúng em kiểm định bằng **McNemar**, vì hai mô hình dự đoán trên cùng các clip, và báo cáo riêng kết quả trên công cụ deepfake được giữ lại.

Với **đo hiệu năng**, chúng em mô tả từng máy, và kiểm định H2 bằng **t-test cặp hoặc Wilcoxon** trên năng lượng mỗi cuộc gọi. Vì mỗi phân khúc giá chỉ có hai máy, các phân khúc chỉ được **so sánh mô tả**, không dùng kiểm định thống kê.

`[Click]`

## Slide 12: 5. Tính hiệu lực và Độ tin cậy (0:30)

Bốn tiêu chí trong bài giảng tương ứng với các khái niệm định lượng. **Tính nhất quán**, tức độ tin cậy: lặp lại phép thử và công bố quy trình. **Tính khách quan**: khóa tập kiểm thử và đánh giá mù. **Tính đáng tin**, tức hiệu lực nội tại: cùng một clip cho mọi điều kiện. **Tính chuyển giao**, tức hiệu lực ngoại tại: nhiều bộ dữ liệu, nhiều dòng máy và một công cụ deepfake chưa từng thấy.

`[Click]`

## Slide 13: 6. Lý giải lựa chọn phương pháp (0:30)

Chúng em chọn thực nghiệm vì khảo sát không đo được độ chính xác hay tốc độ. Không thể ghi lại cuộc gọi lừa đảo thật một cách hợp pháp, nên chúng em tự tạo deepfake có sự đồng ý. Và vì Zalo không có API công khai, Giai đoạn 1 chứng minh tính khả thi, Giai đoạn 2 đề xuất cách tích hợp. Clip chỉ được chia sẻ khi có sự đồng ý riêng, với truy cập có kiểm soát, theo **Luật Bảo vệ dữ liệu cá nhân năm 2025**.

`[Click]`

## Slide 14: Tóm tắt, Đóng góp & Hạn chế (0:35)

Tóm lại, nghiên cứu tạo ra **tri thức, không phải sản phẩm**: một bộ dữ liệu người Việt đã qua nén Zalo, bằng chứng về việc phát hiện trên thiết bị có đủ nhẹ để bật mặc định hay không, và một kiến trúc cho Zalo. Từ phía Zalo, chúng em đề nghị hỗ trợ máy thử nghiệm và quyền truy cập luồng cuộc gọi. Hạn chế: chụp màn hình không giống luồng gốc, mỗi phân khúc có ít máy, và công cụ deepfake liên tục thay đổi.

`[Click]`

## Slide 15: Kết luận (0:10)

**Phát hiện ngay trên điện thoại, bật sẵn mặc định, cảnh báo ngay trên màn hình.** Cảm ơn thầy/cô và các bạn đã lắng nghe, chúng em sẵn sàng trả lời câu hỏi.

---

## Chuẩn bị hỏi đáp

### A. Câu hỏi nhiều khả năng gặp: tính mới, động lực, phương pháp (tập trước)

| Câu hỏi | Gợi ý trả lời |
|---|---|
| **Tính mới của nghiên cứu là gì?** | Ba điểm. (1) **Bối cảnh:** các công cụ hiện có chạy trên máy chủ hoặc máy tính cho họp doanh nghiệp, hoặc phải tự bật; còn của chúng em chạy **trên điện thoại, bật mặc định, ngay trong ứng dụng phổ thông như Zalo**. (2) **Dữ liệu:** kiểm thử trên **khuôn mặt và giọng nói người Việt, đi qua đúng kiểu nén của Zalo**; chưa có bộ dữ liệu nào như vậy. (3) **Bằng chứng:** đo xem việc phát hiện có **đủ nhẹ để luôn bật** không, điều chưa ai công bố cho điện thoại. Theo bài giảng, đây là tính mới dạng *mở rộng kết quả đã có* sang một bối cảnh mới, thực tế. |
| **Ý tưởng nghe đơn giản, sao chưa ai làm?** | Ý tưởng thì đơn giản, làm tốt mới khó. (1) **Báo nhầm ở quy mô lớn:** với 70 triệu người dùng, chỉ 1% báo nhầm đã là hàng trăm nghìn cảnh báo sai mỗi ngày, nên các hãng chỉ bán cho doanh nghiệp, nơi có đội an ninh kiểm tra từng cảnh báo. (2) **Trách nhiệm:** bỏ sót hay báo nhầm đều làm mất lòng tin, nên các nền tảng rất thận trọng. (3) **Quyền truy cập:** chỉ chủ nền tảng mới tích hợp được. (4) **Giới hạn của điện thoại:** pin, nhiệt, và việc nén video làm mất dấu vết deepfake. (5) **Vấn đề còn mới:** deepfake thời gian thực giá rẻ mới xuất hiện vài năm gần đây. Chính những khó khăn này là điều các câu hỏi nghiên cứu kiểm chứng. |
| Chẳng phải đã có người làm rồi sao (Pindrop, Teams, Zoom, Trend Micro, Honor)? | Phát hiện thời gian thực đã có, nhưng cho họp doanh nghiệp trên máy chủ hoặc máy tính, hoặc là app người dùng phải tự bật (ScamCheck tự dừng sau 3 phút). Honor có bộ phát hiện tích hợp sẵn trong máy, nhưng người dùng phải tự bật mỗi cuộc gọi, chỉ có trên máy Honor, và chưa công bố đánh giá. Chưa có giải pháp nào chạy trên mọi điện thoại, bật mặc định, trong ứng dụng phổ thông. Đó là khoảng trống của chúng em. |
| Sau này Android hay iOS tự tích hợp vào điện thoại thì sao? Khi đó cần gì Zalo? | Có thể lắm, và Honor đã có phiên bản đầu tiên. Nhưng hai tầng bổ sung cho nhau, giống bộ lọc spam vừa có ở nhà mạng vừa có trong ứng dụng. (1) **Độ phủ:** tính năng của điện thoại chỉ có trên một số hãng và máy đời mới, trong khi người lớn tuổi ở Việt Nam thường dùng máy cũ, giá rẻ; tính năng trong Zalo có tác dụng trên mọi máy cài Zalo. (2) **Ngữ cảnh:** Zalo biết bối cảnh cuộc gọi, ví dụ tài khoản vừa đăng nhập trên thiết bị lạ, hay có lời nhờ chuyển tiền trong khung chat; điện thoại chỉ thấy điểm ảnh. (3) **Kết quả nghiên cứu dùng được cho cả hai:** độ chính xác trên cuộc gọi bị nén và chi phí khi luôn bật là câu hỏi mà hãng điện thoại nào cũng phải trả lời. |
| Đây là nghiên cứu hay chỉ là làm sản phẩm? | Bản mẫu chỉ là công cụ để đo. Thứ chúng em tạo ra là **tri thức**: mô hình cỡ điện thoại chính xác đến đâu trên cuộc gọi Zalo, và có đủ nhẹ để bật mặc định không. Cả hai đều được kiểm chứng bằng thực nghiệm. Kiến trúc cho Zalo là đề xuất dựa trên bằng chứng đó. |
| Đề tài có quá dễ để làm nghiên cứu không? | Chiều sâu không nằm ở ý tưởng mà ở bằng chứng: đo sự đánh đổi giữa độ chính xác, tốc độ, năng lượng và chất lượng cuộc gọi trong điều kiện thật. Kết quả không biết trước, thậm chí có thể là kết quả âm tính. |
| Nếu kết quả cho thấy không khả thi thì sao? | Đó vẫn là một phát hiện có ích. Nó cho Zalo biết, ví dụ, tính năng chỉ chạy được trên máy tầm trung và cao cấp, hoặc chỉ khi tích hợp vào luồng gốc của Zalo. Giả thuyết có thể bị bác bỏ, và đó chính là điều làm nên tính khoa học. |
| H1 có hiển nhiên không? Huấn luyện trên dữ liệu Zalo thì đương nhiên tốt hơn trên dữ liệu Zalo. | Vì vậy chúng em so sánh **ở cùng tỷ lệ báo nhầm** (nếu không, chỉ cần hạ ngưỡng là recall tăng), và báo cáo riêng kết quả trên **công cụ deepfake mô hình chưa từng thấy**. Mức cải thiện cũng chưa biết trước: có thể quá nhỏ, không đáng để thu thập dữ liệu mới. |
| Sao phải tự thu video deepfake? Sao không lấy một mô hình phát hiện có sẵn và dùng luôn? | Đó chính là **mốc so sánh (baseline)** trong H1: mô hình chỉ huấn luyện trên dữ liệu công khai, dùng nguyên trạng. Nhưng không thể dừng ở đó, vì hai lý do. (1) **Mô hình có sẵn khó dùng được sang môi trường khác.** Chúng học các dấu vết rất nhỏ (viền mặt, nhiễu, chi tiết tần số cao) mà việc nén của Zalo xóa mất; chúng chủ yếu biết các kỹ thuật giả mạo cũ, không phải công cụ thời gian thực hiện nay như Deep-Live-Cam; dữ liệu công khai có ít mặt người Việt; và mô hình chính xác thường quá nặng cho điện thoại. Trong các nghiên cứu, khi kiểm thử chéo bộ dữ liệu, AUC thường giảm từ trên 0,9 xuống khoảng 0,6–0,7, và đội thắng cuộc thi DFDC chỉ đạt khoảng 65% độ chính xác trên tập kiểm thử ẩn. (2) **Kể cả không huấn luyện, vẫn cần các clip này để đo.** RQ1 hỏi độ chính xác *trên cuộc gọi Zalo*; chưa có bộ dữ liệu deepfake nào đã qua nén Zalo, nên nhóm phải tự tạo để kiểm thử. Nếu mô hình có sẵn đã đủ tốt, đó cũng là một phát hiện có ích: không cần dữ liệu mới. |
| Giả thuyết không (H0) của các em là gì? | H0₁: recall của mô hình tinh chỉnh = recall của mô hình chỉ dùng dữ liệu công khai, ở FPR = 1%. H0₂: năng lượng mỗi cuộc gọi của bộ phát hiện 2 tầng = năng lượng của mô hình đầy đủ. |
| Vì sao 60 tình nguyện viên và 100 clip mỗi máy? | Chọn theo tính khả thi trong 4 tháng. 60 người cho khoảng 3.000 clip, đủ để tinh chỉnh một mô hình đã huấn luyện sẵn; tập kiểm thử (~450 clip) cho ước lượng recall sai số khoảng ±4–5%. 100 clip mỗi máy cho giá trị trung bình ổn định về độ trễ và năng lượng. Chúng em chạy thử nghiệm sơ bộ trước và báo cáo khoảng tin cậy. |
| Vì sao phân khúc máy chỉ so sánh mô tả? | Mỗi chiếc máy là một đơn vị độc lập, và mỗi phân khúc chỉ có hai máy. Coi 100 cuộc gọi là 100 mẫu độc lập sẽ là lỗi đếm lặp (pseudo-replication). Vì vậy khác biệt giữa các phân khúc chỉ mang tính khám phá. |
| Vì sao phải bật mặc định? | Giống phần mềm diệt virus: bảo vệ mà phụ thuộc vào người dùng sẽ bỏ sót những người dễ tổn thương nhất, như người lớn tuổi. Phần lớn mọi người không bao giờ thay đổi cài đặt mặc định (Johnson & Goldstein, 2003). |
| Vì sao không dùng dịch vụ đám mây hay app riêng? | Đám mây gửi cuộc gọi riêng tư ra khỏi điện thoại, không chấp nhận được với tính năng mặc định. App riêng thì người dùng phải tự bật mỗi lần, nên bỏ sót những người cần nó nhất. |
| Vì sao chọn Zalo? | Đây là ứng dụng nhắn tin phổ biến nhất Việt Nam, kênh chính của loại lừa đảo này, và đã có AI trong cuộc gọi. Phương pháp sau này có thể áp dụng cho các ứng dụng khác. |
| Với thời gian và nguồn lực của nhóm, đề tài có khả thi không? | Khả thi với Giai đoạn 1: dữ liệu công khai, công cụ mã nguồn mở miễn phí, khoảng 60 tình nguyện viên và 6 điện thoại trong 4 tháng. Giai đoạn 1 không cần Zalo; hỗ trợ của Zalo chỉ cần cho Giai đoạn 2. |
| Vì sao chọn định lượng mà không khảo sát hay phỏng vấn? | Câu hỏi của chúng em là "chính xác đến đâu" và "nhanh đến đâu, tốn bao nhiêu năng lượng". Những thứ đó phải đo. Khảo sát chỉ cho biết mọi người nghĩ gì. |
| Vì sao chọn các kỹ thuật chọn mẫu này? Sao không chọn ngẫu nhiên? | Không có danh sách đầy đủ người dùng Zalo, nên không thể chọn người ngẫu nhiên thật sự. Hạn ngạch đảm bảo có đủ giới tính, độ tuổi và màu da khác nhau. Điện thoại chọn theo phán đoán để bao phủ các phân khúc giá. Ở chỗ có danh sách đầy đủ (chính các clip của nhóm), chúng em dùng chọn mẫu xác suất: chia phân tầng và chọn theo hệ thống. |
| Tạo deepfake của người khác có đạo đức không? Dữ liệu sẽ ra sao? | Chỉ dùng mặt và giọng của tình nguyện viên đã đồng ý. Clip chỉ được chia sẻ nếu tình nguyện viên đồng ý riêng, với truy cập có kiểm soát; phần còn lại xóa sau 2 năm. Không can thiệp cuộc gọi thật nào. Tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15. |
| Làm sao đảm bảo kết quả đáng tin cậy? | Bốn tiêu chí trong bài giảng, đối chiếu sang định lượng: lặp lại phép thử (độ tin cậy), khóa tập kiểm thử và đánh giá mù (tính khách quan), cùng một clip cho mọi điều kiện (hiệu lực nội tại), nhiều bộ dữ liệu, nhiều dòng máy và một công cụ deepfake chưa từng thấy (hiệu lực ngoại tại). |
| Có kiểm tra người dùng có làm theo cảnh báo không? | Ngoài phạm vi. Đó là hướng phát triển cùng Zalo, ví dụ qua bản beta tự nguyện. |
| Hệ thống có chống nghe lén không? | Không. Hệ thống phát hiện giả mạo danh tính: mặt hoặc giọng giả. "Bảo vệ quyền riêng tư" nghĩa là chính bộ phát hiện không gửi gì ra khỏi điện thoại. |

### B. Dự phòng: câu hỏi kỹ thuật (ít khả năng gặp, nhưng nên chuẩn bị)

| Câu hỏi | Gợi ý trả lời |
|---|---|
| Các em dùng mô hình nào? | Chưa cố định: một mô hình siêu nhẹ luôn chạy (ví dụ MobileNetV3-Small) và một mô hình mạnh hơn chỉ chạy khi nghi ngờ (ví dụ MobileViT-XS kèm mô hình âm thanh). Lựa chọn cuối cùng dựa trên đánh đổi giữa độ chính xác, tốc độ và năng lượng. |
| Mô hình được phép lớn đến đâu? | Mục tiêu thiết kế: < 20 triệu tham số, file < 30 MB, < 100 ms mỗi khung hình. Bộ nhớ, năng lượng và nhiệt cũng quan trọng, nên chúng em đo tất cả. |
| Vì sao không kiểm tra mọi khung hình? | Kiểm tra 30 khung hình mỗi giây là lãng phí; chúng em kiểm tra 3–5 khung hình mỗi giây và tích lũy điểm rủi ro trong vài giây. |
| Vì sao không đặt ngưỡng cố định như "cảnh báo trong 3 giây"? | Con số nào lúc này cũng sẽ là tùy ý. Giả thuyết được đặt ở dạng so sánh; độ trễ, báo nhầm và chất lượng cuộc gọi được đo và báo cáo. |
| Tạo cuộc gọi deepfake bằng cách nào? Dùng mô hình gì? | Ba công cụ hoán đổi mặt thời gian thực, miễn phí, mã nguồn mở, loại kẻ lừa đảo cũng dễ dàng có được: **Deep-Live-Cam** (mô hình "inswapper" của InsightFace, chỉ cần một ảnh), **FaceFusion** (nhiều mô hình hoán đổi) và **DeepFaceLive** (mô hình khuôn mặt huấn luyện trước cho từng người). Giọng nói: **RVC**, huấn luyện từ vài phút giọng của tình nguyện viên. Hai công cụ dùng để huấn luyện, công cụ thứ ba được giữ lại để kiểm thử. Tất cả đi qua camera ảo vào cuộc gọi Zalo thật. |
| Phát lại clip có bị nén hai lần không? | Không: chúng em phát lại **bản gốc ở đầu gửi**, ghi trước khi qua Zalo, nên mỗi cuộc gọi đo chỉ bị nén một lần. |
| Làm sao một ứng dụng "thấy" được cuộc gọi của ứng dụng khác? | Trên Android, khi người dùng cho phép (chụp màn hình), và chỉ lấy được hình ảnh: Android không cho ứng dụng khác thu âm thanh cuộc gọi. Đây là trường hợp xấu nhất; bản tích hợp sẵn trong Zalo sẽ đọc trực tiếp cả hình ảnh và âm thanh. |
| Còn iOS thì sao? | Chúng em thử mô hình trên iPhone bằng clip đã ghi. Bản mẫu chạy trực tiếp trên iOS bị giới hạn bởi quy định chia sẻ màn hình của Apple, thêm một lý do để tích hợp sẵn trong Zalo. |
| Nếu cảnh báo sai thì sao? | Điểm rủi ro được làm mượt theo thời gian, có mức vàng trước mức đỏ, và người dùng có thể tiếp tục cuộc gọi. Chúng em đo trực tiếp số lần báo nhầm. |

## Lưu ý khi thuyết trình
- Slide 5 trả lời câu "vì sao chọn hướng này"; câu so sánh với phần mềm diệt virus là câu then chốt, nói chậm và rõ.
- Slide 6: tên mô hình đã có trên slide; khi nói chỉ cần "mô hình siêu nhẹ" và "mô hình mạnh hơn".
- Gợi ý chia cho 4 người: Người 1 (slide 1–5), Người 2 (6–8), Người 3 (9–11), Người 4 (12–15 + hỏi đáp).
- Kiểm tra lại số người dùng Zalo và tài liệu tham khảo trước khi trình bày, đặc biệt các nguồn 2026 ở Slide 4.
- Không bao giờ nói "chưa có giải pháp nào": khoảng trống là **trên thiết bị + bật mặc định + di động phổ thông + Zalo**.
- Không bao giờ nói "chúng em sẽ cài vào Zalo"; hãy nói "chúng em **đề xuất** kiến trúc cho Zalo".
