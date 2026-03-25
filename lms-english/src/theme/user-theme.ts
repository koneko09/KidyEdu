import type { ThemeConfig } from 'antd';
import { colors } from './color';

export const menuTheme: ThemeConfig = {
  components: {
    Menu: {
      itemColor: colors.amber[800],
      itemHoverColor: colors.violet[700],
      itemHoverBg: colors.amber[200],

      itemSelectedColor: colors.violet[700],
      itemSelectedBg: colors.amber[200],
    },
  },
};
