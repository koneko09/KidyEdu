/**
 * Filter Type
 * Defines the type of input control to render for a filter
 * Uses numbers to match backend enum
 */
export const FilterType = {
  INPUT: 0,
  SELECT: 1,
  DATE_PICKER: 2,
  DATE_RANGE_PICKER: 3,
  NUMBER: 4,
  CHECKBOX: 5,
} as const;

export type FilterType = (typeof FilterType)[keyof typeof FilterType];

/**
 * Filter Condition
 * Defines how to compare filter values
 */
export const FilterCondition = {
  AND: 'And',
  OR: 'Or',
} as const;

export type FilterCondition = (typeof FilterCondition)[keyof typeof FilterCondition];

/**
 * Filter Operator
 * Defines comparison operators for filters
 */
export const FilterOperator = {
  EQUALS: '==',
  NOT_EQUALS: '!=',
  GREATER_THAN: '>',
  LESS_THAN: '<',
  GREATER_THAN_OR_EQUAL: '>=',
  LESS_THAN_OR_EQUAL: '<=',
  CONTAINS: 'contain',
} as const;

export type FilterOperator = (typeof FilterOperator)[keyof typeof FilterOperator];

/**
 * Order Mode
 * Defines sort direction
 */
export const OrderMode = {
  ASC: 'ASC',
  DESC: 'DESC',
} as const;

export type OrderMode = (typeof OrderMode)[keyof typeof OrderMode];
