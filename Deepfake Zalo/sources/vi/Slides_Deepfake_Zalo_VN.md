# Nội dung slide
## Hệ thống phát hiện và cảnh báo Deepfake trong cuộc gọi video Zalo
### Phần I: Giới thiệu · Phần II: Phương pháp nghiên cứu

> 15 slide + 1 slide tài liệu tham khảo · 10 phút
> Mỗi slide: tiêu đề, nội dung trên slide, *gợi ý hình ảnh*

---

## Slide 1: Trang tiêu đề

**Hệ thống phát hiện và cảnh báo Deepfake trong cuộc gọi video Zalo**
*Xử lý trên thiết bị, bật mặc định, bảo vệ quyền riêng tư*

- Nhóm: ……… · Thành viên: ………
- Môn học: Research Method · Ngày: ………

*Hình ảnh: điện thoại hiển thị cuộc gọi kiểu Zalo với cảnh báo đỏ nhấp nháy*

---

## Slide 2: Nội dung trình bày

**Phần I: Giới thiệu**
1. Bối cảnh & động lực nghiên cứu
2. Nghiên cứu liên quan & khoảng trống nghiên cứu
3. Các hướng giải pháp & lựa chọn của nhóm
4. Hướng tiếp cận đề xuất
5. Câu hỏi nghiên cứu, mục tiêu & giả thuyết

**Phần II: Phương pháp nghiên cứu**
1. Cách tiếp cận nghiên cứu
2. Phương pháp thu thập dữ liệu
3. Chiến lược chọn mẫu
4. Kỹ thuật phân tích dữ liệu
5. Tính hiệu lực và độ tin cậy
6. Lý giải lựa chọn phương pháp

**Tóm tắt, Đóng góp & Hạn chế**

---

# Phần I: Giới thiệu

## Slide 3: Bối cảnh & Động lực nghiên cứu

**"Mắt thấy cũng chưa chắc đã là thật"**

- Deepfake (mặt và giọng giả do AI tạo ra) nay hoạt động **theo thời gian thực** trong cuộc gọi video
- Thủ đoạn lừa đảo tại Việt Nam: giả danh "người thân / sếp / công an" gọi video, yêu cầu chuyển tiền gấp; công an đã nhiều lần cảnh báo
- Zalo là ứng dụng nhắn tin phổ biến nhất Việt Nam (~70+ triệu người dùng/tháng*), nên là **mục tiêu chính**
- Zalo đã dùng AI trong cuộc gọi (phụ đề, dịch) nhưng **chưa có cảnh báo deepfake**
- "Gọi video để xác minh" **không còn hiệu quả**: người dùng cần được hỗ trợ **ngay trong** cuộc gọi

<sub>*Kiểm tra lại số liệu mới nhất từ báo cáo của VNG</sub>

---

## Slide 4: Nghiên cứu liên quan & Khoảng trống nghiên cứu

| Hướng hiện có | Ví dụ | Hạn chế |
|---|---|---|
| Phát hiện ngoại tuyến | FaceForensics++, Celeb-DF, LipForensics, FakeAVCeleb | Giảm độ chính xác với cuộc gọi **bị nén** và deepfake **chưa từng thấy** |
| Thời gian thực, cho doanh nghiệp | Pindrop, đối tác của Teams (ví dụ Resemble Detect), Zoom RTMS | **Chạy trên máy chủ**, cho họp doanh nghiệp |
| Bản mẫu nghiên cứu | DeepSFU (CU Boulder, 2026), Fraunhofer SIT (2026) | **Proof-of-concept** trên máy chủ hoặc máy tính, chưa có trên điện thoại |
| Ứng dụng cho người dùng | Trend Micro ScamCheck | **Phải tự bật**, chỉ có thông báo |
| Tích hợp sẵn trong điện thoại | Honor AI Deepfake Detection (máy Honor) | **Phải tự bật** mỗi cuộc gọi, **chỉ có trên máy Honor**, chưa có đánh giá công khai |

**Khoảng trống nghiên cứu:** phát hiện thời gian thực **đã tồn tại**, nhưng
1. còn ít nghiên cứu về phát hiện **trên thiết bị** cho người dùng điện thoại phổ thông
2. thiếu bằng chứng rằng nó có thể **luôn bật** trên điện thoại (tốc độ, chất lượng cuộc gọi, pin)
3. chưa có dữ liệu **người Việt đã qua nén Zalo**

