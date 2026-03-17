import { Form } from 'antd';
import classNames from 'classnames';
import { FilterInput } from '@/components/filter-input';
import type { FormSearchProps } from './types';
import { useFormSearch } from './use-form-search';

export type { FormSearchProps };

export const FormSearch: React.FC<FormSearchProps> = ({
  filters,
  onSearch,
  initialValues,
  className,
  formClassName,
  debounceMs = 500,
  resetKey,
  containerClassName,
  gap = 'gap-4',
  itemClassName,
  itemMinWidth = 'min-w-[200px]',
  itemMaxWidth = 'max-w-[400px]',
  itemFlex = 'flex-1',
}) => {
  const { form, debouncedSearch, getItemClassName } = useFormSearch(
    filters,
    onSearch,
    initialValues,
    debounceMs,
    resetKey
  );

  return (
    <div className={classNames('form-search-wrapper', className)}>
      <Form
        layout="inline"
        form={form}
        className={classNames('form-search', formClassName)}
        onValuesChange={debouncedSearch}
      >
        <div className={classNames('flex flex-wrap items-center', gap, containerClassName)}>
          {filters.map((filter, index) => (
            <div
              key={index}
              className={getItemClassName(
                filter,
                itemFlex,
                itemMinWidth,
                itemMaxWidth,
                itemClassName
              )}
            >
              <Form.Item
                name={`filter_${index}`}
                style={{ marginBottom: 0, display: 'block', width: '100%' }}
              >
                <FilterInput filter={filter} />
              </Form.Item>
            </div>
          ))}
        </div>
      </Form>
    </div>
  );
};

export default FormSearch;
