import * as AntIcons from '@ant-design/icons';

export const isAntDesignIconName = (name: string) =>
  name.endsWith('Outlined') || name.endsWith('Filled') || name.endsWith('TwoTone');

export const renderAntIcon = (iconName?: string | null, className?: string) => {
  if (!iconName || !isAntDesignIconName(iconName)) return null;
  const IconComponent = (AntIcons as Record<string, unknown>)[iconName] as
    | React.ComponentType<{ className?: string }>
    | undefined;
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
};
