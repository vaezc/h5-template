import React from "react";
import { Link } from "react-router-dom";
import styles from "./index.module.less";

const Detail: React.FC = () => {
  const handlePrimaryAction = () => {
    alert("主要操作被点击");
  };

  const handleSecondaryAction = () => {
    alert("次要操作被点击");
  };

  return (
    <div className={styles.detailContainer}>
      {/* 头部 */}
      <div className={styles.header}>
        <Link to="/" className={styles.backButton}>
          ← 返回首页
        </Link>
        <h1 className={styles.title}>产品详情页</h1>
        <p className={styles.subtitle}>Product Detail Page</p>
      </div>

      {/* 基本信息 */}
      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>📱 基本信息</h2>
        <div className={styles.cardContent}>
          <p>
            这是一个移动端详情页面的示例，展示了完整的响应式设计和交互功能。
          </p>
          <p>页面采用了现代化的移动端设计风格，包含了常见的详情页面元素。</p>
        </div>
      </div>

      {/* 图片展示 */}
      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>🖼️ 图片展示</h2>
        <div className={styles.imageSection}>
          <div className={styles.imageGrid}>
            <div className={styles.imageItem}>图片 1</div>
            <div className={styles.imageItem}>图片 2</div>
            <div className={styles.imageItem}>图片 3</div>
            <div className={styles.imageItem}>图片 4</div>
          </div>
        </div>
      </div>

      {/* 详细参数 */}
      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>📋 详细参数</h2>
        <div className={styles.infoList}>
          <div className={styles.infoItem}>
            <span className={styles.label}>型号</span>
            <span className={styles.value}>Mobile-Template-V1</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>版本</span>
            <span className={styles.value}>1.0.0</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>发布日期</span>
            <span className={styles.value}>2024-09-26</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>支持平台</span>
            <span className={styles.value}>iOS / Android</span>
          </div>
        </div>
      </div>

      {/* 技术规格 */}
      <div className={styles.contentCard}>
        <h2 className={styles.cardTitle}>⚙️ 技术规格</h2>
        <div className={styles.specs}>
          <div className={styles.specItem}>
            <div className={styles.specTitle}>前端框架</div>
            <div className={styles.specValue}>React 19.1.1 + TypeScript</div>
          </div>
          <div className={styles.specItem}>
            <div className={styles.specTitle}>构建工具</div>
            <div className={styles.specValue}>Vite 7.1.7 + SWC</div>
          </div>
          <div className={styles.specItem}>
            <div className={styles.specTitle}>样式处理</div>
            <div className={styles.specValue}>Less + CSS Modules + PostCSS</div>
          </div>
          <div className={styles.specItem}>
            <div className={styles.specTitle}>路由管理</div>
            <div className={styles.specValue}>React Router 7.9.2</div>
          </div>
          <div className={styles.specItem}>
            <div className={styles.specTitle}>响应式方案</div>
            <div className={styles.specValue}>px → vw 自动转换</div>
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className={styles.actionButtons}>
        <button
          className={`${styles.button} ${styles.secondary}`}
          onClick={handleSecondaryAction}
        >
          收藏
        </button>
        <button
          className={`${styles.button} ${styles.primary}`}
          onClick={handlePrimaryAction}
        >
          立即使用
        </button>
      </div>
    </div>
  );
};

export default Detail;
