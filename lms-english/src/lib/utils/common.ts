import dayjs from 'dayjs';

export const convertDateFields = (obj: any) => {
  const newObj: any = {};

  Object.keys(obj).forEach((key) => {
    const value = obj[key];

    // Detect ISO date string
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
      newObj[key] = dayjs(value);
    } else {
      newObj[key] = value;
    }
  });

  return newObj;
};
