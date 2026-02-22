import type { ThemeConfig } from "antd";
import { colors } from "./color";

export const menuTheme: ThemeConfig = {
  components: {
    Menu: {
      itemColor: colors.gray[700], // text-gray-500

      itemHoverColor: colors.black, // hover text
      itemHoverBg: colors.gray[300], // hover bg

      itemSelectedColor: colors.black, // selected text
      itemSelectedBg: colors.gray[300], // selected bg
    },
  },
};

