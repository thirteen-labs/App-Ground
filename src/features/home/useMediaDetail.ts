import { useState } from 'react';

import { buildDetailData, type MediaRow } from './mediaProbe';

export const useMediaDetail = () => {
  const [selected, setSelected] = useState<ReturnType<typeof buildDetailData> | null>(null);

  const open = (row: MediaRow) => {
    setSelected(buildDetailData(row));
  };

  const close = () => {
    setSelected(null);
  };

  return { detail: selected, open, close };
};
