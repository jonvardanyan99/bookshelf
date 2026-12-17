'use client';

import { memo, useState } from 'react';

import { Modal } from '@/components/Modal';
import { BOOK_SEARCH_TYPE } from '@/constants/searchTypes';

import { LiveSearch } from './components/LiveSearch';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const Component: React.FC<Props> = ({ isOpen, onClose }) => {
  const [inputValue, setInputValue] = useState('');
  const [activeSearchType, setActiveSearchType] = useState(BOOK_SEARCH_TYPE);

  return (
    <Modal aria-label="Search" isOpen={isOpen} onClose={onClose} position="top">
      <LiveSearch
        activeSearchType={activeSearchType}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        onSearchTypeChange={setActiveSearchType}
        onSubmit={onClose}
      />
    </Modal>
  );
};

export const SearchModal = memo(Component);
