'use client';

import { memo, useCallback, useState } from 'react';

import { SearchButton } from '@/app/components/Header/components/SearchButton';
import { SearchModal } from '@/app/components/Header/components/SearchModal';

const Component: React.FC = () => {
  const [searchModalVisible, setSearchModalVisible] = useState(false);

  const showSearchModal = useCallback(() => {
    setSearchModalVisible(true);
  }, []);

  const hideSearchModal = useCallback(() => {
    setSearchModalVisible(false);
  }, []);

  return (
    <search className="flex-1">
      <SearchButton onClick={showSearchModal} />
      <SearchModal isOpen={searchModalVisible} onClose={hideSearchModal} />
    </search>
  );
};

export const HeaderSearch = memo(Component);
