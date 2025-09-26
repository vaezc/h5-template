import React from 'react';
import styles from './Example.module.less';

const Example: React.FC = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Less + CSS Modules 示例</h1>
      <button className={styles.button}>
        点击按钮
      </button>
    </div>
  );
};

export default Example;