---

## Slide 5: Các hướng giải pháp & Lựa chọn của nhóm

| Hướng | Quyền riêng tư | Thời gian thực | Tính khả thi | Giá trị cho người dùng |
|---|:-:|:-:|---|---|
| **1.** Gửi video lên, máy chủ kiểm tra | ✗ | ✗ | ✓ | Thấp |
| **2.** Cắt clip trực tiếp gửi lên máy chủ | ⚠️ | ✓ | ✓ | Trung bình |
| **3.** App riêng chụp màn hình | ✓ | ✓ | Android ✓, iOS ⚠️ | Trung bình: người dùng phải tự bật mỗi lần |
| **4.** **Tích hợp sẵn trong Zalo, chạy trên máy, bật mặc định** | ✓ | ✓ | Cần Zalo hỗ trợ | **Cao** |

**Vì sao chọn hướng 4: giống diệt virus, bảo vệ phải bật mặc định**
- Người dễ bị lừa (lớn tuổi, ít rành công nghệ) không biết mình cần bật; con người hiếm khi thay đổi lựa chọn mặc định (Johnson & Goldstein, 2003)
- Zalo đã có sẵn khung hình đã giải mã và âm thanh cuộc gọi: không cần chụp màn hình, không cần xin thêm quyền

**Cái giá của việc bật mặc định:** đủ nhẹ để không làm giảm chất lượng cuộc gọi, và hiếm khi báo nhầm → **RQ2**

**Bên liên quan (stakeholder):** Zalo (VNG) · **Người dùng mục tiêu:** người tham gia cuộc gọi video Zalo

---

## Slide 6: Hướng tiếp cận đề xuất

**Giai đoạn 1: bản mẫu nghiên cứu** (không cần Zalo hợp tác)
Ứng dụng Android chụp màn hình phần hình ảnh cuộc gọi (có sự cho phép) và chạy bộ phát hiện ngay trên máy · âm thanh được thử trên clip đã ghi, vì Android không cho ứng dụng khác thu âm thanh cuộc gọi · mô hình cũng được đo trên iPhone bằng clip đã ghi

**Giai đoạn 2: đề xuất kiến trúc tích hợp sẵn trong Zalo** (chỉ là đề xuất thiết kế)
Cùng bộ phát hiện đó, đặt bên trong luồng cuộc gọi của Zalo

```
Video 30 FPS → theo dõi khuôn mặt → lấy mẫu 3–5 FPS
   ↓
Tầng 1: mô hình siêu nhẹ, luôn chạy        (MobileNetV3-Small / EfficientNet-Lite0)
   ↓ chỉ khi nghi ngờ
Tầng 2: mô hình mạnh hơn + mô hình âm thanh (MobileViT-XS + AASIST-L)
   ↓
Điểm rủi ro tích lũy trong vài giây
   ↓
🟢 Bình thường → 🟡 Đáng nghi → 🔴 "Video này có thể chứa nội dung bị AI chỉnh sửa"
```

**Cảnh báo hiện ngay trên màn hình cuộc gọi**, đè lên video, trong lúc người dùng vẫn đang nói chuyện
🟢 biểu tượng khiên nhỏ ở góc · 🟡 banner vàng ở đầu màn hình · 🔴 lớp phủ đỏ toàn màn hình + rung
*Hình ảnh: mô phỏng màn hình cuộc gọi Zalo có banner vàng và lớp phủ đỏ*

**Mục tiêu thiết kế:** < 20 triệu tham số · INT8 · < 30 MB · < 100 ms mỗi khung hình
**Phạm vi:** chỉ phát hiện giả mạo danh tính, không chống nghe lén · điểm số là mức rủi ro, không phải bằng chứng

---

## Slide 7: Câu hỏi nghiên cứu, Mục tiêu & Giả thuyết

