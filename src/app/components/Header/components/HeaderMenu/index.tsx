'use client';

import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback, useEffect, useState } from 'react';

import { MainNav } from '@/app/components/Header/components/MainNav';
import { SearchButton } from '@/app/components/Header/components/SearchButton';
import { SearchModal } from '@/app/components/Header/components/SearchModal';
import menuIcon from '@/assets/icons/menu.svg';
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';

const DESKTOP_QUERY = '(width >= 48rem)';

interface Props {
  account: React.ReactNode;
}

const Component: React.FC<Props> = ({ account }) => {
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);

  const showMenuModal = useCallback(() => {
    setMenuModalVisible(true);
  }, []);

  const hideMenuModal = useCallback(() => {
    setMenuModalVisible(false);
  }, []);

  const showSearchModal = useCallback(() => {
    setSearchModalVisible(true);
  }, []);

  const hideSearchModal = useCallback(() => {
    setSearchModalVisible(false);
  }, []);

  const handleSearchClick = useCallback(() => {
    hideMenuModal();
    showSearchModal();
  }, [hideMenuModal, showSearchModal]);

  useEffect(() => {
    if (!menuModalVisible) {
      return undefined;
    }

    const desktopMediaQuery = window.matchMedia(DESKTOP_QUERY);
    desktopMediaQuery.addEventListener('change', hideMenuModal);

    return () => {
      desktopMediaQuery.removeEventListener('change', hideMenuModal);
    };
  }, [hideMenuModal, menuModalVisible]);

  return (
    <div className="md:hidden">
      <Button
        aria-expanded={menuModalVisible}
        aria-haspopup="dialog"
        aria-label="Open menu"
        onClick={showMenuModal}
        type="button"
        variant="icon"
      >
        <Image alt="Menu" className="size-[20px]" src={menuIcon as StaticImageData} />
      </Button>
      <Modal
        aria-label="Menu"
        className="h-full w-[280px]"
        isOpen={menuModalVisible}
        onClose={hideMenuModal}
        position="right"
      >
        <search className="mb-[16px]">
          <SearchButton onClick={handleSearchClick} />
        </search>
        <MainNav className="mb-[16px]" orientation="vertical" />
        {account}
      </Modal>
      <SearchModal isOpen={searchModalVisible} onClose={hideSearchModal} />
    </div>
  );
};

export const HeaderMenu = memo(Component);
