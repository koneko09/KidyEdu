import type { ThemeConfig } from 'antd';
import { colors } from './color';

export const menuTheme: ThemeConfig = {
  components: {
    Menu: {
      itemColor: colors.gray[700], // text-gray-500

      itemHoverColor: colors.black, // hover text
      itemHoverBg: colors.gray[300], // hover bg

      itemSelectedColor: colors.sky[900], // selected text
      itemSelectedBg: colors.sky[200], // selected bg
    },
  },
};