**Vấn đề nghiên cứu:** người dùng Zalo không phân biệt được cuộc gọi deepfake thời gian thực với cuộc gọi thật, trong khi các bộ phát hiện hiện có chạy trên máy chủ chứ không chạy trên điện thoại của họ.
**Mục tiêu nghiên cứu:** tìm hiểu liệu bộ phát hiện deepfake chạy trên máy có thể tích hợp vào cuộc gọi Zalo và **bật mặc định** hay không.

| | Câu hỏi nghiên cứu | Giả thuyết |
|---|---|---|
| **Phát hiện** | **RQ1:** Mô hình gọn nhẹ phát hiện deepfake trong cuộc gọi Zalo bị nén chính xác đến mức nào? | **H1:** Tinh chỉnh trên dữ liệu người Việt đã qua nén Zalo cho **recall cao hơn** so với chỉ dùng dữ liệu công khai, **ở cùng tỷ lệ báo nhầm** (FPR = 1%) |
| **Khả thi khi bật mặc định** | **RQ2:** Bộ phát hiện có chạy theo thời gian thực trên điện thoại phổ thông, đủ nhẹ để luôn bật không? | **H2:** Bộ phát hiện 2 tầng tốn **ít năng lượng hơn đáng kể** mỗi cuộc gọi so với mô hình đầy đủ, **mà recall không giảm đáng kể** |

*RQ2 còn được mô tả bằng các số đo: độ trễ cảnh báo, số lần báo nhầm, tốc độ khung hình cuộc gọi khi bật vs tắt, CPU / RAM / nhiệt độ.*

**Mục tiêu cụ thể:** (1) xây dựng bộ dữ liệu cuộc gọi deepfake người Việt đã qua nén Zalo · (2) phát triển và so sánh các mô hình gọn nhẹ, gồm thiết kế 2 tầng · (3) đo chi phí của chúng trên điện thoại thật · (4) đề xuất kiến trúc tích hợp sẵn trong Zalo
**Tính mới:** việc phát hiện diễn ra **hoàn toàn trên điện thoại** và được thiết kế để **bật mặc định**, kiểm thử trên **cuộc gọi Zalo đã nén của người Việt**

---

# Phần II: Phương pháp nghiên cứu

## Slide 8: 1. Cách tiếp cận nghiên cứu (định lượng, thực nghiệm)

| Nhánh | Nội dung | Trả lời |
|---|---|---|
| **A. Thực nghiệm phát hiện** | Huấn luyện và so sánh mô hình trên các clip đã gán nhãn | RQ1 · H1 |
| **B. Đo hiệu năng trên thiết bị** | Phát lại clip kiểm thử qua camera ảo vào cuộc gọi Zalo trực tiếp tới từng điện thoại, **60 giây mỗi cuộc gọi**; cùng một clip cho mỗi điều kiện: tắt bộ phát hiện / mô hình đầy đủ / 2 tầng | RQ2 · H2 |
| **Thiết kế Giai đoạn 2** | Đề xuất kiến trúc cho Zalo dựa trên kết quả A + B | Mục tiêu 4 |

- **Định lượng, suy diễn:** cả hai RQ đều về hiệu năng đo được
- Loại nghiên cứu: **phát triển phương pháp**, đánh giá bằng thực nghiệm
- **Ngoài phạm vi:** người dùng có làm theo cảnh báo hay không (hướng phát triển cùng stakeholder)

---

## Slide 9: 2. Phương pháp thu thập dữ liệu

| Dữ liệu | Loại | Cách thu thập |
|---|---|---|
| Bộ dữ liệu deepfake công khai | Thứ cấp | FaceForensics++, Celeb-DF, DFDC, FakeAVCeleb |
| Cuộc gọi Zalo thật và deepfake | Sơ cấp | Tình nguyện viên gọi qua Zalo (Wi-Fi / 4G); mỗi cuộc gọi được ghi ở **cả hai đầu** |
| Nhật ký thiết bị | Sơ cấp | Độ trễ cảnh báo, CPU, RAM, năng lượng, nhiệt độ, tốc độ khung hình cuộc gọi |

**Tạo cuộc gọi giả** (cần có để kiểm thử hệ thống), dùng công cụ mã nguồn mở:
hoán đổi mặt: Deep-Live-Cam, DeepFaceLive, FaceFusion · đổi giọng: RVC · lệch khẩu hình: Wav2Lip
Laptop gửi → công cụ hoán đổi mặt → camera ảo → gọi qua Zalo PC

