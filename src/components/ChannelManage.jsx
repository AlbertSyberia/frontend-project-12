import { Menu, Button } from '@mantine/core';

function ChannelManage({ onDelete, onRename, disabled }) {
  return (
    <Menu>
      <Menu.Target>
        <Button
          className ="control-btn"
          variant="subtle"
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
