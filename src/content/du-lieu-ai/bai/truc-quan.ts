// Trực quan hoá dữ liệu và BI.
import type { Unit } from '../../types';

const unit: Unit = {
  intro: 'Chủ cửa hàng không đọc bảng 1.000 dòng, họ cần một dashboard nhìn 5 giây là biết tháng này bán tốt hay tệ. Game designer cũng đọc biểu đồ để biết màn nào người chơi bỏ cuộc nhiều.',
  src: ['kaggle', 'streamlit'],
  lecture: [
    { k: 'h', t: 'Chọn biểu đồ theo câu hỏi' },
    { k: 'bang', head: ['Câu hỏi', 'Biểu đồ'], rows: [
      ['Thay đổi theo thời gian?', 'Đường (line)'],
      ['So sánh giữa các nhóm?', 'Cột (bar), sắp xếp từ cao xuống thấp'],
      ['Phân bố ra sao?', 'Histogram, box plot'],
      ['Hai biến có liên quan?', 'Phân tán (scatter)'],
      ['Một con số quan trọng?', 'Thẻ KPI lớn kèm so sánh kỳ trước'],
      ['Người chơi rơi rụng ở bước nào?', 'Phễu (funnel)'],
    ] },
    { k: 'nho', t: '**Tránh:** Biểu đồ tròn quá 4 phần, 3D, trục Y không bắt đầu từ 0 ở biểu đồ cột, quá nhiều màu. Mỗi biểu đồ chỉ trả lời một câu hỏi, và tiêu đề nên là kết luận: "Doanh số tháng 12 tăng 18%" tốt hơn "Doanh số theo tháng".', kind: 'luu-y' },
    { k: 'hoi', q: 'Muốn thấy người chơi rơi rụng ở bước nào của phần hướng dẫn. Vẽ gì?', o: ['Biểu đồ phễu', 'Biểu đồ tròn', 'Biểu đồ phân tán'], a: 0, e: 'Phễu cho thấy còn bao nhiêu phần trăm sau từng bước, nên chỗ rơi mạnh lộ ra ngay.' },
    { k: 'h', t: 'Công cụ' },
    { k: 'list', items: [
      '**Python:** Matplotlib/Seaborn (báo cáo tĩnh), Plotly (tương tác), Streamlit (dựng dashboard web bằng Python trong 30 dòng).',
      '**Web:** Chart.js, Recharts, ECharts, D3 (tự do nhất, khó nhất).',
      '**BI:** Looker Studio (miễn phí, nối Google Sheets), Metabase (tự host, nối thẳng Postgres), Power BI.',
    ] },
    { k: 'ma', l: [
      '# dashboard.py → chạy: streamlit run dashboard.py',
      'import streamlit as st, pandas as pd, plotly.express as px',
      'df = pd.read_csv("don_hang.csv", parse_dates=["ngay"])',
      'st.title("Doanh số cửa hàng")',
      'c1, c2 = st.columns(2)',
      'c1.metric("Doanh thu tháng này", f"{df.tong_tien.sum():,.0f} đ")',
      'c2.metric("Số sách bán", len(df))',
      'theo_thang = df.groupby(df.ngay.dt.to_period("M").astype(str)).tong_tien.sum().reset_index()',
      'st.plotly_chart(px.line(theo_thang, x="ngay", y="tong_tien"))',
    ] },
    { k: 'lam', h: 'Bài tập', steps: [
      '**Vừa:** Dựng dashboard Streamlit cho dữ liệu chấm công ở bài Python: 3 thẻ KPI, 1 biểu đồ xu hướng, 1 biểu đồ cột theo phòng ban, có bộ lọc theo tháng.',
      '**Khó:** Cài Metabase bằng Docker, nối vào database app nội bộ công ty, làm dashboard cho chủ doanh nghiệp.',
    ] },
  ],
  notes: [
    { h: 'Câu hỏi trước, biểu đồ sau', tag: 'Chọn hình', p: 'Theo thời gian thì đường, so nhóm thì cột, phân bố thì histogram, quan hệ thì phân tán.' },
    { h: 'Tiêu đề là kết luận', tag: 'Trình bày', p: '“Doanh số tháng 12 tăng 18%” nói được nhiều hơn “Doanh số theo tháng”.' },
    { h: 'Trục Y của biểu đồ cột', tag: 'Trung thực', p: 'Phải bắt đầu từ 0, vì mắt so chiều dài cột. Cắt trục làm chênh lệch nhỏ trông rất lớn.' },
    { h: 'Thẻ KPI cần mốc so sánh', tag: 'Dashboard', p: '“1,2 tỉ” chưa nói gì. “1,2 tỉ, tăng 8% so với tháng trước” thì có.' },
  ],
  ex: [
    { t: 'mc', q: 'Doanh thu 12 tháng qua thay đổi thế nào? Dùng biểu đồ nào?', o: ['Đường', 'Tròn', 'Phễu', 'Box plot'], a: 0, e: 'Đường cho thấy xu hướng theo thời gian.' },
    { t: 'mc', q: 'Biểu đồ cột có trục Y bắt đầu từ 95 thay vì 0. Vấn đề gì?', o: ['Chênh lệch nhỏ trông rất lớn', 'Tải chậm', 'Không in được', 'Không có vấn đề'], a: 0, e: '96 và 98 gần bằng nhau, nhưng cột thứ hai trông cao gấp ba.' },
    { t: 'mc', q: 'So doanh số của 9 chi nhánh. Cách nào dễ đọc nhất?', o: ['Cột, xếp từ cao xuống thấp', 'Bánh tròn 9 miếng', 'Hình 3D', '9 màu cầu vồng'], a: 0, e: 'Mắt so chiều dài tốt hơn nhiều so với góc của miếng bánh.' },
    { t: 'order', q: 'Sắp xếp cách làm một dashboard:', items: ['Hỏi người xem cần quyết định gì', 'Chọn vài con số trả lời câu đó', 'Chọn biểu đồ cho từng câu hỏi', 'Dựng bản đầu', 'Xem họ dùng thật rồi sửa'], e: 'Bắt đầu từ quyết định cần đưa ra, không phải từ dữ liệu có sẵn.' },
  ],
};
export default unit;
