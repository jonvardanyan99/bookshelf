'use client';

import { memo, useState } from 'react';

import { Modal } from '@/components/Modal';

import { BookSearch } from './components/BookSearch';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const Component: React.FC<Props> = ({ isOpen, onClose }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <Modal aria-label="Search books" isOpen={isOpen} onClose={onClose} position="top">
      <BookSearch inputValue={inputValue} onInputValueChange={setInputValue} onSubmit={onClose} />
    </Modal>
  );
};

export const SearchModal = memo(Component);
