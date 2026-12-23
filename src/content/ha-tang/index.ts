// Môn Hạ tầng và Cloud: đưa code lên chạy thật và giữ cho nó sống.
import type { Course } from '../types';

const course: Course = {
  id: 'ha-tang',
  order: 6,
  title: ['Hạ tầng và Cloud', 'Infrastructure and cloud'],
  short: ['Đóng gói, tự động kiểm tra và deploy, chọn dịch vụ cloud, biết lỗi trước khi khách báo.', 'Packaging, automated testing and deploys, cloud choices, and spotting failures first.'],
  tint: 'peach',
  icon: 'globe',
  viOnly: true,
  chapters: [
    {
      title: ['Từ code tới người dùng', 'From code to users'],
      tint: 'peach',
      units: [
        { id: 'docker', title: ['Docker: gói hàng gọn và an toàn', 'Docker: small, safe images'], sub: ['Nhiều giai đoạn, cache, volume', 'Multi-stage builds, cache, volumes'] },
        { id: 'cicd', title: ['CI/CD', 'CI/CD'], sub: ['Push code là tự test và deploy', 'Push, test, deploy'] },
        { id: 'cloud', title: ['Cloud cơ bản', 'Cloud basics'], sub: ['Chọn dịch vụ, không cháy hóa đơn', 'Choosing services, avoiding surprise bills'] },
      ],
    },
    {
      title: ['Vận hành', 'Operations'],
      tint: 'sky',
      units: [
        { id: 'giam-sat', title: ['Giám sát và logging', 'Monitoring and logging'], sub: ['Log, chỉ số, cảnh báo đúng cách', 'Logs, metrics, useful alerts'] },
        { id: 'iac-k8s', title: ['Terraform và Kubernetes', 'Terraform and Kubernetes'], sub: ['Hạ tầng viết thành code', 'Infrastructure as code'] },
      ],
    },
  ],
  sources: {
    docker: { t: 'Docker Docs', u: 'https://docs.docker.com' },
    gha: { t: 'GitHub Actions Docs', u: 'https://docs.github.com/actions' },
    aws: { t: 'AWS Skill Builder', u: 'https://skillbuilder.aws' },
    terraform: { t: 'Terraform Docs', u: 'https://developer.hashicorp.com/terraform/docs' },
    k8s: { t: 'Kubernetes Tutorials', u: 'https://kubernetes.io/docs/tutorials/' },
    otel: { t: 'OpenTelemetry Docs', u: 'https://opentelemetry.io/docs/' },
    sre: { t: 'Google SRE Book', u: 'https://sre.google/sre-book/table-of-contents/' },
  },
};
export default course;
