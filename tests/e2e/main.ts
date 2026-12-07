import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import CheckableDemo from '../../examples/CheckableDemo.vue';
import ColumnsDemo from '../../examples/ColumnsDemo.vue';
import MobileDemo from '../../examples/MobileDemo.vue';
import MultipleDemo from '../../examples/MultipleDemo.vue';

const demo = new URLSearchParams(window.location.search).get('demo');
const component =
  demo === 'checkable'
    ? CheckableDemo
    : demo === 'columns'
      ? ColumnsDemo
      : demo === 'multiple'
        ? MultipleDemo
        : demo === 'mobile'
          ? MobileDemo
          : BasicDemo;

createApp(component).mount('#app');
