import { createApp, type Component } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import CheckableDemo from '../../examples/CheckableDemo.vue';
import CollapseTagsDemo from '../../examples/CollapseTagsDemo.vue';
import ColumnsDemo from '../../examples/ColumnsDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import FieldNamesDemo from '../../examples/FieldNamesDemo.vue';
import InnerDemo from '../../examples/InnerDemo.vue';
import MultipleDemo from '../../examples/MultipleDemo.vue';
import OpenDemo from '../../examples/OpenDemo.vue';
import PathDemo from '../../examples/PathDemo.vue';
import SearchDemo from '../../examples/SearchDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import StrategyDemo from '../../examples/StrategyDemo.vue';

import TreeSelectCoverageDemo from './TreeSelectCoverageDemo.vue';
import TreeSelectSheetDemo from './TreeSelectSheetDemo.vue';

const demos: Record<string, Component> = {
  basic: BasicDemo,
  sizes: SizesDemo,
  multiple: MultipleDemo,
  checkable: CheckableDemo,
  strategy: StrategyDemo,
  search: SearchDemo,
  path: PathDemo,
  collapse: CollapseTagsDemo,
  states: StatesDemo,
  fieldnames: FieldNamesDemo,
  slots: SlotsDemo,
  events: EventsDemo,
  open: OpenDemo,
  inner: InnerDemo,
  columns: ColumnsDemo,
  lab: TreeSelectCoverageDemo,
  sheet: TreeSelectSheetDemo,
};

const demo = new URLSearchParams(window.location.search).get('demo');
createApp(demos[demo ?? 'basic'] ?? BasicDemo).mount('#app');