**Ghi ở cả hai đầu**
- **Đầu gửi** (trước Zalo): video + âm thanh gốc → dùng để phát lại khi đo hiệu năng, nên mỗi cuộc gọi đo chỉ bị Zalo nén một lần
- **Đầu nhận** (sau khi Zalo nén): một máy Zalo PC thứ hai ghi màn hình + âm thanh hệ thống; một điện thoại ghi hình ảnh → dữ liệu huấn luyện và kiểm thử

Mặt và giọng **chỉ hoán đổi giữa các tình nguyện viên đã đồng ý**
**Các bước:** xác định dữ liệu cần thu thập → đặt thời hạn (4 tháng) → chọn cách thu thập → kiểm tra dữ liệu

---

## Slide 10: 3. Chiến lược chọn mẫu

| Mẫu | Tổng thể | Kỹ thuật | Loại | Cỡ mẫu |
|---|---|---|---|---|
| Tình nguyện viên | Người dùng Zalo trưởng thành tại VN | **Hạn ngạch**, theo từng biến riêng: giới tính, nhóm tuổi, màu da, loại điện thoại | Phi xác suất | ~60 người → ~3.000 clip |
| Công cụ deepfake | Công cụ mã nguồn mở thời gian thực | **Phán đoán**: phổ biến, còn được duy trì | Phi xác suất | 3 hoán đổi mặt (giữ lại 1) + 1 đổi giọng + 1 khẩu hình |
| Điện thoại thử nghiệm | Các dòng máy đang bán tại VN | **Phán đoán**: 3 phân khúc giá | Phi xác suất | 5 Android + 1 iPhone |
| Chia bộ dữ liệu | Toàn bộ clip đã thu | **Phân tầng** (thật/giả, công cụ, nhóm tuổi), tách theo danh tính, 70/15/15 | Xác suất | Toàn bộ ~3.000 clip |
| Clip đo hiệu năng | Các clip trong tập kiểm thử | **Hệ thống**: mỗi clip thứ k từ điểm bắt đầu ngẫu nhiên | Xác suất | 100 mỗi máy (50 thật + 50 giả) |

*Mẫu phi xác suất có nguy cơ thiên lệch và khó khái quát hóa (bài giảng tr.59) → giảm bằng hạn ngạch và kiểm thử chéo bộ dữ liệu*

---

## Slide 11: 4. Kỹ thuật phân tích dữ liệu

**Chuẩn bị dữ liệu:** kiểm định (gian lận, sàng lọc, quy trình, tính đầy đủ) → chỉnh sửa (ngoại lai) → mã hóa

**A. Phát hiện:** phân loại bằng học máy có giám sát
- Recall, precision, F1, tỷ lệ báo nhầm (FPR), ROC-AUC · đánh đổi: độ chính xác vs tốc độ vs kích thước
- **H0₁:** recall (mô hình tinh chỉnh) = recall (chỉ dữ liệu công khai), ở FPR = 1% → **kiểm định McNemar** (cùng clip, theo cặp)
- Kết quả trên công cụ deepfake được giữ lại báo cáo riêng

**B. Đo hiệu năng trên thiết bị**
- Mô tả theo từng máy: độ trễ cảnh báo = thời gian từ lúc deepfake bắt đầu đến lúc cảnh báo **hiện trên màn hình** (trung vị, phân vị 95), số lần báo nhầm, CPU / RAM / nhiệt độ, tốc độ khung hình khi bật vs tắt
- **H0₂:** năng lượng mỗi cuộc gọi (2 tầng) = năng lượng (mô hình đầy đủ) → **t-test cặp / Wilcoxon** (cùng clip, cùng máy); chênh lệch recall kèm khoảng tin cậy 95%
- Phân khúc máy: **chỉ so sánh mô tả** (khám phá): đơn vị là chiếc máy, mỗi phân khúc chỉ có 2 máy

α = 0,05

---

## Slide 12: 5. Tính hiệu lực và Độ tin cậy

