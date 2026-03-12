import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Form } from 'antd';
import debounce from 'lodash.debounce';
import type { PaginationRequest, PaginationFilter } from '@/lib/types';
import { buildSearchRequest } from './utils';

export function useFormSearch(
  filters: PaginationFilter[],
  onSearch: (request: PaginationRequest) => void,
  initialValues?: PaginationRequest,
  debounceMs = 500,
  resetKey?: string | number
) {
  const [form] = Form.useForm();
  const hasInitializedResetRef = useRef(false);

  // Keep refs up to date so effects can access latest values without re-triggering
  const onSearchRef = useRef(onSearch);
  const filtersRef = useRef(filters);
  const initialValuesRef = useRef(initialValues);
  useEffect(() => {
    onSearchRef.current = onSearch;
    filtersRef.current = filters;
    initialValuesRef.current = initialValues;
  });

  const debouncedSearch = useMemo(
    () =>
      debounce(() => {
        const values = form.getFieldsValue();
        onSearchRef.current(
          buildSearchRequest(values, filtersRef.current, initialValuesRef.current)
        );
      }, debounceMs),
    // Only recreate when form instance or debounce delay changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [form, debounceMs]
  );

  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, [debouncedSearch]);

  useEffect(() => {
    if (resetKey !== undefined) {
      if (!hasInitializedResetRef.current) {
        hasInitializedResetRef.current = true;
        return;
      }
      form.resetFields();
      onSearchRef.current(buildSearchRequest({}, filtersRef.current, initialValuesRef.current));
    }
    // Only re-run when resetKey changes — intentionally omitting other deps to avoid
    // infinite loops caused by new object references on each render (e.g. initialValues)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey, form]);

  const getItemClassName = useCallback(
    (
      filter: PaginationFilter,
      itemFlex: string,
      itemMinWidth: string,
      itemMaxWidth: string,
      itemClassName?: string
    ) => {
      const classes = [itemFlex, itemMinWidth, itemMaxWidth].filter(Boolean);
      if (filter.className) classes.push(filter.className);
      else if (itemClassName) classes.push(itemClassName);
      return classes.join(' ');
    },
    []
  );

  return { form, debouncedSearch, getItemClassName };
}
