// Môn Dữ liệu và AI: từ bảng tính tới mô hình ngôn ngữ.
import type { Course } from '../types';

const course: Course = {
  id: 'du-lieu-ai',
  order: 5,
  title: ['Dữ liệu và AI', 'Data and AI'],
  short: ['Làm sạch dữ liệu, vẽ biểu đồ, đọc số không bị lừa, rồi tới học máy và LLM.', 'Clean data, chart it, read numbers honestly, then machine learning and LLMs.'],
  tint: 'lavender',
  icon: 'chart',
  viOnly: true,
  chapters: [
    {
      title: ['Làm việc với dữ liệu', 'Working with data'],
      tint: 'yellow',
      units: [
        { id: 'thong-ke', title: ['Thống kê và xác suất', 'Statistics and probability'], sub: ['Trung vị, tỉ lệ rơi đồ, A/B test', 'Medians, drop rates, A/B tests'] },
        { id: 'python-data', title: ['Python cho dữ liệu', 'Python for data'], sub: ['NumPy và Pandas', 'NumPy and Pandas'] },
        { id: 'etl', title: ['ETL và data pipeline', 'ETL and pipelines'], sub: ['Gom dữ liệu tự động, chạy lại an toàn', 'Automated, safe to re-run'] },
        { id: 'truc-quan', title: ['Trực quan hóa dữ liệu', 'Data visualisation'], sub: ['Chọn biểu đồ, dựng dashboard', 'Choosing charts, building dashboards'] },
      ],
    },
    {
      title: ['Trí tuệ nhân tạo', 'Artificial intelligence'],
      tint: 'lavender',
      units: [
        { id: 'ml', title: ['Học máy cơ bản', 'Machine learning basics'], sub: ['Quy trình, overfitting, precision và recall', 'Workflow, overfitting, precision and recall'] },
        { id: 'deep-learning', title: ['Mạng nơ-ron', 'Neural networks'], sub: ['Máy tự tìm quy tắc ra sao', 'How machines find the rules'] },
        { id: 'llm', title: ['LLM và đưa AI vào app', 'LLMs and AI in your app'], sub: ['Token, RAG, tool, eval, prompt injection', 'Tokens, RAG, tools, evals, prompt injection'] },
      ],
    },
  ],
  sources: {
    pandas3: { t: 'pandas 3.0 – What’s new', u: 'https://pandas.pydata.org/docs/whatsnew/v3.0.0.html' },
    cleveland: { t: 'Cleveland & McGill (1984) – Graphical Perception', u: 'https://doi.org/10.1080/01621459.1984.10478080' },
    anscombe: { t: 'Anscombe (1973) – Graphs in Statistical Analysis', u: 'https://doi.org/10.1080/00031305.1973.10478966' },
    pandas: { t: 'Pandas – User Guide', u: 'https://pandas.pydata.org/docs/user_guide/' },
    kaggle: { t: 'Kaggle Learn', u: 'https://www.kaggle.com/learn' },
    duckdb: { t: 'DuckDB Docs', u: 'https://duckdb.org/docs/' },
    dbt: { t: 'dbt Docs', u: 'https://docs.getdbt.com' },
    streamlit: { t: 'Streamlit Docs', u: 'https://docs.streamlit.io' },
    khan: { t: 'Khan Academy – Statistics and probability', u: 'https://www.khanacademy.org/math/statistics-probability' },
    sklearn: { t: 'scikit-learn – User Guide', u: 'https://scikit-learn.org/stable/user_guide.html' },
    b3b1: { t: '3Blue1Brown – Neural Networks', u: 'https://www.3blue1brown.com/topics/neural-networks' },
    fastai: { t: 'fast.ai – Practical Deep Learning', u: 'https://course.fast.ai' },
    claude: { t: 'Claude Developer Docs', u: 'https://platform.claude.com/docs' },
  },
};
export default course;
