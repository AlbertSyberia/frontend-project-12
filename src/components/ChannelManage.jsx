import { Menu, Button } from '@mantine/core';
import { useTranslation } from 'react-i18next';

function ChannelManage({ onDelete, onRename, disabled }) {
  const { t } = useTranslation();
  return (
    <Menu>
      <Menu.Target>
        <Button
          className ="control-btn"
          variant="subtle"
          aria-label={t('chatPage.channelManage')}
          title={t('chatPage.channelManage')}
          disabled={disabled}
          onClick={(e) => e.stopPropagation()}
        >
          &#8744;
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>{t('chatPage.channelManage')}</Menu.Label>
        <Menu.Item onClick={onDelete} disabled={disabled}>{t('chatPage.delete')}</Menu.Item>
        <Menu.Item onClick={onRename} disabled={disabled}>{t('chatPage.rename')}</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default ChannelManage;
