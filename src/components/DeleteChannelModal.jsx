import { Button, Group, Modal, Text } from '@mantine/core';
import { useTranslation } from 'react-i18next';

export const DeleteChannelModal = ({
  opened, 
  onClose, 
  onConfirm, 
  isPending, 
  isError 
}) => {

  const { t } = useTranslation();

  return (
  <Modal
    opened={opened}
    onClose={() => {
      if (!isPending) onClose();
    }}
    closeOnClickOutside={!isPending}
    closeOnEscape={!isPending} 
    title={t('chatPage.titleDel')}
    centered
  >
    <Text mb="md">{t('common.assure')}</Text>
    {isError && <Text c="red" size="sm" mb="md">{t('errors.errDelChannel')}</Text>}
    <Group justify="flex-end">
      <Button variant="default" onClick={onClose} disabled={isPending}>{t('common.cancel')}</Button>
      <Button
        color="red"
        onClick={onConfirm}
        loading={isPending}
        disabled={isPending}
      >
          {t('chatPage.delete')}
      </Button>
    </Group>
  </Modal>
);
}