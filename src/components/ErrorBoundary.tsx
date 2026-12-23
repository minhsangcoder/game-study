// Chặn lỗi của một trang để cả web không trắng xóa, ví dụ khi mất mạng lúc tải trang.
import { Component, type ReactNode } from 'react';

export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page">
        <h1>Trang này chưa mở được</h1>
        <p>Có thể mạng vừa bị ngắt hoặc web vừa có bản mới. Tải lại là được, tiến độ học vẫn còn. (Could not open this page, please reload.)</p>
        <div><button className="btn-primary" onClick={() => location.reload()}>Tải lại / Reload</button></div>
      </div>
    );
  }
}
