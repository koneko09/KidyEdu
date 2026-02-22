import { Input, Select, DatePicker, Checkbox } from 'antd';
import type { PaginationFilter } from '../lib/types';
import { FilterType } from '../lib/enums/filter';
import classNames from 'classnames';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

interface FilterInputProps {
  filter: PaginationFilter;
  value?: any; // Injected by Form.Item
  onChange?: (value: any) => void; // Standard Ant Design form onChange signature
  className?: string;
}

/**
 * FilterInput Component
 * Renders different input controls based on filter type
 * Value is managed by Ant Design Form.Item
 */
export const FilterInput: React.FC<FilterInputProps> = ({ filter, value, onChange, className }) => {
  // Don't render if explicitly set to hidden (visible defaults to true)
  if (filter.visible === false) {
    return null;
  }

  // Standard Ant Design form field onChange - passes value to Form.Item
  const handleChange = (val: any) => {
    onChange?.(val);
  };

  const commonProps = {
    placeholder: filter.placeholder || filter.title,
    disabled: filter.disabled,
    className: classNames(filter.className, className),
    allowClear: filter.allowClear !== false,
  };

  // Render based on filter type (using number enum)
  switch (filter.filterType) {
    case FilterType.INPUT:
      return (
        <Input {...commonProps} value={value} onChange={(e) => handleChange(e.target.value)} />
      );

    case FilterType.NUMBER:
      return (
        <Input
          {...commonProps}
          type="number"
          value={value}
          onChange={(e) => handleChange(e.target.value)}
        />
      );

    case FilterType.SELECT:
      return (
        <Select
          {...commonProps}
          value={value}
          onChange={handleChange}
          options={filter.options}
          mode={filter.multiple ? 'multiple' : undefined}
          showSearch={{
            filterOption: (input, option) => {
              const label = option?.label;

              if (typeof label !== 'string') return false;

              return label.toLowerCase().includes(input.toLowerCase());
            },
          }}
        />
      );

    case FilterType.DATE_PICKER:
      return (
        <DatePicker
          {...commonProps}
          value={value ? dayjs(value) : null}
          onChange={(date) => handleChange(date?.toISOString())}
          format={filter.format || 'DD/MM/YYYY'}
          showTime={filter.showTime}
          style={{ width: '100%' }}
        />
      );

    case FilterType.DATE_RANGE_PICKER:
      return (
        <RangePicker
          {...commonProps}
          placeholder={
            filter.placeholder ? [filter.placeholder, filter.placeholder] : ['Từ ngày', 'Đến ngày']
          }
          value={value && Array.isArray(value) ? [dayjs(value[0]), dayjs(value[1])] : null}
          onChange={(dates) => {
            if (dates && dates[0] && dates[1]) {
              handleChange([dates[0].toISOString(), dates[1].toISOString()]);
            } else {
              handleChange(null);
            }
          }}
          format={filter.format || 'DD/MM/YYYY'}
          showTime={filter.showTime}
          style={{ width: '100%' }}
        />
      );

    case FilterType.CHECKBOX:
      return (
        <Checkbox {...commonProps} checked={value} onChange={(e) => handleChange(e.target.checked)}>
          {filter.title || filter.placeholder}
        </Checkbox>
      );

    default:
      // Default to input if type is unknown
      return (
        <Input {...commonProps} value={value} onChange={(e) => handleChange(e.target.value)} />
      );
  }
};

export default FilterInput;
