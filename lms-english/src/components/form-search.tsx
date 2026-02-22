import { Form } from 'antd';
import type { PaginationRequest, PaginationFilter } from '../lib/types';
import { FilterInput } from './filter-input';
import { FilterType } from '../lib/enums/filter';
import classNames from 'classnames';
import { useEffect, useCallback, useMemo, useRef } from 'react';
import debounce from 'lodash.debounce';

interface FormSearchProps {
  filters: PaginationFilter[];
  onSearch: (request: PaginationRequest) => void; // Required callback for auto-search
  initialValues?: PaginationRequest;
  className?: string; // Wrapper className
  formClassName?: string; // Form className
  debounceMs?: number; // Debounce time for auto-search (default: 500ms)
  resetKey?: string | number; // Key to trigger form reset when changed
  // Flexbox container props
  containerClassName?: string; // Custom className for flex container
  gap?: string; // Gap between items (Tailwind: 'gap-2', 'gap-4', etc. Default: 'gap-4')
  // Flexbox item props
  itemClassName?: string; // Custom className for each filter item
  itemMinWidth?: string; // Min width for each item (Default: 'min-w-[200px]')
  itemMaxWidth?: string; // Max width for each item (Default: 'max-w-[400px]')
  itemFlex?: string; // Flex grow/shrink (Default: 'flex-1')
}

/**
 * FormSearch Component
 * Renders a search form with auto-search (debounced) on filter changes
 * All action buttons should be rendered outside this component
 */
export const FormSearch: React.FC<FormSearchProps> = ({
  filters,
  onSearch,
  initialValues,
  className,
  formClassName,
  debounceMs = 500,
  resetKey,
  // Flexbox props with defaults
  containerClassName,
  gap = 'gap-4',
  itemClassName,
  itemMinWidth = 'min-w-[200px]',
  itemMaxWidth = 'max-w-[400px]',
  itemFlex = 'flex-1',
}) => {
  const [form] = Form.useForm();
  const hasInitializedResetRef = useRef(false);

  /**
   * Format filter value based on filter type
   * Backend Logic:
   * - Date Range: {from: 'date1', to: 'date2'}
   * - String: backend auto handles Contains + ToLower
   * - Number: send as number
   * - Date: send as ISO string
   */
  const formatFilterValue = (filter: PaginationFilter, value: any): any => {
    if (value === undefined || value === null || value === '') {
      return null;
    }

    // Date Range Picker: Convert to {from, to} object
    if (filter.filterType === FilterType.DATE_RANGE_PICKER) {
      if (Array.isArray(value) && value.length === 2) {
        return {
          from: value[0], // ISO string from DateRangePicker
          to: value[1],
        };
      }
      return null;
    }

    // Date Picker: Keep as ISO string
    if (filter.filterType === FilterType.DATE_PICKER) {
      return value; // Already ISO string
    }

    // Checkbox: Convert to boolean
    if (filter.filterType === FilterType.CHECKBOX) {
      return Boolean(value);
    }

    // Number: Ensure it's a number
    if (filter.filterType === FilterType.NUMBER) {
      const num = Number(value);
      return isNaN(num) ? null : num;
    }

    // String and Select: Keep as is
    return value;
  };

  /**
   * Build PaginationRequest from current form values
   */
  const buildSearchRequest = useCallback(
    (values: Record<string, any>): PaginationRequest => {
      const activeFilters: PaginationFilter[] = [];

      // Build filters array from form values
      // Backend Logic:
      // - Fields in same filter: OR condition
      // - Different filters: AND condition
      filters.forEach((filter, index) => {
        const fieldName = `filter_${index}`;
        const rawValue = values[fieldName];

        // Format value based on filter type
        const formattedValue = formatFilterValue(filter, rawValue);

        // Only add filter if value is valid
        if (formattedValue !== null && formattedValue !== undefined) {
          activeFilters.push({
            filterFields: filter.filterFields,
            value: formattedValue,
            condition: filter.condition,
            filterType: filter.filterType,
          });
        }
      });

      return {
        filters: activeFilters.length > 0 ? activeFilters : undefined,
        pageIndex: initialValues?.pageIndex || 1,
        pageSize: initialValues?.pageSize || 20,
        orderByColumn: initialValues?.orderByColumn,
        orderByType: initialValues?.orderByType,
      };
    },
    [filters, initialValues]
  );

  /**
   * Debounced search function using lodash.debounce
   * Gets all form values and sends to onSearch
   */
  const debouncedSearch = useMemo(
    () =>
      debounce(() => {
        const values = form.getFieldsValue();
        const request = buildSearchRequest(values);

        onSearch(request);
      }, debounceMs),
    [form, buildSearchRequest, onSearch, debounceMs]
  );

  // Cleanup debounce on unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // Reset form when resetKey changes
  useEffect(() => {
    if (resetKey !== undefined) {
      if (!hasInitializedResetRef.current) {
        hasInitializedResetRef.current = true;
        return;
      }

      form.resetFields();
      // Trigger search with empty values immediately (no debounce)
      const request = buildSearchRequest({});
      onSearch(request);
    }
  }, [resetKey, form, buildSearchRequest, onSearch]);

  /**
   * Get item className for a filter
   * Combines default flex classes with custom classes
   */
  const getItemClassName = (filter: PaginationFilter) => {
    const baseClasses = [itemFlex, itemMinWidth, itemMaxWidth].filter(Boolean);

    // Add custom className from filter or prop
    if (filter.className) {
      baseClasses.push(filter.className);
    } else if (itemClassName) {
      baseClasses.push(itemClassName);
    }

    return classNames(...baseClasses);
  };

  return (
    <div className={classNames('form-search-wrapper', className)}>
      <Form
        layout="inline"
        form={form}
        className={classNames('form-search', formClassName)}
        onValuesChange={debouncedSearch} // Trigger debounced search on any value change
      >
        <div className={classNames('flex flex-wrap items-center', gap, containerClassName)}>
          {filters.map((filter, index) => {
            const fieldName = `filter_${index}`;
            const itemClass = getItemClassName(filter);

            return (
              <div key={index} className={itemClass}>
                <Form.Item name={fieldName}>
                  <FilterInput filter={filter} />
                </Form.Item>
              </div>
            );
          })}
        </div>
      </Form>
    </div>
  );
};

export default FormSearch;
