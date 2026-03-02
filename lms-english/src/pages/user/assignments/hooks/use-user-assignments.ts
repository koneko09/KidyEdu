import { useMemo, useState } from 'react';
import { ASSIGNMENTS_DATA } from '../constants';
import { calculateAssignmentStats } from '../utils';

export const useUserAssignments = () => {
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const data = ASSIGNMENTS_DATA;

  const stats = useMemo(() => calculateAssignmentStats(data), [data]);

  return {
    data,
    searchText,
    filterStatus,
    setSearchText,
    setFilterStatus,
    stats,
  };
};
