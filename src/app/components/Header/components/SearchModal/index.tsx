'use client';

import { memo, useState } from 'react';

import { BookSearch } from '@/app/components/Header/components/SearchModal/components/BookSearch';
import { Modal } from '@/components/Modal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const Component: React.FC<Props> = ({ isOpen, onClose }) => {
  const [inputValue, setInputValue] = useState('');

  return (
    <Modal
      aria-label="Search books"
      className="h-[560px] w-[640px]"
      isOpen={isOpen}
      onClose={onClose}
      position="top"
    >
      <BookSearch inputValue={inputValue} onInputValueChange={setInputValue} onSubmit={onClose} />
    </Modal>
  );
};

export const SearchModal = memo(Component);
