import { Menu, Button } from '@mantine/core';

function ChannelManage({ onDelete, onRename, disabled }) {
  return (
    <Menu>
      <Menu.Target>
        <Button
          variant="subtle"
          p={4}
          disabled={disabled}
          onClick={(e) => e.stopPropagation()}
        >
          &#8744;
        </Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={onDelete} disabled={disabled}>Удалить</Menu.Item>
        <Menu.Item onClick={onRename} disabled={disabled}>Переименовать</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default ChannelManage;