| Tiêu chí trong bài giảng | Tương đương trong định lượng | Cách đảm bảo |
|---|---|---|
| **Tính nhất quán (Dependability)** | Độ tin cậy (reliability) | Cố định random seed, công bố quy trình, mỗi phép thử trên máy lặp lại 3 lần |
| **Tính khách quan (Confirmability)** | Tính khách quan (objectivity) | Khóa tập kiểm thử đến cuối; người đánh giá không biết mô hình nào là mô hình nào; cố định kế hoạch phân tích trước |
| **Tính đáng tin (Credibility)** | Hiệu lực nội tại (internal validity) | Thử nghiệm sơ bộ, nén Zalo thật, cùng một clip cho mọi điều kiện |
| **Tính chuyển giao (Transferability)** | Hiệu lực ngoại tại (external validity) | Kiểm thử chéo bộ dữ liệu, công cụ deepfake được giữ lại, 3 phân khúc máy, Android + iOS, Wi-Fi & 4G |

---

## Slide 13: 6. Lý giải lựa chọn phương pháp

- **Vì sao chọn thực nghiệm?** Cả hai RQ đều hỏi chính xác đến đâu, nhanh đến đâu, tốn bao nhiêu năng lượng: phải đo
- **Vì sao tự tạo deepfake?** Không thể ghi lại cuộc gọi lừa đảo thật một cách hợp pháp
- **Vì sao làm bản mẫu độc lập?** Zalo không có API công khai → Giai đoạn 1 chứng minh tính khả thi, Giai đoạn 2 đề xuất cách tích hợp

| Phương án khác | Lý do loại bỏ |
|---|---|
| Chỉ dùng dữ liệu công khai | Không có nén Zalo, ít mặt người Việt → đánh giá quá cao độ chính xác |
| Cuộc gọi lừa đảo thật | Can thiệp cuộc gọi trái phép, không có sự đồng ý |
| Khảo sát người dùng | Đo ý kiến, không đo được hiệu năng |
| Xây dựng trong Zalo ngay | Không có quyền truy cập luồng cuộc gọi của Zalo |

**Đạo đức:** đồng ý tự nguyện · không can thiệp cuộc gọi thật · chỉ hoán đổi mặt giữa các tình nguyện viên · clip chỉ được chia sẻ khi có sự đồng ý riêng, truy cập có kiểm soát; phần còn lại xóa sau 2 năm · Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15

---

## Slide 14: Tóm tắt, Đóng góp & Hạn chế

| RQ | Cách tiếp cận | Dữ liệu | Chọn mẫu | Phân tích |
|---|---|---|---|---|
| RQ1 Phát hiện | Thực nghiệm | Dữ liệu công khai + clip Zalo tự thu | Hạn ngạch, phán đoán, phân tầng | Chỉ số ML, McNemar |
| RQ2 Khả thi | Đo trên thiết bị | Nhật ký thiết bị | Phán đoán, hệ thống | Kiểm định cặp, mô tả theo phân khúc |

**Đóng góp dự kiến: tri thức, không phải sản phẩm**
1. Bộ dữ liệu cuộc gọi deepfake **người Việt đã qua nén Zalo** (truy cập có kiểm soát, chỉ gồm tình nguyện viên đồng ý)
2. Bằng chứng về việc phát hiện trên thiết bị có **đủ nhẹ để bật mặc định** không
3. **Kiến trúc tích hợp sẵn trong Zalo** đề xuất cho stakeholder

**Hỗ trợ đề nghị từ Zalo:** máy thử nghiệm và tình nguyện viên · quyền truy cập luồng cuộc gọi cho Giai đoạn 2 · sau này, bản beta tự nguyện để nghiên cứu phản ứng người dùng (hướng phát triển)

**Hạn chế:** chụp màn hình ≠ luồng gốc của Zalo · trên iOS bản mẫu chỉ cảnh báo được bằng thông báo, không hiện trên màn hình cuộc gọi · ít máy mỗi phân khúc, nên kết quả theo phân khúc chỉ mang tính khám phá · deepfake tạo trong phòng thí nghiệm ≠ mọi kiểu tấn công thật · công cụ deepfake liên tục thay đổi

---

## Slide 15: Kết luận & Hỏi đáp

> *Phát hiện ngay trên điện thoại, bật sẵn mặc định, cảnh báo ngay trên màn hình. Bảo vệ người dùng mà không cần nghe lén họ.*

