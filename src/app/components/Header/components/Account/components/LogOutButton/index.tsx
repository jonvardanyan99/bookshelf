'use client';

import { memo, useCallback, useState } from 'react';

import { logOut } from '@/actions/auth';
import { Button } from '@/components/Button';
import { FormActionBoundary } from '@/components/FormActionBoundary';
import { Modal } from '@/components/Modal';
import { Typography } from '@/components/Typography';

const Component: React.FC = () => {
  const [logOutConfirmModalVisible, setLogOutConfirmModalVisible] = useState(false);

  const showLogOutConfirmModal = useCallback(() => {
    setLogOutConfirmModalVisible(true);
  }, []);

  const hideLogOutConfirmModal = useCallback(() => {
    setLogOutConfirmModalVisible(false);
  }, []);

  return (
    <div>
      <Button
        className="px-[12px]!"
        onClick={showLogOutConfirmModal}
        type="button"
        variant="outlined"
      >
        Log Out
      </Button>
      <Modal
        aria-label="Log out"
        isOpen={logOutConfirmModalVisible}
        onClose={hideLogOutConfirmModal}
        position="center"
        role="alertdialog"
      >
        <Typography className="mb-[12px] text-h4!" variant="h2">
          Log out?
        </Typography>
        <Typography className="mb-[24px]" variant="body">
          Are you sure you want to log out of Bookshelf?
        </Typography>
        <FormActionBoundary>
          <form action={logOut} className="flex justify-end gap-[12px]">
            <Button onClick={hideLogOutConfirmModal} type="button" variant="outlined">
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Log Out
            </Button>
          </form>
        </FormActionBoundary>
      </Modal>
    </div>
  );
};

export const LogOutButton = memo(Component);
