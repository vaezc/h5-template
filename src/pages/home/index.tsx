import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./index.module.less";
import { useTheme } from "@/hooks/useTheme";
import { userApi } from "@/request/modules";

const Home: React.FC = () => {
  const { toggleTheme, isDark } = useTheme();
  const [viewportInfo, setViewportInfo] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [loading, setLoading] = useState(false);

  // 获取用户列表
  const getUserList = async () => {
    setLoading(true);
    try {
      const response = await userApi.getUserList({
        page: 1,
        size: 10,
        keyword: "",
      });
      console.log("用户列表:", response.data);
    } catch (error) {
      console.error("获取用户列表失败:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setViewportInfo({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={styles.mobileContainer}>
      {/* 视口信息显示 */}
      <div className={styles.viewportInfo}>
        {viewportInfo.width}x{viewportInfo.height}
      </div>

      {/* 主题切换按钮 */}
      <button className={styles.themeToggle} onClick={toggleTheme}>
        {isDark ? "🌙" : "☀️"} {isDark ? "Dark" : "Light"}
      </button>

      <div className={styles.header}>
        <h1 className={styles.title}>移动端首页2</h1>
        <p className={styles.subtitle}>Mobile App Homepage</p>
      </div>

      {/* 尺寸测试 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>📏 尺寸测试</h2>
        <div className={styles.cardContent}>
          下方的方块和矩形使用 px 单位定义，会被转换为 vw 实现响应式。
        </div>
        <div className={styles.dimensionTest}>
          <div className={styles.box}>100x100px</div>
          <div className={styles.flexContainer}>
            <div className={styles.flexItem}>80x60</div>
            <div className={styles.flexItem}>80x60</div>
            <div className={styles.flexItem}>80x60</div>
          </div>
        </div>
      </div>

      {/* 间距测试 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>📐 间距测试</h2>
        <div className={styles.cardContent}>
          测试 padding 和 margin 的响应式效果
        </div>
        <div className={styles.spacingTest}>
          <div className={styles.item}>内边距 15px，外边距 12px</div>
          <div className={styles.item}>内边距 15px，外边距 12px</div>
          <div className={styles.item}>内边距 15px，外边距 12px</div>
        </div>
      </div>

      {/* 文字测试 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>📝 文字大小测试</h2>
        <div className={styles.cardContent}>测试不同字号的响应式效果</div>
        <div className={styles.textTest}>
          <div className={styles.largeText}>大标题文字 (24px)</div>
          <div className={styles.mediumText}>中等文字 (18px)</div>
          <div className={styles.smallText}>小文字 (14px)</div>
          <div className={styles.tinyText}>最小文字 (12px)</div>
        </div>
      </div>

      {/* 主题切换测试 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>🎨 主题切换测试</h2>
        <div className={styles.cardContent}>
          <p>• 当前主题：{isDark ? "深色模式" : "浅色模式"}</p>
          <p>• 点击右上角按钮切换主题</p>
          <p>• 主题设置会自动保存到本地存储</p>
          <p>• 支持跟随系统主题偏好</p>
        </div>
      </div>

      {/* 使用说明 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>💡 使用说明</h2>
        <div className={styles.cardContent}>
          <p>• 设计稿基准宽度：375px</p>
          <p>• px 自动转换为 vw 单位</p>
          <p>• 调整浏览器窗口大小查看响应式效果</p>
          <p>• 使用开发者工具模拟不同设备</p>
          <p>• 右上角显示当前视口尺寸</p>
        </div>
      </div>

      {/* API 请求测试 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>🌐 API 请求测试</h2>
        <div className={styles.cardContent}>
          <button
            onClick={getUserList}
            disabled={loading}
            style={{
              padding: "10px 20px",
              backgroundColor: "var(--color-primary)",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "加载中..." : "获取用户列表"}
          </button>
          <p
            style={{
              marginTop: "10px",
              fontSize: "14px",
              color: "var(--color-text-secondary)",
            }}
          >
            点击按钮查看控制台输出
          </p>
        </div>
      </div>

      {/* 导航 */}
      <div className={styles.testCard}>
        <h2 className={styles.cardTitle}>🧭 导航</h2>
        <div style={{ textAlign: "center" }}>
          <Link
            to="/detail"
            style={{
              color: "var(--color-text-primary)",
              textDecoration: "underline",
              fontSize: "16px",
              fontWeight: "500",
            }}
          >
            进入详情页 →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