**Cảm ơn thầy/cô và các bạn! Xin mời đặt câu hỏi.**

---

## Slide 16: Tài liệu tham khảo (slide dự phòng, chiếu sau phần hỏi đáp)

**Bài báo khoa học**
- Rössler, A. và cs. (2019). FaceForensics++: Learning to detect manipulated facial images. *ICCV*.
- Li, Y. và cs. (2020). Celeb-DF: A large-scale challenging dataset for DeepFake forensics. *CVPR*.
- Dolhansky, B. và cs. (2020). The DeepFake Detection Challenge (DFDC) dataset. *arXiv:2006.07397*.
- Haliassos, A. và cs. (2021). Lips don't lie: A generalisable and robust approach to face forgery detection (LipForensics). *CVPR*.
- Khalid, H. và cs. (2021). FakeAVCeleb: A novel audio-video multimodal deepfake dataset. *NeurIPS Datasets & Benchmarks*.
- DeepSFU: Scalable deepfake detection for video conferencing (2026). University of Colorado Boulder. https://experts.colorado.edu/display/pubid_521639
- Johnson, E. J. & Goldstein, D. (2003). Do defaults save lives? *Science*, 302(5649), 1338–1339. https://doi.org/10.1126/science.1091721
- Howard, A. và cs. (2019). Searching for MobileNetV3. *ICCV*.
- Tan, M. & Le, Q. (2019). EfficientNet: Rethinking model scaling for CNNs. *ICML*.
- Mehta, S. & Rastegari, M. (2022). MobileViT: Light-weight, general-purpose, and mobile-friendly vision transformer. *ICLR*.
- Jung, J. và cs. (2022). AASIST: Audio anti-spoofing using integrated spectro-temporal graph attention networks. *ICASSP*.
- Prajwal, K. R. và cs. (2020). A lip sync expert is all you need for speech to lip generation in the wild (Wav2Lip). *ACM Multimedia*.

**Nguồn doanh nghiệp, web và pháp lý** (truy cập ngày 29/11/2026)
- Fraunhofer (8/2026). A real-time warning system for fake videoconferences. https://www.fraunhofer.de/en/press/research-news/2026/august-2026/a-real-time-warning-system-for-fake-videoconferences.html
- CU Boulder Today (10/2026). AI deepfakes are getting more realistic; CU scientists developed a better way to spot them. https://www.colorado.edu/today/2026/10/12/ai-deepfakes-are-getting-more-realistic-cu-scientists-developed-better-way-spot-them
- Pindrop. Pindrop Pulse for Meetings. https://www.pindrop.com/product/pindrop-pulse/meetings/
- Zoom Developers. Build real-time audio and video deepfake detection with Zoom RTMS. https://developers.zoom.us/blog/rtms-audio-video-deepfake-detection
- Resemble AI. Microsoft Teams certified deepfake detection partner. https://www.resemble.ai/resources/microsoft-teams-certified-deepfake-detection-partner
- Trend Micro Help Center. ScamCheck deepfake scan for video calls. https://helpcenter.trendmicro.com/en-us/article/tmka-01159
- Honor. Deepfake Detection (hướng dẫn sử dụng Honor 400 series). https://www.honor.com/sg/phones/honor-400-series/tips/033/
- TechRadar. Worried about deepfakes? Honor has an AI-powered solution. https://techradar.com/phones/honor-phones/worried-about-deepfakes-you-should-be-but-honor-has-an-ai-powered-solution
- Android Developers. Media projection. https://developer.android.com/media/grow/media-projection
- Apple Developer. ReplayKit (screen broadcast). https://developer.apple.com/documentation/replaykit
- Công cụ mã nguồn mở (GitHub): Deep-Live-Cam · DeepFaceLive · FaceFusion · RVC (Retrieval-based Voice Conversion)
- Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, có hiệu lực từ 01/01/2026. https://thuvienphapluat.vn/van-ban/Bo-may-hanh-chinh/Luat-Bao-ve-du-lieu-ca-nhan-2025-so-91-2025-QH15-625628.aspx
- *Cần bổ sung:* nguồn cho số người dùng Zalo hằng tháng và các tính năng AI trong cuộc gọi (thông cáo báo chí của VNG / Zalo).
